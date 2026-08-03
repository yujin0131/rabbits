// 건강 기록 도메인 로직 (순수 함수). UI(Health.jsx)와 분리해 재사용·테스트가 쉽도록.

// 카테고리 표시 순서. '신체'만 우리 항목이고 '일반화학'은 병원 앱 순서를 따른다.
// 서버(seed.js)의 cat 값과 문자열이 일치해야 한다.
export const CAT_ORDER = ['신체', '일반화학']

// 모든 사람이 기본으로 기록하는 신체계측 항목 (새 프로필 기본 추적 항목).
// 서버(seed.js)의 BODY_METRIC_IDS와 값이 일치해야 한다.
export const BODY_METRIC_IDS = ['height', 'weight', 'bmi', 'waist', 'sbp', 'dbp']

export const catSort = (a, b) => {
  const ia = CAT_ORDER.indexOf(a), ib = CAT_ORDER.indexOf(b)
  return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib)
}

// 날짜 오름차순 (동일 날짜는 순서 유지).
export const byDateAsc = (a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0)

export function groupByCat(metrics) {
  const byCat = {}
  for (const m of metrics) (byCat[m.cat] ??= []).push(m)
  return Object.keys(byCat).sort(catSort).map((cat) => ({ cat, items: byCat[cat] }))
}

// 값의 상태(정상/높음/낮음/주의). 판정 불가면 null.
export function statusOf(metric, v) {
  if (v == null || v === '') return null
  if (metric.type === 'text') {
    if (!metric.ref) return null
    return String(v).trim().toLowerCase() === String(metric.ref).trim().toLowerCase()
      ? { t: '정상', c: 'ok' } : { t: '주의', c: 'warn' }
  }
  const n = Number(v)
  if (!Number.isFinite(n)) return null
  if (metric.low == null && metric.high == null) return null // 참고치 없음 → 판정 안 함
  if (metric.high != null && n > metric.high) return { t: '높음', c: 'hi' }
  if (metric.low != null && n < metric.low) return { t: '낮음', c: 'lo' }
  return { t: '정상', c: 'ok' }
}

// 참고치 표시 문자열.
export const refText = (m) =>
  m.type === 'text' ? (m.ref ? `정상 ${m.ref}` : '') :
  m.low != null && m.high != null ? `${m.low}~${m.high}` :
  m.high != null ? `≤ ${m.high}` : m.low != null ? `≥ ${m.low}` : ''

// 키(cm)·몸무게(kg) → BMI (소수 1자리). 유효하지 않으면 null.
export function bmiOf(height, weight) {
  const h = Number(height), w = Number(weight)
  if (!(h > 0) || !(w > 0)) return null
  return Math.round((w / Math.pow(h / 100, 2)) * 10) / 10
}

// 기록에 들어있는 값 개수. 카탈로그에서 빠진 항목(예전 뇨 검사·CBC)은 세지 않는다.
export const countValues = (metrics, record) =>
  metrics.filter((m) => record.values?.[m.id] != null && record.values[m.id] !== '').length

// 한 사람의 특정 항목 시계열: [{ date, raw }] (기록은 날짜 오름차순 가정).
export function seriesOf(records, metricId) {
  return records
    .filter((r) => r.values?.[metricId] != null && r.values[metricId] !== '')
    .map((r) => ({ date: r.date, raw: r.values[metricId] }))
}
