import {NextResponse} from 'next/server';
import {z} from 'zod';
import {requireAdminRequest} from '../../../../lib/auth-server.ts';
import {upsertAgencyStats} from '../../../../db/queries.ts';

export const runtime = 'nodejs';

const updateStatsSchema = z.object({
  clientsCount: z.number().int().min(0).max(1000000),
  revenueLakhs: z
    .string()
    .trim()
    .regex(/^\d+(\.\d{1,2})?$/, 'Enter a valid number (for example 2.5 or 12).')
    .max(16),
});

export async function PATCH(req: Request) {
  const authResult = await requireAdminRequest(req);
  if (authResult.errorResponse || !authResult.dbUser) {
    return authResult.errorResponse ?? NextResponse.json({error: 'Unauthorized'}, {status: 401});
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({error: 'Invalid JSON request body.'}, {status: 400});
  }

  const parsed = updateStatsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {error: 'Please enter a valid client count and revenue value.'},
      {status: 400},
    );
  }

  try {
    const saved = await upsertAgencyStats({
      clientsCount: parsed.data.clientsCount,
      revenueLakhs: parsed.data.revenueLakhs,
    });
    return NextResponse.json({
      stats: {
        clientsCount: saved.clientsCount,
        revenueLakhs: saved.revenueLakhs,
        updatedAt: saved.updatedAt,
      },
    });
  } catch (error) {
    console.error('Failed to update agency stats:', error);
    return NextResponse.json(
      {error: 'Database query failed. Please try again later.'},
      {status: 500},
    );
  }
}
