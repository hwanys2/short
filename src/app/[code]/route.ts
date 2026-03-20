import { notFound } from 'next/navigation';
import { NextResponse } from 'next/server';
import { RESERVED_SEGMENTS } from '@/lib/constants';
import { incrementVisitsById, resolveGuestCode } from '@/lib/urls';

export const dynamic = 'force-dynamic';

export async function GET(_request: Request, context: { params: Promise<{ code: string }> }) {
  const { code } = await context.params;
  if (RESERVED_SEGMENTS.has(code)) {
    notFound();
  }

  const row = await resolveGuestCode(code);
  if (!row?.original_url) {
    notFound();
  }

  await incrementVisitsById(row.id).catch(() => {});

  return NextResponse.redirect(row.original_url, 302);
}
