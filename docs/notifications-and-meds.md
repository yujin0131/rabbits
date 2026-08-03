# 알림과 복약 체크 — 설계

> 상태: 설계안. 아직 구현 안 됨.
> 결정된 것: (1) 복약은 사람·시간을 자유롭게 설정한다. (2) 1단계는 .ics, 2단계는 Web Push.

## 1. 요구사항

- 캘린더 일정이 휴대폰 알림으로 온다.
- 복약 알림. 당장은 깹띵 매일 아침 8시가 실사용 케이스지만, 구조는 **누가·언제**를 자유롭게 정할 수 있게 만든다. (엄마·딸랑구가 나중에 영양제를 추가할 수 있어야 함)
- 앱 안에 복약 체크 화면. 가족 전원이 서로의 체크 상태를 본다.

## 2. 현재 상태에서 확인된 사실

설계에 직접 영향을 주는 것들이라 먼저 적는다.

### 2.1 앱이 평문 HTTP로 서비스되고 있다

`http://rabbits-home.duckdns.org:8088` 로 응답한다. 443·8443은 열려 있지 않고, 8088에 TLS는 없다.

결과로 **Web Push는 지금 구조에서 불가능하다.** 서비스워커는 보안 컨텍스트(HTTPS 또는 localhost)에서만 등록되고, 푸시는 서비스워커 위에서만 동작한다.

### 2.2 그래서 PWA도 실제로는 동작하지 않고 있다

`vite.config.js`에 `vite-plugin-pwa`가 설정되어 있지만 서비스워커가 등록될 수 없으므로, 오프라인 캐시도 `registerType: 'autoUpdate'`도 걸리지 않는다. 홈 화면에 추가된 아이콘들은 서비스워커 없는 웹클립이다. `display: standalone`으로 전체화면처럼 뜨기는 하므로 겉으로는 티가 안 난다.

즉 HTTPS 전환은 푸시만을 위한 작업이 아니라, **이미 설정해둔 PWA를 실제로 켜는 작업**이기도 하다.

### 2.3 인증서는 이미 있다

DSM(5001)이 `rabbits-home.duckdns.org` 이름의 유효한 Let's Encrypt 인증서를 쓰고 있다 (2026-10-19 만료, 자동 갱신). 같은 인증서를 역방향 프록시에 그대로 붙일 수 있으므로 인증서를 새로 발급할 필요는 없다.

### 2.4 API에 인증이 없다

`server/app.js`의 `createApp()`에 인증 미들웨어가 없고 `server/routes.js`의 `GET /api/state`도 무방비다. 프로필 PIN(`src/lib/pin.js`)은 클라이언트에서만 검증하는 화면 잠금이라 API를 막지 못한다.

지금도 공인 IP에 열려 있는 주소로 누구나 검진 수치 전체를 읽을 수 있다. 여기에 복약 정보와 캘린더 피드가 더해지면 노출 범위가 넓어진다. 이번 작업의 범위는 아니지만 §6에 별도로 적어둔다.

## 3. 알림 방식 선택

| | 지금 가능? | 아침 8시 반복 | 체크하면 끄기 | 가족 상호 확인 | 작업량 |
|---|---|---|---|---|---|
| **.ics 구독** | 가능 | 가능 (RRULE) | 불가 | 불가 | 작음 |
| **Web Push** | 불가 (HTTPS 필요) | 가능 | 가능 | 가능 | 중간 |
| **텔레그램 봇** | 가능 | 가능 | 가능 | 가능 | 작음 |

### 결정: 1단계 .ics → 2단계 Web Push

**.ics를 먼저 하는 이유는 작업량이 아니라 신뢰성이다.** 반복 일정은 한 번 동기화되면 알람이 폰에 저장되어, 서버가 죽어 있든 네트워크가 끊겼든 매일 8시에 울린다. Web Push는 구독이 만료되거나 서버가 내려가면 **아무 소리 없이 조용히 안 온다** — 매일 챙겨야 하는 약에는 이 실패 방식이 나쁘다.

iOS 구독 캘린더의 알려진 약점(갱신이 느림)은 여기에 해당하지 않는다. 반복 알람은 갱신과 무관하게 로컬에서 울리기 때문이다. 갱신 지연은 "방금 만든 일정이 늦게 뜬다" 쪽에만 영향을 준다.

**.ics의 한계는 멍청하다는 것이다.** 이미 먹었어도 울리고, 누가 체크했는지 모른다. 그 두 가지가 2단계로 넘기는 이유다.

텔레그램은 채택하지 않는다. 확실하긴 한데 알림이 채팅방에 섞여서 묻히고, 앱 밖에 상태가 하나 더 생긴다. (카카오톡은 개인 개발자가 봇으로 알림을 보낼 방법이 사실상 없다. 알림톡은 사업자 등록이 필요하고, LINE Notify는 2025년 3월에 종료됐다.)

---

# 1단계 — .ics 피드 + 복약 체크 화면

인프라 변경 없이 지금 배포 상태 그대로 동작한다.

## 4.1 데이터 모델

`data/db.json` 최상위에 배열 두 개를 추가한다. 기존 `events`/`meals`와 같은 평면 배열 형태를 따른다.

```js
meds: [
  {
    id: 'm_xxx',
    profileId: 'p_dad',
    name: '혈압약',
    dose: '1정',              // 표시용 자유 문자열. 계산에 쓰지 않는다.
    times: ['08:00'],         // 하루에 여러 번이면 ['08:00', '20:00']
    days: 'daily',            // 'daily' | [0,1,2,3,4,5,6] (0=일요일)
    startDate: '2026-08-01',
    endDate: null,            // null = 무기한
    active: true,             // 잠시 중단은 삭제 대신 이 값으로. 기록이 남는다.
  },
]

medLogs: [
  { id: 'l_xxx', medId: 'm_xxx', date: '2026-08-01', time: '08:00', by: 'p_dad', at: '2026-08-01T08:12:00+09:00' },
]
```

설계 의도:

- **`times`가 배열인 이유** — "아빠 아침 8시"만 필요하지만, 하루 두 번 약이 나중에 생기면 레코드를 쪼개지 않고 시간만 추가하면 된다.
- **체크 기록이 별도 배열인 이유** — `meds`에 `checkedToday` 같은 걸 두면 날짜가 바뀔 때 초기화 로직이 필요하고 과거가 사라진다. 로그로 쌓으면 "이번 주 며칠 드셨나"를 그냥 셀 수 있고, 나중에 검진 그래프(`HealthChart`)에 복약 시작 시점을 겹쳐 그릴 수도 있다.
- **로그의 키는 `(medId, date, time)`** — 이 조합으로 존재하면 체크된 것, 없으면 안 된 것. 토글은 있으면 지우고 없으면 넣는다.
- **`by`를 남기는 이유** — 딸랑구가 아빠 대신 체크해줄 수 있다. "누가 확인했는지"가 남는 게 가족 앱에서는 의미가 있다.

`server/store.js`의 `#read()`가 `{ ...seed, ...saved }`로 병합하므로, 기존 `db.json`에 `meds` 키가 없어도 seed의 빈 배열이 그대로 살아남는다. 마이그레이션 코드는 필요 없다.

## 4.2 서버 변경

### `server/seed.js`
`meds: []`, `medLogs: []` 추가. 실제 약 이름은 개인정보이므로 검진 수치와 마찬가지로 **소스에 넣지 않는다** — 앱에서 입력한다.

프로필에 `calToken` 필드 추가 (§4.4).

### `server/mutations.js`
기존 패턴 그대로 4개.

```js
addMed:    (s, { med })      => { s.meds.push({ id: newId(), active: true, ...med }) }
updateMed: (s, { id, patch })=> { s.meds = s.meds.map((m) => (m.id === id ? { ...m, ...patch } : m)) }
removeMed: (s, { id })       => { s.meds = s.meds.filter((m) => m.id !== id)
                                  s.medLogs = s.medLogs.filter((l) => l.medId !== id) }
toggleMedLog: (s, { medId, date, time, by }) => {
  const hit = s.medLogs.find((l) => l.medId === medId && l.date === date && l.time === time)
  s.medLogs = hit ? s.medLogs.filter((l) => l !== hit)
                  : [...s.medLogs, { id: newId(), medId, date, time, by, at: nowIso() }]
}
```

`nowIso()`는 `server/util.js`에 추가.

### `server/ics.js` (신규)
의존성 없이 직접 생성한다. RFC 5545에서 틀리기 쉬운 부분:

- **줄바꿈은 반드시 CRLF (`\r\n`).** iOS가 여기에 특히 엄격하다.
- **75옥텟 폴딩.** 넘으면 CRLF + 공백 한 칸으로 접는다. 한글은 UTF-8 멀티바이트라 **글자 수가 아니라 옥텟 기준**으로 세야 하고, 멀티바이트 시퀀스 중간에서 자르면 깨진다.
- **TEXT 이스케이프** — `\` → `\\`, `;` → `\;`, `,` → `\,`, 줄바꿈 → `\n`.
- **UID는 절대 바뀌면 안 된다.** 피드를 다시 만들 때마다 UID가 달라지면 캘린더에 중복 일정이 쌓인다. `db.json`의 `id`를 그대로 쓴다 (`evt-<id>@rabbits`, `med-<id>-<time>@rabbits`).

시간대는 `TZID=Asia/Seoul`과 최소 VTIMEZONE 블록을 쓴다. 한국은 1988년 이후 서머타임이 없어서 고정 오프셋 한 줄이면 된다.

```
BEGIN:VTIMEZONE
TZID:Asia/Seoul
BEGIN:STANDARD
DTSTART:19880101T000000
TZOFFSETFROM:+0900
TZOFFSETTO:+0900
TZNAME:KST
END:STANDARD
END:VTIMEZONE
```

일정(시간 있음):

```
BEGIN:VEVENT
UID:evt-<id>@rabbits
DTSTAMP:<생성시각>Z
DTSTART;TZID=Asia/Seoul:20260803T150000
DURATION:PT1H
SUMMARY:치과 예약
LOCATION:서울치과 3층
BEGIN:VALARM
ACTION:DISPLAY
TRIGGER:-PT30M
DESCRIPTION:치과 예약
END:VALARM
END:VEVENT
```

일정(종일)은 `DTSTART;VALUE=DATE:20260803` + `DTEND`는 **다음 날**(종료일 배타적). 여기서 하루 밀리는 실수가 흔하다.

복약:

```
BEGIN:VEVENT
UID:med-<medId>-0800@rabbits
DTSTAMP:<생성시각>Z
DTSTART;TZID=Asia/Seoul:20260801T080000
DURATION:PT15M
RRULE:FREQ=DAILY
SUMMARY:혈압약 1정
BEGIN:VALARM
ACTION:DISPLAY
TRIGGER:PT0S
DESCRIPTION:약 드실 시간
END:VALARM
END:VEVENT
```

`days`가 배열이면 `RRULE:FREQ=WEEKLY;BYDAY=MO,WE,FR`. `endDate`가 있으면 `UNTIL` 추가. `active: false`인 약은 피드에서 뺀다.

캘린더 헤더:

```
BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//rabbits//KO
CALSCALE:GREGORIAN
METHOD:PUBLISH
X-WR-CALNAME:Rabbits — 깹띵
X-WR-TIMEZONE:Asia/Seoul
REFRESH-INTERVAL;VALUE=DURATION:PT1H
X-PUBLISHED-TTL:PT1H
```

`REFRESH-INTERVAL`은 권고일 뿐이라 iOS는 대체로 무시한다. 실제 주기는 사용자가 폰에서 정한다 (§4.5).

### `server/routes.js`
```js
api.get('/calendar/:token.ics', ...)
```
- `Content-Type: text/calendar; charset=utf-8`
- `Cache-Control: no-cache`
- `ETag`를 `state.rev`로 주면 변경 없을 때 304로 끝난다.

`DTSTAMP`를 매 요청 현재시각으로 넣으면 내용이 안 바뀌어도 본문이 매번 달라져서 ETag가 무의미해진다. `rev`에서 파생한 고정 타임스탬프를 쓰는 게 낫다.

## 4.3 피드는 사람별로 나눈다

`/api/calendar/<token>.ics` 하나당 한 사람이다. 이유는 단순하다 — **아빠 8시 복약 알람이 딸랑구 폰에서 울리면 안 된다.**

각 피드에 담기는 것:
- 그 사람의 일정 (`profileId === 본인`)
- 가족 공용 일정 (`profileId === 'family'`)
- 그 사람의 복약 (`active`인 것만)

`eventMembers()`(`src/lib/date.js`)가 이미 다중 참여자를 처리하므로, 서버에서도 같은 규칙으로 판정한다. 로직이 두 군데로 갈라지지 않게 주의.

## 4.4 구독 URL과 토큰

프로필 id(`p_dad`)를 URL에 그대로 쓰면 추측이 너무 쉽다. 프로필마다 `calToken`(랜덤 16자)을 두고 그걸 경로에 쓴다.

```
webcal://rabbits-home.duckdns.org:8088/api/calendar/<calToken>.ics
```

`webcal://` 스킴으로 링크를 걸면 iOS·안드로이드에서 탭 한 번에 구독 등록 창이 뜬다. 프로필 화면(`src/screens/Records.jsx`)에 "휴대폰 캘린더에 연결" 버튼으로 넣는다.

**남는 위험**: 평문 HTTP라 토큰이 URL에 노출되고, 같은 네트워크에서 들여다보면 읽힌다. 캘린더 앱은 이 URL을 주기적으로 재요청하므로 노출 창이 계속 열려 있다. 2단계 HTTPS 전환이 이걸 닫는다. 그 전까지는 감수하는 항목으로 둔다.

## 4.5 가족이 직접 해야 하는 설정

**iOS** — 설정 → 캘린더 → 계정 → 계정 추가 → 기타 → 구독 캘린더 추가 (또는 앱에서 `webcal://` 버튼 탭). 등록 후 **같은 화면에서 "가져오기 빈도"를 반드시 확인**한다. 기본값이 주별로 잡히는 경우가 있고, 그러면 새 일정이 며칠 뒤에 뜬다. 시간별 또는 15분으로 바꾼다.

복약 알람은 반복 일정이라 이 주기와 무관하게 매일 울린다. 빈도 설정은 일정 쪽에만 영향을 준다.

**안드로이드** — 구글 캘린더 웹(달력 추가 → URL로 추가)에서 등록해야 한다. 폰 앱에서는 URL 구독을 못 넣는다. 구글은 갱신 주기를 자체 판단하며 보통 몇 시간에서 하루까지 걸린다. 즉시성이 필요하면 2단계 푸시를 기다리는 게 맞다.

## 4.6 클라이언트 변경

새 파일:
- `src/lib/meds.js` — 순수 함수. `health.js`/`Health.jsx`가 나뉜 방식과 같게 간다. (오늘 복용해야 할 목록 계산, 체크 여부 판정, 연속 복용일수)
- `src/screens/Meds.jsx` — 화면.

수정:
- `src/components/Icons.jsx` — `IconPill` 추가
- `src/components/TabBar.jsx` — 식사 → 복약 교체 (§6 결정 필요)
- `src/App.jsx` — 라우트
- `src/lib/store.jsx` — 액션 4개 + **`pickData()`에 `meds`, `medLogs` 추가** (여기 빠뜨리면 서버에 저장은 되는데 화면에 아무것도 안 나온다. 놓치기 쉬운 지점)
- `src/screens/Records.jsx` — 캘린더 연결 버튼

체크 토글은 낙관적 업데이트를 붙인다. 기존 `toggleShopping` 패턴 그대로.

화면 구성:
- 상단 — 오늘 시간대별 체크 그리드. 가족 전원이 한눈에 보이게 사람별 행.
- 지난 시각인데 미체크면 시각적으로 구분한다. (8시가 지났는데 안 눌렸으면 그게 핵심 정보)
- 하단 — 이번 주 7일 히트맵. 연속 복용일수.
- 약 추가·수정은 `Sheet`로. 사람 선택은 기존 `picker` 패턴, 시간은 여러 개 추가 가능하게.

`src/screens/Widget.jsx`에 "미체크" 한 줄을 넣을 수 있지만 1단계 필수는 아니다.

---

# 2단계 — HTTPS 전환 후 Web Push

## 5.1 NAS 설정 (직접 하셔야 함)

1. **DSM → 제어판 → 로그인 포털 → 고급 → 역방향 프록시 → 생성**
   - 소스: HTTPS / `rabbits-home.duckdns.org` / 포트 (443을 쓸 수 있으면 443, 아니면 8443 등)
   - 대상: HTTP / `localhost` / `3001` (컨테이너가 8088로 매핑돼 있으면 8088)
2. **제어판 → 보안 → 인증서**에서 방금 만든 역방향 프록시 항목에 기존 `rabbits-home.duckdns.org` 인증서를 지정
3. **공유기 포트포워딩** — 고른 HTTPS 포트를 NAS로 연다. (지금 443이 닫혀 있으니 이 단계가 필요)
4. 확인: `curl -I https://rabbits-home.duckdns.org/` 가 200

주의: 인증서 이름이 `rabbits-home.duckdns.org` 하나뿐이므로 **같은 호스트명으로 접속해야** 한다. IP(`183.104.233.134`)로 붙으면 인증서 불일치가 나고, iOS는 그 경우 서비스워커를 등록하지 않는다.

전환 후 가족들은 **홈 화면 아이콘을 지우고 HTTPS 주소로 다시 추가해야 한다.** 기존 웹클립은 HTTP 주소를 물고 있어서 그대로 두면 계속 서비스워커 없이 돈다.

## 5.2 서버

- `web-push` 패키지 추가. VAPID 키는 1회 생성해서 `docker-compose.yml` 환경변수로. **키가 바뀌면 기존 구독이 전부 무효화**되므로 `data/`에 두고 보존하는 편이 안전하다.
- `db.json`에 `pushSubs: [{ id, profileId, endpoint, keys, ua, createdAt }]`
- `POST /api/push/subscribe`, `POST /api/push/unsubscribe`
- 스케줄러: 1분마다 도는 `setInterval`. 발송 대상은 (a) 알림 시각이 된 일정, (b) 시각이 됐는데 `medLogs`에 체크가 없는 약.
  - **중복 발송 방지가 핵심.** 발송 건마다 `(대상, 날짜, 시각)` 키로 `sentAt`을 남기고, 이미 있으면 건너뛴다. 컨테이너가 재시작해도 유지되게 `db.json`에 쓴다.
  - 발송 실패에 410/404가 오면 그 구독은 죽은 것이다. 즉시 지운다. 안 지우면 매분 실패가 쌓인다.

## 5.3 클라이언트

`vite.config.js`의 `VitePWA`를 `strategies: 'injectManifest'`로 바꾸고 `src/sw.js`를 직접 작성해야 한다. 지금 기본값(`generateSW`)은 서비스워커를 자동 생성해서 `push`·`notificationclick` 핸들러를 넣을 자리가 없다. 큰 변경은 아니지만 캐싱 동작이 달라지므로 배포 후 한 번 확인이 필요하다.

프로필 화면에 알림 토글. 권한 요청은 **반드시 사용자 탭(제스처) 안에서** 호출해야 iOS가 받아준다. 자동으로 띄우면 조용히 거부된다.

**앱을 열 때마다 구독을 갱신한다.** iOS는 앱을 오래 안 열면 푸시 구독을 만료시키는데, 이때 아무 신호가 없어서 사용자는 알림이 오는 줄 알고 있게 된다. `getSubscription()`으로 확인하고 없으면 다시 구독한 뒤 서버에 보낸다.

## 5.4 1단계와의 관계

Web Push가 붙어도 **.ics 피드는 유지한다.** 푸시가 조용히 실패해도 캘린더 알람은 계속 울리는, 이중화 역할이다.

다만 복약이 이중으로 울리는 게 성가시면 그때 선택하게 만든다. 프로필별로 "복약 알림 방식: 캘린더 / 푸시" 토글 하나.

푸시가 추가하는 것:
- 이미 체크했으면 안 울리기
- 정한 시각까지 미체크면 다른 가족에게 알리기
- 일정 변경이 즉시 반영

---

# 6. 결정이 필요한 것

**식사 탭 처리.** 탭바가 이미 5개라 복약을 더하면 6개가 되어 모바일에서 좁다. 식사를 빼고 그 자리를 복약에 주는 걸 권한다. 데이터(`meals`)는 지우지 말고 화면만 내리면 나중에 되살릴 수 있다.

**장보기 잔여 코드.** `Shopping.jsx`는 지워졌는데 `server/mutations.js`의 뮤테이션 3개, `src/lib/store.jsx`의 액션 3개, `seed.js`의 시드 데이터가 남아 있다. 되살릴 계획이 없으면 이번에 같이 정리한다.

**API 인증 (§2.4).** 이번 범위 밖이지만, 복약 정보가 들어가면 노출되는 개인정보가 늘어난다. HTTPS 전환(2단계)과 같이 처리하는 게 자연스럽다. 가족만 쓰는 앱이니 공유 비밀번호 하나를 헤더로 넘기는 정도면 충분하고, 캘린더 피드는 토큰이 이미 인증 역할을 하므로 예외로 둔다.

**복약 기록과 검진 그래프 연결.** `HealthChart`에 복약 시작 시점을 세로선으로 얹으면 "약을 바꾸고 수치가 어떻게 변했나"가 그래프에서 바로 보인다. 1단계 필수는 아니고, 데이터가 쌓인 뒤 얹으면 된다.
