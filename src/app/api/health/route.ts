import {NextResponse} from 'next/server';

export const runtime = 'nodejs';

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

export async function GET() {
  const hasResend = Boolean(process.env['RESEND_API_KEY'] && process.env['CONTACT_TO_EMAIL']);
  const hasWebhook = Boolean(
    process.env['CONTACT_WEBHOOK_URL'] && isSafeWebhookUrl(process.env['CONTACT_WEBHOOK_URL']),
  );
  return NextResponse.json({
    ok: true,
    contactDeliveryConfigured: hasResend || hasWebhook,
  });
}
