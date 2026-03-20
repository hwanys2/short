'use client';

import { useActionState } from 'react';
import { dashboardDeleteAccountAction } from './actions';

export function DashboardDeleteAccount() {
  const [state, formAction, pending] = useActionState(dashboardDeleteAccountAction, null);

  return (
    <div className="card border-danger mb-5">
      <div className="card-body">
        <h2 className="h6 text-danger">회원 탈퇴</h2>
        <p className="small text-muted">
          탈퇴 시 모든 단축 URL이 삭제됩니다. 아래에 <strong>DELETE</strong>를 입력하세요.
        </p>
        {state?.error && <div className="alert alert-danger py-2">{state.error}</div>}
        <form action={formAction}>
          <input
            type="text"
            name="confirm_delete"
            className="form-control mb-2"
            placeholder="DELETE"
            autoComplete="off"
            required
          />
          <button type="submit" className="btn btn-danger btn-sm" disabled={pending}>
            {pending ? '처리 중…' : '탈퇴하기'}
          </button>
        </form>
      </div>
    </div>
  );
}
