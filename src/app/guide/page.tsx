import { StaticShell } from '@/components/StaticShell';

export const metadata = {
  title: '이용안내 | 숏.한국',
};

export default function GuidePage() {
  return (
    <StaticShell title="이용안내">
      <ol>
        <li className="mb-2">원본 URL과 원하는 단축 코드를 입력합니다.</li>
        <li className="mb-2">비회원은 만료 기간(24시간~1개월)을 선택합니다.</li>
        <li className="mb-2">회원은 영구 링크를 만들 수 있습니다.</li>
        <li>생성된 주소를 복사해 공유합니다.</li>
      </ol>
    </StaticShell>
  );
}
