// NAS(Synology File Station) 접속 유틸.
// - 각 프로필은 NAS 로그인 계정(nasAccount)을 가진다. 로그인하면 그 계정이 접근 가능한
//   공유폴더/home 이 File Station 사이드바에 표시된다.
// - 시놀로지 기본 로그인 페이지는 아이디를 URL로 미리 채울 수 없어서,
//   rabbits 안에서 계정(자동)+비밀번호를 받아 시놀로지 인증 API로 직접 로그인한다.
// 배포 환경이 다르면 VITE_NAS_URL 로 호스트를 덮어쓴다.
const HOST = (import.meta.env.VITE_NAS_URL || 'https://rabbits-home.duckdns.org:5001').replace(/\/+$/, '')
const APP = 'SYNO.SDS.App.FileStation3.Instance'

// File Station 앱을 여는 URL. (로그인된 세션 전제)
// 특정 폴더로 바로 진입하는 딥링크(openfile=...)는 이 NAS의 File Station이 최상위
// 공유폴더에 대해 지원하지 않아("대상 폴더가 존재하지 않습니다") File Station만 연다.
// 로그인한 계정 기준으로 그 사람 공유폴더/home 이 사이드바에 뜬다.
export function nasFileStationUrl() {
  return `${HOST}/webman/index.cgi?launchApp=${APP}`
}

// 계정+비밀번호로 시놀로지에 로그인한 뒤 File Station을 연다.
// 동작 원리:
//  1) 팝업을 auth.cgi(GET)로 이동시킨다 → 새 창은 시놀로지 도메인의 최상위 탐색이라
//     세션 쿠키가 first-party로 심긴다.
//  2) 잠깐 뒤 같은 창을 File Station으로 이동시키면 로그인된 상태로 열린다.
// GET을 쓰는 이유: rabbits와 NAS는 다른 사이트(cross-site)라, POST로 로그인하면
// SameSite=Lax 세션 쿠키가 브라우저에 저장되지 않아 로그인 화면이 다시 뜬다. GET은 저장됨.
// (비밀번호가 팝업 URL에 잠깐 들어가지만, 그 창은 곧바로 File Station으로 전환되고 닫으면 사라진다.)
// 반환: 팝업이 열렸으면 true, 브라우저가 팝업을 막았으면 false.
export function nasOpenAsUser({ account, password }) {
  const params = new URLSearchParams({
    api: 'SYNO.API.Auth',
    version: '3',
    method: 'login',
    session: 'FileStation',
    format: 'cookie',
    account: (account || '').trim(),
    passwd: password || '',
  })
  const authUrl = `${HOST}/webapi/auth.cgi?${params.toString()}`

  // 사용자 클릭(제스처) 안에서 동기적으로 열어야 팝업 차단을 피한다.
  const win = window.open(authUrl, 'rabbitsNas')
  if (!win) return false

  // 쿠키가 심긴 뒤 File Station으로 전환. (LAN 기준 넉넉히)
  setTimeout(() => {
    try { win.location = nasFileStationUrl() } catch { /* 창이 닫혔을 수 있음 */ }
  }, 1800)

  return true
}
