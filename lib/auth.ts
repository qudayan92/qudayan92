import { getIronSession, type SessionOptions } from 'iron-session';
import { cookies } from 'next/headers';
import bcrypt from 'bcryptjs';

export interface SessionData {
  userId?: string;
  email?: string;
  role?: 'ADMIN' | 'EDITOR';
}

export const sessionOptions: SessionOptions = {
  password:
    process.env.SESSION_PASSWORD ||
    'change-this-min-32-character-secret-key-for-dev',
  cookieName: 'portfolio_session',
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
  },
};

export async function getSession() {
  return getIronSession<SessionData>(await cookies(), sessionOptions);
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(
  password: string,
  hash: string,
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function requireAdmin() {
  const session = await getSession();
  if (
    !session.userId ||
    (session.role !== 'ADMIN' && session.role !== 'EDITOR')
  ) {
    throw new Error('Unauthorized');
  }
  return session;
}
