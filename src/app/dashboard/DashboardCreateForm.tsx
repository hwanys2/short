'use client';

import { useActionState } from 'react';
import { dashboardCreateAction, type DashboardFormState } from './actions';

export function DashboardCreateForm() {
  const [state, formAction, pending] = useActionState(dashboardCreateAction, null);

  return (
    <div className="card dashboard-card mb-4">
      <div className="card-header">새 URL 만들기</div>
      <div className="card-body">
        {state?.error && <div className="alert alert-danger">{state.error}</div>}
        {state?.success && <div className="alert alert-success">{state.success}</div>}
        <form action={formAction} className="row g-2 align-items-end">
          <div className="col-md-5">
            <label className="form-label small mb-0">원본 URL</label>
            <input type="url" name="original_url" className="form-control" required />
          </div>
          <div className="col-md-4">
            <label className="form-label small mb-0">단축 코드</label>
            <input type="text" name="custom_code" className="form-control" required />
          </div>
          <div className="col-md-3">
            <button type="submit" className="btn btn-primary w-100" disabled={pending}>
              {pending ? '…' : '추가'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
