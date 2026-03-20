# 숏.한국 (Next.js + Supabase Postgres)

호스팅케이알 PHP/MySQL 단축 서비스를 Vercel + Supabase로 이전한 버전입니다.

## 데이터베이스

1. Supabase SQL Editor에서 순서대로 실행:
   - `supabase/migrations/001_init.sql`
   - 로컬에서 변환 파일 생성 후 실행:
     ```bash
     node scripts/mysql-dump-to-pg.mjs ../hkz9d1x2cyxa5923_short.sql > data_import.sql
     ```
     (또는 상위 폴더의 MySQL 덤프 경로에 맞게 조정)
   - `data_import.sql` 내용 실행 (용량이 크면 `psql` 또는 Supabase 대용량 가이드 사용)
   - `supabase/migrations/002_after_data_import.sql`
2. 검증: `scripts/verify-import.sql`

**대안**: 로컬 MySQL에 덤프 복원 후 [pgloader](https://pgloader.io/)로 Postgres로 이관.

## 환경 변수

`.env.example`을 복사해 `.env.local`을 만듭니다.

- `DATABASE_URL`: 트랜잭션 풀러 권장 (Supabase Dashboard → Database)
- `SESSION_SECRET`: 32자 이상 임의 문자열
- `NEXT_PUBLIC_SITE_URL`: 배포 URL (커스텀 도메인 연결 시 해당 값)

## 개발

```bash
npm install
npm run dev
```

## 배포 (Vercel)

1. GitHub `hwanys2/short` 저장소에 이 디렉터리 내용을 푸시합니다 (저장소 루트 = 이 프로젝트). **이미 `main` 브랜치로 푸시된 상태입니다.**
2. [Vercel Dashboard](https://vercel.com/new) → Import Git Repository → `hwanys2/short` 선택 → Framework Preset: **Next.js**.
3. Environment Variables에 `DATABASE_URL`, `SESSION_SECRET`, `NEXT_PUBLIC_SITE_URL` 추가 후 Deploy.
4. 커스텀 도메인 `숏.한국`(IDN): Vercel → Project → Domains에서 추가하고, 현재 DNS를 Vercel이 안내하는 A/CNAME으로 변경합니다. 전파 후에만 기존 호스팅을 끕니다.

### 마이그레이션 SQL 트리거 오류 시

`001_init.sql` 실행 시 트리거 구문 오류가 나면 Postgres 버전에 따라 `EXECUTE PROCEDURE`를 `EXECUTE FUNCTION`으로 바꿔 다시 실행해 보세요.

## 레거시 호환

- `next.config.ts`의 `redirects` / `rewrites`로 `*.php` 경로를 신규 경로로 넘깁니다.
- `POST /api.php`는 `rewrite`로 `/api`에 전달되어 본문이 유지됩니다.

## 로그인

기존 MySQL `users.password` bcrypt 해시를 `password_hash` 컬럼으로 그대로 이전합니다. Supabase Auth가 아닌 **iron-session + bcrypt**로 PHP와 동일하게 검증합니다.
