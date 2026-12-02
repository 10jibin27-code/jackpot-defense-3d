# 잭팟 디펜스 3D

슬롯 × 3D 타워 디펜스 웹게임. 빌드 과정 없는 정적 파일이라 그대로 올리면 됩니다.

**라이브: https://game.trendtopichub.com**

## 파일 구성

```
index.html        화면·스타일 (애드센스·OG·검색엔진 메타 포함)
game.js           게임 로직 (Three.js)
audio.js          Web Audio 효과음·배경음 (외부 음원 없음)
thumb.png         링크 미리보기 이미지 (1200×630)
privacy.html      개인정보처리방침
vendor/           three.min.js 와 후처리(Bloom) 셰이더
robots.txt        크롤링 허용 + sitemap 위치
sitemap.xml       홈·개인정보처리방침 2개 URL
ads.txt           AdSense 승인 판매자 정보 (ca-pub-2988340683154911)
```

## 배포 구성 (2026-11-29)

- GitHub: `10jibin27-code/jackpot-defense-3d` (공개) → Vercel 프로젝트 `jackpot-defense-3d` 자동 배포.
  - Framework Preset **Other**, Build Command 없음, Output Directory 루트.
- 도메인: 가비아 DNS `game` CNAME → Vercel 지정값. SSL 자동 발급, HTTP→HTTPS 308.
- 검색: Google Search Console URL 접두어 속성(`https://game.trendtopichub.com/`) HTML 태그 소유확인,
  `sitemap.xml` 제출 성공(2 URL), 홈 색인 생성 요청 완료.

## 광고

- 애드센스 스크립트(`ca-pub-2988340683154911`)를 head에 넣고, 광고는 **게임 화면 아래 수동 슬롯** `jackpot-feed`(`data-ad-slot="2079616736"`)만 씁니다.
- 이유: 자동 광고가 게임 시작 버튼과 보드 위에 겹쳐 눌리지 않는 문제가 있어, AdSense 사이트 설정에서
  이 페이지만 자동 광고 제외(페이지 제외)로 두고 수동 슬롯으로 대체했습니다. 다른 서브도메인 설정은 그대로입니다.
- `<body google-side-rail-overlap="false">`로 사이드레일 광고가 게임 영역을 덮지 않게 했습니다.
- 광고를 숨기거나 가리는 CSS는 쓰지 않았습니다(정책 위반 방지).

## 2026-12-02 · v9 병합 + 편의 개선

- v9 소스(잭팟 시티 30×30 · 월드맵 13×9 3D)를 병합하고, 기존 SEO·소유확인·애드센스·푸터는 그대로 유지했습니다.
- 3D 지도가 1초 평균 30fps 미만으로 3초 연속 떨어지면 자동으로 2D 모드로 전환하고 안내 토스트를 띄웁니다(세션 1회, 사용자가 직접 3D로 되돌리면 그 세션에서는 다시 전환하지 않음).
- 스테이지 클리어·실패·게임 오버 결과 화면에 `도전장 공유` 버튼 추가(Web Share API, 미지원 시 문구 복사).
- 첫 방문(스테이지 별 0개) 시 플레이 탭 상단에 `처음이라면 스테이지 1-1부터` 안내 배너를 보여 주고, 닫으면 기억합니다(`jpd-nb`).

## 저장·온라인 기능

- 진행 상황은 브라우저 `localStorage`(`jpd3-meta`, `jpd3-audio`, `jpd3-gfx`, `jpd3-fold`)에 저장됩니다. 세이브 버전 `sv: 3`.
- 온라인 랭킹·주간 레이드 순위·커뮤니티 맵·실시간 멀티플레이는 claude.ai 아티팩트 전용 서버를 씁니다.
  독립 배포본에서는 자동으로 꺼지고, 랭킹은 "이 기기의 내 기록 TOP 10"으로 대신 표시됩니다 (콘솔 에러 없음).
- 같은 플레이어라도 claude.ai 아티팩트와 독립 배포본의 세이브는 서로 다른 도메인이라 공유되지 않습니다.

## 참고

- 글꼴은 Google Fonts(Black Han Sans, Gowun Dodum)에서 불러옵니다. 막힌 환경에서는 시스템 글꼴로 대체됩니다.
- `og:image`·`twitter:image`·`og:url`·`canonical`은 `https://game.trendtopichub.com/...` 절대 주소입니다.
- 검색엔진 소유확인 메타(`google-site-verification`)를 지우면 Search Console 속성이 해제되니 삭제하지 마세요.
