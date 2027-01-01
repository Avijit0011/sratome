import {NextResponse} from 'next/server';
import {getAgencyStats} from '../../../db/queries.ts';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const stats = await getAgencyStats();
    return NextResponse.json({
      clientsCount: stats.clientsCount,
      revenueLakhs: stats.revenueLakhs,
    });
  } catch (error) {
    console.error('Failed to read agency stats:', error);
    return NextResponse.json({error: 'Unable to load agency stats right now.'}, {status: 500});
  }
}
