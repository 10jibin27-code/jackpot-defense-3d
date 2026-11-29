# 잭팟 디펜스 3D

슬롯 × 3D 타워 디펜스 웹게임. 빌드 과정 없는 정적 파일이라 그대로 올리면 됩니다.

## 파일 구성

```
index.html        화면·스타일
game.js           게임 로직 (Three.js)
audio.js          Web Audio 효과음·배경음 (외부 음원 없음)
thumb.png         링크 미리보기 이미지 (1200×630)
vendor/           three.min.js 와 후처리(Bloom) 셰이더
```

모든 경로가 상대 경로라서 루트에 두든 하위 폴더에 두든 동작합니다.

## Vercel 배포 (예: game.trendtopichub.com)

1. 이 폴더를 새 Git 저장소로 올리거나 `npx vercel` 로 폴더를 바로 배포합니다.
   - Framework Preset: **Other**, Build Command: 비움, Output Directory: `.` (루트)
2. Vercel 프로젝트 → Settings → Domains 에서 `game.trendtopichub.com` 추가
3. DNS(도메인 관리처)에 Vercel이 안내하는 CNAME 레코드 추가 (`game` → `cname.vercel-dns.com`)

## 저장·온라인 기능

- 진행 상황은 브라우저 `localStorage`(`jpd3-meta`, `jpd3-audio`, `jpd3-gfx`, `jpd3-fold`)에 저장됩니다. 세이브 버전 `sv: 3`.
- 온라인 랭킹·주간 레이드 순위·커뮤니티 맵·실시간 멀티플레이는 claude.ai 아티팩트 전용 서버를 씁니다.
  독립 배포본에서는 자동으로 꺼지고, 랭킹은 "이 기기의 내 기록 TOP 10"으로 대신 표시됩니다 (콘솔 에러 없음).
- 같은 플레이어라도 claude.ai 아티팩트와 독립 배포본의 세이브는 서로 다른 도메인이라 공유되지 않습니다.

## 참고

- 글꼴은 Google Fonts(Black Han Sans, Gowun Dodum)에서 불러옵니다. 막힌 환경에서는 시스템 글꼴로 대체됩니다.
- `og:image` 는 상대 경로(`thumb.png`)로 들어 있습니다. 카카오톡·페이스북 미리보기를 확실히 띄우려면
  배포 후 `index.html` 의 `og:image` 를 `https://game.trendtopichub.com/thumb.png` 같은 절대 주소로 바꾸세요.
