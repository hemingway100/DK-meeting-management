# HQ Workflow — 회의·업무관리 시스템 (프로토타입)

순수 **HTML · CSS · 바닐라 JavaScript (ES 모듈)** 정적 사이트입니다. 빌드 단계·의존성·DB가 없습니다.

## 구성
```
index.html      진입점
styles.css      디자인 시스템
src/
  app.js        셸(사이드바·탑바) + 해시 라우터
  data.js       목업 데이터 (조직·회의·핵심이슈·업무)
  icons.js      인라인 SVG 아이콘
  ui.js         공용 렌더 헬퍼
  screens/      화면 16종 (대시보드·회의·이슈·업무·조직·보고서·알림·설정)
```

## 로컬에서 보기
ES 모듈은 `file://`로 직접 열면 안 되고 정적 서버가 필요합니다.
- XAMPP 사용 시: `htdocs/`에 두고 `http://localhost/<폴더명>/` 접속
- 또는 아무 정적 서버: `npx serve` / `python -m http.server`

## Vercel 배포 (직접)
빌드가 없으므로 **그대로 업로드**하면 됩니다.

**방법 A — 대시보드 업로드/Git**
1. vercel.com → Add New → Project
2. 이 폴더(또는 GitHub 저장소) 선택
3. Framework Preset: **Other**
4. Build Command: **비움** / Output Directory: **`./`** (루트)
5. Deploy

**방법 B — CLI**
```
npm i -g vercel
vercel        # 프로젝트 폴더에서 실행
```
프레임워크 자동 감지에서 정적으로 인식됩니다. 환경변수·DB 설정 불필요.

> 참고: 데모 사용자 1명(김철수 차장 / 영업본부·SCM) 기준의 목업 프로토타입이며, 권한 분기는 적용돼 있지 않습니다.
