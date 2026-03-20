import { StaticShell } from '@/components/StaticShell';

export const metadata = {
  title: '개인정보처리방침 | 숏.한국',
};

export default function PrivacyPage() {
  return (
    <StaticShell title="개인정보처리방침">
      <p>
        회원가입 시 이메일·닉네임·비밀번호(암호화 저장)를 수집합니다. 단축 URL 통계(조회 수 등)를 저장할 수
        있습니다. 문의는 서비스 운영자에게 연락해 주세요.
      </p>
    </StaticShell>
  );
}
