import { useState } from 'react'
import { useStore } from '../lib/store.jsx'
import { AppHeader } from '../components/AppHeader.jsx'
import { IconPlus, IconCheck, IconTrash } from '../components/Icons.jsx'
import { todayKey, weekKeys, relativeLabel } from '../lib/date.js'

const CATS = ['채소·과일', '정육·계란', '유제품', '기타']

export default function Shopping() {
  const { shopping, addShopping, toggleShopping, removeShopping } = useStore()
  const [scope, setScope] = useState('today')
  const [name, setName] = useState('')
  const today = todayKey()

  const add = () => {
    if (!name.trim()) return
    addShopping({ name: name.trim(), qty: '', category: '기타', date: today })
    setName('')
  }

  const todayItems = shopping.filter((i) => i.date === today)

  return (
    <div className="screen-scroll">
      <AppHeader date="함께 채우는" title="장보기" />

      <div className="seg">
        <button className={scope === 'today' ? 'on' : ''} onClick={() => setScope('today')}>오늘치</button>
        <button className={scope === 'week' ? 'on' : ''} onClick={() => setScope('week')}>이번 주</button>
      </div>

      {scope === 'today' ? (
        <div className="card pad">
          {todayItems.length === 0 ? (
            <div className="empty">담아둔 항목이 없어요</div>
          ) : (
            CATS.filter((cat) => todayItems.some((i) => i.category === cat)).map((cat) => (
              <div key={cat}>
                <div className="catlabel">{cat}</div>
                {todayItems.filter((i) => i.category === cat).map((i) => (
                  <Row key={i.id} item={i} onToggle={toggleShopping} onRemove={removeShopping} />
                ))}
              </div>
            ))
          )}
        </div>
      ) : (
        weekKeys(today)
          .filter((k) => shopping.some((i) => i.date === k))
          .map((k) => {
            const items = shopping.filter((i) => i.date === k)
            return (
              <div key={k} className="card pad">
                <div className="card-h">
                  <span className="t">{relativeLabel(k)}</span>
                  <span className="more">{items.filter((i) => i.done).length} / {items.length}</span>
                </div>
                {items.map((i) => <Row key={i.id} item={i} onToggle={toggleShopping} onRemove={removeShopping} />)}
              </div>
            )
          })
      )}
      {scope === 'week' && !shopping.some((i) => weekKeys(today).includes(i.date)) && (
        <div className="empty">이번 주 장보기 항목이 없어요</div>
      )}

      <div className="addbar">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
          placeholder="오늘 살 것 추가하기"
        />
        <button className="plus" onClick={add} aria-label="추가"><IconPlus /></button>
      </div>
    </div>
  )
}

function Row({ item, onToggle, onRemove }) {
  return (
    <div className={item.done ? 'chk done' : 'chk'}>
      <button className="box-btn" onClick={() => onToggle(item.id)} aria-label="완료 토글"
        style={{ background: 'none', border: 0, padding: 0, display: 'flex', alignItems: 'center', gap: 11, flex: 1, color: 'inherit', font: 'inherit', textAlign: 'left' }}>
        <span className={item.done ? 'box on' : 'box'}>{item.done && <IconCheck />}</span>
        <span className="label">{item.name}</span>
      </button>
      {item.qty && <span className="qty">{item.qty}</span>}
      <button className="icon-btn del" onClick={() => onRemove(item.id)} aria-label="삭제"><IconTrash /></button>
    </div>
  )
}
