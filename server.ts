import dotenv from 'dotenv';
import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {z} from 'zod';
import {
  createInquiry,
  deleteInquiryById,
  getAgencyStats,
  getOrCreateUser,
  INQUIRY_STATUSES,
  listInquiries,
  updateInquiryById,
  upsertAgencyStats,
  type InquiryStatus,
} from './src/db/queries.ts';
import {requireAdmin, requireAuth, type AuthRequest} from './src/middleware/auth.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProd = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

const contactPayloadSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  businessName: z.string().trim().min(1, 'Please enter your business name.').max(140),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  country: z.string().trim().min(2, 'Please enter your country.').max(100),
  phone: z
    .string()
    .trim()
    .max(40)
    .optional()
    .default('')
    .refine(
      (val) => val === '' || /^[+\d\s\-()]{6,40}$/.test(val),
      'Please enter a valid phone number.',
    ),
  service: z.string().trim().min(1, 'Please select a service.').max(160),
  budget: z.string().trim().min(1, 'Please select an estimated budget.').max(100),
  description: z
    .string()
    .trim()
    .min(20, 'Please share at least 20 characters about your project.')
    .max(3000),
  companyWebsite: z.string().max(200).optional().default(''),
});

const inquiryStatusSchema = z.enum(INQUIRY_STATUSES);

const updateInquirySchema = z
  .object({
    status: inquiryStatusSchema.optional(),
    notes: z.string().trim().max(2000).optional(),
  })
  .refine((v) => v.status !== undefined || v.notes !== undefined, {
    message: 'Provide at least one field to update.',
  });

const updateStatsSchema = z.object({
  clientsCount: z.number().int().min(0).max(1000000),
  revenueLakhs: z
    .string()
    .trim()
    .regex(/^\d+(\.\d{1,2})?$/, 'Enter a valid number (for example 2.5 or 12).')
    .max(16),
});

// Simple bounded in-memory rate limiter for public contact endpoint
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  if (rateBuckets.size > 5000) {
    const oldestKey = rateBuckets.keys().next().value;
    if (oldestKey) rateBuckets.delete(oldestKey);
  }
  return false;
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parsePositiveIntId(raw: string | undefined): number | null {
  if (!raw || !/^\d+$/.test(raw)) return null;
  const num = Number(raw);
  if (!Number.isSafeInteger(num) || num <= 0) return null;
  return num;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({limit: '32kb'}));

  app.get('/api/health', (_req, res) => {
    const hasResend = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);
    const hasWebhook = Boolean(
      process.env.CONTACT_WEBHOOK_URL && isSafeWebhookUrl(process.env.CONTACT_WEBHOOK_URL),
    );
    res.json({
      ok: true,
      contactDeliveryConfigured: hasResend || hasWebhook,
    });
  });

  // Public homepage track-record numbers from PostgreSQL
  app.get('/api/stats', async (_req, res) => {
    try {
      const stats = await getAgencyStats();
      res.json({
        clientsCount: stats.clientsCount,
        revenueLakhs: stats.revenueLakhs,
      });
    } catch (error) {
      console.error('Failed to read agency stats:', error);
      res.status(500).json({error: 'Unable to load agency stats right now.'});
    }
  });

  // Public contact inquiry submission — persisted in PostgreSQL
  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        message:
          'Too many submissions from this connection. Please wait a few minutes and try again.',
      });
      return;
    }

    const parsed = contactPayloadSchema.safeParse(req.body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || '');
        if (key && !fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      res.status(400).json({
        ok: false,
        errors: fieldErrors,
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    const data = parsed.data;

    // Honeypot check: reject automated bot fills
    if (data.companyWebsite && data.companyWebsite.trim().length > 0) {
      res.status(400).json({
        ok: false,
        message:
          'Submission could not be accepted. Please try again without autofilling hidden fields.',
      });
      return;
    }

    const referenceId = `SRT-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    try {
      await createInquiry({
        referenceId,
        fullName: data.fullName,
        businessName: data.businessName,
        email: data.email,
        country: data.country,
        phone: data.phone,
        service: data.service,
        budget: data.budget,
        description: data.description,
      });
    } catch (error) {
      console.error('Failed to store contact inquiry:', error);
      res.status(500).json({
        ok: false,
        saved: false,
        message: 'Could not save your inquiry right now. Please try again shortly.',
      });
      return;
    }

    // Optional outbound notifications (Resend or HTTPS webhook)
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const contactToEmail = process.env.CONTACT_TO_EMAIL?.trim();
    const contactFromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() || 'SRATO me <onboarding@resend.dev>';
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

    let emailDelivered = false;

    if (resendApiKey && contactToEmail) {
      try {
        const emailHtml = `
          <h2>New Project Inquiry (${escapeHtml(referenceId)})</h2>
          <p><strong>Name:</strong> ${escapeHtml(data.fullName)}</p>
          <p><strong>Business:</strong> ${escapeHtml(data.businessName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
          <p><strong>Country:</strong> ${escapeHtml(data.country)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(data.phone || 'Not provided')}</p>
          <p><strong>Service:</strong> ${escapeHtml(data.service)}</p>
          <p><strong>Estimated Budget:</strong> ${escapeHtml(data.budget)}</p>
          <hr />
          <p>${escapeHtml(data.description).replace(/\n/g, '<br />')}</p>
        `;

        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: contactFromEmail,
            to: [contactToEmail],
            reply_to: data.email,
            subject: `[SRATO me Inquiry ${referenceId}] ${data.businessName} — ${data.service}`,
            html: emailHtml,
          }),
        });
        emailDelivered = response.ok;
      } catch {
        emailDelivered = false;
      }
    } else if (webhookUrl && isSafeWebhookUrl(webhookUrl)) {
      try {
        const response = await fetch(webhookUrl, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            referenceId,
            receivedAt: new Date().toISOString(),
            fullName: data.fullName,
            businessName: data.businessName,
            email: data.email,
            country: data.country,
            phone: data.phone,
            service: data.service,
            budget: data.budget,
            description: data.description,
          }),
        });
        emailDelivered = response.ok;
      } catch {
        emailDelivered = false;
      }
    }

    res.status(201).json({
      ok: true,
      saved: true,
      delivered: true,
      emailNotified: emailDelivered,
      referenceId,
      message: emailDelivered
        ? 'Your inquiry has been saved and forwarded to our team. We will respond with next steps shortly.'
        : 'Your inquiry has been saved to our team inbox. We will review your brief and follow up shortly.',
    });
  });

  // Authenticated profile sync
  app.get('/api/admin/me', requireAuth, async (req: AuthRequest, res) => {
    try {
      const uid = req.user!.uid;
      const email = req.user!.email ?? '';
      const dbUser = await getOrCreateUser(uid, email);
      res.json({
        user: {
          uid: dbUser.uid,
          email: dbUser.email,
          role: dbUser.role,
        },
      });
    } catch (error) {
      console.error('Failed to sync signed-in user:', error);
      res.status(500).json({error: 'Database query failed. Please try again later.'});
    }
  });

  // Protected Admin Inquiry List
  app.get('/api/admin/inquiries', requireAuth, requireAdmin, async (req: AuthRequest, res) => {
    try {
      const rawStatus = typeof req.query.status === 'string' ? req.query.status.trim() : '';
      let filterStatus: InquiryStatus | undefined;
      if (rawStatus && rawStatus !== 'all') {
        const parsedStatus = inquiryStatusSchema.safeParse(rawStatus);
        if (!parsedStatus.success) {
          res.status(400).json({error: 'Invalid inquiry status filter.'});
          return;
        }
        filterStatus = parsedStatus.data;
      }
      const rows = await listInquiries(filterStatus);
      res.json({inquiries: rows});
    } catch (error) {
      console.error('Failed to list inquiries:', error);
      res.status(500).json({error: 'Database query failed. Please try again later.'});
    }
  });

  // Protected Admin Inquiry Update
  app.patch(
    '/api/admin/inquiries/:id',
    requireAuth,
    requireAdmin,
    async (req: AuthRequest, res) => {
      const id = parsePositiveIntId(req.params.id);
      if (!id) {
        res.status(400).json({error: 'Invalid inquiry ID.'});
        return;
      }

      const parsed = updateInquirySchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({error: 'Please provide valid inquiry update fields.'});
        return;
      }

      try {
        const updated = await updateInquiryById(id, {
          status: parsed.data.status,
          notes: parsed.data.notes,
          handledByUserId: req.dbUser!.id,
        });
        if (!updated) {
          res.status(404).json({error: 'Inquiry not found.'});
          return;
        }
        res.json({inquiry: updated});
      } catch (error) {
        console.error('Failed to update inquiry:', error);
        res.status(500).json({error: 'Database query failed. Please try again later.'});
      }
    },
  );

  // Protected Admin Inquiry Delete
  app.delete(
    '/api/admin/inquiries/:id',
    requireAuth,
    requireAdmin,
    async (req: AuthRequest, res) => {
      const id = parsePositiveIntId(req.params.id);
      if (!id) {
        res.status(400).json({error: 'Invalid inquiry ID.'});
        return;
      }

      try {
        const deleted = await deleteInquiryById(id);
        if (!deleted) {
          res.status(404).json({error: 'Inquiry not found.'});
          return;
        }
        res.json({ok: true});
      } catch (error) {
        console.error('Failed to delete inquiry:', error);
        res.status(500).json({error: 'Database query failed. Please try again later.'});
      }
    },
  );

  // Protected Admin Track Record Stats Update
  app.patch('/api/admin/stats', requireAuth, requireAdmin, async (req: AuthRequest, res) => {
    const parsed = updateStatsSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({error: 'Please enter a valid client count and revenue value.'});
      return;
    }

    try {
      const saved = await upsertAgencyStats({
        clientsCount: parsed.data.clientsCount,
        revenueLakhs: parsed.data.revenueLakhs,
      });
      res.json({
        stats: {
          clientsCount: saved.clientsCount,
          revenueLakhs: saved.revenueLakhs,
          updatedAt: saved.updatedAt,
        },
      });
    } catch (error) {
      console.error('Failed to update agency stats:', error);
      res.status(500).json({error: 'Database query failed. Please try again later.'});
    }
  });

  if (!isProd) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SRATO me server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
