import {NextResponse} from 'next/server';
import {verifyBearerRequest} from '../../../../lib/auth-server.ts';
import {getOrCreateUser} from '../../../../db/queries.ts';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const decoded = await verifyBearerRequest(req);
  if (!decoded) {
    return NextResponse.json({error: 'Unauthorized: Missing or invalid token'}, {status: 401});
  }
  try {
    const dbUser = await getOrCreateUser(decoded.uid, decoded.email ?? '');
    return NextResponse.json({
      user: {
        uid: dbUser.uid,
        email: dbUser.email,
        role: dbUser.role,
      },
    });
  } catch (error) {
    console.error('Failed to sync signed-in user:', error);
    return NextResponse.json(
      {error: 'Database query failed. Please try again later.'},
      {status: 500},
    );
  }
}
