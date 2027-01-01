import type {NextFunction, Request, Response} from 'express';
import type {DecodedIdToken} from 'firebase-admin/auth';
import {adminAuth} from '../lib/firebase-admin.ts';
import {getOrCreateUser} from '../db/queries.ts';
import type {UserRow} from '../db/schema.ts';

export interface AuthRequest extends Request {
  user?: DecodedIdToken;
  dbUser?: UserRow;
}

export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({error: 'Unauthorized: Missing token'});
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    res.status(401).json({error: 'Unauthorized: Empty token'});
    return;
  }

  try {
    req.user = await adminAuth.verifyIdToken(token);
    next();
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    res.status(401).json({error: 'Unauthorized: Invalid token'});
  }
};

export const requireAdmin = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  if (!req.user) {
    res.status(401).json({error: 'Unauthorized'});
    return;
  }
  try {
    const email = req.user.email ?? '';
    const dbUser = await getOrCreateUser(req.user.uid, email);
    req.dbUser = dbUser;
    if (dbUser.role !== 'admin') {
      res.status(403).json({error: 'Forbidden: Admin access required'});
      return;
    }
    next();
  } catch (error) {
    console.error('Admin verification failed:', error);
    res.status(500).json({error: 'Database query failed. Please try again later.'});
  }
};
