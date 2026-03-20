'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getCurrentUser, logoutUser } from '@/lib/auth';
import {
  checkCodeAvailability,
  createShortUrl,
  deleteUserAccount,
  deleteUserUrl,
} from '@/lib/urls';
import { isValidOriginalUrl } from '@/lib/validateUrl';

const CODE_RE = /^[가-힣a-zA-Z0-9_-]+$/;

export type DashboardFormState = { error?: string; success?: string } | null;

export async function dashboardCreateAction(
  _prev: DashboardFormState,
  formData: FormData
): Promise<DashboardFormState> {
  const user = await getCurrentUser();
  if (!user) redirect('/login');

  const originalUrl = String(formData.get('original_url') ?? '').trim();
  const customCode = String(formData.get('custom_code') ?? '').trim();

  if (!customCode) return { error: '단축 코드를 입력해주세요.' };
  if (!CODE_RE.test(customCode)) {
    return { error: '단축 코드는 한글, 영문, 숫자, 밑줄(_), 하이픈(-)만 사용할 수 있습니다.' };
  }
  if (!isValidOriginalUrl(originalUrl)) {
    return { error: '유효한 URL을 입력해주세요.' };
  }

  const codeInfo = await checkCodeAvailability(customCode, user.userId);
  if (codeInfo.exists && !codeInfo.expired && !codeInfo.owned_by_user) {
    return { error: '이미 사용 중인 단축 코드입니다.' };
  }

  const result = await createShortUrl(originalUrl, customCode, '1month', user.userId);
  if (!result.success) {
    return { error: result.error || 'URL 생성 중 오류가 발생했습니다.' };
  }

  revalidatePath('/dashboard');
  return { success: 'URL이 성공적으로 생성되었습니다.' };
}

export async function dashboardDeleteUrlAction(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect('/login');
  const code = String(formData.get('code') ?? '');
  await deleteUserUrl(user.userId, code);
  revalidatePath('/dashboard');
}

export async function dashboardDeleteAccountAction(
  _prev: { error?: string } | null,
  formData: FormData
): Promise<{ error?: string } | null> {
  const confirm = String(formData.get('confirm_delete') ?? '');
  if (confirm !== 'DELETE') {
    return { error: '확인 문구를 정확히 입력해주세요. (DELETE)' };
  }
  const user = await getCurrentUser();
  if (!user) redirect('/login');
  await deleteUserAccount(user.userId);
  await logoutUser();
  redirect('/?message=' + encodeURIComponent('회원탈퇴가 완료되었습니다.'));
}
