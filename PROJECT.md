# 프로젝트 개요

https://www.setlist.fm/ 라는 사이트를 리뉴얼한 셋리스트 검색/조회 사이트
해당 페이지의 핵심 기능을 유지하되 UI를 개편하고 [추가 기능]을 새로 구현

## 기술 스택

Frontend: React, TypeScript, Tailwind CSS, shadcn/ui
Backend: Next.js

## 사용 API

### 현재 사용 API

setlist.fm API
주소 : https://api.setlist.fm/docs/1.0/json_Artist.html
인증: 모든 요청 헤더에 x-api-key 포함 필수
응답 형식: Accept 헤더를 application/json으로 설정
키 변수명: SETLIST_API_KEY (.env에서 관리)

Last.fm API (아티스트 장르·소개 텍스트)
주소 : https://www.last.fm/api
인증 : 모든 요청의 쿼리 파라미터에 api_key 포함 필수
응답 형식: format=json 파라미터 포함
키 변수명 : LASTFM_API_KEY (.env에서 관리)

TheAudioDB API (아티스트 이미지 1순위)
주소 : https://www.theaudiodb.com/free_music_api
mbid 조회: GET /artist-mb.php?i={mbid}
이름 검색: GET /search.php?s={name}
이미지 필드: strArtistThumb, strArtistFanart
키 변수명 : THEAUDIODB_API_KEY (.env에서 관리)

Fanart.tv API (아티스트 이미지 2순위 폴백, TheAudioDB에 이미지가 없을 때만)
주소 : https://webservice.fanart.tv/v3/music/{mbid}?api_key={key}
이미지 우선순위: artistthumb → artistbackground → hdmusiclogo/musiclogo
키 변수명 : FANARTTV_API_KEY (.env에서 관리, mbid 필수)

아티스트 이미지 조회 순서: TheAudioDB → (이미지 없을 때만) Fanart.tv → placeholder
TheAudioDB에서 이미지를 찾으면 Fanart.tv는 호출하지 않는다.

KOPIS API
주소 : https://kopis.or.kr/por/cs/openapi/openApiList.do?menuId=MNU_00074
키 변수명: KOPIS_API_KEY (.env에서 관리)

### 추후 추가 예정 (필요시)

## 참고 사이트

https://www.setlist.fm/

### 페이지 구조

메인 페이지: 헤더 + 상단 검색창 + NEWS & Popular Setlists & Popular Setlist Artists & Recent Edits + 하단 Browse artists & Browse venues + 푸터
아티스트 페이지: 공연 이력 목록 + 셋리스트 통계
공연 상세 페이지: 셋리스트 + 공연 정보

### 기존 사이트 핵심 기능 (유지할 것)

1. 아티스트 검색
2. 아티스트별 공연 이력 목록
   2-1) 아티스트별 셋리스트 통계(가장 많이 연주된 곡 등)
3. 공연별 셋리스트 상세 조회
4. 공연 정보 (날짜, 장소, 도시 등)

### 내가 판단한 기존 사이트의 단점

UI가 오래된 느낌임
무대별로 셋리스트를 확인하는 데 더 주안점이 있어서, 아티스트별 셋리스트를 확인하는데까지 여러번 클릭해야함
헤더의 ARTISTS 탭을 눌렀을 때 아티스트를 확인하기가 조금 불편하게 느껴짐

## 추가 기능

1. 아티스트별 셋리스트 통계를 확인할 때, 날짜를 기준으로 그 날짜 사이에 어떤 음악이 많이 연주되었는지를 확인할 수 있는 필터링 기능 추가
2. 아티스트를 확인할 때 '콘서트' 탭이 추가되고, 내한 콘서트 정보가 있는 경우 해당 정보를 보이게 함

## 디렉토리 구조

기능·페이지별로 폴더를 나눠 관리한다.

```
src/
├── app/                    # Next.js 페이지·API 라우트
├── components/
│   ├── layout/             # Header, Footer 등 공통 레이아웃
│   ├── home/               # 메인 페이지 전용 (Popular Setlists 등)
│   ├── search/             # 검색창·검색 결과·필터
│   ├── setlist/            # 셋리스트 상세 페이지
│   └── artist/             # 아티스트 상세·통계
├── api/                    # 외부 API 호출 (setlist.fm, TheAudioDB, Fanart.tv 등)
├── types/                  # TypeScript 타입 정의
└── lib/
    ├── search/             # 검색·필터 유틸
    ├── hooks/              # 공통 React 훅
    └── cache/              # 메모리 캐시 등

tests/
├── components/
│   ├── layout/
│   ├── home/
│   └── search/
├── unit/
│   ├── search/
│   └── api/
└── fixtures/
```

## 개발 규칙

컴포넌트는 함수형으로 작성
새 컴포넌트를 만들 때, 기존에 만들어 둔 컴포넌트를 재사용할 수 있으면 새로 만들지 말고 재사용을 우선한다
API 키는 반드시 .env에서 관리, 코드에 직접 작성 금지
TypeScript 타입은 any 사용 금지, 명시적으로 정의
외부 API 호출은 반드시 /api 폴더 안에서만
에러 처리는 try/catch로 반드시 처리
