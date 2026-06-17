# DB

setlist 검색 사이트의 **속도·API 한도 문제**를 해결하기 위한 데이터베이스 도입 가이드입니다.

현재 사이트가 느린 이유, 파일 캐시와 DB의 차이, 단계별 구현 방법을 정리했습니다.

---

## 1. 왜 지금 느린가

### 1-1. 매 요청마다 외부 API를 직접 호출

```
브라우저 → Next.js API → setlist.fm / Last.fm / TheAudioDB …
```

페이지를 열 때마다 네트워크 왕복이 발생합니다. setlist.fm은 **하루 약 1,440회** 제한(기본 키)이 있어, 개발·테스트만 해도 금방 한도에 걸립니다.

### 1-2. 통계 탭이 특히 무거움

| 동작 | API 호출 수 (예: 최근 3개월 공연 30개) |
|---|---|
| 셋리스트 목록 | 2~3회 (페이지네이션) |
| 곡별 통계 | **30회** (셋리스트 1개당 1회) |
| **합계** | **30회 이상 / 탭 1번** |

인기 아티스트일수록 수백 회까지 늘어납니다.

### 1-3. 홈 화면은 여러 API를 동시에 기다림

- Popular Setlists → setlist.fm
- Popular Artists → Last.fm + TheAudioDB + Fanart.tv (아티스트 10명 × 이미지 API)

이미지 API에 타임아웃이 없으면 **한 요청이 수 분** 걸릴 수 있습니다.

### 1-4. 메모리·파일 캐시의 한계

| 캐시 종류 | 위치 | 한계 |
|---|---|---|
| 메모리 | 서버 RAM | dev 서버 재시작 시 사라짐 |
| 디스크 | `.cache/setlistfm/` | 검색·집계에 불리, `npm run clean`과는 별개로 유지 |

`npm run clean`은 **`.next` 빌드 캐시만** 삭제합니다. API 디스크 캐시(`.cache/`)는 **지워지지 않습니다**.  
API 캐시를 지우려면 `npm run clean:cache`를 사용합니다.

---

## 2. DB를 쓰면 뭐가 달라지나

### Before (지금)

```
사용자 요청 → API 10~100회 → 30초~수분 → 응답
```

### After (DB 도입 후)

```
사용자 요청 → DB SELECT 1~3회 → 50~300ms → 응답
                ↓ (데이터 없거나 오래됨)
           백그라운드에서 API 1회 → DB 저장
```

- **사용자는 DB만 읽음** → 빠름
- **API는 데이터가 없을 때만** → 한도 절약
- **통계는 SQL 집계** → 셋리스트 100개도 1쿼리

---

## 3. 추천 기술 스택

### Phase 1 — 로컬·프로토타입: **SQLite**

| 항목 | 내용 |
|---|---|
| 패키지 | `better-sqlite3` 또는 `drizzle-orm` + `drizzle-kit` |
| DB 파일 | `data/setlist.db` (프로젝트 루트, `.gitignore` 추가) |
| 장점 | 설치 간단, 별도 DB 서버 불필요 |
| 단점 | 동시 접속 많으면 한계 (개발·소규모에는 충분) |

### Phase 2 — 배포: **PostgreSQL**

| 서비스 | 특징 |
|---|---|
| [Supabase](https://supabase.com) | 무료 티어, Postgres + 대시보드 |
| [Neon](https://neon.tech) | 서버리스 Postgres |
| [Railway](https://railway.app) | Next.js + Postgres 한 번에 배포 |

SQLite에서 검증한 스키마를 그대로 Postgres로 옮기면 됩니다.

### Phase 3 (선택) — **Redis**

DB 앞단 hot cache. DB가 10ms면 Redis는 1ms.  
초기에는 SQLite/Postgres만으로 충분합니다.

---

## 4. 스키마 설계

### 4-1. 핵심 테이블

```sql
-- 아티스트
CREATE TABLE artists (
  mbid          TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  disambiguation TEXT,
  image_url     TEXT,
  genres        TEXT,        -- JSON 배열 문자열
  bio           TEXT,
  active_period TEXT,
  updated_at    INTEGER NOT NULL  -- Unix ms
);

-- 공연(셋리스트) 요약 — 목록·검색용
CREATE TABLE setlists (
  id            TEXT PRIMARY KEY,
  artist_mbid   TEXT NOT NULL REFERENCES artists(mbid),
  event_date    TEXT NOT NULL,  -- ISO YYYY-MM-DD
  venue_name    TEXT NOT NULL,
  city_name     TEXT NOT NULL,
  country_code  TEXT NOT NULL,
  country_name  TEXT NOT NULL,
  tour_name     TEXT,
  updated_at    INTEGER NOT NULL
);

CREATE INDEX idx_setlists_artist_date ON setlists(artist_mbid, event_date DESC);
CREATE INDEX idx_setlists_event_date ON setlists(event_date DESC);

-- 곡 상세 — 통계 탭의 핵심
CREATE TABLE setlist_songs (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  setlist_id    TEXT NOT NULL REFERENCES setlists(id),
  set_index     INTEGER NOT NULL,   -- 0=본공연, 1=앵콜…
  song_order    INTEGER NOT NULL,
  song_name     TEXT NOT NULL,
  is_encore     INTEGER NOT NULL DEFAULT 0,
  is_tape       INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX idx_setlist_songs_setlist ON setlist_songs(setlist_id);
CREATE INDEX idx_setlist_songs_name ON setlist_songs(song_name);

-- API 원본 백업 (디버깅·재처리)
CREATE TABLE api_cache (
  cache_key     TEXT PRIMARY KEY,   -- 예: setlistfm:/search/artists?artistName=IU
  source        TEXT NOT NULL,      -- setlistfm | lastfm | …
  json_body     TEXT NOT NULL,
  fetched_at    INTEGER NOT NULL,
  expires_at    INTEGER
);
```

### 4-2. 왜 `setlist_songs`가 중요한가

지금 통계 탭은 **셋리스트마다** setlist.fm `/setlist/{id}`를 호출합니다.  
DB에 곡을 미리 넣어두면:

```sql
SELECT song_name, COUNT(*) AS play_count
FROM setlist_songs ss
JOIN setlists s ON s.id = ss.setlist_id
WHERE s.artist_mbid = ?
  AND s.event_date >= ?   -- 기간 필터 (3m, 6m, 1y)
GROUP BY song_name
ORDER BY play_count DESC;
```

**API 0회**로 통계 완료.

---

## 5. 페이지별 DB 전략

| 페이지 / API | DB 조회 | API 호출 조건 |
|---|---|---|
| 홈 Popular Setlists | `setlists` 최신 N건 | 없거나 24h 이상 경과 시 배치 갱신 |
| 검색 (아티스트) | `artists` LIKE / FTS | 결과 없을 때만 setlist.fm |
| 검색 (셋리스트) | `setlists` JOIN `artists` | 위와 동일 |
| 아티스트 공연 목록 | `setlists WHERE artist_mbid` | 첫 방문 or stale |
| 통계 탭 | `setlist_songs` 집계 | **곡 데이터 없을 때만** 상세 API |
| 셋리스트 상세 | `setlists` + `setlist_songs` | 없을 때 1회 fetch 후 저장 |

### stale(신선도) 정책 예시

| 데이터 | TTL | 이유 |
|---|---|---|
| 인기 홈 목록 | 24시간 | 자주 안 바뀜 |
| 아티스트 프로필 | 7일 | 이미지·소개는 느리게 변함 |
| 셋리스트 요약 | 24시간 | 새 공연 추가 가능 |
| 곡 상세 | 30일 | 과거 공연은 거의 불변 |

---

## 6. 구현 단계 (차근차근)

### Step 1 — 패키지 설치 (약 30분)

```bash
npm install drizzle-orm better-sqlite3
npm install -D drizzle-kit @types/better-sqlite3
```

`drizzle.config.ts`:

```typescript
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "sqlite",
  dbCredentials: { url: "./data/setlist.db" },
});
```

`package.json` scripts 추가:

```json
"db:generate": "drizzle-kit generate",
"db:migrate": "drizzle-kit migrate",
"db:studio": "drizzle-kit studio"
```

### Step 2 — 스키마·연결 (약 1시간)

```
src/db/
  schema.ts      -- 테이블 정의
  index.ts       -- getDb() 싱글톤
  repositories/
    artists.ts
    setlists.ts
    setlist-songs.ts
```

`getDb()`는 Next.js API 라우트에서만 호출 (서버 전용).

### Step 3 — setlist.fm 응답 저장 (약 2시간)

`setlistFetch` 성공 시:

1. 기존처럼 메모리·디스크 캐시 저장
2. **추가:** 응답 타입에 따라 DB upsert

```typescript
// 예: /search/setlists 응답
for (const item of data.setlist ?? []) {
  await upsertSetlistFromFm(item);
}
```

`/setlist/{id}` 응답 → `setlists` + `setlist_songs` 저장.

### Step 4 — 읽기 경로를 DB 우선으로 (약 3시간)

**홈 `/api/home/setlists`**

```typescript
const rows = await db.select().from(setlists)
  .orderBy(desc(setlists.eventDate))
  .limit(6);
if (rows.length >= 6) return rows;
// 부족하면 setlist.fm 호출 → 저장 → 재조회
```

**검색 `/api/search`**

```typescript
const local = await searchArtistsInDb(query);
if (local.length > 0) return { artists: local, setlists: await searchSetlistsInDb(query) };
return searchByArtistName(query); // 기존 API + 저장
```

### Step 5 — 통계 API 교체 (약 4시간, 효과 최대)

`fetchArtistStats` 변경:

```typescript
// Before
const details = await fetchDetailsWithConcurrency(ids); // N회 API

// After
const songs = await aggregateSongStatsFromDb(mbid, period, tour); // 1회 SQL
if (songs.length === 0) {
  // DB에 곡 없음 → 필요한 setlist만 API로 채운 뒤 재집계
  await backfillSetlistSongs(mbid, period);
  return aggregateSongStatsFromDb(mbid, period, tour);
}
```

### Step 6 — 백그라운드 동기화 (약 2시간)

사용자 요청과 분리해 API 한도를 아끼기:

```
매일 새벽 3시 (cron / node scripts/sync-popular.mjs)
  → Last.fm 인기 아티스트 Top 20
  → 각 아티스트 최근 1년 setlist.fm 동기화
  → DB upsert
  → 하루 API 약 50~100회로 제한
```

로컬에서는 `npm run db:sync` 수동 실행.

### Step 7 — Postgres 전환 (배포 시)

1. Neon/Supabase에서 DB 생성
2. `drizzle.config.ts` dialect를 `postgresql`로 변경
3. `DATABASE_URL` 환경 변수 설정
4. `drizzle-kit migrate` 실행

애플리케이션 코드(repository)는 Drizzle이라 **거의 그대로** 사용 가능.

---

## 7. 디렉토리 구조 (DB 도입 후)

```
src/
├── db/
│   ├── schema.ts
│   ├── index.ts
│   └── repositories/
│       ├── artists.ts
│       ├── setlists.ts
│       └── stats.ts
├── api/
│   └── setlist.ts          -- fetch 후 db 저장 호출
data/
  setlist.db                  -- SQLite 파일 (.gitignore)
.cache/
  setlistfm/                  -- API 원본 JSON 백업 (선택 유지)
drizzle/
  *.sql                       -- 마이그레이션
```

---

## 8. 속도 개선 예상

| 작업 | 현재 | DB 적용 후 |
|---|---|---|
| 홈 로딩 | 5초~실패 | **< 200ms** |
| 아티스트 검색 | 2~10초 | **< 300ms** |
| 통계 탭 | 30초~수분 | **< 500ms** |
| 셋리스트 상세 | 2~5초 | **< 200ms** |

---

## 9. 더미 모드 vs DB (개발 중)

| 모드 | 용도 | 설정 |
|---|---|---|
| 더미 | UI·레이아웃 확인, API 없이 개발 | `.env` → `SETLIST_USE_DUMMY=true` |
| 디스크 캐시 | 한 번 받은 API 응답 재사용 | 자동 (`.cache/setlistfm/`) |
| DB | 실제 속도·검색·통계 최적화 | Step 1~7 구현 후 |

더미는 **임시**이고, DB는 **운영/실사용**을 위한 구조입니다.

더미 사용 후 실제 API로 전환:

```env
SETLIST_USE_DUMMY=false
SETLIST_FALLBACK_DUMMY=true   # API 실패 시에만 더미
```

**`.env` 변경 후 dev 서버를 반드시 재시작** (`npm run dev:clean`).

---

## 10. 다음 작업 제안 (우선순위)

1. **Step 1~2** — SQLite + 스키마 (기반)
2. **Step 4 홈·검색** — 체감 속도 즉시 개선
3. **Step 5 통계** — API 호출 90% 이상 감소
4. **Step 6 배치 sync** — 한도 문제 근본 완화
5. **Step 7 Postgres** — 배포 시

원하면 Step 1~2(스키마 + DB 연결 + 홈 API DB 우선)부터 코드로 바로 구현할 수 있습니다.
