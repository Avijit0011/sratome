import {NextResponse} from 'next/server';
import type {DecodedIdToken} from 'firebase-admin/auth';
import {adminAuth} from './firebase-admin.ts';
import {getOrCreateUser} from '../db/queries.ts';
import type {UserRow} from '../db/schema.ts';

export async function verifyBearerRequest(req: Request): Promise<DecodedIdToken | null> {
  const authHeader = req.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    return null;
  }
  try {
    return await adminAuth.verifyIdToken(token);
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    return null;
  }
}

export async function requireAdminRequest(
  req: Request,
): Promise<{
  decoded: DecodedIdToken | null;
  dbUser: UserRow | null;
  errorResponse: NextResponse | null;
}> {
  const decoded = await verifyBearerRequest(req);
  if (!decoded) {
    return {
      decoded: null,
      dbUser: null,
      errorResponse: NextResponse.json(
        {error: 'Unauthorized: Missing or invalid token'},
        {status: 401},
      ),
    };
  }
  try {
    const dbUser = await getOrCreateUser(decoded.uid, decoded.email ?? '');
    if (dbUser.role !== 'admin') {
      return {
        decoded: null,
        dbUser: null,
        errorResponse: NextResponse.json(
          {error: 'Forbidden: Admin access required'},
          {status: 403},
        ),
      };
    }
    return {decoded, dbUser, errorResponse: null};
  } catch (error) {
    console.error('Admin verification failed:', error);
    return {
      decoded: null,
      dbUser: null,
      errorResponse: NextResponse.json(
        {error: 'Database query failed. Please try again later.'},
        {status: 500},
      ),
    };
  }
}
