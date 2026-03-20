import { notFound } from 'next/navigation';
import { NextResponse } from 'next/server';
import { RESERVED_SEGMENTS } from '@/lib/constants';
import { incrementVisitsById, resolveMemberCode } from '@/lib/urls';

export const dynamic = 'force-dynamic';

export async function GET(
  _request: Request,
  context: { params: Promise<{ username: string; code: string }> }
) {
  const { username, code } = await context.params;

  if (RESERVED_SEGMENTS.has(username)) {
    notFound();
  }

  const row = await resolveMemberCode(username, code);
  if (!row?.original_url) {
    notFound();
  }

  await incrementVisitsById(row.id).catch(() => {});

  return NextResponse.redirect(row.original_url, 302);
}
