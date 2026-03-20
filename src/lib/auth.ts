import bcrypt from 'bcryptjs';
import { query } from '@/lib/db';
import { getSession } from '@/lib/session';

export async function loginUser(usernameOrEmail: string, password: string) {
  const { rows } = await query<{
    id: number;
    username: string;
    email: string;
    password_hash: string;
  }>(`SELECT id, username, email, password_hash FROM users WHERE username = $1 OR email = $2`, [
    usernameOrEmail,
    usernameOrEmail,
  ]);

  const user = rows[0];
  if (!user) {
    return { success: false as const, message: '사용자를 찾을 수 없습니다.' };
  }

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) {
    return { success: false as const, message: '비밀번호가 일치하지 않습니다.' };
  }

  await query(`UPDATE users SET last_login = NOW() WHERE id = $1`, [user.id]);

  const session = await getSession();
  session.user = { userId: user.id, username: user.username, email: user.email };
  await session.save();

  return { success: true as const };
}

export async function registerUser(username: string, email: string, password: string) {
  const dup = await query<{ id: number }>(
    `SELECT id FROM users WHERE username = $1 OR email = $2`,
    [username, email]
  );
  if (dup.rows.length > 0) {
    const u = await query(`SELECT id FROM users WHERE username = $1`, [username]);
    if (u.rows.length > 0) {
      return { success: false as const, message: '이미 사용 중인 닉네임입니다.' };
    }
    return { success: false as const, message: '이미 사용 중인 이메일입니다.' };
  }

  const password_hash = await bcrypt.hash(password, 10);
  try {
    await query(`INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3)`, [
      username,
      email,
      password_hash,
    ]);
    return { success: true as const };
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    return { success: false as const, message: '회원가입 중 오류가 발생했습니다: ' + msg };
  }
}

export async function logoutUser() {
  const session = await getSession();
  session.destroy();
  await session.save();
}

export async function getCurrentUser() {
  const session = await getSession();
  if (!session.user) return null;
  return session.user;
}
