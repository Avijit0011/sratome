import {NextResponse} from 'next/server';
import {z} from 'zod';
import {requireAdminRequest} from '../../../../lib/auth-server.ts';
import {INQUIRY_STATUSES, listInquiries, type InquiryStatus} from '../../../../db/queries.ts';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const inquiryStatusSchema = z.enum(INQUIRY_STATUSES);

export async function GET(req: Request) {
  const authResult = await requireAdminRequest(req);
  if (authResult.errorResponse || !authResult.dbUser) {
    return authResult.errorResponse ?? NextResponse.json({error: 'Unauthorized'}, {status: 401});
  }

  try {
    const url = new URL(req.url);
    const rawStatus = url.searchParams.get('status')?.trim() || '';
    let filterStatus: InquiryStatus | undefined;

    if (rawStatus && rawStatus !== 'all') {
      const parsedStatus = inquiryStatusSchema.safeParse(rawStatus);
      if (!parsedStatus.success) {
        return NextResponse.json({error: 'Invalid inquiry status filter.'}, {status: 400});
      }
      filterStatus = parsedStatus.data;
    }

    const rows = await listInquiries(filterStatus);
    return NextResponse.json({inquiries: rows});
  } catch (error) {
    console.error('Failed to list inquiries:', error);
    return NextResponse.json(
      {error: 'Database query failed. Please try again later.'},
      {status: 500},
    );
  }
}
