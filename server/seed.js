import { addDays, newId, today } from './util.js'

// 건강검진 항목 카탈로그. id는 기록(record)이 참조하므로 고정 문자열.
// type: 'num'(수치·그래프) | 'text'(정성·Negative 등). low/high = 정상범위(참고치).
//
// 항목 이름·순서·참고치는 병원 "검사결과조회" 화면을 그대로 따른다(임의 변경 금지).
// 배열 순서가 곧 화면 표시 순서다 (같은 cat 안에서 이 순서대로 나온다).
//
// 신장 추이만 보기로 해서 '일반혈액(CBC)'·'뇨 검사'는 카탈로그에서 제외했다.
// 예전에 등록된 기록 안의 해당 값(wbc/hb/u_* 등)은 db.json에 남아 있고 화면에만 안 나온다
// — 다시 보려면 여기에 항목을 되살리면 그대로 표시된다.
export const HEALTH_METRICS = [
  // 신체계측 — 병원 앱에는 없는, 우리가 직접 기록하는 항목
  { id: 'height', cat: '신체', label: '키', unit: 'cm', type: 'num' },
  { id: 'weight', cat: '신체', label: '몸무게', unit: 'kg', type: 'num' },
  { id: 'bmi', cat: '신체', label: 'BMI', unit: '', type: 'num', low: 18.5, high: 24.9, auto: true },
  { id: 'waist', cat: '신체', label: '허리둘레', unit: 'cm', type: 'num' },
  { id: 'sbp', cat: '신체', label: '수축기혈압', unit: 'mmHg', type: 'num', high: 120 },
  { id: 'dbp', cat: '신체', label: '이완기혈압', unit: 'mmHg', type: 'num', high: 80 },

  // 일반화학 — 병원 앱 표시 순서 그대로
  { id: 'ca', cat: '일반화학', label: 'Calcium(칼슘)', unit: 'mg/dL', type: 'num', low: 8.5, high: 10.5 },
  { id: 'ip', cat: '일반화학', label: 'Inorganic P(인)', unit: 'mg/dL', type: 'num', low: 2.5, high: 4.2 },
  { id: 'glucose', cat: '일반화학', label: 'Glucose(혈당)', unit: 'mg/dL', type: 'num', low: 70, high: 110 },
  { id: 'bun', cat: '일반화학', label: 'BUN(혈액요소질소)', unit: 'mg/dL', type: 'num', low: 8.5, high: 22 },
  { id: 'cr', cat: '일반화학', label: 'Creatinine(크레아티닌)', unit: 'mg/dL', type: 'num', low: 0.68, high: 1.19 },
  { id: 'uric', cat: '일반화학', label: 'Uric Acid(요산)', unit: 'mg/dL', type: 'num', low: 3.5, high: 8.1 },
  { id: 'tchol', cat: '일반화학', label: 'Total cholesterol(총콜레스테롤)', unit: 'mg/dL', type: 'num', low: 142, high: 240 },
  { id: 'tp', cat: '일반화학', label: 'Total Protein(총 단백)', unit: 'g/dL', type: 'num', low: 6.0, high: 8.0 },
  { id: 'alb', cat: '일반화학', label: 'Albumin(알부민)', unit: 'g/dL', type: 'num', low: 3.3, high: 5.3 },
  { id: 'alp', cat: '일반화학', label: 'Alk. Phos(알칼리인산분해효소)', unit: 'IU/L', type: 'num', low: 50, high: 151 },
  { id: 'ast', cat: '일반화학', label: 'AST(GOT)(아스파르테이트아미노전이효소)', unit: 'IU/L', type: 'num', low: 13, high: 34 },
  { id: 'alt', cat: '일반화학', label: 'ALT(GPT)(알라닌아미노전이효소)', unit: 'IU/L', type: 'num', low: 5, high: 46 },
  { id: 'tbil', cat: '일반화학', label: 'T. Bilirubin(총 빌리루빈)', unit: 'mg/dL', type: 'num', low: 0.5, high: 1.8 },
  { id: 'tg', cat: '일반화학', label: 'Triglyceride(중성지방)', unit: 'mg/dL', type: 'num', low: 48, high: 200 },
  { id: 'hdl', cat: '일반화학', label: 'HDL-Cholesterol(고밀도지단백콜레스테롤검사)', unit: 'mg/dL', type: 'num', low: 40, high: 75 },
  { id: 'ldl', cat: '일반화학', label: 'LDL-cholesterol(저밀도지단백콜레스테롤검사)', unit: 'mg/dL', type: 'num', low: 70, high: 160 },
  { id: 'na', cat: '일반화학', label: 'Na(나트륨)', unit: 'mmol/L', type: 'num', low: 135, high: 145 },
  { id: 'k', cat: '일반화학', label: 'K(칼륨)', unit: 'mmol/L', type: 'num', low: 3.5, high: 5.5 },
  { id: 'cl', cat: '일반화학', label: 'Cl(염화물)', unit: 'mmol/L', type: 'num', low: 98, high: 110 },
  { id: 'tco2', cat: '일반화학', label: 'tCO2(총이산화탄소)', unit: 'mmol/L', type: 'num', low: 24, high: 30 },
]

// 기본(모두에게 해당하는) 신체계측 항목. 새 프로필의 기본 추적 항목이기도 하다.
export const BODY_METRIC_IDS = ['height', 'weight', 'bmi', 'waist', 'sbp', 'dbp']
export const ALL_METRIC_IDS = HEALTH_METRICS.map((m) => m.id)

export function createSeed() {
  const t = today()
  return {
    rev: 1,
    profiles: [
      { id: 'p_dad', name: '깹띵', character: 'lion', bg: '#F7E6C8', folder: 'dolsankr' },
      { id: 'p_mom', name: '안방마님', character: 'deer', bg: '#F1E2CF', folder: '일단그럼' },
      { id: 'p_kid', name: '딸랑구', character: 'duck', bg: '#FBE3EC', folder: 'lee_yjin' },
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
    health: {
      metrics: HEALTH_METRICS.map((m) => ({ ...m })),
      // 사람별로 기록할 항목: 아빠는 전체, 엄마·딸은 신체·혈압 기본만.
      tracked: {
        p_dad: [...ALL_METRIC_IDS],
        p_mom: [...BODY_METRIC_IDS],
        p_kid: [...BODY_METRIC_IDS],
      },
      // 실제 검진 수치(개인정보)는 소스에 두지 않는다. 앱의 "검진 기록 추가"로 입력.
      records: [],
    },
  }
}
