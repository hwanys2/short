import { StaticShell } from '@/components/StaticShell';
import { baseUrl } from '@/lib/constants';

export const metadata = {
  title: 'API 문서 | 숏.한국',
};

export default function ApiDocsPage() {
  const api = `${baseUrl()}/api`;
  return (
    <StaticShell title="API 문서">
      <p>
        <code>GET {api}</code> — API 메타 정보
      </p>
      <p>
        <code>POST {api}</code> — JSON 또는 폼으로 단축 (비회원, 기존 api.php와 동일 개념)
      </p>
      <pre className="bg-light p-3 rounded small overflow-auto">
        {`curl -X POST ${api} \\
  -H "Content-Type: application/json" \\
  -d '{"original_url":"https://example.com","custom_code":"테스트","expire_duration":"1week"}'`}
      </pre>
      <p className="small text-muted">레거시 경로 <code>/api.php</code>는 <code>/api</code>로 연결됩니다.</p>
    </StaticShell>
  );
}
