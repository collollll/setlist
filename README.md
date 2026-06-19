# On Stage — setlist.fm 리뉴얼

[setlist.fm](https://www.setlist.fm/)의 **검색 · 공연 이력 · 셋리스트 · 통계** 흐름을 현대적인 UI로 재구현한 Next.js 프로젝트입니다.  
원본에 없던 **KOPIS 국내 내한 공연** 정보를 아티스트 **공연 탭**에 통합했습니다.

## 주요 기능

| 영역 | 설명 |
|------|------|
| **메인** | 히어로 검색, Popular Setlists / Popular Artists |
| **검색** | 아티스트·공연 검색, 필터, 페이지네이션, 한글↔영어 교차 검색 |
| **아티스트** | 통계 탭(기간·투어 필터), 공연 탭(KOPIS 내한 + 전체 이력) |
| **셋리스트 상세** | 곡 목록, 앵코르/테이프, Last.fm 기반 앨범 통계 |
| **DB 캐시** | Supabase에 검색·통계·이미지 URL 저장 → 재방문 시 속도 개선 |

## 기술 스택

- Next.js 15 (App Router), React 19, TypeScript
- Supabase — `artists`, `setlists`, `setlist_songs`, `api_cache`
- setlist.fm, KOPIS, Last.fm, TheAudioDB, Fanart.tv

## 설치 및 실행

```bash
git clone https://github.com/collollll/setlist.git
cd setlist
npm install
```

프로젝트 루트에 **`.env` 파일**을 만들고 아래 변수를 입력합니다. (`.env`는 Git에 올리지 않습니다.)

```bash
node scripts/kill-ports.mjs
npm run build
npm run start
```

브라우저: **http://localhost:3000**

> 로컬 확인은 `npm run dev`보다 **`npm run build` → `npm run start`** 를 권장합니다.

## 환경 변수 (.env)

| 변수 | 용도 |
|------|------|
| `SETLIST_API_KEY` | setlist.fm 검색·셋리스트 (**필수**) |
| `LASTFM_API_KEY` | 앨범 통계, Popular Artists |
| `KOPIS_API_KEY` | 아티스트 내한 공연 탭 |
| `THEAUDIODB_API_KEY` | 아티스트 이미지 (기본값 `123` 가능) |
| `FANARTTV_API_KEY` | 아티스트 이미지 폴백 |
| `PUBLIC_SUPABASE_URL` | Supabase URL |
| `PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `PUBLIC_SUPABASE_SERVICE_ROLE_KEY` | Supabase service role (서버 API용) |

`SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` 이름도 지원합니다.  
자세한 API 설명은 [`PROJECT.md`](./PROJECT.md), DB 스키마는 [`DB.md`](./DB.md)를 참고하세요.

선택 변수: `SETLIST_USE_DUMMY`, `HOME_SETLISTS_STRATEGY`, `SETLIST_DISK_CACHE` 등 — [`PROJECT.md`](./PROJECT.md)

## npm scripts

| 명령 | 설명 |
|------|------|
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 빌드 결과 실행 (포트 3000) |
| `npm run kill-ports` | 3000~3007 포트 정리 |
| `npm run clean:cache` | API 디스크 캐시 삭제 |
| `npm run db:check` | Supabase 연결 확인 |
| `npm test` | Vitest 테스트 |

## 페이지 흐름

```
메인 → 검색 / Popular 카드
검색 → 아티스트 상세 | 셋리스트 상세
아티스트 → 통계 탭 | 공연 탭(내한 KOPIS + 전체 이력)
셋리스트 상세 → 아티스트 (가수 링크)
```

헤더 **ARTISTS / SETLISTS / STATISTICS / LOGIN** 메뉴는 현재 placeholder(준비 중).

## 배포 (Vercel)

GitHub 연결 후 Vercel **Environment Variables**에 `.env`와 동일한 키를 등록합니다.

## 참고

- 원본: https://www.setlist.fm/
- [`REQUIREMENTS.md`](./REQUIREMENTS.md), [`PROJECT.md`](./PROJECT.md)
