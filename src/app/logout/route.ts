import { redirect } from 'next/navigation';
import { logoutUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  await logoutUser();
  redirect('/');
}
