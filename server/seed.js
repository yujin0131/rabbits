import { addDays, newId, today } from './util.js'

export function createSeed() {
  const t = today()
  return {
    rev: 1,
    profiles: [
      { id: 'p_dad', name: '깹띵', character: 'lion', bg: '#F7E6C8' },
      { id: 'p_mom', name: '투자의 신', character: 'deer', bg: '#F1E2CF' },
      { id: 'p_kid', name: '딸랑구', character: 'duck', bg: '#FBE3EC' },
    ],
    events: [
      { id: newId(), profileId: 'p_kid', title: '치과 예약', date: t, time: '15:00', place: '서울치과 3층' },
      { id: newId(), profileId: 'p_mom', title: '축구 교실', date: t, time: '17:00', place: '한강 운동장' },
      { id: newId(), profileId: 'family', title: '할머니 생신', date: addDays(t, 3), time: '', place: '가족 모임' },
    ],
    shopping: [
      { id: newId(), name: '두부', qty: '1모', category: '기타', done: true, date: t },
      { id: newId(), name: '대파', qty: '1단', category: '채소·과일', done: false, date: t },
      { id: newId(), name: '계란', qty: '한 판', category: '정육·계란', done: false, date: t },
      { id: newId(), name: '애호박', qty: '2개', category: '채소·과일', done: false, date: t },
      { id: newId(), name: '소고기 국거리', qty: '300g', category: '정육·계란', done: true, date: t },
      { id: newId(), name: '된장', qty: '1통', category: '기타', done: false, date: t },
    ],
    meals: [
      { id: newId(), date: t, slot: 'breakfast', dish: '전복죽', by: 'p_mom' },
      { id: newId(), date: t, slot: 'lunch', dish: '잔치국수', by: 'p_mom' },
      { id: newId(), date: t, slot: 'dinner', dish: '된장찌개', by: 'p_mom' },
      { id: newId(), date: addDays(t, 1), slot: 'dinner', dish: '김치볶음밥', by: 'p_dad' },
      { id: newId(), date: addDays(t, 2), slot: 'dinner', dish: '미역국', by: 'p_mom' },
    ],
    photos: [],
  }
}
