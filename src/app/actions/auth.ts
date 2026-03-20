'use server';

import { redirect } from 'next/navigation';
import { loginUser, registerUser } from '@/lib/auth';

export async function loginAction(_prev: { message?: string } | null, formData: FormData) {
  const usernameOrEmail = String(formData.get('usernameOrEmail') ?? '').trim();
  const password = String(formData.get('password') ?? '');

  if (!usernameOrEmail || !password) {
    return { message: '모든 필드를 입력해주세요.' };
  }

  const r = await loginUser(usernameOrEmail, password);
  if (!r.success) {
    return { message: r.message };
  }
  redirect('/');
}

export async function registerAction(_prev: { message?: string } | null, formData: FormData) {
  const username = String(formData.get('username') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');
  const passwordConfirm = String(formData.get('password_confirm') ?? '');

  if (!username || !email || !password || !passwordConfirm) {
    return { message: '모든 필드를 입력해주세요.' };
  }
  if (password !== passwordConfirm) {
    return { message: '비밀번호가 일치하지 않습니다.' };
  }
  if (password.length < 8) {
    return { message: '비밀번호는 최소 8자 이상이어야 합니다.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { message: '유효한 이메일 주소를 입력해주세요.' };
  }
  if (!/^[가-힣a-zA-Z0-9_-]+$/.test(username)) {
    return { message: '닉네임은 한글, 영문, 숫자, 밑줄(_), 하이픈(-)만 사용할 수 있습니다.' };
  }

  const reg = await registerUser(username, email, password);
  if (!reg.success) {
    return { message: reg.message };
  }

  const login = await loginUser(email, password);
  if (!login.success) {
    redirect('/login');
  }
  redirect('/');
}
