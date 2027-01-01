import {NextResponse} from 'next/server';
import {z} from 'zod';
import {requireAdminRequest} from '../../../../../lib/auth-server.ts';
import {
  deleteInquiryById,
  INQUIRY_STATUSES,
  updateInquiryById,
} from '../../../../../db/queries.ts';

export const runtime = 'nodejs';

const updateInquirySchema = z
  .object({
    status: z.enum(INQUIRY_STATUSES).optional(),
    notes: z.string().trim().max(2000).optional(),
  })
  .refine((v) => v.status !== undefined || v.notes !== undefined, {
    message: 'Provide at least one field to update.',
  });

function parsePositiveIntId(raw: string): number | null {
  if (!/^\d+$/.test(raw)) return null;
  const num = Number(raw);
  if (!Number.isSafeInteger(num) || num <= 0) return null;
  return num;
}

export async function PATCH(
  req: Request,
  context: {params: Promise<{id: string}>},
) {
  const authResult = await requireAdminRequest(req);
  if (authResult.errorResponse || !authResult.dbUser) {
    return authResult.errorResponse ?? NextResponse.json({error: 'Unauthorized'}, {status: 401});
  }

  const {id: rawId} = await context.params;
  const id = parsePositiveIntId(rawId);
  if (!id) {
    return NextResponse.json({error: 'Invalid inquiry ID.'}, {status: 400});
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({error: 'Invalid JSON request body.'}, {status: 400});
  }

  const parsed = updateInquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {error: 'Please provide valid inquiry update fields.'},
      {status: 400},
    );
  }

  try {
    const updated = await updateInquiryById(id, {
      status: parsed.data.status,
      notes: parsed.data.notes,
      handledByUserId: authResult.dbUser.id,
    });
    if (!updated) {
      return NextResponse.json({error: 'Inquiry not found.'}, {status: 404});
    }
    return NextResponse.json({inquiry: updated});
  } catch (error) {
    console.error('Failed to update inquiry:', error);
    return NextResponse.json(
      {error: 'Database query failed. Please try again later.'},
      {status: 500},
    );
  }
}

export async function DELETE(
  req: Request,
  context: {params: Promise<{id: string}>},
) {
  const authResult = await requireAdminRequest(req);
  if (authResult.errorResponse || !authResult.dbUser) {
    return authResult.errorResponse ?? NextResponse.json({error: 'Unauthorized'}, {status: 401});
  }

  const {id: rawId} = await context.params;
  const id = parsePositiveIntId(rawId);
  if (!id) {
    return NextResponse.json({error: 'Invalid inquiry ID.'}, {status: 400});
  }

  try {
    const deleted = await deleteInquiryById(id);
    if (!deleted) {
      return NextResponse.json({error: 'Inquiry not found.'}, {status: 404});
    }
    return NextResponse.json({ok: true});
  } catch (error) {
    console.error('Failed to delete inquiry:', error);
    return NextResponse.json(
      {error: 'Database query failed. Please try again later.'},
      {status: 500},
    );
  }
}
