'use client';

import { useActionState } from 'react';
import { shortenAction } from '@/app/actions/shorten';

function copyToClipboard(text: string) {
  navigator.clipboard.writeText(text).then(
    () => alert('URL이 복사되었습니다!'),
    () => {}
  );
}

export function HomeShortenForm({
  username,
  baseDisplay,
}: {
  username: string | null;
  baseDisplay: string;
}) {
  const [state, formAction, pending] = useActionState(shortenAction, null);

  const qrSrc =
    state?.ok &&
    `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(state.shortUrl)}`;

  return (
    <>
      {state && !state.ok && (
        <div
          className={`alert ${state.variant === 'warning' ? 'alert-warning' : 'alert-danger'} mb-3`}
        >
          {state.message}
        </div>
      )}

      {state?.ok && (
        <div className="result-container mb-4">
          <div className="result-header text-center mb-3">
            <h4>URL이 성공적으로 단축되었습니다!</h4>
          </div>
          <div className="result-content row g-3 align-items-center">
            <div className="col-md-auto text-center">
              {qrSrc && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={qrSrc} alt="QR" width={200} height={200} className="bg-white p-2 rounded" />
              )}
            </div>
            <div className="col">
              <div className="input-group mb-2">
                <input type="text" className="form-control" readOnly value={state.shortUrl} />
                <button
                  type="button"
                  className="btn btn-outline-primary"
                  onClick={() => copyToClipboard(state.shortUrl)}
                >
                  복사
                </button>
              </div>
              <p className="small text-muted mb-0">
                <i className="fas fa-clock me-1" />
                만료: {state.expirationText}
                {!username && ' 후'}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="url-shortener-container">
        <form action={formAction} className="url-form">
          <div className="form-group mb-3">
            <input
              type="url"
              className="form-control url-input"
              name="original_url"
              placeholder="긴 URL을 입력하세요"
              required
            />
          </div>
          <div className="form-row d-flex flex-wrap gap-2 align-items-stretch">
            <div className="url-prefix-group d-flex flex-grow-1 align-items-center gap-2">
              <div className="url-prefix px-2 py-2 rounded text-center">{baseDisplay}/</div>
              <input
                type="text"
                className="form-control code-input flex-grow-1"
                name="custom_code"
                placeholder="단축코드"
                required
              />
            </div>
            <button type="submit" className="btn-shorten btn btn-primary px-4" disabled={pending}>
              <i className="fas fa-magic me-1" />
              <span className="btn-text">{pending ? '처리 중…' : '단축하기'}</span>
            </button>
          </div>
          {!username ? (
            <div className="duration-selector mt-3">
              <div className="duration-options d-flex flex-wrap gap-2 justify-content-center">
                <label className="me-2">
                  <input type="radio" name="expire_duration" value="24h" className="me-1" />
                  24시간
                </label>
                <label className="me-2">
                  <input type="radio" name="expire_duration" value="48h" className="me-1" />
                  48시간
                </label>
                <label className="me-2">
                  <input type="radio" name="expire_duration" value="1week" defaultChecked className="me-1" />
                  1주일
                </label>
                <label>
                  <input type="radio" name="expire_duration" value="1month" className="me-1" />
                  1개월
                </label>
              </div>
            </div>
          ) : (
            <div className="member-badge mt-3 text-center">
              <i className="fas fa-infinity" /> 영구 URL
            </div>
          )}
        </form>
      </div>
    </>
  );
}
