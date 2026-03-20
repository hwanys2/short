'use client';

import { useActionState } from 'react';
import { loginAction } from '@/app/actions/auth';

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, null);

  return (
    <div className="card shadow border-0 rounded-4 overflow-hidden">
      <div className="card-header text-white text-center py-3" style={{ background: 'var(--primary)' }}>
        <h2 className="h5 mb-0">
          <i className="fas fa-sign-in-alt me-2" />
          로그인
        </h2>
      </div>
      <div className="card-body p-4">
        {state?.message && <div className="alert alert-danger">{state.message}</div>}
        <form action={formAction}>
          <input type="hidden" name="login" value="1" />
          <div className="mb-3">
            <label className="form-label">아이디 또는 이메일</label>
            <input
              type="text"
              name="usernameOrEmail"
              className="form-control"
              required
              autoComplete="username"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">비밀번호</label>
            <input
              type="password"
              name="password"
              className="form-control"
              required
              autoComplete="current-password"
            />
          </div>
          <button type="submit" className="btn btn-primary w-100 rounded-pill" disabled={pending}>
            {pending ? '…' : '로그인'}
          </button>
        </form>
      </div>
    </div>
  );
}
