import { getIronSession, type SessionOptions } from 'iron-session';
import { cookies } from 'next/headers';

export type SessionUser = {
  userId: number;
  username: string;
  email: string;
};

export type SessionData = {
  user?: SessionUser;
};

function sessionPassword(): string {
  const s = process.env.SESSION_SECRET;
  if (s && s.length >= 32) return s;
  if (process.env.NODE_ENV === 'production') {
    throw new Error('SESSION_SECRET must be set and at least 32 characters');
  }
  return '01234567890123456789012345678901';
}

function options(): SessionOptions {
  return {
    password: sessionPassword(),
    cookieName: 'short_kr_session',
    cookieOptions: {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 14,
      path: '/',
    },
  };
}

export async function getSession() {
  return getIronSession<SessionData>(await cookies(), options());
}
