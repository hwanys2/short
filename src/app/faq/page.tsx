import { StaticShell } from '@/components/StaticShell';

export const metadata = {
  title: '자주 묻는 질문 | 숏.한국',
  description: '숏.한국 URL 단축 서비스 FAQ',
};

export default function FaqPage() {
  return (
    <StaticShell title="자주 묻는 질문">
      <p className="text-muted">
        긴 웹 주소를 한글·영문 코드로 짧게 만드는 서비스입니다. 비회원은 기간이 지나면 만료되고, 회원은 영구
        주소를 사용할 수 있습니다.
      </p>
      <h2 className="h5 mt-4">단축 코드 규칙</h2>
      <p>한글, 영문, 숫자, 밑줄(_), 하이픈(-)만 사용할 수 있습니다.</p>
      <h2 className="h5 mt-4">회원 URL</h2>
      <p>
        로그인 후에는 <code>숏.한국/닉네임/코드</code> 형식으로 고정됩니다.
      </p>
    </StaticShell>
  );
}
