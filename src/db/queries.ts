import {desc, eq} from 'drizzle-orm';
import {db} from './index.ts';
import {agencyStats, inquiries, users, type InquiryRow, type UserRow} from './schema.ts';

export const INQUIRY_STATUSES = ['new', 'in_review', 'contacted', 'won', 'archived'] as const;
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

const DEFAULT_ADMIN_EMAIL = 'monojiitnanddy@gmail.com';

export function isAdminEmail(email: string): boolean {
  const configured = process.env['ADMIN_EMAIL']?.trim().toLowerCase();
  const normalized = email.trim().toLowerCase();
  if (!normalized) return false;
  if (configured) {
    return normalized === configured;
  }
  return normalized === DEFAULT_ADMIN_EMAIL;
}

export async function getOrCreateUser(uid: string, email: string): Promise<UserRow> {
  try {
    const resolvedRole = isAdminEmail(email) ? 'admin' : 'member';
    const result = await db
      .insert(users)
      .values({uid, email, role: resolvedRole})
      .onConflictDoUpdate({
        target: users.uid,
        set: {email},
      })
      .returning();

    const row = result[0];
    if (!row) {
      throw new Error('Failed to load user record.');
    }

    // Ensure configured admin email is always granted admin role on login
    if (isAdminEmail(email) && row.role !== 'admin') {
      const updated = await db
        .update(users)
        .set({role: 'admin'})
        .where(eq(users.id, row.id))
        .returning();
      return updated[0] ?? row;
    }

    return row;
  } catch (error) {
    console.error('Database user upsert failed:', error);
    throw new Error('Database query failed. Please try again later.', {cause: error});
  }
}

export interface CreateInquiryInput {
  referenceId: string;
  fullName: string;
  businessName: string;
  email: string;
  country: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
}

export async function createInquiry(input: CreateInquiryInput): Promise<InquiryRow> {
  try {
    const [created] = await db
      .insert(inquiries)
      .values({
        referenceId: input.referenceId,
        fullName: input.fullName,
        businessName: input.businessName,
        email: input.email,
        country: input.country,
        phone: input.phone,
        service: input.service,
        budget: input.budget,
        description: input.description,
        status: 'new',
        notes: '',
      })
      .returning();

    if (!created) {
      throw new Error('Failed to save inquiry.');
    }
    return created;
  } catch (error) {
    console.error('Database inquiry insert failed:', error);
    throw new Error('Could not save your inquiry right now. Please try again later.', {
      cause: error,
    });
  }
}

export async function listInquiries(status?: InquiryStatus): Promise<InquiryRow[]> {
  try {
    if (status) {
      return await db
        .select()
        .from(inquiries)
        .where(eq(inquiries.status, status))
        .orderBy(desc(inquiries.createdAt));
    }
    return await db.select().from(inquiries).orderBy(desc(inquiries.createdAt));
  } catch (error) {
    console.error('Database inquiry list failed:', error);
    throw new Error('Database query failed. Please try again later.', {cause: error});
  }
}

export async function updateInquiryById(
  id: number,
  updates: {status?: InquiryStatus; notes?: string; handledByUserId: number},
): Promise<InquiryRow | null> {
  try {
    const patch: Partial<typeof inquiries.$inferInsert> = {
      handledByUserId: updates.handledByUserId,
      updatedAt: new Date(),
    };
    if (updates.status !== undefined) {
      patch.status = updates.status;
    }
    if (updates.notes !== undefined) {
      patch.notes = updates.notes;
    }

    const [updated] = await db
      .update(inquiries)
      .set(patch)
      .where(eq(inquiries.id, id))
      .returning();

    return updated ?? null;
  } catch (error) {
    console.error('Database inquiry update failed:', error);
    throw new Error('Database query failed. Please try again later.', {cause: error});
  }
}

export async function deleteInquiryById(id: number): Promise<boolean> {
  try {
    const deleted = await db
      .delete(inquiries)
      .where(eq(inquiries.id, id))
      .returning({id: inquiries.id});
    return deleted.length > 0;
  } catch (error) {
    console.error('Database inquiry delete failed:', error);
    throw new Error('Database query failed. Please try again later.', {cause: error});
  }
}

export const DEFAULT_AGENCY_STATS = {
  clientsCount: 12,
  revenueLakhs: '2.5',
};

export async function getAgencyStats(): Promise<{
  clientsCount: number;
  revenueLakhs: string;
  updatedAt: Date | null;
}> {
  try {
    const rows = await db.select().from(agencyStats).where(eq(agencyStats.id, 1)).limit(1);
    const row = rows[0];
    if (!row) {
      return {
        clientsCount: DEFAULT_AGENCY_STATS.clientsCount,
        revenueLakhs: DEFAULT_AGENCY_STATS.revenueLakhs,
        updatedAt: null,
      };
    }
    return {
      clientsCount: row.clientsCount,
      revenueLakhs: row.revenueLakhs,
      updatedAt: row.updatedAt,
    };
  } catch (error) {
    console.error('Database agency stats read failed:', error);
    throw new Error('Database query failed. Please try again later.', {cause: error});
  }
}

export async function upsertAgencyStats(input: {
  clientsCount: number;
  revenueLakhs: string;
}): Promise<{clientsCount: number; revenueLakhs: string; updatedAt: Date}> {
  try {
    const [saved] = await db
      .insert(agencyStats)
      .values({
        id: 1,
        clientsCount: input.clientsCount,
        revenueLakhs: input.revenueLakhs,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: agencyStats.id,
        set: {
          clientsCount: input.clientsCount,
          revenueLakhs: input.revenueLakhs,
          updatedAt: new Date(),
        },
      })
      .returning();

    if (!saved) {
      throw new Error('Failed to save agency stats.');
    }

    return {
      clientsCount: saved.clientsCount,
      revenueLakhs: saved.revenueLakhs,
      updatedAt: saved.updatedAt,
    };
  } catch (error) {
    console.error('Database agency stats upsert failed:', error);
    throw new Error('Database query failed. Please try again later.', {cause: error});
  }
}
