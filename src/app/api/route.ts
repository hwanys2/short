import { NextResponse } from 'next/server';
import { checkCodeAvailability, createShortUrl } from '@/lib/urls';
import { isValidOriginalUrl } from '@/lib/validateUrl';
import { baseUrl } from '@/lib/constants';

export const dynamic = 'force-dynamic';

function jsonResponse(status: string, message: string, data: unknown = null, statusCode = 200) {
  const body: Record<string, unknown> = { status, message };
  if (data !== null) body.data = data;
  return NextResponse.json(body, { status: statusCode });
}

function generateRandomCode(length = 6): string {
  const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let out = '';
  for (let i = 0; i < length; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export async function GET() {
  const apiInfo = {
    name: '숏.한국 API',
    version: '1.0',
    description: 'URL 단축 서비스 API',
    endpoints: {
      'POST /': 'URL 단축 요청',
      'GET /': 'API 정보',
    },
    required_params: { original_url: '단축할 원본 URL' },
    optional_params: {
      custom_code: '사용자 지정 단축 코드 (미입력시 자동 생성)',
      expire_duration: '만료 기간 (24h, 48h, 1week, 1month)',
    },
  };
  return jsonResponse('success', 'API 정보', apiInfo);
}

export async function POST(request: Request) {
  const headers = new Headers({
    'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
    Pragma: 'no-cache',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST',
    'Access-Control-Max-Age': '3600',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
  });

  let input: Record<string, unknown> = {};
  const ct = request.headers.get('content-type') || '';
  try {
    if (ct.includes('application/json')) {
      input = (await request.json()) as Record<string, unknown>;
    } else {
      const form = await request.formData();
      for (const [k, v] of form.entries()) {
        input[k] = typeof v === 'string' ? v : '';
      }
    }
  } catch {
    return NextResponse.json(
      { status: 'error', message: '잘못된 요청 본문입니다.' },
      { status: 400, headers }
    );
  }

  const originalUrl = String(input.original_url ?? '').trim();
  let customCode = String(input.custom_code ?? '').trim();
  const expireDuration = String(input.expire_duration ?? '1week');

  if (!originalUrl) {
    return NextResponse.json(
      { status: 'error', message: '원본 URL은 필수 파라미터입니다.' },
      { status: 400, headers }
    );
  }

  const validDurations = ['24h', '48h', '1week', '1month'];
  if (!validDurations.includes(expireDuration)) {
    return NextResponse.json(
      { status: 'error', message: '만료 기간은 24h, 48h, 1week, 1month 중 하나만 선택할 수 있습니다.' },
      { status: 400, headers }
    );
  }

  if (!customCode) {
    let found = false;
    for (let a = 0; a < 5 && !found; a++) {
      customCode = generateRandomCode(6);
      const info = await checkCodeAvailability(customCode, null);
      if (!info.exists || info.expired) found = true;
    }
    if (!found) {
      return NextResponse.json(
        { status: 'error', message: '사용 가능한 단축 코드를 생성할 수 없습니다. 나중에 다시 시도해주세요.' },
        { status: 500, headers }
      );
    }
  } else {
    if (!/^[가-힣a-zA-Z0-9_-]+$/.test(customCode)) {
      return NextResponse.json(
        { status: 'error', message: '단축 코드는 한글, 영문, 숫자, 밑줄(_), 하이픈(-)만 사용할 수 있습니다.' },
        { status: 400, headers }
      );
    }
    const codeInfo = await checkCodeAvailability(customCode, null);
    if (codeInfo.exists && !codeInfo.expired) {
      const expireDate = codeInfo.expiration_date
        ? new Date(codeInfo.expiration_date).toLocaleDateString('ko-KR')
        : '';
      return NextResponse.json(
        { status: 'error', message: `이미 사용 중인 단축 코드입니다. ${expireDate} 이후에 사용 가능합니다.` },
        { status: 409, headers }
      );
    }
  }

  if (!isValidOriginalUrl(originalUrl)) {
    return NextResponse.json(
      { status: 'error', message: '유효한 URL을 입력해주세요.' },
      { status: 400, headers }
    );
  }

  try {
    const result = await createShortUrl(originalUrl, customCode, expireDuration, null);
    if (!result.success) {
      return NextResponse.json(
        { status: 'error', message: result.error || 'URL 단축 중 오류가 발생했습니다.' },
        { status: 500, headers }
      );
    }

    const exp = new Date();
    switch (expireDuration) {
      case '24h':
        exp.setTime(exp.getTime() + 24 * 60 * 60 * 1000);
        break;
      case '48h':
        exp.setTime(exp.getTime() + 48 * 60 * 60 * 1000);
        break;
      case '1month':
        exp.setMonth(exp.getMonth() + 1);
        break;
      default:
        exp.setDate(exp.getDate() + 7);
    }

    const data = {
      short_url: `${baseUrl()}/${result.code}`,
      original_url: originalUrl,
      code: result.code,
      expiration_date: exp.toISOString().slice(0, 19).replace('T', ' '),
    };

    return NextResponse.json(
      { status: 'success', message: 'URL이 성공적으로 단축되었습니다.', data },
      { status: 201, headers }
    );
  } catch {
    return NextResponse.json(
      { status: 'error', message: 'URL 단축 중 서버 오류가 발생했습니다.' },
      { status: 500, headers }
    );
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST',
      'Access-Control-Max-Age': '3600',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
    },
  });
}
