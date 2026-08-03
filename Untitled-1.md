# Rabbit — 가족용 웹/모바일 에이전트

> 이 문서는 프로젝트의 기준 사양이다. 모든 작업은 이 문서를 먼저 참고한다.

## 제품 개요
가족이 함께 쓰는 웹 애플리케이션. 데스크톱 웹으로도 동작하고, 휴대폰에서 홈 화면에 추가하면 네이티브 앱처럼 동작한다(PWA). 별도 스토어 배포 없이 하나의 코드베이스로 웹 + 모바일을 커버한다.

## 핵심 원칙

### 1. PWA 우선
- 홈 화면 추가 시 앱처럼 동작 (manifest, service worker, 오프라인 기본 캐시, 전체화면/standalone).
- 모바일 세로 화면이 1순위 레이아웃. 데스크톱은 그 위에 확장.
- 터치 타깃, 안전영역(safe-area), 스와이프 등 모바일 감각을 기본으로.

### 2. 디자인은 "실제로 파는 서비스"처럼
- 세련되고 고급스럽게. 편집숍/프리미엄 앱 수준의 완성도.
- **"AI가 만든 티"를 전부 제거한다.** 이 원칙은 UI뿐 아니라 코드·주석·네이밍에도 동일하게 적용한다.
  - UI: 보라색 그라데이션 남발, 이모지 떡칠, 뻔한 카드 나열, 생성형 기본 톤 금지. 절제된 타이포·여백·색.
  - 코드: `// This function does X` 같은 설명형 군더더기 주석 금지. 주석은 필요한 "왜"만.
  - 카피/문구: AI 어시스턴트 말투 금지. 담백한 제품 카피.

### 3. 프로필 기반, 로그인 최소화 (넷플릭스 방식)
- 매번 로그인하는 것은 지양. 앱을 켜면 **프로필 선택 화면**이 먼저 뜬다.
- 넷플릭스 팀 계정처럼: 가족 구성원 프로필들이 나열되고, 마지막에 `+` 로 프로필 추가 가능.
- 프로필을 고르면 그 사람 기준으로 일정 등을 공유/표시. (인증은 가볍게, 프로필 전환은 즉시)

## 기능

### 확정 기능
1. **캘린더** — 가족끼리 일정 공유. 누구의 일정인지 프로필별로 구분.
2. **장보기 리스트** — 오늘치 뷰 / 일주일 뷰.
3. **식사 메뉴** — 오늘의 식사, 내일의 식사 등록·표시.
4. **요리법 추천** — 식사를 등록하면 관련 요리법 유튜브 링크를 추천.

### 추가 제안 기능 (가족용, 우선순위 순 — 확정 아님)
- **가족 게시판 / 냉장고 메모** — 짧은 공지·쪽지·할 일을 붙이는 보드.
- **집안일 분담** — 반복 집안일 체크리스트 + 담당 로테이션.
- **기념일·생일 카운트다운** — 다가오는 가족 이벤트 알림.
- **저녁 메뉴 투표** — "오늘 뭐 먹지"를 가족이 투표로 결정.
- **리마인더** — 쓰레기 배출일, 약 복용, 택배 수령 등 가벼운 알림.
- **가계부 공유** — 공동 지출 기록(장보기 리스트와 연동 여지).

## 기술 방향
- **프론트: React + Vite** (+ PWA). 모바일 세로 1순위.
- **호스팅: 자체 Synology NAS(DSM, 24시간 운영)에 배포.** 접속 주소 `https://183.104.233.134:5001` (DSM 데스크톱 확인됨 — File Station / Synology Drive). 배포는 **Container Manager(Docker)** 또는 **Web Station** 방식 유력.
- 백엔드/저장소: 가족 계정 하나에 여러 프로필, 데이터 실시간 공유가 핵심 요건. (NAS 위 Docker/DB 등 방식 착수 시 확정)
- 유튜브 추천: 검색 API 또는 링크 임베드 방식 검토.

## 디자인 확정 사항
- **색: 코랄(Coral)** — 지면은 밝은 화이트(`#FCF8F6`/`#FFFFFF`), 잉크는 중립 톤(`#2E2A2B`), 강조는 선명한 산호빛 `#F26B54`, 포인트 앰버 `#F4A63C`. (그린·남색·베이지 앰버는 반려됨)
- **가족 구성원 & 캐릭터**: 깹띵(아빠)=선글라스 사자, 투신(엄마)=꽃 단 사슴, 딸랑구=아기 머리띠 오리. 프로필 편집에서 이름/캐릭터/배경색 변경 + 직접 사진 업로드 가능. 기본 캐릭터 19종(오리지널, 저작권 이슈 없음). **실제 유명 애니 캐릭터는 저작권으로 직접 그리지 않음** — 사용자가 사진 업로드로 사용.
- 타이포: UI는 시스템 산세리프(Apple SD Gothic Neo), 날짜·요리명·워드마크는 명조 세리프.
- 다크 모드: 기기 설정을 따라감(라이트/다크 자동). 다크는 갈색이 아닌 **중립 차콜** 지면.

## 구현 구조 (React + Vite)
- `src/main.jsx` — 진입점: StoreProvider → BrowserRouter → CharacterSprite + App.
- `src/App.jsx` — 라우팅. `/`=프로필 선택, `/profile/new`·`/profile/:id`=편집, `AppLayout` 아래 `/home`·`/calendar`·`/shopping`·`/meals`.
- `src/lib/store.jsx` — 전역 상태 + **localStorage 영속화**(key `rabbit.v1`) + 시드 데이터. 액션(profile/event/shopping/meal CRUD). **추후 NAS 백엔드 동기화 레이어로 교체 지점.**
- `src/lib/date.js` — 날짜/주/월 그리드/시간 포맷. `date.js` 안의 `todayKey/weekKeys/monthGrid/relativeLabel` 등.
- `src/lib/colors.js` — 구성원별 색(memberColor), 이름(memberName).
- `src/lib/youtube.js` — 요리법 유튜브 **검색 URL** 생성(현재 API키 없이 검색페이지 오픈; 추후 Data API로 인라인 결과 확장 지점).
- `src/components/Characters.jsx` — 캐릭터 19종 SVG 스프라이트 + `CHARACTERS` 메타 + `Character`.
- `src/components/`{Avatar,Icons,TabBar,AppHeader,AppLayout,Sheet}.jsx
- `src/screens/`{ProfileSelect,ProfileEdit,Home,Calendar,Shopping,Meals,Records}.jsx
- `src/index.css` — 코랄 디자인 토큰(라이트/다크 자동) + 전 컴포넌트 스타일.
- PWA: `vite-plugin-pwa`(manifest+SW, autoUpdate). 아이콘 `public/`(favicon.svg + pwa-192/512/maskable + apple-touch-icon).

## 실행
- `npm run dev` (http://localhost:5173) · `npm run build` · `npm run preview`

## 백엔드 (가족 공유) — 모듈 구조
`server/` (관심사 분리):
- `index.js` — 부트스트랩: store.init() → createApp().listen() + SIGTERM/SIGINT graceful shutdown.
- `app.js` — Express 조립: json → `/api` 라우터 → `/uploads` 정적 → `dist` 정적 → SPA 폴백 → 에러 핸들러.
- `config.js` — 환경/경로 상수(PORT, DATA_DIR, PHOTOS_DIR, DB_FILE, DIST_DIR, 업로드 한도).
- `routes.js` — API 라우터: `GET /api/state`, `POST /api/action`, `POST /api/photos`(multer).
- `store.js` — `Store` 클래스(싱글턴). 인메모리 상태 + 원자적 JSON 저장(tmp→rename). `apply(type,payload)`는 뮤테이션 실행 → 고아 사진파일 정리(prune) → rev++ → persist. `addPhoto()`.
- `mutations.js` — 액션 커맨드 맵(순수 상태 변형). **기능 추가 = 여기 한 줄 + 클라 액션.**
- `seed.js` — 최초 1회 시드 데이터.
- `upload.js` — multer(디스크 저장, 이미지 필터, 20MB 한도).
- `errors.js` — `ApiError` + 공통 `errorHandler`(멀터 413 포함).
- `util.js` — `newId`, 날짜 헬퍼(ymd/today/addDays).
- 데이터: `DATA_DIR`(기본 `server/data`, Docker `/data`)의 `db.json` + `photos/`.
- 클라 `src/lib/api.js` — fetch 래퍼(getState/action/uploadPhoto). `src/lib/store.jsx`가 이를 사용, **낙관적 업데이트 + 3초 폴링 + focus 새로고침** 동기화. `currentId`만 기기별 localStorage.

## 기록(사진 앨범)
- "기록" 탭(`/records`) — 가족 사진 업로드/갤러리/크게보기/삭제.
- 서버: `POST /api/photos`(multer, multipart) → `PHOTOS_DIR`(기본 `DATA_DIR/photos`)에 파일 저장, 메타는 `db.photos`. `/uploads/<file>`로 서빙. 삭제는 `removePhoto` 액션(파일도 unlink).
- 클라: `store.uploadPhoto(file,caption,by)`(FormData) / `removePhoto(id)`. 이미지는 `/uploads/`에서 로드.

## 배포 (Docker / Synology)
- `Dockerfile`(멀티스테이지: 빌드→런타임), `docker-compose.yml`(포트 8088:3001, 볼륨 `./data:/data`), `.dockerignore`, `DEPLOY.md`(Container Manager 절차).
- 로컬: `npm run dev:all`(서버:3001 + Vite:5173) / `npm run build && npm start`(통합 :3001).

## 남은 작업
- **Synology NAS 실제 배포** — DEPLOY.md대로 Container Manager 프로젝트 생성(사용자 NAS 접근 필요).
- 외부 접속 시 **접근 보호(로그인 코드 등)** 및 역방향 프록시+HTTPS.
- 유튜브 인라인 썸네일/결과(Data API 키 필요) — 현재는 검색페이지 오픈.
- 추가 기능 후보: 저녁 메뉴 투표 · 냉장고 메모.

## 진행 상태 (2026-07-14)
- **디자인(코랄) 확정 → PWA 앱 구현 → 가족 공유 백엔드+통합서버까지 완료.** 로컬 통합 서버(:3001)에서 API·액션·저장·정적서빙·SPA폴백·동기화 전부 검증. 일정/식사 추가 시 로그인 프로필 기본선택 반영됨.
- 다음: NAS 배포.
- 시안 아티팩트: https://claude.ai/code/artifact/c70d4456-9715-4c2c-be1b-cf4294c88a03

## 네이밍
- 프로젝트 코드네임: **rabbit**.


# Rabbit 배포 가이드 (Synology NAS)

Rabbit은 하나의 컨테이너로 동작합니다 — Express 서버가 빌드된 프론트엔드(`dist`)와 공유 API(`/api`)를 함께 제공하고, 가족 데이터는 `/data/db.json`에 저장됩니다.

## 로컬에서 실행/확인

```bash
npm install
npm run build      # dist 생성
npm start          # http://localhost:3001 에서 프론트+API 함께
```

개발 중(핫리로드)에는 두 개를 함께:
```bash
npm run dev:all    # 서버(:3001) + Vite(:5173), Vite가 /api 를 :3001로 프록시
```

## Synology NAS 배포 (Container Manager)

1. **파일 올리기** — 이 프로젝트 폴더를 File Station으로 NAS에 복사 (예: `/volume1/docker/rabbit`). `node_modules`, `dist`는 제외해도 됩니다(이미지 빌드 시 생성).
2. **Container Manager → 프로젝트 → 생성**
   - 경로: 방금 올린 `rabbit` 폴더 선택
   - 소스: 폴더 내 `docker-compose.yml` 사용
   - 빌드 후 실행
3. **접속** — `http://<NAS-IP>:8088`
   - 포트를 바꾸려면 `docker-compose.yml`의 `8088:3001`에서 앞 숫자만 변경.
   - 데이터는 `rabbit/data/db.json`에 유지됩니다(컨테이너 재시작에도 보존).

### 외부(집 밖)에서 접속하려면
- Synology **역방향 프록시**(제어판 → 로그인 포털 → 고급 → 역방향 프록시)로 `rabbit.내도메인` → `localhost:8088` 연결 + Let's Encrypt 인증서 적용을 권장합니다. (PWA "홈 화면 추가"와 서비스워커는 HTTPS에서 정상 동작)

## 사진 기록 저장 위치
- "기록" 탭에서 올린 사진은 서버의 `PHOTOS_DIR`(기본 `/data/photos`)에 실제 파일로 저장되고, 메타데이터는 `db.json`에 남습니다.
- 기본 설정이면 `docker-compose.yml`의 `./data:/data` 볼륨 덕분에 NAS의 `rabbit/data/photos` 폴더에 쌓입니다.
- **원하는 NAS 폴더**(예: Photos 공유함)에 저장하려면 `docker-compose.yml`에서 `- /volume1/photo/rabbit:/data/photos` 줄의 주석을 풀고 경로만 바꾸면 됩니다.

## 휴대폰에서 앱처럼 쓰기
브라우저로 접속 → 공유/메뉴 → **홈 화면에 추가**. 전체화면 앱처럼 실행됩니다.

## 참고 / 다음 단계
- 인증은 아직 없습니다(집 내부망/역프록시 뒤 사용 전제). 외부 공개 시 간단한 접근 보호(로그인 코드 등)를 추가하는 것을 권장.
- 데이터 저장은 단일 JSON 파일입니다. 규모가 커지면 SQLite/DB로 교체 지점은 `server/index.js`.
