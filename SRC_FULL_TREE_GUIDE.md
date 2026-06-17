# SRC_FULL_TREE_GUIDE

`src` 전체 파일 수: **168개**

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

## 2) src 파일별 설명 (168개 전부, 한국어)

파일 수가 많아 이해하기 쉽도록 동일 포맷으로 적었습니다.
- 왜 필요한지: 제품 안에서 맡는 책임
- 함수/컴포넌트/export: 핵심 export(또는 CSS Module)
- 핵심 동작: return/output 또는 중요한 처리

### 공통 규칙 (CSS 파일)

- `*.module.css` — 왜 필요한지: 컴포넌트마다 스타일 책임을 분리하기 위해 필요. 함수/컴포넌트/export: CSS Module 클래스 셀렉터 객체. 핵심 동작: 컴포넌트에 className을 제공해 화면 레이아웃/색상/반응형 동작을 적용.

### `src/api` (14개)
- `src/api/artist-detail.ts` — 왜: 아티스트 상세 데이터를 만들기 위해 필요. 구성: `fetchArtistDetail` 계열 export. 핵심 동작: 여러 소스를 조합해 아티스트 상세 응답 반환.
- `src/api/artist-image.ts` — 왜: 아티스트 이미지 품질/우선순위를 통합하기 위해 필요. 구성: `resolveArtistImageUrl`, `enrichArtistsWithImages`. 핵심 동작: DB+외부 이미지 소스를 비교해 최종 URL 출력.
- `src/api/artist-setlists.ts` — 왜: 아티스트 setlist 목록/통계 기초 데이터를 얻기 위해 필요. 구성: `fetchAllArtistSetlistSummaries`, `fetchArtistSetlistsPage`, `fetchSetlistSongDetail`. 핵심 동작: setlist.fm 응답을 앱 형식으로 정규화.
- `src/api/artist-stats.ts` — 왜: 아티스트 통계 계산 진입점이 필요해서. 구성: `fetchArtistStats`. 핵심 동작: 여러 setlist를 모아 곡/공연 통계를 반환.
- `src/api/fanarttv.ts` — 왜: 이미지 보조 소스를 확보하기 위해 필요. 구성: fanarttv fetch 함수 export. 핵심 동작: 아티스트 이미지 후보 URL을 반환.
- `src/api/home-artists.ts` — 왜: 홈 인기 아티스트 카드 데이터를 만들기 위해 필요. 구성: `fetchPopularArtists`. 핵심 동작: Last.fm top artists를 `Artist` 목록으로 반환.
- `src/api/home-setlists.ts` — 왜: 홈 인기 setlist 섹션 데이터를 만들기 위해 필요. 구성: `fetchRecentSetlists`, `fetchRecentSetlistsRanked`. 핵심 동작: 최근 setlist를 수집/정렬/중복제거 후 반환.
- `src/api/kopis.ts` — 왜: 국내 공연 데이터 연동이 필요해서. 구성: KOPIS API 호출 export. 핵심 동작: 검색 조건 기반 공연 목록을 정규화해 반환.
- `src/api/lastfm.ts` — 왜: 아티스트 이미지/인기 지표 보강을 위해 필요. 구성: `fetchArtistProfileFromLastfm`, `fetchArtistPopularityFromLastfm`, `fetchTrackAlbumFromLastfm`. 핵심 동작: Last.fm 응답 파싱 후 핵심 필드 반환.
- `src/api/setlist-detail.ts` — 왜: setlist 상세 화면 데이터가 필요해서. 구성: `fetchSetlistDetail`. 핵심 동작: 단일 setlist를 상세 구조로 변환해 반환.
- `src/api/setlist-errors.ts` — 왜: 오류 형태를 통일해 처리하기 위해 필요. 구성: `SetlistApiError`, 타입 가드 export. 핵심 동작: 호출부가 재시도/실패 분기를 명확히 하도록 오류 정보를 제공.
- `src/api/setlist.ts` — 왜: setlist.fm API 접근의 핵심 계층이 필요해서. 구성: `setlistFetch`, `searchArtists`, `searchSetlists`, `searchAutocomplete`, `searchByArtistNamePage` 등. 핵심 동작: API 호출, 캐시, 매핑, 페이징을 수행해 검색 결과 반환.
- `src/api/spotify.ts` — 왜: Spotify 메타데이터 연동을 위해 필요. 구성: 토큰/조회 관련 export 함수들. 핵심 동작: 인증 후 트랙/아티스트 데이터를 조회해 반환.
- `src/api/theaudiodb.ts` — 왜: 아티스트 프로필/이미지 소스 다변화를 위해 필요. 구성: `fetchArtistImageFromTheAudioDb`, `fetchArtistProfileFromTheAudioDb`. 핵심 동작: MBID 기준 조회 후 유효한 프로필 반환.

### `src/app` (28개)
- `src/app/layout.tsx` — 왜: 앱 전체 공통 레이아웃이 필요해서. 구성: `RootLayout` default export. 핵심 동작: 전역 스타일/메타와 함께 모든 페이지를 감싸 렌더링.
- `src/app/page.tsx` — 왜: 홈(`/`) 진입 페이지가 필요해서. 구성: `HomePage` default export. 핵심 동작: 홈 컨텐츠 컴포넌트를 렌더링.
- `src/app/globals.css` — 왜: 전역 스타일 기준점이 필요해서. 구성: 전역 CSS 규칙 export(파일 로드). 핵심 동작: 앱 전체 기본 타이포/색상/기본 요소 스타일 적용.
- `src/app/placeholder.module.css` — 왜: 플레이스홀더 페이지 스타일 분리를 위해 필요. 구성: CSS Module 클래스. 핵심 동작: 빈 상태/준비중 UI 시각 표현.
- `src/app/search/page.tsx` — 왜: 검색 화면 라우트를 제공하기 위해 필요. 구성: `SearchPage` default export. 핵심 동작: 검색 페이지 컨텐츠를 렌더링.
- `src/app/artist/[mbid]/page.tsx` — 왜: 아티스트 상세 라우트가 필요해서. 구성: `ArtistPage` default export. 핵심 동작: MBID 기반 데이터 조회 후 아티스트 페이지 렌더링.
- `src/app/setlist/[id]/page.tsx` — 왜: setlist 상세 라우트가 필요해서. 구성: `SetlistPage` default export. 핵심 동작: setlist ID 기반 상세 화면 렌더링.
- `src/app/artists/page.tsx` — 왜: 아티스트 목록 페이지 진입점이 필요해서. 구성: `ArtistsPage` default export. 핵심 동작: 목록/플레이스홀더 화면 렌더링.
- `src/app/artists/loading.tsx` — 왜: 아티스트 목록 로딩 UX를 위해 필요. 구성: `Loading` default export. 핵심 동작: 로딩 UI 표시.
- `src/app/setlists/page.tsx` — 왜: setlists 페이지 진입점이 필요해서. 구성: `SetlistsPage` default export. 핵심 동작: setlists 화면 렌더링.
- `src/app/setlists/loading.tsx` — 왜: setlists 로딩 UX를 위해 필요. 구성: `Loading` default export. 핵심 동작: 로딩 UI 표시.
- `src/app/statistics/page.tsx` — 왜: 통계 페이지 진입점을 제공하기 위해 필요. 구성: `StatisticsPage` default export. 핵심 동작: 통계 화면 컴포넌트 렌더링.
- `src/app/statistics/loading.tsx` — 왜: 통계 페이지 로딩 UX를 위해 필요. 구성: `Loading` default export. 핵심 동작: 로딩 상태 표시.
- `src/app/login/page.tsx` — 왜: 로그인 페이지 진입점이 필요해서. 구성: `LoginPage` default export. 핵심 동작: 로그인/준비중 화면 렌더링.
- `src/app/login/loading.tsx` — 왜: 로그인 라우트 로딩 UX가 필요해서. 구성: `Loading` default export. 핵심 동작: 로딩 표시.
- `src/app/api/search/route.ts` — 왜: 검색 API 엔드포인트가 필요해서. 구성: `GET`. 핵심 동작: query를 받아 검색 결과를 JSON 반환.
- `src/app/api/search/autocomplete/route.ts` — 왜: 자동완성 API 분리가 필요해서. 구성: `GET`. 핵심 동작: 짧은 질의에 대한 추천 아티스트 목록 반환.
- `src/app/api/home/setlists/route.ts` — 왜: 홈 setlist 카드 API가 필요해서. 구성: `GET`. 핵심 동작: 카드용 데이터 형식으로 가공해 JSON 반환.
- `src/app/api/home/artists/route.ts` — 왜: 홈 아티스트 카드 API가 필요해서. 구성: `GET`. 핵심 동작: 인기 아티스트 카드 데이터를 JSON 반환.
- `src/app/api/artist/[mbid]/route.ts` — 왜: 아티스트 상세 API가 필요해서. 구성: `GET`. 핵심 동작: MBID 기준 아티스트 상세 JSON 반환.
- `src/app/api/artist/[mbid]/setlists/route.ts` — 왜: 아티스트 setlist 페이지 API가 필요해서. 구성: `GET`. 핵심 동작: 페이징된 setlist 목록 반환.
- `src/app/api/artist/[mbid]/stats/route.ts` — 왜: 아티스트 통계 API 분리를 위해 필요. 구성: `GET`. 핵심 동작: 집계 통계 JSON 반환.
- `src/app/api/artist/[mbid]/kopis/route.ts` — 왜: 아티스트 국내공연 API가 필요해서. 구성: `GET`. 핵심 동작: KOPIS 기반 공연 리스트 반환.
- `src/app/api/setlist/[id]/route.ts` — 왜: setlist 상세 API가 필요해서. 구성: `GET`. 핵심 동작: setlist 상세 데이터 JSON 반환.
- `src/app/api/artist-image/route.ts` — 왜: 이미지 조회 API가 필요해서. 구성: `GET`. 핵심 동작: 아티스트 이미지 URL 또는 fallback 반환.
- `src/app/api/kopis/route.ts` — 왜: 일반 KOPIS 검색 API를 제공하기 위해 필요. 구성: `GET`. 핵심 동작: 검색 파라미터 기반 결과 JSON 반환.
- `src/app/api/db/health/route.ts` — 왜: DB 연결 상태 확인 엔드포인트가 필요해서. 구성: `GET`. 핵심 동작: 상태 코드/헬스 결과 반환.
- `src/app/api/db/counts/route.ts` — 왜: DB 적재량 모니터링용 API가 필요해서. 구성: `GET`. 핵심 동작: 테이블별 건수 요약 JSON 반환.

### `src/components`, `src/lib`, `src/types`의 모든 파일 설명

> 파일 수가 매우 많아(총 126개) 동일 포맷으로 빠짐없이 작성합니다.

#### `src/components/artist` (21개)
- `src/components/artist/ArtistHeader.tsx` — 왜: 아티스트 상단 핵심 정보를 보여주기 위해 필요. 구성: `ArtistHeader`. 핵심 동작: 이름/이미지/요약 정보를 렌더링.
- `src/components/artist/ArtistInsights.tsx` — 왜: 통계 인사이트 영역을 분리하기 위해 필요. 구성: `ArtistInsights`. 핵심 동작: 계산된 인사이트 카드/문구를 출력.
- `src/components/artist/ArtistPageContent.tsx` — 왜: 아티스트 페이지 전체 조립이 필요해서. 구성: `ArtistPageContent`. 핵심 동작: 탭/헤더/목록 등 하위 컴포넌트를 조합.
- `src/components/artist/ArtistSkeleton.tsx` — 왜: 아티스트 로딩 UX를 위해 필요. 구성: `ArtistSkeleton`. 핵심 동작: 로딩 스켈레톤 UI 렌더링.
- `src/components/artist/ArtistTabs.tsx` — 왜: 탭 전환 UI를 분리하기 위해 필요. 구성: `ArtistTabs`. 핵심 동작: 탭 상태에 맞는 컨텐츠를 렌더링.
- `src/components/artist/ConcertHistoryList.tsx` — 왜: 공연 이력 목록을 별도 표시하기 위해 필요. 구성: `ConcertHistoryList`, `ConcertHistoryListProps`. 핵심 동작: 날짜/도시/세트리스트 이력을 리스트로 렌더링.
- `src/components/artist/ConcertsTab.tsx` — 왜: 공연 탭 콘텐츠를 분리하기 위해 필요. 구성: `ConcertsTab`. 핵심 동작: API 데이터 로딩 후 공연 관련 UI를 출력.
- `src/components/artist/DomesticConcerts.tsx` — 왜: 국내 공연 블록을 따로 보여주기 위해 필요. 구성: `DomesticConcerts`. 핵심 동작: KOPIS 기반 공연 목록 카드 렌더링.
- `src/components/artist/SetlistStatsTab.tsx` — 왜: setlist 통계 탭 분리를 위해 필요. 구성: `SetlistStatsTab`. 핵심 동작: 통계 API 결과를 시각화해 출력.
- `src/components/artist/SongStatList.tsx` — 왜: 곡 통계 목록 표시를 위해 필요. 구성: `SongStatList`. 핵심 동작: 곡별 횟수/비율을 리스트로 렌더링.
- `src/components/artist/index.ts` — 왜: artist 컴포넌트 import 경로 단순화를 위해 필요. 구성: 주요 컴포넌트 re-export. 핵심 동작: 외부에서 한 파일 경로로 묶어서 import 가능.
- `src/components/artist/ArtistHeader.module.css` — 공통 CSS 규칙 적용.
- `src/components/artist/ArtistInsights.module.css` — 공통 CSS 규칙 적용.
- `src/components/artist/ArtistPageContent.module.css` — 공통 CSS 규칙 적용.
- `src/components/artist/ArtistSkeleton.module.css` — 공통 CSS 규칙 적용.
- `src/components/artist/ArtistTabs.module.css` — 공통 CSS 규칙 적용.
- `src/components/artist/ConcertHistoryList.module.css` — 공통 CSS 규칙 적용.
- `src/components/artist/ConcertsTab.module.css` — 공통 CSS 규칙 적용.
- `src/components/artist/DomesticConcerts.module.css` — 공통 CSS 규칙 적용.
- `src/components/artist/SetlistStatsTab.module.css` — 공통 CSS 규칙 적용.
- `src/components/artist/SongStatList.module.css` — 공통 CSS 규칙 적용.

#### `src/components/home` (13개)
- `src/components/home/HeroSearch.tsx` — 왜: 홈 상단 검색 입력 UX를 위해 필요. 구성: `HeroSearch`. 핵심 동작: 검색어 입력/시작 이벤트를 처리.
- `src/components/home/HomePageContent.tsx` — 왜: 홈 페이지 섹션 조립이 필요해서. 구성: `HomePageContent`. 핵심 동작: 인기 아티스트/세트리스트 섹션을 렌더링.
- `src/components/home/PopularArtistCard.tsx` — 왜: 아티스트 카드 단위를 재사용하기 위해 필요. 구성: `PopularArtistCard`. 핵심 동작: 카드 UI 한 장을 출력.
- `src/components/home/PopularArtists.tsx` — 왜: 아티스트 카드 목록 섹션 구현을 위해 필요. 구성: `PopularArtists`. 핵심 동작: 카드 리스트 렌더링/빈 상태 처리.
- `src/components/home/PopularSetlistCard.tsx` — 왜: setlist 카드 단위 재사용을 위해 필요. 구성: `PopularSetlistCard`. 핵심 동작: 날짜/아티스트/장소 정보를 카드로 표시.
- `src/components/home/PopularSetlists.tsx` — 왜: setlist 목록 섹션이 필요해서. 구성: `PopularSetlists`. 핵심 동작: 카드 그리드 렌더링.
- `src/components/home/SectionHeader.tsx` — 왜: 섹션 타이틀 표현을 통일하기 위해 필요. 구성: `SectionHeader`. 핵심 동작: 제목/설명 텍스트 출력.
- `src/components/home/index.ts` — 왜: home 컴포넌트 배럴 export를 위해 필요. 구성: re-export들. 핵심 동작: import 경로 단순화.
- `src/components/home/HeroSearch.module.css` — 공통 CSS 규칙 적용.
- `src/components/home/PopularArtists.module.css` — 공통 CSS 규칙 적용.
- `src/components/home/PopularSetlistCard.module.css` — 공통 CSS 규칙 적용.
- `src/components/home/PopularSetlists.module.css` — 공통 CSS 규칙 적용.
- `src/components/home/SectionHeader.module.css` — 공통 CSS 규칙 적용.

#### `src/components/layout` (15개)
- `src/components/layout/Footer.tsx` — 왜: 사이트 하단 공통 영역이 필요해서. 구성: `Footer`. 핵심 동작: 푸터 링크/문구 렌더링.
- `src/components/layout/Header.tsx` — 왜: 사이트 상단 공통 탐색 영역이 필요해서. 구성: `Header`. 핵심 동작: 로고/메뉴/검색 진입 UI 렌더링.
- `src/components/layout/HeaderSearchBar.tsx` — 왜: 헤더용 검색 입력 UI 분리를 위해 필요. 구성: `HeaderSearchBar`. 핵심 동작: 검색 질의 입력/이동 처리.
- `src/components/layout/PageLoading.tsx` — 왜: 페이지 공통 로딩 표시를 재사용하기 위해 필요. 구성: `PageLoading`. 핵심 동작: 로딩 인디케이터 렌더링.
- `src/components/layout/PlaceholderPage.tsx` — 왜: 아직 준비되지 않은 페이지 공통 UI가 필요해서. 구성: `PlaceholderPage`. 핵심 동작: 제목/설명 기반 플레이스홀더 렌더링.
- `src/components/layout/ScrollToTopButton.tsx` — 왜: 긴 페이지 UX 개선을 위해 필요. 구성: `ScrollToTopButton`. 핵심 동작: 클릭 시 상단으로 스크롤.
- `src/components/layout/SiteLayout.tsx` — 왜: 내부 페이지 공통 레이아웃 조립이 필요해서. 구성: `SiteLayout`. 핵심 동작: 헤더/푸터와 본문 배치.
- `src/components/layout/index.ts` — 왜: layout 컴포넌트 re-export를 위해 필요. 구성: re-export들. 핵심 동작: import 단순화.
- `src/components/layout/Footer.module.css` — 공통 CSS 규칙 적용.
- `src/components/layout/Header.module.css` — 공통 CSS 규칙 적용.
- `src/components/layout/HeaderSearchBar.module.css` — 공통 CSS 규칙 적용.
- `src/components/layout/PageLoading.module.css` — 공통 CSS 규칙 적용.
- `src/components/layout/PlaceholderPage.module.css` — 공통 CSS 규칙 적용.
- `src/components/layout/ScrollToTopButton.module.css` — 공통 CSS 규칙 적용.
- `src/components/layout/SiteLayout.module.css` — 공통 CSS 규칙 적용.

#### `src/components/search` (14개)
- `src/components/search/ArtistImageButton.tsx` — 왜: 아티스트 이미지 버튼 UI 재사용을 위해 필요. 구성: `ArtistImageButton`. 핵심 동작: 이미지 클릭/폴백 동작 처리.
- `src/components/search/LoadingSpinner.tsx` — 왜: 검색 중 로딩 상태 시각화가 필요해서. 구성: `LoadingSpinner`. 핵심 동작: 스피너 표시.
- `src/components/search/SearchBar.tsx` — 왜: 검색 입력/자동완성의 핵심 UI가 필요해서. 구성: `SearchBar`. 핵심 동작: 입력 디바운스/자동완성/검색 실행 처리.
- `src/components/search/SearchFilters.tsx` — 왜: 검색 필터 UI 분리를 위해 필요. 구성: `SearchFiltersPanel`. 핵심 동작: 기간/국가/아티스트 필터 상태 변경 처리.
- `src/components/search/SearchPageContent.tsx` — 왜: 검색 페이지 전체 조립을 위해 필요. 구성: `SearchPageContent`. 핵심 동작: 검색바/필터/결과 섹션을 조합.
- `src/components/search/SearchResults.tsx` — 왜: 결과 목록 렌더링 분리가 필요해서. 구성: `SearchResults`. 핵심 동작: 결과 카드 리스트/빈 상태 렌더링.
- `src/components/search/SearchSection.tsx` — 왜: 검색 화면 섹션 단위를 나누기 위해 필요. 구성: `SearchSection`. 핵심 동작: 제목+내용 레이아웃 출력.
- `src/components/search/index.ts` — 왜: search 컴포넌트 배럴 export를 위해 필요. 구성: re-export들. 핵심 동작: 외부 import 단순화.
- `src/components/search/ArtistImageButton.module.css` — 공통 CSS 규칙 적용.
- `src/components/search/LoadingSpinner.module.css` — 공통 CSS 규칙 적용.
- `src/components/search/SearchBar.module.css` — 공통 CSS 규칙 적용.
- `src/components/search/SearchFilters.module.css` — 공통 CSS 규칙 적용.
- `src/components/search/SearchPageContent.module.css` — 공통 CSS 규칙 적용.
- `src/components/search/SearchResults.module.css` — 공통 CSS 규칙 적용.

#### `src/components/setlist` (15개)
- `src/components/setlist/AlbumStats.tsx` — 왜: 앨범별 통계 시각화를 위해 필요. 구성: `AlbumStats`. 핵심 동작: 통계 값을 도넛/목록 형태로 출력.
- `src/components/setlist/SetlistConcertCard.tsx` — 왜: 공연 카드 UI 재사용을 위해 필요. 구성: `SetlistConcertCard`. 핵심 동작: 공연 제목/장소/날짜/링크 렌더링.
- `src/components/setlist/SetlistDetailHeader.tsx` — 왜: 상세 상단 헤더를 분리하기 위해 필요. 구성: `SetlistDetailHeader`. 핵심 동작: 제목/아티스트 핵심 정보 표시.
- `src/components/setlist/SetlistDetailMeta.tsx` — 왜: 상세 메타 정보 블록이 필요해서. 구성: `SetlistDetailMeta`. 핵심 동작: 날짜/장소/투어 정보를 출력.
- `src/components/setlist/SetlistDetailSidebar.tsx` — 왜: 보조 정보 사이드바 분리를 위해 필요. 구성: `SetlistDetailSidebar`. 핵심 동작: 통계/연관 정보를 별도 영역에 렌더링.
- `src/components/setlist/SetlistPageContent.tsx` — 왜: setlist 상세 페이지 전체 조립이 필요해서. 구성: `SetlistPageContent`. 핵심 동작: 상세 API 호출 결과를 화면 블록으로 구성.
- `src/components/setlist/SetlistSongs.tsx` — 왜: 곡 목록 렌더링 로직 분리가 필요해서. 구성: `SetlistSongs`. 핵심 동작: 세트/순서/곡명을 구조적으로 표시.
- `src/components/setlist/index.ts` — 왜: setlist 컴포넌트 배럴 export를 위해 필요. 구성: re-export들. 핵심 동작: import 경로 단순화.
- `src/components/setlist/AlbumStats.module.css` — 공통 CSS 규칙 적용.
- `src/components/setlist/SetlistConcertCard.module.css` — 공통 CSS 규칙 적용.
- `src/components/setlist/SetlistDetailHeader.module.css` — 공통 CSS 규칙 적용.
- `src/components/setlist/SetlistDetailMeta.module.css` — 공통 CSS 규칙 적용.
- `src/components/setlist/SetlistDetailSidebar.module.css` — 공통 CSS 규칙 적용.
- `src/components/setlist/SetlistPageContent.module.css` — 공통 CSS 규칙 적용.
- `src/components/setlist/SetlistSongs.module.css` — 공통 CSS 규칙 적용.

#### `src/components/ui` (4개)
- `src/components/ui/LoadingOverlay.tsx` — 왜: 전체 화면 로딩 오버레이가 필요해서. 구성: `LoadingOverlay`. 핵심 동작: 작업 중 화면 위에 로딩 레이어 표시.
- `src/components/ui/LoadingProgressBar.tsx` — 왜: 진행률 기반 로딩 표시가 필요해서. 구성: `LoadingProgressBar`. 핵심 동작: 진행 상태를 막대 형태로 렌더링.
- `src/components/ui/LoadingOverlay.module.css` — 공통 CSS 규칙 적용.
- `src/components/ui/LoadingProgressBar.module.css` — 공통 CSS 규칙 적용.

#### `src/lib` (38개)
- `src/lib/artist/active-period.ts` — 왜: 활동 기간 계산 로직 분리를 위해 필요. 구성: 활동기간 계산 export 함수. 핵심 동작: setlist 연도 범위로 활동 기간 문자열/값 반환.
- `src/lib/artist/client.ts` — 왜: 아티스트 관련 클라이언트 도우미가 필요해서. 구성: fetch/요청 유틸 export. 핵심 동작: 프론트에서 아티스트 API 호출 지원.
- `src/lib/artist/filters.ts` — 왜: 아티스트 필터링 로직 재사용을 위해 필요. 구성: 필터 계산 함수 export. 핵심 동작: 조건에 맞는 아티스트 집합 반환.
- `src/lib/artist/index.ts` — 왜: 아티스트 유틸 배럴 export를 위해 필요. 구성: re-export들. 핵심 동작: import 경로 단순화.
- `src/lib/artist/stats.ts` — 왜: 곡 통계 집계 로직이 필요해서. 구성: `aggregateSongStats`, `computeSetlistInsights`, `mapSetlistDetailToSongDetail`. 핵심 동작: 상세 곡 데이터를 통계 구조로 변환.
- `src/lib/artist-name.ts` — 왜: 아티스트 이름 정규화 공통함수가 필요해서. 구성: 이름 처리 export 함수. 핵심 동작: 표기 흔들림을 줄인 이름 문자열 반환.
- `src/lib/cache/memory-cache.ts` — 왜: 반복 호출 성능 개선을 위해 필요. 구성: 메모리 캐시 유틸 export. 핵심 동작: TTL 기반 캐시 get/set 제공.
- `src/lib/cache/setlistfm-disk-cache.ts` — 왜: API 장애 시 디스크 fallback을 위해 필요. 구성: 디스크 캐시 유틸 export. 핵심 동작: 캐시 파일 저장/복원.
- `src/lib/config/setlist-mode.ts` — 왜: 실행 모드 플래그 관리가 필요해서. 구성: 모드 상수/판단 export. 핵심 동작: 환경별 동작 분기 기준 제공.
- `src/lib/constants/images.ts` — 왜: 이미지 경로 상수 중앙관리가 필요해서. 구성: 이미지 상수 export. 핵심 동작: 공통 placeholder/기본 이미지 URL 제공.
- `src/lib/hooks/useClickOutside.ts` — 왜: 외부 클릭 감지 로직 재사용을 위해 필요. 구성: `useClickOutside`. 핵심 동작: 지정 영역 바깥 클릭 시 콜백 실행.
- `src/lib/hooks/useDebouncedValue.ts` — 왜: 입력 디바운스 재사용이 필요해서. 구성: `useDebouncedValue`. 핵심 동작: 일정 시간 이후 안정화된 값 반환.
- `src/lib/hooks/useShowHeaderSearch.ts` — 왜: 헤더 검색창 노출 조건 분리가 필요해서. 구성: `useShowHeaderSearch`. 핵심 동작: 현재 경로/상태에 따라 검색창 표시 여부 반환.
- `src/lib/navigation/NavigationLoadingProvider.tsx` — 왜: 네비게이션 로딩 상태를 전역 관리하기 위해 필요. 구성: provider/컨텍스트 export. 핵심 동작: 라우팅 중 로딩 상태를 자식에 제공.
- `src/lib/navigation/index.ts` — 왜: navigation 모듈 배럴 export를 위해 필요. 구성: re-export들. 핵심 동작: import 단순화.
- `src/lib/navigation/useAppRouter.ts` — 왜: 라우터 접근 로직 캡슐화를 위해 필요. 구성: `useAppRouter`. 핵심 동작: 앱 맞춤 라우팅 헬퍼 반환.
- `src/lib/navigation/useCompleteNavigationWhenReady.ts` — 왜: 데이터 준비 완료 시 네비게이션 완료 처리 분리를 위해 필요. 구성: `useCompleteNavigationWhenReady`. 핵심 동작: 준비 완료 시 로딩 상태 종료.
- `src/lib/search/artist-filter.ts` — 왜: 검색 결과 아티스트 기준 필터링이 필요해서. 구성: artist filter 함수 export. 핵심 동작: 선택한 아티스트 조건으로 결과 집합 반환.
- `src/lib/search/client.ts` — 왜: 검색 API 호출 클라이언트 래퍼가 필요해서. 구성: 검색 fetch 함수 export. 핵심 동작: 검색/자동완성 요청 응답 처리.
- `src/lib/search/cross-script.ts` — 왜: 다국어 스크립트 매칭 품질 개선을 위해 필요. 구성: 문자 변환/매칭 유틸 export. 핵심 동작: 스크립트 차이를 완화한 검색 비교값 생성.
- `src/lib/search/enrichment.ts` — 왜: 검색 결과 보강 로직을 분리하기 위해 필요. 구성: enrichment 함수 export. 핵심 동작: 결과에 부가 정보(이미지 등) 합성.
- `src/lib/search/filter-labels.ts` — 왜: 필터 라벨 텍스트 통일이 필요해서. 구성: 라벨 상수/헬퍼 export. 핵심 동작: UI 표시용 라벨 문자열 반환.
- `src/lib/search/filters.ts` — 왜: 필터 옵션 계산/적용 공통화가 필요해서. 구성: `buildFilterOptions`, `applySearchFilters`, `createEmptyFilters` 등. 핵심 동작: 결과집합에서 필터 옵션 생성 및 적용.
- `src/lib/search/index.ts` — 왜: search 유틸 배럴 export를 위해 필요. 구성: re-export들. 핵심 동작: import 경로 단순화.
- `src/lib/search/query-normalize.ts` — 왜: 검색어 정규화 표준화가 필요해서. 구성: 정규화 함수 export. 핵심 동작: 공백/대소문자/기호를 정리한 질의 반환.
- `src/lib/search/search.ts` — 왜: 검색 정렬/표시 보조 로직이 필요해서. 구성: `normalizeSearchQuery`, `sortArtistsByQueryRelevance`, `formatSetlistDate` 등. 핵심 동작: 검색어 유효성 판단, 정렬, 표시용 문자열 생성.
- `src/lib/setlist/album-enrichment.ts` — 왜: 곡 목록에 앨범 정보를 보강하기 위해 필요. 구성: `enrichSetlistAlbums`. 핵심 동작: 곡 메타데이터를 조회/매핑해 앨범 정보가 채워진 결과 반환.
- `src/lib/setlist/album-normalize.ts` — 왜: 앨범명 표기 정규화가 필요해서. 구성: `normalizeAlbumName`. 핵심 동작: 공백/대소문자/불필요 표기를 정리한 앨범명 반환.
- `src/lib/setlist/background-ingest.ts` — 왜: 백그라운드 데이터 적재가 필요해서. 구성: ingest 함수 export. 핵심 동작: 필요한 데이터를 비동기로 DB에 저장.
- `src/lib/setlist/parse.ts` — 왜: setlist 원본 구조를 앱 구조로 바꾸기 위해 필요. 구성: `parseSetlistSets`, `countPlayedSongs`, `computeAlbumStats`, `buildArtistPageHref`. 핵심 동작: raw set blocks를 화면 친화 구조로 변환.
- `src/lib/setlist/rate-limit.ts` — 왜: API 호출 제한 대응이 필요해서. 구성: rate-limit 유틸 export. 핵심 동작: 요청 간격/재시도 기준을 제공.
- `src/lib/setlist/song-display.ts` — 왜: 곡 표시 문자열 규칙 통일이 필요해서. 구성: `isInlineSongInfo`, `formatWithArtistLabel`. 핵심 동작: feat/with 표기 등 화면용 문자열 생성.
- `src/lib/supabase/env.ts` — 왜: Supabase 환경변수 검증이 필요해서. 구성: env getter/validator export. 핵심 동작: 필수 키를 읽고 누락 시 오류 처리.
- `src/lib/supabase/index.ts` — 왜: Supabase 모듈 진입점 통일이 필요해서. 구성: 관련 함수 re-export. 핵심 동작: 외부에서 한 경로로 접근 가능.
- `src/lib/supabase/kopis-store.ts` — 왜: KOPIS 결과 저장/조회 레이어가 필요해서. 구성: 저장/조회 함수 export. 핵심 동작: 공연 데이터를 DB에 upsert/read.
- `src/lib/supabase/search-alias.ts` — 왜: 검색 별칭 캐시를 관리하기 위해 필요. 구성: alias 조회/저장 함수 export. 핵심 동작: 쿼리 별칭 키를 저장/재사용.
- `src/lib/supabase/server.ts` — 왜: 서버용 Supabase 클라이언트 생성을 위해 필요. 구성: client factory export. 핵심 동작: 안전한 서버 클라이언트 인스턴스 반환.
- `src/lib/supabase/setlist-store.ts` — 왜: setlist 관련 DB 입출력 핵심 레이어가 필요해서. 구성: 다수 `upsert/get/search` export. 핵심 동작: 아티스트/setlist/song 데이터 저장, 검색, 통계용 조회 수행.

#### `src/types` (6개)
- `src/types/artist.ts` — 왜: 아티스트 도메인 타입 계약이 필요해서. 구성: `Artist` 관련 interface/type export. 핵심 동작: 아티스트 데이터 구조를 컴파일 단계에서 강제.
- `src/types/database.ts` — 왜: DB 스키마 타입 일치가 필요해서. 구성: Supabase 테이블 타입 export. 핵심 동작: DB 입출력 타입 안전성 제공.
- `src/types/home.ts` — 왜: 홈 화면 상수/타입 통합이 필요해서. 구성: `SITE_NAME`, `NAV_ITEMS`, `HOME_MESSAGES`, 카드 인터페이스들. 핵심 동작: 홈 화면 구성 데이터 계약 제공.
- `src/types/search.ts` — 왜: 검색 결과/필터 구조가 필요해서. 구성: `Artist`, `Venue`, `Setlist`, `SearchFilters`, 상수들. 핵심 동작: 검색 기능 전반 타입 기준 제공.
- `src/types/setlist.ts` — 왜: setlist 상세/통계 타입 계약이 필요해서. 구성: `SetlistSongItem`, `SetlistSongSet`, `AlbumStatGroup`, `SetlistDetailResponse`, 메시지 상수. 핵심 동작: 상세 페이지 데이터 구조 표준화.
- `src/types/setlistfm.ts` — 왜: setlist.fm 원본 응답 타입이 필요해서. 구성: `SetlistFmArtist`, `SetlistFmSetlist` 등 interface들. 핵심 동작: 외부 API 응답 매핑의 타입 안정성 제공.
