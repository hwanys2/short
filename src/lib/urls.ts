import { query, withTransaction } from '@/lib/db';

export type CodeAvailability = {
  exists: boolean;
  expired: boolean;
  expiration_date: string | null;
  owned_by_user: boolean;
};

export async function checkCodeAvailability(
  code: string,
  userId: number | null
): Promise<CodeAvailability> {
  const result: CodeAvailability = {
    exists: false,
    expired: false,
    expiration_date: null,
    owned_by_user: false,
  };

  if (userId === null) {
    const { rows } = await query<{ expiration_date: string; user_id: number | null }>(
      `SELECT expiration_date, user_id FROM urls WHERE code = $1 AND user_id IS NULL`,
      [code]
    );
    const row = rows[0];
    if (row) {
      result.exists = true;
      result.expiration_date = row.expiration_date;
      if (row.expiration_date && new Date(row.expiration_date) < new Date()) {
        result.expired = true;
      }
    }
  } else {
    const { rows } = await query<{ expiration_date: string; user_id: number | null }>(
      `SELECT expiration_date, user_id FROM urls WHERE code = $1 AND user_id = $2`,
      [code, userId]
    );
    const row = rows[0];
    if (row) {
      result.exists = true;
      result.expiration_date = row.expiration_date;
      if (row.expiration_date && new Date(row.expiration_date) < new Date()) {
        result.expired = true;
      }
      if (row.user_id === userId) {
        result.owned_by_user = true;
      }
    }
  }

  return result;
}

export async function cleanExpiredUrls(): Promise<number> {
  const { rowCount } = await query(`DELETE FROM urls WHERE expiration_date < NOW()`);
  return rowCount;
}

export type ResolveResult = { id: number; original_url: string } | null;

/** Guest short link — matches PHP getOriginalUrl(username null) */
export async function resolveGuestCode(code: string): Promise<ResolveResult> {
  await cleanExpiredUrls().catch(() => {});
  const { rows } = await query<{ id: number; original_url: string }>(
    `SELECT id, original_url FROM urls WHERE code = $1 AND (expiration_date > NOW() OR expiration_date IS NULL)
     ORDER BY id DESC LIMIT 1`,
    [code]
  );
  return rows[0] ?? null;
}

/** Member short link */
export async function resolveMemberCode(username: string, code: string): Promise<ResolveResult> {
  await cleanExpiredUrls().catch(() => {});
  const { rows } = await query<{ id: number; original_url: string }>(
    `SELECT u.id, u.original_url
     FROM urls u
     JOIN users usr ON u.user_id = usr.id
     WHERE u.code = $1 AND usr.username = $2`,
    [code, username]
  );
  return rows[0] ?? null;
}

export async function incrementVisitsById(id: number): Promise<void> {
  await query(
    `UPDATE urls SET visits = COALESCE(visits, 0) + 1, last_visit = NOW() WHERE id = $1`,
    [id]
  );
}

export function expirationForGuest(duration: string): Date {
  const d = new Date();
  switch (duration) {
    case '24h':
      d.setTime(d.getTime() + 24 * 60 * 60 * 1000);
      return d;
    case '48h':
      d.setTime(d.getTime() + 48 * 60 * 60 * 1000);
      return d;
    case '1month':
      d.setMonth(d.getMonth() + 1);
      return d;
    case '1week':
    default:
      d.setDate(d.getDate() + 7);
      return d;
  }
}

export async function createShortUrl(
  originalUrl: string,
  customCode: string,
  expireDuration: string,
  userId: number | null
): Promise<{ success: true; code: string } | { success: false; error: string }> {
  const codeInfo = await checkCodeAvailability(customCode, userId);

  if (codeInfo.exists && !codeInfo.expired) {
    return { success: false, error: '이미 사용 중인 단축 코드입니다.' };
  }

  if (codeInfo.exists && codeInfo.expired) {
    if (userId === null) {
      await query(`DELETE FROM urls WHERE code = $1 AND user_id IS NULL`, [customCode]);
    } else {
      await query(`DELETE FROM urls WHERE code = $1 AND user_id = $2`, [customCode, userId]);
    }
  }

  let expirationDate: Date;
  if (userId === null) {
    expirationDate = expirationForGuest(expireDuration);
  } else {
    expirationDate = new Date(Date.now() + 100 * 365.25 * 24 * 60 * 60 * 1000);
  }

  try {
    await query(
      `INSERT INTO urls (original_url, code, created_at, expiration_date, user_id)
       VALUES ($1, $2, NOW(), $3, $4)`,
      [originalUrl, customCode, expirationDate.toISOString(), userId]
    );
    return { success: true, code: customCode };
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    return { success: false, error: msg };
  }
}

export async function getRecentUrls(limit: number) {
  await cleanExpiredUrls().catch(() => {});
  const { rows } = await query(
    `SELECT code, original_url, created_at, expiration_date, visits
     FROM urls WHERE expiration_date > NOW()
     ORDER BY created_at DESC LIMIT $1`,
    [limit]
  );
  return rows;
}

export async function getUrlStats() {
  const { rows: t } = await query<{ total: string }>(`SELECT COUNT(*)::text AS total FROM urls`);
  const { rows: td } = await query<{ today: string }>(
    `SELECT COUNT(*)::text AS today FROM urls
     WHERE (created_at AT TIME ZONE 'Asia/Seoul')::date = (NOW() AT TIME ZONE 'Asia/Seoul')::date`
  );
  const now = new Date().toISOString();
  const { rows: ex } = await query<{ expired: string }>(
    `SELECT COUNT(*)::text AS expired FROM urls WHERE expiration_date < $1::timestamptz`,
    [now]
  );
  const { rows: mx } = await query<{ max_id: string }>(`SELECT COALESCE(MAX(id), 0)::text AS max_id FROM urls`);
  const total = parseInt(t[0]?.total ?? '0', 10);
  const maxId = parseInt(mx[0]?.max_id ?? '0', 10);
  return {
    total,
    today: parseInt(td[0]?.today ?? '0', 10),
    expired: parseInt(ex[0]?.expired ?? '0', 10),
    total_created: maxId,
    total_deleted: maxId - total,
  };
}

export type UserUrlRow = {
  code: string;
  original_url: string;
  created_at: string;
  visits: number;
  last_visit: string | null;
};

export async function getUserUrls(userId: number, limit: number, offset: number): Promise<UserUrlRow[]> {
  const { rows } = await query<UserUrlRow>(
    `SELECT code, original_url, created_at, visits, last_visit
     FROM urls WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3`,
    [userId, limit, offset]
  );
  return rows;
}

export async function getUserUrlsCount(userId: number): Promise<number> {
  const { rows } = await query<{ c: string }>(
    `SELECT COUNT(*)::text AS c FROM urls WHERE user_id = $1`,
    [userId]
  );
  return parseInt(rows[0]?.c ?? '0', 10);
}

export async function deleteUserUrl(userId: number, code: string): Promise<boolean> {
  const { rowCount } = await query(`DELETE FROM urls WHERE code = $1 AND user_id = $2`, [code, userId]);
  return rowCount > 0;
}

export async function deleteUserAccount(userId: number): Promise<void> {
  await withTransaction(async (c) => {
    await c.query(`DELETE FROM urls WHERE user_id = $1`, [userId]);
    const r = await c.query(`DELETE FROM users WHERE id = $1`, [userId]);
    if (r.rowCount === 0) throw new Error('사용자를 찾을 수 없습니다.');
  });
}
