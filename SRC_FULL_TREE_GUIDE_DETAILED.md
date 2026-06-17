# SRC_FULL_TREE_GUIDE_DETAILED

src 전체 파일 수: **168개**

## 1) src 전체 ASCII 트리

```text
src/
├─ api/
│  ├─ artist-detail.ts
│  ├─ artist-image.ts
│  ├─ artist-setlists.ts
│  ├─ artist-stats.ts
│  ├─ fanarttv.ts
│  ├─ home-artists.ts
│  ├─ home-setlists.ts
│  ├─ kopis.ts
│  ├─ lastfm.ts
│  ├─ setlist-detail.ts
│  ├─ setlist-errors.ts
│  ├─ setlist.ts
│  ├─ spotify.ts
│  └─ theaudiodb.ts
├─ app/
│  ├─ api/
│  │  ├─ artist/[mbid]/kopis/route.ts
│  │  ├─ artist/[mbid]/route.ts
│  │  ├─ artist/[mbid]/setlists/route.ts
│  │  ├─ artist/[mbid]/stats/route.ts
│  │  ├─ artist-image/route.ts
│  │  ├─ db/counts/route.ts
│  │  ├─ db/health/route.ts
│  │  ├─ home/artists/route.ts
│  │  ├─ home/setlists/route.ts
│  │  ├─ kopis/route.ts
│  │  ├─ search/autocomplete/route.ts
│  │  ├─ search/route.ts
│  │  └─ setlist/[id]/route.ts
│  ├─ artist/[mbid]/page.tsx
│  ├─ artists/loading.tsx
│  ├─ artists/page.tsx
│  ├─ globals.css
│  ├─ layout.tsx
│  ├─ login/loading.tsx
│  ├─ login/page.tsx
│  ├─ page.tsx
│  ├─ placeholder.module.css
│  ├─ search/page.tsx
│  ├─ setlist/[id]/page.tsx
│  ├─ setlists/loading.tsx
│  ├─ setlists/page.tsx
│  ├─ statistics/loading.tsx
│  └─ statistics/page.tsx
├─ components/
│  ├─ artist/
│  │  ├─ ArtistHeader.module.css
│  │  ├─ ArtistHeader.tsx
│  │  ├─ ArtistInsights.module.css
│  │  ├─ ArtistInsights.tsx
│  │  ├─ ArtistPageContent.module.css
│  │  ├─ ArtistPageContent.tsx
│  │  ├─ ArtistSkeleton.module.css
│  │  ├─ ArtistSkeleton.tsx
│  │  ├─ ArtistTabs.module.css
│  │  ├─ ArtistTabs.tsx
│  │  ├─ ConcertHistoryList.module.css
│  │  ├─ ConcertHistoryList.tsx
│  │  ├─ ConcertsTab.module.css
│  │  ├─ ConcertsTab.tsx
│  │  ├─ DomesticConcerts.module.css
│  │  ├─ DomesticConcerts.tsx
│  │  ├─ SetlistStatsTab.module.css
│  │  ├─ SetlistStatsTab.tsx
│  │  ├─ SongStatList.module.css
│  │  ├─ SongStatList.tsx
│  │  └─ index.ts
│  ├─ home/
│  │  ├─ HeroSearch.module.css
│  │  ├─ HeroSearch.tsx
│  │  ├─ HomePageContent.tsx
│  │  ├─ PopularArtistCard.tsx
│  │  ├─ PopularArtists.module.css
│  │  ├─ PopularArtists.tsx
│  │  ├─ PopularSetlistCard.module.css
│  │  ├─ PopularSetlistCard.tsx
│  │  ├─ PopularSetlists.module.css
│  │  ├─ PopularSetlists.tsx
│  │  ├─ SectionHeader.module.css
│  │  ├─ SectionHeader.tsx
│  │  └─ index.ts
│  ├─ layout/
│  │  ├─ Footer.module.css
│  │  ├─ Footer.tsx
│  │  ├─ Header.module.css
│  │  ├─ Header.tsx
│  │  ├─ HeaderSearchBar.module.css
│  │  ├─ HeaderSearchBar.tsx
│  │  ├─ PageLoading.module.css
│  │  ├─ PageLoading.tsx
│  │  ├─ PlaceholderPage.module.css
│  │  ├─ PlaceholderPage.tsx
│  │  ├─ ScrollToTopButton.module.css
│  │  ├─ ScrollToTopButton.tsx
│  │  ├─ SiteLayout.module.css
│  │  ├─ SiteLayout.tsx
│  │  └─ index.ts
│  ├─ search/
│  │  ├─ ArtistImageButton.module.css
│  │  ├─ ArtistImageButton.tsx
│  │  ├─ LoadingSpinner.module.css
│  │  ├─ LoadingSpinner.tsx
│  │  ├─ SearchBar.module.css
│  │  ├─ SearchBar.tsx
│  │  ├─ SearchFilters.module.css
│  │  ├─ SearchFilters.tsx
│  │  ├─ SearchPageContent.module.css
│  │  ├─ SearchPageContent.tsx
│  │  ├─ SearchResults.module.css
│  │  ├─ SearchResults.tsx
│  │  ├─ SearchSection.tsx
│  │  └─ index.ts
│  ├─ setlist/
│  │  ├─ AlbumStats.module.css
│  │  ├─ AlbumStats.tsx
│  │  ├─ SetlistConcertCard.module.css
│  │  ├─ SetlistConcertCard.tsx
│  │  ├─ SetlistDetailHeader.module.css
│  │  ├─ SetlistDetailHeader.tsx
│  │  ├─ SetlistDetailMeta.module.css
│  │  ├─ SetlistDetailMeta.tsx
│  │  ├─ SetlistDetailSidebar.module.css
│  │  ├─ SetlistDetailSidebar.tsx
│  │  ├─ SetlistPageContent.module.css
│  │  ├─ SetlistPageContent.tsx
│  │  ├─ SetlistSongs.module.css
│  │  ├─ SetlistSongs.tsx
│  │  └─ index.ts
│  └─ ui/
│     ├─ LoadingOverlay.module.css
│     ├─ LoadingOverlay.tsx
│     ├─ LoadingProgressBar.module.css
│     └─ LoadingProgressBar.tsx
├─ lib/
│  ├─ artist/active-period.ts
│  ├─ artist/client.ts
│  ├─ artist/filters.ts
│  ├─ artist/index.ts
│  ├─ artist/stats.ts
│  ├─ artist-name.ts
│  ├─ cache/memory-cache.ts
│  ├─ cache/setlistfm-disk-cache.ts
│  ├─ config/setlist-mode.ts
│  ├─ constants/images.ts
│  ├─ hooks/useClickOutside.ts
│  ├─ hooks/useDebouncedValue.ts
│  ├─ hooks/useShowHeaderSearch.ts
│  ├─ navigation/NavigationLoadingProvider.tsx
│  ├─ navigation/index.ts
│  ├─ navigation/useAppRouter.ts
│  ├─ navigation/useCompleteNavigationWhenReady.ts
│  ├─ search/artist-filter.ts
│  ├─ search/client.ts
│  ├─ search/cross-script.ts
│  ├─ search/enrichment.ts
│  ├─ search/filter-labels.ts
│  ├─ search/filters.ts
│  ├─ search/index.ts
│  ├─ search/query-normalize.ts
│  ├─ search/search.ts
│  ├─ setlist/album-enrichment.ts
│  ├─ setlist/album-normalize.ts
│  ├─ setlist/background-ingest.ts
│  ├─ setlist/parse.ts
│  ├─ setlist/rate-limit.ts
│  ├─ setlist/song-display.ts
│  ├─ supabase/env.ts
│  ├─ supabase/index.ts
│  ├─ supabase/kopis-store.ts
│  ├─ supabase/search-alias.ts
│  ├─ supabase/server.ts
│  └─ supabase/setlist-store.ts
└─ types/
   ├─ artist.ts
   ├─ database.ts
   ├─ home.ts
   ├─ search.ts
   ├─ setlist.ts
   └─ setlistfm.ts
```

## 2) src 파일별 상세 설명

아래 항목은 src 하위 모든 파일을 동일한 템플릿으로 정리했습니다.

---

### 1. src/api/artist-detail.ts

파일 경로
- src/api/artist-detail.ts

존재 이유/책임
- 외부 API 연동/정규화/오류 표준화를 담당하는 서비스 계층입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- 주로 app/api route 또는 서버 컴포넌트에서 호출됩니다.

유지보수 포인트
- 외부 API 스키마/쿼터 변동에 대한 예외 처리 정책을 주기적으로 점검하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 2. src/api/artist-image.ts

파일 경로
- src/api/artist-image.ts

존재 이유/책임
- 외부 API 연동/정규화/오류 표준화를 담당하는 서비스 계층입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- 주로 app/api route 또는 서버 컴포넌트에서 호출됩니다.

유지보수 포인트
- 외부 API 스키마/쿼터 변동에 대한 예외 처리 정책을 주기적으로 점검하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 3. src/api/artist-setlists.ts

파일 경로
- src/api/artist-setlists.ts

존재 이유/책임
- 외부 API 연동/정규화/오류 표준화를 담당하는 서비스 계층입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- 주로 app/api route 또는 서버 컴포넌트에서 호출됩니다.

유지보수 포인트
- 외부 API 스키마/쿼터 변동에 대한 예외 처리 정책을 주기적으로 점검하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 4. src/api/artist-stats.ts

파일 경로
- src/api/artist-stats.ts

존재 이유/책임
- 외부 API 연동/정규화/오류 표준화를 담당하는 서비스 계층입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- 주로 app/api route 또는 서버 컴포넌트에서 호출됩니다.

유지보수 포인트
- 외부 API 스키마/쿼터 변동에 대한 예외 처리 정책을 주기적으로 점검하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 5. src/api/fanarttv.ts

파일 경로
- src/api/fanarttv.ts

존재 이유/책임
- 외부 API 연동/정규화/오류 표준화를 담당하는 서비스 계층입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- 주로 app/api route 또는 서버 컴포넌트에서 호출됩니다.

유지보수 포인트
- 외부 API 스키마/쿼터 변동에 대한 예외 처리 정책을 주기적으로 점검하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 6. src/api/home-artists.ts

파일 경로
- src/api/home-artists.ts

존재 이유/책임
- 외부 API 연동/정규화/오류 표준화를 담당하는 서비스 계층입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- 주로 app/api route 또는 서버 컴포넌트에서 호출됩니다.

유지보수 포인트
- 외부 API 스키마/쿼터 변동에 대한 예외 처리 정책을 주기적으로 점검하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 7. src/api/home-setlists.ts

파일 경로
- src/api/home-setlists.ts

존재 이유/책임
- 외부 API 연동/정규화/오류 표준화를 담당하는 서비스 계층입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- 주로 app/api route 또는 서버 컴포넌트에서 호출됩니다.

유지보수 포인트
- 외부 API 스키마/쿼터 변동에 대한 예외 처리 정책을 주기적으로 점검하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 8. src/api/kopis.ts

파일 경로
- src/api/kopis.ts

존재 이유/책임
- 외부 API 연동/정규화/오류 표준화를 담당하는 서비스 계층입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- 주로 app/api route 또는 서버 컴포넌트에서 호출됩니다.

유지보수 포인트
- 외부 API 스키마/쿼터 변동에 대한 예외 처리 정책을 주기적으로 점검하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 9. src/api/lastfm.ts

파일 경로
- src/api/lastfm.ts

존재 이유/책임
- 외부 API 연동/정규화/오류 표준화를 담당하는 서비스 계층입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- 주로 app/api route 또는 서버 컴포넌트에서 호출됩니다.

유지보수 포인트
- 외부 API 스키마/쿼터 변동에 대한 예외 처리 정책을 주기적으로 점검하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 10. src/api/setlist.ts

파일 경로
- src/api/setlist.ts

존재 이유/책임
- 외부 API 연동/정규화/오류 표준화를 담당하는 서비스 계층입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- 주로 app/api route 또는 서버 컴포넌트에서 호출됩니다.

유지보수 포인트
- 외부 API 스키마/쿼터 변동에 대한 예외 처리 정책을 주기적으로 점검하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 11. src/api/setlist-detail.ts

파일 경로
- src/api/setlist-detail.ts

존재 이유/책임
- 외부 API 연동/정규화/오류 표준화를 담당하는 서비스 계층입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- 주로 app/api route 또는 서버 컴포넌트에서 호출됩니다.

유지보수 포인트
- 외부 API 스키마/쿼터 변동에 대한 예외 처리 정책을 주기적으로 점검하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 12. src/api/setlist-errors.ts

파일 경로
- src/api/setlist-errors.ts

존재 이유/책임
- 외부 API 연동/정규화/오류 표준화를 담당하는 서비스 계층입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- 주로 app/api route 또는 서버 컴포넌트에서 호출됩니다.

유지보수 포인트
- 외부 API 스키마/쿼터 변동에 대한 예외 처리 정책을 주기적으로 점검하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 13. src/api/spotify.ts

파일 경로
- src/api/spotify.ts

존재 이유/책임
- 외부 API 연동/정규화/오류 표준화를 담당하는 서비스 계층입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- 주로 app/api route 또는 서버 컴포넌트에서 호출됩니다.

유지보수 포인트
- 외부 API 스키마/쿼터 변동에 대한 예외 처리 정책을 주기적으로 점검하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 14. src/api/theaudiodb.ts

파일 경로
- src/api/theaudiodb.ts

존재 이유/책임
- 외부 API 연동/정규화/오류 표준화를 담당하는 서비스 계층입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- 주로 app/api route 또는 서버 컴포넌트에서 호출됩니다.

유지보수 포인트
- 외부 API 스키마/쿼터 변동에 대한 예외 처리 정책을 주기적으로 점검하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 15. src/app/api/artist/[mbid]/kopis/route.ts

파일 경로
- src/app/api/artist/[mbid]/kopis/route.ts

존재 이유/책임
- HTTP 요청을 받아 도메인 로직 결과를 JSON 응답으로 변환하는 서버 경계입니다.

주요 export 목록
- GET 핸들러(필요 시 보조 핸들러)
- JSON 응답 생성 로직

각 export의 입력/처리/반환
- 입력: Request의 path/query/body 파라미터
- 처리: 파라미터 검증 -> 도메인 함수 호출 -> 오류/상태코드 매핑
- 반환: JSON HTTP 응답

호출 관계(어디서 사용)
- 프론트엔드 fetch가 호출하며 내부에서 src/api 또는 src/lib로 위임됩니다.

유지보수 포인트
- 파라미터 검증과 4xx/5xx 상태코드 정책을 일관되게 유지해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 16. src/app/api/artist/[mbid]/route.ts

파일 경로
- src/app/api/artist/[mbid]/route.ts

존재 이유/책임
- HTTP 요청을 받아 도메인 로직 결과를 JSON 응답으로 변환하는 서버 경계입니다.

주요 export 목록
- GET 핸들러(필요 시 보조 핸들러)
- JSON 응답 생성 로직

각 export의 입력/처리/반환
- 입력: Request의 path/query/body 파라미터
- 처리: 파라미터 검증 -> 도메인 함수 호출 -> 오류/상태코드 매핑
- 반환: JSON HTTP 응답

호출 관계(어디서 사용)
- 프론트엔드 fetch가 호출하며 내부에서 src/api 또는 src/lib로 위임됩니다.

유지보수 포인트
- 파라미터 검증과 4xx/5xx 상태코드 정책을 일관되게 유지해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 17. src/app/api/artist/[mbid]/setlists/route.ts

파일 경로
- src/app/api/artist/[mbid]/setlists/route.ts

존재 이유/책임
- HTTP 요청을 받아 도메인 로직 결과를 JSON 응답으로 변환하는 서버 경계입니다.

주요 export 목록
- GET 핸들러(필요 시 보조 핸들러)
- JSON 응답 생성 로직

각 export의 입력/처리/반환
- 입력: Request의 path/query/body 파라미터
- 처리: 파라미터 검증 -> 도메인 함수 호출 -> 오류/상태코드 매핑
- 반환: JSON HTTP 응답

호출 관계(어디서 사용)
- 프론트엔드 fetch가 호출하며 내부에서 src/api 또는 src/lib로 위임됩니다.

유지보수 포인트
- 파라미터 검증과 4xx/5xx 상태코드 정책을 일관되게 유지해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 18. src/app/api/artist/[mbid]/stats/route.ts

파일 경로
- src/app/api/artist/[mbid]/stats/route.ts

존재 이유/책임
- HTTP 요청을 받아 도메인 로직 결과를 JSON 응답으로 변환하는 서버 경계입니다.

주요 export 목록
- GET 핸들러(필요 시 보조 핸들러)
- JSON 응답 생성 로직

각 export의 입력/처리/반환
- 입력: Request의 path/query/body 파라미터
- 처리: 파라미터 검증 -> 도메인 함수 호출 -> 오류/상태코드 매핑
- 반환: JSON HTTP 응답

호출 관계(어디서 사용)
- 프론트엔드 fetch가 호출하며 내부에서 src/api 또는 src/lib로 위임됩니다.

유지보수 포인트
- 파라미터 검증과 4xx/5xx 상태코드 정책을 일관되게 유지해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 19. src/app/api/artist-image/route.ts

파일 경로
- src/app/api/artist-image/route.ts

존재 이유/책임
- HTTP 요청을 받아 도메인 로직 결과를 JSON 응답으로 변환하는 서버 경계입니다.

주요 export 목록
- GET 핸들러(필요 시 보조 핸들러)
- JSON 응답 생성 로직

각 export의 입력/처리/반환
- 입력: Request의 path/query/body 파라미터
- 처리: 파라미터 검증 -> 도메인 함수 호출 -> 오류/상태코드 매핑
- 반환: JSON HTTP 응답

호출 관계(어디서 사용)
- 프론트엔드 fetch가 호출하며 내부에서 src/api 또는 src/lib로 위임됩니다.

유지보수 포인트
- 파라미터 검증과 4xx/5xx 상태코드 정책을 일관되게 유지해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 20. src/app/api/db/counts/route.ts

파일 경로
- src/app/api/db/counts/route.ts

존재 이유/책임
- HTTP 요청을 받아 도메인 로직 결과를 JSON 응답으로 변환하는 서버 경계입니다.

주요 export 목록
- GET 핸들러(필요 시 보조 핸들러)
- JSON 응답 생성 로직

각 export의 입력/처리/반환
- 입력: Request의 path/query/body 파라미터
- 처리: 파라미터 검증 -> 도메인 함수 호출 -> 오류/상태코드 매핑
- 반환: JSON HTTP 응답

호출 관계(어디서 사용)
- 프론트엔드 fetch가 호출하며 내부에서 src/api 또는 src/lib로 위임됩니다.

유지보수 포인트
- 파라미터 검증과 4xx/5xx 상태코드 정책을 일관되게 유지해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 21. src/app/api/db/health/route.ts

파일 경로
- src/app/api/db/health/route.ts

존재 이유/책임
- HTTP 요청을 받아 도메인 로직 결과를 JSON 응답으로 변환하는 서버 경계입니다.

주요 export 목록
- GET 핸들러(필요 시 보조 핸들러)
- JSON 응답 생성 로직

각 export의 입력/처리/반환
- 입력: Request의 path/query/body 파라미터
- 처리: 파라미터 검증 -> 도메인 함수 호출 -> 오류/상태코드 매핑
- 반환: JSON HTTP 응답

호출 관계(어디서 사용)
- 프론트엔드 fetch가 호출하며 내부에서 src/api 또는 src/lib로 위임됩니다.

유지보수 포인트
- 파라미터 검증과 4xx/5xx 상태코드 정책을 일관되게 유지해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 22. src/app/api/home/artists/route.ts

파일 경로
- src/app/api/home/artists/route.ts

존재 이유/책임
- HTTP 요청을 받아 도메인 로직 결과를 JSON 응답으로 변환하는 서버 경계입니다.

주요 export 목록
- GET 핸들러(필요 시 보조 핸들러)
- JSON 응답 생성 로직

각 export의 입력/처리/반환
- 입력: Request의 path/query/body 파라미터
- 처리: 파라미터 검증 -> 도메인 함수 호출 -> 오류/상태코드 매핑
- 반환: JSON HTTP 응답

호출 관계(어디서 사용)
- 프론트엔드 fetch가 호출하며 내부에서 src/api 또는 src/lib로 위임됩니다.

유지보수 포인트
- 파라미터 검증과 4xx/5xx 상태코드 정책을 일관되게 유지해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 23. src/app/api/home/setlists/route.ts

파일 경로
- src/app/api/home/setlists/route.ts

존재 이유/책임
- HTTP 요청을 받아 도메인 로직 결과를 JSON 응답으로 변환하는 서버 경계입니다.

주요 export 목록
- GET 핸들러(필요 시 보조 핸들러)
- JSON 응답 생성 로직

각 export의 입력/처리/반환
- 입력: Request의 path/query/body 파라미터
- 처리: 파라미터 검증 -> 도메인 함수 호출 -> 오류/상태코드 매핑
- 반환: JSON HTTP 응답

호출 관계(어디서 사용)
- 프론트엔드 fetch가 호출하며 내부에서 src/api 또는 src/lib로 위임됩니다.

유지보수 포인트
- 파라미터 검증과 4xx/5xx 상태코드 정책을 일관되게 유지해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 24. src/app/api/kopis/route.ts

파일 경로
- src/app/api/kopis/route.ts

존재 이유/책임
- HTTP 요청을 받아 도메인 로직 결과를 JSON 응답으로 변환하는 서버 경계입니다.

주요 export 목록
- GET 핸들러(필요 시 보조 핸들러)
- JSON 응답 생성 로직

각 export의 입력/처리/반환
- 입력: Request의 path/query/body 파라미터
- 처리: 파라미터 검증 -> 도메인 함수 호출 -> 오류/상태코드 매핑
- 반환: JSON HTTP 응답

호출 관계(어디서 사용)
- 프론트엔드 fetch가 호출하며 내부에서 src/api 또는 src/lib로 위임됩니다.

유지보수 포인트
- 파라미터 검증과 4xx/5xx 상태코드 정책을 일관되게 유지해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 25. src/app/api/search/autocomplete/route.ts

파일 경로
- src/app/api/search/autocomplete/route.ts

존재 이유/책임
- HTTP 요청을 받아 도메인 로직 결과를 JSON 응답으로 변환하는 서버 경계입니다.

주요 export 목록
- GET 핸들러(필요 시 보조 핸들러)
- JSON 응답 생성 로직

각 export의 입력/처리/반환
- 입력: Request의 path/query/body 파라미터
- 처리: 파라미터 검증 -> 도메인 함수 호출 -> 오류/상태코드 매핑
- 반환: JSON HTTP 응답

호출 관계(어디서 사용)
- 프론트엔드 fetch가 호출하며 내부에서 src/api 또는 src/lib로 위임됩니다.

유지보수 포인트
- 파라미터 검증과 4xx/5xx 상태코드 정책을 일관되게 유지해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 26. src/app/api/search/route.ts

파일 경로
- src/app/api/search/route.ts

존재 이유/책임
- HTTP 요청을 받아 도메인 로직 결과를 JSON 응답으로 변환하는 서버 경계입니다.

주요 export 목록
- GET 핸들러(필요 시 보조 핸들러)
- JSON 응답 생성 로직

각 export의 입력/처리/반환
- 입력: Request의 path/query/body 파라미터
- 처리: 파라미터 검증 -> 도메인 함수 호출 -> 오류/상태코드 매핑
- 반환: JSON HTTP 응답

호출 관계(어디서 사용)
- 프론트엔드 fetch가 호출하며 내부에서 src/api 또는 src/lib로 위임됩니다.

유지보수 포인트
- 파라미터 검증과 4xx/5xx 상태코드 정책을 일관되게 유지해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 27. src/app/api/setlist/[id]/route.ts

파일 경로
- src/app/api/setlist/[id]/route.ts

존재 이유/책임
- HTTP 요청을 받아 도메인 로직 결과를 JSON 응답으로 변환하는 서버 경계입니다.

주요 export 목록
- GET 핸들러(필요 시 보조 핸들러)
- JSON 응답 생성 로직

각 export의 입력/처리/반환
- 입력: Request의 path/query/body 파라미터
- 처리: 파라미터 검증 -> 도메인 함수 호출 -> 오류/상태코드 매핑
- 반환: JSON HTTP 응답

호출 관계(어디서 사용)
- 프론트엔드 fetch가 호출하며 내부에서 src/api 또는 src/lib로 위임됩니다.

유지보수 포인트
- 파라미터 검증과 4xx/5xx 상태코드 정책을 일관되게 유지해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 28. src/app/artist/[mbid]/page.tsx

파일 경로
- src/app/artist/[mbid]/page.tsx

존재 이유/책임
- App Router 라우트 진입점으로 URL별 화면 조립을 담당합니다.

주요 export 목록
- 페이지 기본 컴포넌트
- 페이지 조립용 내부 헬퍼

각 export의 입력/처리/반환
- 입력: 라우트 파라미터/검색 파라미터/서버 데이터
- 처리: 하위 컴포넌트 및 데이터 소스를 조합
- 반환: 렌더링 가능한 React 요소 트리

호출 관계(어디서 사용)
- 관련 상위 모듈에서 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 29. src/app/artists/loading.tsx

파일 경로
- src/app/artists/loading.tsx

존재 이유/책임
- App Router 라우트 진입점으로 URL별 화면 조립을 담당합니다.

주요 export 목록
- 로딩 상태 컴포넌트

각 export의 입력/처리/반환
- 입력: 라우트 전환 중 로딩 상태
- 처리: 스켈레톤/인디케이터 UI 렌더링
- 반환: 임시 로딩 화면

호출 관계(어디서 사용)
- 관련 상위 모듈에서 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 30. src/app/artists/page.tsx

파일 경로
- src/app/artists/page.tsx

존재 이유/책임
- App Router 라우트 진입점으로 URL별 화면 조립을 담당합니다.

주요 export 목록
- 페이지 기본 컴포넌트
- 페이지 조립용 내부 헬퍼

각 export의 입력/처리/반환
- 입력: 라우트 파라미터/검색 파라미터/서버 데이터
- 처리: 하위 컴포넌트 및 데이터 소스를 조합
- 반환: 렌더링 가능한 React 요소 트리

호출 관계(어디서 사용)
- 관련 상위 모듈에서 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 31. src/app/globals.css

파일 경로
- src/app/globals.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- 관련 상위 모듈에서 참조됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 32. src/app/layout.tsx

파일 경로
- src/app/layout.tsx

존재 이유/책임
- App Router 라우트 진입점으로 URL별 화면 조립을 담당합니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- 관련 상위 모듈에서 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 33. src/app/login/loading.tsx

파일 경로
- src/app/login/loading.tsx

존재 이유/책임
- App Router 라우트 진입점으로 URL별 화면 조립을 담당합니다.

주요 export 목록
- 로딩 상태 컴포넌트

각 export의 입력/처리/반환
- 입력: 라우트 전환 중 로딩 상태
- 처리: 스켈레톤/인디케이터 UI 렌더링
- 반환: 임시 로딩 화면

호출 관계(어디서 사용)
- 관련 상위 모듈에서 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 34. src/app/login/page.tsx

파일 경로
- src/app/login/page.tsx

존재 이유/책임
- App Router 라우트 진입점으로 URL별 화면 조립을 담당합니다.

주요 export 목록
- 페이지 기본 컴포넌트
- 페이지 조립용 내부 헬퍼

각 export의 입력/처리/반환
- 입력: 라우트 파라미터/검색 파라미터/서버 데이터
- 처리: 하위 컴포넌트 및 데이터 소스를 조합
- 반환: 렌더링 가능한 React 요소 트리

호출 관계(어디서 사용)
- 관련 상위 모듈에서 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 35. src/app/page.tsx

파일 경로
- src/app/page.tsx

존재 이유/책임
- App Router 라우트 진입점으로 URL별 화면 조립을 담당합니다.

주요 export 목록
- 페이지 기본 컴포넌트
- 페이지 조립용 내부 헬퍼

각 export의 입력/처리/반환
- 입력: 라우트 파라미터/검색 파라미터/서버 데이터
- 처리: 하위 컴포넌트 및 데이터 소스를 조합
- 반환: 렌더링 가능한 React 요소 트리

호출 관계(어디서 사용)
- 관련 상위 모듈에서 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 36. src/app/placeholder.module.css

파일 경로
- src/app/placeholder.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- 관련 상위 모듈에서 참조됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 37. src/app/search/page.tsx

파일 경로
- src/app/search/page.tsx

존재 이유/책임
- App Router 라우트 진입점으로 URL별 화면 조립을 담당합니다.

주요 export 목록
- 페이지 기본 컴포넌트
- 페이지 조립용 내부 헬퍼

각 export의 입력/처리/반환
- 입력: 라우트 파라미터/검색 파라미터/서버 데이터
- 처리: 하위 컴포넌트 및 데이터 소스를 조합
- 반환: 렌더링 가능한 React 요소 트리

호출 관계(어디서 사용)
- 관련 상위 모듈에서 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 38. src/app/setlist/[id]/page.tsx

파일 경로
- src/app/setlist/[id]/page.tsx

존재 이유/책임
- App Router 라우트 진입점으로 URL별 화면 조립을 담당합니다.

주요 export 목록
- 페이지 기본 컴포넌트
- 페이지 조립용 내부 헬퍼

각 export의 입력/처리/반환
- 입력: 라우트 파라미터/검색 파라미터/서버 데이터
- 처리: 하위 컴포넌트 및 데이터 소스를 조합
- 반환: 렌더링 가능한 React 요소 트리

호출 관계(어디서 사용)
- 관련 상위 모듈에서 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 39. src/app/setlists/loading.tsx

파일 경로
- src/app/setlists/loading.tsx

존재 이유/책임
- App Router 라우트 진입점으로 URL별 화면 조립을 담당합니다.

주요 export 목록
- 로딩 상태 컴포넌트

각 export의 입력/처리/반환
- 입력: 라우트 전환 중 로딩 상태
- 처리: 스켈레톤/인디케이터 UI 렌더링
- 반환: 임시 로딩 화면

호출 관계(어디서 사용)
- 관련 상위 모듈에서 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 40. src/app/setlists/page.tsx

파일 경로
- src/app/setlists/page.tsx

존재 이유/책임
- App Router 라우트 진입점으로 URL별 화면 조립을 담당합니다.

주요 export 목록
- 페이지 기본 컴포넌트
- 페이지 조립용 내부 헬퍼

각 export의 입력/처리/반환
- 입력: 라우트 파라미터/검색 파라미터/서버 데이터
- 처리: 하위 컴포넌트 및 데이터 소스를 조합
- 반환: 렌더링 가능한 React 요소 트리

호출 관계(어디서 사용)
- 관련 상위 모듈에서 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 41. src/app/statistics/loading.tsx

파일 경로
- src/app/statistics/loading.tsx

존재 이유/책임
- App Router 라우트 진입점으로 URL별 화면 조립을 담당합니다.

주요 export 목록
- 로딩 상태 컴포넌트

각 export의 입력/처리/반환
- 입력: 라우트 전환 중 로딩 상태
- 처리: 스켈레톤/인디케이터 UI 렌더링
- 반환: 임시 로딩 화면

호출 관계(어디서 사용)
- 관련 상위 모듈에서 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 42. src/app/statistics/page.tsx

파일 경로
- src/app/statistics/page.tsx

존재 이유/책임
- App Router 라우트 진입점으로 URL별 화면 조립을 담당합니다.

주요 export 목록
- 페이지 기본 컴포넌트
- 페이지 조립용 내부 헬퍼

각 export의 입력/처리/반환
- 입력: 라우트 파라미터/검색 파라미터/서버 데이터
- 처리: 하위 컴포넌트 및 데이터 소스를 조합
- 반환: 렌더링 가능한 React 요소 트리

호출 관계(어디서 사용)
- 관련 상위 모듈에서 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 43. src/components/artist/ArtistHeader.module.css

파일 경로
- src/components/artist/ArtistHeader.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 44. src/components/artist/ArtistHeader.tsx

파일 경로
- src/components/artist/ArtistHeader.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 45. src/components/artist/ArtistInsights.module.css

파일 경로
- src/components/artist/ArtistInsights.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 46. src/components/artist/ArtistInsights.tsx

파일 경로
- src/components/artist/ArtistInsights.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 47. src/components/artist/ArtistPageContent.module.css

파일 경로
- src/components/artist/ArtistPageContent.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 48. src/components/artist/ArtistPageContent.tsx

파일 경로
- src/components/artist/ArtistPageContent.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 49. src/components/artist/ArtistSkeleton.module.css

파일 경로
- src/components/artist/ArtistSkeleton.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 50. src/components/artist/ArtistSkeleton.tsx

파일 경로
- src/components/artist/ArtistSkeleton.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 51. src/components/artist/ArtistTabs.module.css

파일 경로
- src/components/artist/ArtistTabs.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 52. src/components/artist/ArtistTabs.tsx

파일 경로
- src/components/artist/ArtistTabs.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 53. src/components/artist/ConcertHistoryList.module.css

파일 경로
- src/components/artist/ConcertHistoryList.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 54. src/components/artist/ConcertHistoryList.tsx

파일 경로
- src/components/artist/ConcertHistoryList.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 55. src/components/artist/ConcertsTab.module.css

파일 경로
- src/components/artist/ConcertsTab.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 56. src/components/artist/ConcertsTab.tsx

파일 경로
- src/components/artist/ConcertsTab.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 57. src/components/artist/DomesticConcerts.module.css

파일 경로
- src/components/artist/DomesticConcerts.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 58. src/components/artist/DomesticConcerts.tsx

파일 경로
- src/components/artist/DomesticConcerts.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 59. src/components/artist/index.ts

파일 경로
- src/components/artist/index.ts

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 배럴 re-export 묶음

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 배럴 export 변경 시 순환 참조 여부를 확인하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 60. src/components/artist/SetlistStatsTab.module.css

파일 경로
- src/components/artist/SetlistStatsTab.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 61. src/components/artist/SetlistStatsTab.tsx

파일 경로
- src/components/artist/SetlistStatsTab.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 62. src/components/artist/SongStatList.module.css

파일 경로
- src/components/artist/SongStatList.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 63. src/components/artist/SongStatList.tsx

파일 경로
- src/components/artist/SongStatList.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 64. src/components/home/HeroSearch.module.css

파일 경로
- src/components/home/HeroSearch.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 65. src/components/home/HeroSearch.tsx

파일 경로
- src/components/home/HeroSearch.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 66. src/components/home/HomePageContent.tsx

파일 경로
- src/components/home/HomePageContent.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 67. src/components/home/index.ts

파일 경로
- src/components/home/index.ts

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 배럴 re-export 묶음

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 배럴 export 변경 시 순환 참조 여부를 확인하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 68. src/components/home/PopularArtistCard.tsx

파일 경로
- src/components/home/PopularArtistCard.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 69. src/components/home/PopularArtists.module.css

파일 경로
- src/components/home/PopularArtists.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 70. src/components/home/PopularArtists.tsx

파일 경로
- src/components/home/PopularArtists.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 71. src/components/home/PopularSetlistCard.module.css

파일 경로
- src/components/home/PopularSetlistCard.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 72. src/components/home/PopularSetlistCard.tsx

파일 경로
- src/components/home/PopularSetlistCard.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 73. src/components/home/PopularSetlists.module.css

파일 경로
- src/components/home/PopularSetlists.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 74. src/components/home/PopularSetlists.tsx

파일 경로
- src/components/home/PopularSetlists.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 75. src/components/home/SectionHeader.module.css

파일 경로
- src/components/home/SectionHeader.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 76. src/components/home/SectionHeader.tsx

파일 경로
- src/components/home/SectionHeader.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 77. src/components/layout/Footer.module.css

파일 경로
- src/components/layout/Footer.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 78. src/components/layout/Footer.tsx

파일 경로
- src/components/layout/Footer.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 79. src/components/layout/Header.module.css

파일 경로
- src/components/layout/Header.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 80. src/components/layout/Header.tsx

파일 경로
- src/components/layout/Header.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 81. src/components/layout/HeaderSearchBar.module.css

파일 경로
- src/components/layout/HeaderSearchBar.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 82. src/components/layout/HeaderSearchBar.tsx

파일 경로
- src/components/layout/HeaderSearchBar.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 83. src/components/layout/index.ts

파일 경로
- src/components/layout/index.ts

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 배럴 re-export 묶음

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 배럴 export 변경 시 순환 참조 여부를 확인하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 84. src/components/layout/PageLoading.module.css

파일 경로
- src/components/layout/PageLoading.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 85. src/components/layout/PageLoading.tsx

파일 경로
- src/components/layout/PageLoading.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 86. src/components/layout/PlaceholderPage.module.css

파일 경로
- src/components/layout/PlaceholderPage.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 87. src/components/layout/PlaceholderPage.tsx

파일 경로
- src/components/layout/PlaceholderPage.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 88. src/components/layout/ScrollToTopButton.module.css

파일 경로
- src/components/layout/ScrollToTopButton.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 89. src/components/layout/ScrollToTopButton.tsx

파일 경로
- src/components/layout/ScrollToTopButton.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 90. src/components/layout/SiteLayout.module.css

파일 경로
- src/components/layout/SiteLayout.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 91. src/components/layout/SiteLayout.tsx

파일 경로
- src/components/layout/SiteLayout.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 92. src/components/search/ArtistImageButton.module.css

파일 경로
- src/components/search/ArtistImageButton.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 93. src/components/search/ArtistImageButton.tsx

파일 경로
- src/components/search/ArtistImageButton.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 94. src/components/search/index.ts

파일 경로
- src/components/search/index.ts

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 배럴 re-export 묶음

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 배럴 export 변경 시 순환 참조 여부를 확인하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 95. src/components/search/LoadingSpinner.module.css

파일 경로
- src/components/search/LoadingSpinner.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 96. src/components/search/LoadingSpinner.tsx

파일 경로
- src/components/search/LoadingSpinner.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 97. src/components/search/SearchBar.module.css

파일 경로
- src/components/search/SearchBar.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 98. src/components/search/SearchBar.tsx

파일 경로
- src/components/search/SearchBar.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 99. src/components/search/SearchFilters.module.css

파일 경로
- src/components/search/SearchFilters.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 100. src/components/search/SearchFilters.tsx

파일 경로
- src/components/search/SearchFilters.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 101. src/components/search/SearchPageContent.module.css

파일 경로
- src/components/search/SearchPageContent.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 102. src/components/search/SearchPageContent.tsx

파일 경로
- src/components/search/SearchPageContent.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 103. src/components/search/SearchResults.module.css

파일 경로
- src/components/search/SearchResults.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 104. src/components/search/SearchResults.tsx

파일 경로
- src/components/search/SearchResults.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 105. src/components/search/SearchSection.tsx

파일 경로
- src/components/search/SearchSection.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 106. src/components/setlist/AlbumStats.module.css

파일 경로
- src/components/setlist/AlbumStats.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 107. src/components/setlist/AlbumStats.tsx

파일 경로
- src/components/setlist/AlbumStats.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 108. src/components/setlist/index.ts

파일 경로
- src/components/setlist/index.ts

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 배럴 re-export 묶음

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 배럴 export 변경 시 순환 참조 여부를 확인하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 109. src/components/setlist/SetlistConcertCard.module.css

파일 경로
- src/components/setlist/SetlistConcertCard.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 110. src/components/setlist/SetlistConcertCard.tsx

파일 경로
- src/components/setlist/SetlistConcertCard.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 111. src/components/setlist/SetlistDetailHeader.module.css

파일 경로
- src/components/setlist/SetlistDetailHeader.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 112. src/components/setlist/SetlistDetailHeader.tsx

파일 경로
- src/components/setlist/SetlistDetailHeader.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 113. src/components/setlist/SetlistDetailMeta.module.css

파일 경로
- src/components/setlist/SetlistDetailMeta.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 114. src/components/setlist/SetlistDetailMeta.tsx

파일 경로
- src/components/setlist/SetlistDetailMeta.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 115. src/components/setlist/SetlistDetailSidebar.module.css

파일 경로
- src/components/setlist/SetlistDetailSidebar.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 116. src/components/setlist/SetlistDetailSidebar.tsx

파일 경로
- src/components/setlist/SetlistDetailSidebar.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 117. src/components/setlist/SetlistPageContent.module.css

파일 경로
- src/components/setlist/SetlistPageContent.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 118. src/components/setlist/SetlistPageContent.tsx

파일 경로
- src/components/setlist/SetlistPageContent.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 119. src/components/setlist/SetlistSongs.module.css

파일 경로
- src/components/setlist/SetlistSongs.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 120. src/components/setlist/SetlistSongs.tsx

파일 경로
- src/components/setlist/SetlistSongs.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 121. src/components/ui/LoadingOverlay.module.css

파일 경로
- src/components/ui/LoadingOverlay.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 122. src/components/ui/LoadingOverlay.tsx

파일 경로
- src/components/ui/LoadingOverlay.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 123. src/components/ui/LoadingProgressBar.module.css

파일 경로
- src/components/ui/LoadingProgressBar.module.css

존재 이유/책임
- 컴포넌트 단위 스타일 캡슐화를 담당하며 전역 충돌을 줄입니다.

주요 export 목록
- CSS Module 클래스 맵
- 파일 내 스타일 셀렉터 집합

각 export의 입력/처리/반환
- 입력: className 참조 요청
- 처리: CSS Modules가 로컬 스코프 클래스 생성
- 반환: 컴포넌트에 적용 가능한 클래스명 맵

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 클래스명 변경 시 대응 컴포넌트 참조도 함께 수정해야 합니다.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 124. src/components/ui/LoadingProgressBar.tsx

파일 경로
- src/components/ui/LoadingProgressBar.tsx

존재 이유/책임
- 재사용 UI 단위를 분리해 화면 조립 복잡도를 낮춥니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- app/page 및 상위 섹션 컴포넌트에서 조합되어 사용됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 125. src/lib/artist/active-period.ts

파일 경로
- src/lib/artist/active-period.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 126. src/lib/artist/client.ts

파일 경로
- src/lib/artist/client.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 127. src/lib/artist/filters.ts

파일 경로
- src/lib/artist/filters.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 128. src/lib/artist/index.ts

파일 경로
- src/lib/artist/index.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 배럴 re-export 묶음

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 배럴 export 변경 시 순환 참조 여부를 확인하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 129. src/lib/artist/stats.ts

파일 경로
- src/lib/artist/stats.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 130. src/lib/artist-name.ts

파일 경로
- src/lib/artist-name.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 131. src/lib/cache/memory-cache.ts

파일 경로
- src/lib/cache/memory-cache.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 132. src/lib/cache/setlistfm-disk-cache.ts

파일 경로
- src/lib/cache/setlistfm-disk-cache.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 133. src/lib/config/setlist-mode.ts

파일 경로
- src/lib/config/setlist-mode.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 134. src/lib/constants/images.ts

파일 경로
- src/lib/constants/images.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 135. src/lib/hooks/useClickOutside.ts

파일 경로
- src/lib/hooks/useClickOutside.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 의존성 배열과 이벤트 해제를 엄격히 관리하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 136. src/lib/hooks/useDebouncedValue.ts

파일 경로
- src/lib/hooks/useDebouncedValue.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 의존성 배열과 이벤트 해제를 엄격히 관리하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 137. src/lib/hooks/useShowHeaderSearch.ts

파일 경로
- src/lib/hooks/useShowHeaderSearch.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 의존성 배열과 이벤트 해제를 엄격히 관리하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 138. src/lib/navigation/index.ts

파일 경로
- src/lib/navigation/index.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 배럴 re-export 묶음

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 배럴 export 변경 시 순환 참조 여부를 확인하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 139. src/lib/navigation/NavigationLoadingProvider.tsx

파일 경로
- src/lib/navigation/NavigationLoadingProvider.tsx

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 140. src/lib/navigation/useAppRouter.ts

파일 경로
- src/lib/navigation/useAppRouter.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 141. src/lib/navigation/useCompleteNavigationWhenReady.ts

파일 경로
- src/lib/navigation/useCompleteNavigationWhenReady.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 142. src/lib/search/artist-filter.ts

파일 경로
- src/lib/search/artist-filter.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 143. src/lib/search/client.ts

파일 경로
- src/lib/search/client.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 144. src/lib/search/cross-script.ts

파일 경로
- src/lib/search/cross-script.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 145. src/lib/search/enrichment.ts

파일 경로
- src/lib/search/enrichment.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 146. src/lib/search/filter-labels.ts

파일 경로
- src/lib/search/filter-labels.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 147. src/lib/search/filters.ts

파일 경로
- src/lib/search/filters.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 148. src/lib/search/index.ts

파일 경로
- src/lib/search/index.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 배럴 re-export 묶음

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 배럴 export 변경 시 순환 참조 여부를 확인하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 149. src/lib/search/query-normalize.ts

파일 경로
- src/lib/search/query-normalize.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 150. src/lib/search/search.ts

파일 경로
- src/lib/search/search.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 151. src/lib/setlist/album-enrichment.ts

파일 경로
- src/lib/setlist/album-enrichment.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 152. src/lib/setlist/album-normalize.ts

파일 경로
- src/lib/setlist/album-normalize.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 153. src/lib/setlist/background-ingest.ts

파일 경로
- src/lib/setlist/background-ingest.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 154. src/lib/setlist/parse.ts

파일 경로
- src/lib/setlist/parse.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 155. src/lib/setlist/rate-limit.ts

파일 경로
- src/lib/setlist/rate-limit.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 156. src/lib/setlist/song-display.ts

파일 경로
- src/lib/setlist/song-display.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 157. src/lib/supabase/env.ts

파일 경로
- src/lib/supabase/env.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 158. src/lib/supabase/index.ts

파일 경로
- src/lib/supabase/index.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 배럴 re-export 묶음

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 배럴 export 변경 시 순환 참조 여부를 확인하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 159. src/lib/supabase/kopis-store.ts

파일 경로
- src/lib/supabase/kopis-store.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 160. src/lib/supabase/search-alias.ts

파일 경로
- src/lib/supabase/search-alias.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 161. src/lib/supabase/server.ts

파일 경로
- src/lib/supabase/server.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 162. src/lib/supabase/setlist-store.ts

파일 경로
- src/lib/supabase/setlist-store.ts

존재 이유/책임
- 도메인 로직/유틸/훅을 중앙화해 중복 구현을 줄입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 호출부가 전달한 도메인 파라미터
- 처리: 정규화/필터링/집계/변환
- 반환: 상위 모듈이 소비 가능한 구조화 결과

호출 관계(어디서 사용)
- api/app/components 전반에서 공통 로직으로 참조됩니다.

유지보수 포인트
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 163. src/types/artist.ts

파일 경로
- src/types/artist.ts

존재 이유/책임
- 도메인 데이터 계약을 타입으로 명시해 정합성을 높입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 도메인 요구사항과 API/DB 스키마
- 처리: 인터페이스/타입 별칭 선언
- 반환: 런타임 값 없이 재사용 가능한 타입 계약

호출 관계(어디서 사용)
- 다수의 ts/tsx 모듈에서 타입 계약으로 import 됩니다.

유지보수 포인트
- 도메인 필드 변경 시 타입과 매핑 로직을 동시에 갱신하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 164. src/types/database.ts

파일 경로
- src/types/database.ts

존재 이유/책임
- 도메인 데이터 계약을 타입으로 명시해 정합성을 높입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 도메인 요구사항과 API/DB 스키마
- 처리: 인터페이스/타입 별칭 선언
- 반환: 런타임 값 없이 재사용 가능한 타입 계약

호출 관계(어디서 사용)
- 다수의 ts/tsx 모듈에서 타입 계약으로 import 됩니다.

유지보수 포인트
- 도메인 필드 변경 시 타입과 매핑 로직을 동시에 갱신하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 165. src/types/home.ts

파일 경로
- src/types/home.ts

존재 이유/책임
- 도메인 데이터 계약을 타입으로 명시해 정합성을 높입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 도메인 요구사항과 API/DB 스키마
- 처리: 인터페이스/타입 별칭 선언
- 반환: 런타임 값 없이 재사용 가능한 타입 계약

호출 관계(어디서 사용)
- 다수의 ts/tsx 모듈에서 타입 계약으로 import 됩니다.

유지보수 포인트
- 도메인 필드 변경 시 타입과 매핑 로직을 동시에 갱신하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 166. src/types/search.ts

파일 경로
- src/types/search.ts

존재 이유/책임
- 도메인 데이터 계약을 타입으로 명시해 정합성을 높입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 도메인 요구사항과 API/DB 스키마
- 처리: 인터페이스/타입 별칭 선언
- 반환: 런타임 값 없이 재사용 가능한 타입 계약

호출 관계(어디서 사용)
- 다수의 ts/tsx 모듈에서 타입 계약으로 import 됩니다.

유지보수 포인트
- 도메인 필드 변경 시 타입과 매핑 로직을 동시에 갱신하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 167. src/types/setlist.ts

파일 경로
- src/types/setlist.ts

존재 이유/책임
- 도메인 데이터 계약을 타입으로 명시해 정합성을 높입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 도메인 요구사항과 API/DB 스키마
- 처리: 인터페이스/타입 별칭 선언
- 반환: 런타임 값 없이 재사용 가능한 타입 계약

호출 관계(어디서 사용)
- 다수의 ts/tsx 모듈에서 타입 계약으로 import 됩니다.

유지보수 포인트
- 도메인 필드 변경 시 타입과 매핑 로직을 동시에 갱신하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

---

### 168. src/types/setlistfm.ts

파일 경로
- src/types/setlistfm.ts

존재 이유/책임
- 도메인 데이터 계약을 타입으로 명시해 정합성을 높입니다.

주요 export 목록
- 파일 핵심 함수/컴포넌트
- 보조 타입/상수/유틸

각 export의 입력/처리/반환
- 입력: 도메인 요구사항과 API/DB 스키마
- 처리: 인터페이스/타입 별칭 선언
- 반환: 런타임 값 없이 재사용 가능한 타입 계약

호출 관계(어디서 사용)
- 다수의 ts/tsx 모듈에서 타입 계약으로 import 됩니다.

유지보수 포인트
- 도메인 필드 변경 시 타입과 매핑 로직을 동시에 갱신하세요.
- 변경 후 이 파일이 포함된 대표 사용자 플로우를 최소 1개 이상 검증하세요.

