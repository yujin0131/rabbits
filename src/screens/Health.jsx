import { useMemo, useState } from 'react'
import { useStore } from '../lib/store.jsx'
import { AppHeader } from '../components/AppHeader.jsx'
import { Avatar, avatarBg } from '../components/Avatar.jsx'
import { Sheet } from '../components/Sheet.jsx'
import { HealthChart } from '../components/HealthChart.jsx'
import { IconPencil, IconPlus, IconTrash } from '../components/Icons.jsx'
import { todayKey } from '../lib/date.js'
import {
  CAT_ORDER, BODY_METRIC_IDS, catSort, byDateAsc, countValues, groupByCat, statusOf, refText, bmiOf, seriesOf,
} from '../lib/health.js'

export default function Health() {
  const { profiles, health, currentId, addHealthRecord, updateHealthRecord, removeHealthRecord, addMetric, setTracked } = useStore()
  const [who, setWho] = useState(currentId || profiles[0]?.id)
  const [adding, setAdding] = useState(false)
  const [editId, setEditId] = useState(null)
  const [settings, setSettings] = useState(false)
  const [addingMetric, setAddingMetric] = useState(false)

  const metrics = health?.metrics || []
  const trackedIds = health?.tracked?.[who] ?? BODY_METRIC_IDS
  const records = useMemo(
    () => (health?.records || []).filter((r) => r.profileId === who).sort(byDateAsc),
    [health, who],
  )
  const person = profiles.find((p) => p.id === who)

  // 값이 하나라도 있는 항목만 카테고리별로 묶기
  const groups = useMemo(() => {
    const active = metrics
      .map((m) => ({ metric: m, series: seriesOf(records, m.id) }))
      .filter((x) => x.series.length > 0)
    const byCat = {}
    for (const item of active) (byCat[item.metric.cat] ??= []).push(item)
    return Object.keys(byCat).sort(catSort).map((cat) => ({ cat, items: byCat[cat] }))
  }, [metrics, records])

  const trackedMetrics = metrics.filter((m) => trackedIds.includes(m.id))
  const editing = records.find((r) => r.id === editId) || null
  // 편집 시엔 추적 항목 + 이미 값이 들어있는 항목을 모두 보여준다(기존 값이 숨어서 사라지지 않도록).
  const editMetrics = editing
    ? metrics.filter((m) => trackedIds.includes(m.id) || (editing.values?.[m.id] != null && editing.values[m.id] !== ''))
    : []

  return (
    <>
      {/* 헤더 + 멤버 선택은 스크롤에서 빼서 고정 — 사람을 바꿀 때 위로 밀려 잘리지 않도록. */}
      <div className="hz-top">
        <AppHeader date="가족 건강" title="건강 기록" />
        <div className="hz-mems">
          {profiles.map((p) => (
            <button key={p.id} className={p.id === who ? 'hz-mem on' : 'hz-mem'} onClick={() => setWho(p.id)}>
              <span className="hz-mem-av" style={{ background: avatarBg(p) }}><Avatar profile={p} /></span>
              <span className="hz-mem-nm">{p.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="screen-scroll hz-scroll">
        <div className="hz-actions">
          <button className="btn-primary" onClick={() => setAdding(true)}><IconPlus /> 검진 기록 추가</button>
          <button className="hz-ghost" onClick={() => setSettings(true)}>항목 설정</button>
        </div>

        {groups.length === 0 ? (
          <div className="empty" style={{ padding: '48px 24px' }}>
            {person?.name}님의 검진 기록이 없어요.<br />“검진 기록 추가”로 수치를 입력해보세요.
          </div>
        ) : (
          groups.map(({ cat, items }) => (
            <div key={cat} className="hz-cat">
              <div className="hz-cat-h">{cat}</div>
              {items.map(({ metric, series }) => <MetricCard key={metric.id} metric={metric} series={series} />)}
            </div>
          ))
        )}

        {records.length > 0 && (
          <div className="hz-cat">
            <div className="hz-cat-h">기록 목록</div>
            <div className="card pad">
              <div className="nas-list">
                {[...records].reverse().map((r) => {
                  const n = countValues(metrics, r)
                  return (
                    <div key={r.id} className="hz-recrow">
                      <button className="hz-recrow-body" onClick={() => setEditId(r.id)}>
                        <span className="nas-name">{r.date}</span>
                        <span className="nas-sub">{n}개 항목</span>
                      </button>
                      <button className="hz-del" onClick={() => setEditId(r.id)} aria-label="편집"><IconPencil /></button>
                      <button className="hz-del" onClick={() => { if (window.confirm(`${r.date} 기록을 삭제할까요?`)) removeHealthRecord(r.id) }} aria-label="삭제"><IconTrash /></button>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {adding && (
          <RecordSheet
            title={`${person?.name || ''} 검진 기록 추가`}
            metrics={trackedMetrics}
            onClose={() => setAdding(false)}
            onSave={(date, values) => { addHealthRecord({ profileId: who, date, values }); setAdding(false) }}
          />
        )}
        {editing && (
          <RecordSheet
            key={editing.id}
            title={`${person?.name || ''} 검진 기록 편집`}
            metrics={editMetrics}
            record={editing}
            onClose={() => setEditId(null)}
            onSave={(date, values) => { updateHealthRecord(editing.id, { date, values }); setEditId(null) }}
          />
        )}
        {settings && (
          <TrackedSheet
            metrics={metrics}
            selected={trackedIds}
            personName={person?.name}
            onClose={() => setSettings(false)}
            onSave={(ids) => { setTracked(who, ids); setSettings(false) }}
            onAddNew={() => { setSettings(false); setAddingMetric(true) }}
          />
        )}
        {addingMetric && (
          <AddMetricSheet
            cats={CAT_ORDER}
            onClose={() => setAddingMetric(false)}
            onSave={(metric) => { addMetric(metric, who); setAddingMetric(false) }}
          />
        )}
      </div>
    </>
  )
}

function MetricCard({ metric, series }) {
  const last = series[series.length - 1]
  const st = statusOf(metric, last.raw)
  const numPoints = metric.type === 'num'
    ? series.map((s) => ({ date: s.date, value: Number(s.raw) })).filter((p) => Number.isFinite(p.value))
    : []

  return (
    <div className="card pad hz-metric">
      <div className="hz-metric-h">
        <div className="hz-metric-name">
          {metric.label}{metric.unit ? <span className="hz-unit"> {metric.unit}</span> : null}
        </div>
        <div className="hz-metric-val">
          <b>{last.raw}</b>
          {st && <span className={`hz-badge ${st.c}`}>{st.t}</span>}
        </div>
      </div>
      {refText(metric) && <div className="hz-ref-text">참고치 {refText(metric)}</div>}
      {numPoints.length > 0 && <HealthChart points={numPoints} low={metric.low} high={metric.high} />}
    </div>
  )
}

// 검진 기록 추가/편집 공용 시트. record를 주면 편집 모드(기존 값·날짜를 채운 채로 시작).
function RecordSheet({ title, metrics, record, onClose, onSave }) {
  const editMode = !!record
  const [date, setDate] = useState(record?.date || todayKey())
  const [form, setForm] = useState(() => {
    const v = record?.values || {}
    return Object.fromEntries(Object.entries(v).map(([id, raw]) => [id, String(raw)]))
  })
  const set = (id, v) => setForm((f) => ({ ...f, [id]: v }))

  const save = () => {
    const values = {}
    for (const m of metrics) {
      const raw = form[m.id]
      if (raw == null || String(raw).trim() === '') continue
      values[m.id] = m.type === 'num' ? Number(raw) : String(raw).trim()
    }
    const bmi = bmiOf(form.height, form.weight)
    if (bmi != null && values.bmi == null) values.bmi = bmi
    if (!editMode && Object.keys(values).length === 0) { onClose(); return }
    onSave(date, values)
  }

  return (
    <Sheet title={title} onClose={onClose}>
      <div className="field">
        <div className="field-lead">검진일</div>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>
      <div className="hz-form">
        {groupByCat(metrics).map(({ cat, items }) => (
          <div key={cat} className="hz-form-cat">
            <div className="hz-form-cat-h">{cat}</div>
            {items.map((m) => (
              <label key={m.id} className="hz-input-row">
                <span className="hz-input-lab">{m.label}{m.unit ? ` (${m.unit})` : ''}</span>
                <input
                  className="hz-input"
                  inputMode={m.type === 'num' ? 'decimal' : 'text'}
                  value={form[m.id] ?? ''}
                  placeholder={m.id === 'bmi' ? '자동 계산' : (refText(m) || '')}
                  onChange={(e) => set(m.id, e.target.value)}
                />
              </label>
            ))}
          </div>
        ))}
      </div>
      <button className="btn-primary" onClick={save}>저장</button>
      <div className="fld-hint" style={{ marginTop: 8 }}>
        {editMode
          ? '값을 비우면 그 항목은 이 기록에서 지워져요. 검진일도 고칠 수 있어요.'
          : '입력한 항목만 저장돼요. 키·몸무게를 넣으면 BMI는 자동 계산됩니다.'}
      </div>
    </Sheet>
  )
}

function TrackedSheet({ metrics, selected, personName, onClose, onSave, onAddNew }) {
  const [sel, setSel] = useState(() => new Set(selected))
  const toggle = (id) => setSel((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })

  return (
    <Sheet title={`${personName || ''} 기록 항목`} onClose={onClose}>
      <div className="fld-hint" style={{ marginBottom: 8 }}>이 사람의 검진에서 기록할 항목만 켜두세요.</div>
      <div className="hz-form">
        {groupByCat(metrics).map(({ cat, items }) => (
          <div key={cat} className="hz-form-cat">
            <div className="hz-form-cat-h">{cat}</div>
            {items.map((m) => (
              <label key={m.id} className="hz-check-row">
                <span className="hz-input-lab">{m.label}{m.unit ? ` (${m.unit})` : ''}</span>
                <input type="checkbox" className="hz-check" checked={sel.has(m.id)} onChange={() => toggle(m.id)} />
              </label>
            ))}
          </div>
        ))}
      </div>
      <button className="hz-ghost" style={{ width: '100%', marginBottom: 8 }} onClick={onAddNew}>+ 새 검사 항목 만들기</button>
      <button className="btn-primary" onClick={() => onSave([...sel])}>저장</button>
    </Sheet>
  )
}

function AddMetricSheet({ cats, onClose, onSave }) {
  const [label, setLabel] = useState('')
  const [cat, setCat] = useState(cats[0] || '기타')
  const [unit, setUnit] = useState('')
  const [type, setType] = useState('num')
  const [low, setLow] = useState('')
  const [high, setHigh] = useState('')
  const [ref, setRef] = useState('')

  const save = () => {
    if (!label.trim()) return
    const m = { cat: cat.trim() || '기타', label: label.trim(), unit: unit.trim(), type }
    if (type === 'num') {
      if (low !== '') m.low = Number(low)
      if (high !== '') m.high = Number(high)
    } else if (ref.trim()) {
      m.ref = ref.trim()
    }
    onSave(m)
  }

  return (
    <Sheet title="검진 항목 추가" onClose={onClose}>
      <div className="field">
        <div className="field-lead">항목 이름</div>
        <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="예: 당화혈색소(HbA1c)" autoFocus />
      </div>
      <div className="field">
        <div className="field-lead">분류</div>
        <input value={cat} onChange={(e) => setCat(e.target.value)} placeholder="예: 일반화학" list="hz-cats" />
        <datalist id="hz-cats">{cats.map((c) => <option key={c} value={c} />)}</datalist>
      </div>
      <div className="hz-seg">
        <button className={type === 'num' ? 'on' : ''} onClick={() => setType('num')}>수치 (그래프)</button>
        <button className={type === 'text' ? 'on' : ''} onClick={() => setType('text')}>정성 (양성/음성 등)</button>
      </div>
      {type === 'num' ? (
        <>
          <div className="field">
            <div className="field-lead">단위</div>
            <input value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="예: mg/dL, %" />
          </div>
          <div className="sheet row">
            <div className="field" style={{ flex: 1 }}>
              <div className="field-lead">정상 최저</div>
              <input inputMode="decimal" value={low} onChange={(e) => setLow(e.target.value)} placeholder="선택" />
            </div>
            <div className="field" style={{ flex: 1 }}>
              <div className="field-lead">정상 최고</div>
              <input inputMode="decimal" value={high} onChange={(e) => setHigh(e.target.value)} placeholder="선택" />
            </div>
          </div>
        </>
      ) : (
        <div className="field">
          <div className="field-lead">정상값</div>
          <input value={ref} onChange={(e) => setRef(e.target.value)} placeholder="예: Negative" />
        </div>
      )}
      <button className="btn-primary" disabled={!label.trim()} onClick={save}>추가</button>
    </Sheet>
  )
}
