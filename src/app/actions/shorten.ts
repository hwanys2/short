'use server';

import { baseUrl } from '@/lib/constants';
import { getCurrentUser } from '@/lib/auth';
import { checkCodeAvailability, createShortUrl } from '@/lib/urls';
import { isValidOriginalUrl } from '@/lib/validateUrl';

const CODE_RE = /^[가-힣a-zA-Z0-9_-]+$/;

export type ShortenResult =
  | { ok: true; shortUrl: string; expirationText: string }
  | { ok: false; message: string; variant?: 'danger' | 'warning' };

function formatExpireKorean(iso: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  return `${d.getFullYear()}년 ${String(d.getMonth() + 1).padStart(2, '0')}월 ${String(d.getDate()).padStart(2, '0')}일`;
}

export async function shortenAction(_prev: ShortenResult | null, formData: FormData): Promise<ShortenResult> {
  const originalUrl = String(formData.get('original_url') ?? '').trim();
  const customCode = String(formData.get('custom_code') ?? '').trim();
  const expireDuration = String(formData.get('expire_duration') ?? '1week');

  const user = await getCurrentUser();
  const userId = user?.userId ?? null;

  if (!customCode) {
    return { ok: false, message: '단축 코드를 입력해주세요.' };
  }
  if (!CODE_RE.test(customCode)) {
    return {
      ok: false,
      message: '단축 코드는 한글, 영문, 숫자, 밑줄(_), 하이픈(-)만 사용할 수 있습니다.',
    };
  }

  if (!isValidOriginalUrl(originalUrl)) {
    return { ok: false, message: '유효한 URL을 입력해주세요.' };
  }

  const codeInfo = await checkCodeAvailability(customCode, userId);
  if (codeInfo.exists && !codeInfo.expired && !codeInfo.owned_by_user) {
    const expireDate = formatExpireKorean(codeInfo.expiration_date);
    return {
      ok: false,
      variant: 'warning',
      message: `이미 사용 중인 단축 코드입니다. ${expireDate} 이후에 사용 가능합니다.`,
    };
  }

  const result = await createShortUrl(originalUrl, customCode, expireDuration, userId);
  if (!result.success) {
    return { ok: false, message: result.error || 'URL 단축 중 오류가 발생했습니다.' };
  }

  const shortUrl = userId
    ? `${baseUrl()}/${user?.username}/${result.code}`
    : `${baseUrl()}/${result.code}`;

  let expirationText = '';
  if (userId) {
    expirationText = '영구적으로 사용 가능';
  } else {
    switch (expireDuration) {
      case '24h':
        expirationText = '24시간';
        break;
      case '48h':
        expirationText = '48시간';
        break;
      case '1month':
        expirationText = '1개월';
        break;
      case '1week':
      default:
        expirationText = '1주일';
        break;
    }
  }

  return { ok: true, shortUrl, expirationText };
}
