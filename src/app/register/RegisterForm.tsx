'use client';

import { useActionState } from 'react';
import { registerAction } from '@/app/actions/auth';

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(registerAction, null);

  return (
    <div className="card shadow border-0 rounded-4 overflow-hidden">
      <div className="card-header text-white text-center py-3" style={{ background: 'var(--primary)' }}>
        <h2 className="h5 mb-0">회원가입</h2>
      </div>
      <div className="card-body p-4">
        {state?.message && <div className="alert alert-danger">{state.message}</div>}
        <form action={formAction}>
          <input type="hidden" name="register" value="1" />
          <div className="mb-3">
            <label className="form-label">닉네임</label>
            <input type="text" name="username" className="form-control" required />
          </div>
          <div className="mb-3">
            <label className="form-label">이메일</label>
            <input type="email" name="email" className="form-control" required autoComplete="email" />
          </div>
          <div className="mb-3">
            <label className="form-label">비밀번호 (8자 이상)</label>
            <input
              type="password"
              name="password"
              className="form-control"
              required
              minLength={8}
              autoComplete="new-password"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">비밀번호 확인</label>
            <input
              type="password"
              name="password_confirm"
              className="form-control"
              required
              minLength={8}
              autoComplete="new-password"
            />
          </div>
          <button type="submit" className="btn btn-primary w-100 rounded-pill" disabled={pending}>
            {pending ? '…' : '가입하기'}
          </button>
        </form>
      </div>
    </div>
  );
}
