import { StaticShell } from '@/components/StaticShell';

export const metadata = {
  title: '이용약관 | 숏.한국',
};

export default function TermsPage() {
  return (
    <StaticShell title="이용약관">
      <p>
        본 서비스는 URL 단축 도구를 제공합니다. 불법·유해 링크 생성 금지, 서비스 운영상 필요 시 링크를 제한할
        수 있습니다. 자세한 약관은 기존 숏.한국 정책을 따릅니다.
      </p>
    </StaticShell>
  );
}
