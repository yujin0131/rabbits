// 검진 수치 추이 선그래프 (의존성 없는 순수 SVG).
// points: [{ date, value }] 날짜 오름차순. low/high = 정상범위(있으면 초록 띠로 표시).
export function HealthChart({ points, low, high }) {
  const W = 320, H = 132, padL = 10, padR = 10, padT = 14, padB = 20
  const innerW = W - padL - padR
  const innerH = H - padT - padB

  const vals = points.map((p) => p.value)
  const refs = [low, high].filter((v) => v != null && Number.isFinite(v))
  const all = [...vals, ...refs]
  let min = Math.min(...all)
  let max = Math.max(...all)
  if (!Number.isFinite(min) || !Number.isFinite(max)) { min = 0; max = 1 }
  if (min === max) { min -= 1; max += 1 }
  const pad = (max - min) * 0.15
  min -= pad; max += pad

  const x = (i) => padL + (points.length <= 1 ? innerW / 2 : (i / (points.length - 1)) * innerW)
  const y = (v) => padT + (1 - (v - min) / (max - min)) * innerH
  const clampY = (v) => Math.max(padT, Math.min(padT + innerH, y(v)))

  const bandTop = high != null ? clampY(high) : padT
  const bandBot = low != null ? clampY(low) : padT + innerH
  const outOf = (v) => (high != null && v > high) || (low != null && v < low)

  const line = points.map((p, i) => `${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ')

  // 여러 해에 걸치면 연도까지 표시
  const multiYear = new Set(points.map((p) => (p.date || '').slice(0, 4))).size > 1
  const fmt = (d) => {
    if (!d) return ''
    const [y2, m, day] = d.split('-')
    if (!m || !day) return d
    return multiYear ? `${y2.slice(2)}.${Number(m)}.${Number(day)}` : `${Number(m)}/${Number(day)}`
  }

  // 참고치 라벨은 왼쪽 끝에 둔다(오른쪽은 마지막 점의 수치 라벨 자리).
  const refLabels = [
    high != null ? clampY(high) - 3 : null,
    low != null ? clampY(low) + 11 : null,
  ].filter((v) => v != null)

  // 소수점 자리수는 시계열 안에서 통일 (9, 9.4, 9.7 → 9.0, 9.4, 9.7)
  const dec = Math.max(...points.map((p) => (String(p.value).split('.')[1] || '').length))
  const fmtVal = (v) => v.toFixed(dec)

  // 점의 수치 라벨: 기본은 점 위. 위가 잘리거나 왼쪽 참고치 라벨과 겹치면 점 아래로 내린다.
  const labelY = (v, i) => {
    const above = y(v) - 7
    if (above < 9) return y(v) + 14
    if (i === 0 && refLabels.some((ry) => Math.abs(above - ry) < 11)) return y(v) + 14
    return above
  }

  return (
    <svg className="hz-chart" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img">
      {(low != null || high != null) && (
        <rect x={padL} y={bandTop} width={innerW} height={Math.max(0, bandBot - bandTop)} className="hz-band" />
      )}
      {high != null && <line x1={padL} x2={padL + innerW} y1={clampY(high)} y2={clampY(high)} className="hz-ref" />}
      {low != null && <line x1={padL} x2={padL + innerW} y1={clampY(low)} y2={clampY(low)} className="hz-ref" />}
      {high != null && <text x={padL} y={clampY(high) - 3} className="hz-reflab" textAnchor="start">{high}</text>}
      {low != null && <text x={padL} y={clampY(low) + 11} className="hz-reflab" textAnchor="start">{low}</text>}

      {points.length > 1 && <polyline points={line} className="hz-line" />}

      {points.map((p, i) => (
        <circle key={i} cx={x(i)} cy={y(p.value)} r={i === points.length - 1 ? 4 : 3}
          className={outOf(p.value) ? 'hz-dot out' : 'hz-dot'} />
      ))}

      {points.map((p, i) => (
        <text
          key={`v${i}`}
          x={x(i)}
          y={labelY(p.value, i)}
          className={outOf(p.value) ? 'hz-vlab out' : 'hz-vlab'}
          textAnchor={i === 0 ? 'start' : i === points.length - 1 ? 'end' : 'middle'}
        >
          {fmtVal(p.value)}
        </text>
      ))}

      {points.length === 1 ? (
        <text x={x(0)} y={H - 6} className="hz-xlab" textAnchor="middle">{fmt(points[0].date)}</text>
      ) : (
        <>
          <text x={padL} y={H - 6} className="hz-xlab" textAnchor="start">{fmt(points[0].date)}</text>
          <text x={padL + innerW} y={H - 6} className="hz-xlab" textAnchor="end">{fmt(points[points.length - 1].date)}</text>
        </>
      )}
    </svg>
  )
}
