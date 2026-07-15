export const CHARACTERS = [
  { id: 'lion', name: '사자', bg: '#F7E6C8' },
  { id: 'deer', name: '사슴', bg: '#F1E2CF' },
  { id: 'duck', name: '오리', bg: '#FBE3EC' },
  { id: 'rabbit', name: '토끼', bg: '#FCE4EA' },
  { id: 'cat', name: '고양이', bg: '#E4E7EC' },
  { id: 'bear', name: '곰', bg: '#F0E2CC' },
  { id: 'fox', name: '여우', bg: '#FBE0CE' },
  { id: 'dog', name: '강아지', bg: '#F1E7D6' },
  { id: 'hamster', name: '햄스터', bg: '#F7EEDD' },
  { id: 'panda', name: '판다', bg: '#E9EAEC' },
  { id: 'koala', name: '코알라', bg: '#E7EBEF' },
  { id: 'penguin', name: '펭귄', bg: '#DCE7F0' },
  { id: 'frog', name: '개구리', bg: '#DEF0D6' },
  { id: 'tiger', name: '호랑이', bg: '#FBE6CD' },
  { id: 'unicorn', name: '유니콘', bg: '#F1EBFA' },
  { id: 'dino', name: '공룡', bg: '#E1F1DD' },
  { id: 'robot', name: '로봇', bg: '#E5EAF1' },
  { id: 'ghost', name: '유령', bg: '#EFEBF7' },
  { id: 'octopus', name: '문어', bg: '#FBE2EA' },
]

export const bgFor = (id) => (CHARACTERS.find((c) => c.id === id) || CHARACTERS[0]).bg

export function Character({ id, className = 'char' }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <use href={`#ch-${id}`} />
    </svg>
  )
}

export function CharacterSprite() {
  return (
    <svg className="sprite" aria-hidden="true" focusable="false"><defs>
      <symbol id="ch-lion" viewBox="0 0 100 100">
        <g fill="#C9772E"><circle cx="50" cy="26" r="9"/><circle cx="30" cy="34" r="9"/><circle cx="70" cy="34" r="9"/><circle cx="21" cy="52" r="9"/><circle cx="79" cy="52" r="9"/><circle cx="26" cy="70" r="9"/><circle cx="74" cy="70" r="9"/><circle cx="42" cy="80" r="9"/><circle cx="58" cy="80" r="9"/></g>
        <circle cx="34" cy="38" r="6" fill="#EFC069"/><circle cx="66" cy="38" r="6" fill="#EFC069"/>
        <circle cx="50" cy="55" r="26" fill="#EFC069"/>
        <g fill="#33383E"><rect x="30" y="49" width="16" height="11" rx="4"/><rect x="54" y="49" width="16" height="11" rx="4"/><rect x="45" y="52" width="10" height="3"/></g>
        <ellipse cx="50" cy="67" rx="12" ry="9" fill="#F7DBA6"/>
        <path d="M46 64 L54 64 L50 68 Z" fill="#7A4A2A"/>
        <path d="M50 68 V71 M50 71 Q46 73 44 71 M50 71 Q54 73 56 71" stroke="#B98A50" strokeWidth="1.6" fill="none" strokeLinecap="round"/>
      </symbol>
      <symbol id="ch-deer" viewBox="0 0 100 100">
        <g stroke="#B07C3F" strokeWidth="3" fill="none" strokeLinecap="round"><path d="M40 30 V16 M40 22 L33 16 M40 20 L46 15"/><path d="M60 30 V16 M60 22 L67 16 M60 20 L54 15"/></g>
        <ellipse cx="30" cy="42" rx="7" ry="11" fill="#D9A06A" transform="rotate(-20 30 42)"/>
        <ellipse cx="70" cy="42" rx="7" ry="11" fill="#D9A06A" transform="rotate(20 70 42)"/>
        <circle cx="50" cy="58" r="26" fill="#E4B889"/>
        <g fill="#3D3547"><ellipse cx="41" cy="56" rx="3" ry="3.6"/><ellipse cx="59" cy="56" rx="3" ry="3.6"/></g>
        <g stroke="#3D3547" strokeWidth="1.4" strokeLinecap="round"><path d="M37 52 l-3 -2 M41 51 v-3 M45 52 l3 -2 M55 52 l-3 -2 M59 51 v-3 M63 52 l3 -2"/></g>
        <ellipse cx="50" cy="66" rx="10" ry="8" fill="#F3E2CC"/>
        <ellipse cx="50" cy="64" rx="3" ry="2.3" fill="#C77F86"/>
        <circle cx="33" cy="64" r="3.4" fill="#F1A9B4" opacity="0.75"/><circle cx="67" cy="64" r="3.4" fill="#F1A9B4" opacity="0.75"/>
        <g transform="translate(72,33)"><g fill="#EE7FA6"><circle cx="0" cy="-4" r="3"/><circle cx="4" cy="0" r="3"/><circle cx="0" cy="4" r="3"/><circle cx="-4" cy="0" r="3"/></g><circle r="2.4" fill="#F7D24E"/></g>
      </symbol>
      <symbol id="ch-duck" viewBox="0 0 100 100">
        <path d="M50 30 q-3 -10 4 -11 q6 -1 3 5" fill="none" stroke="#EFC12E" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="50" cy="56" r="27" fill="#F8D24B"/>
        <g transform="translate(35,42) rotate(-18)">
          <rect x="-11" y="-3.3" width="22" height="6.6" rx="3.3" fill="#F0E7C7" stroke="#D8CDA3" strokeWidth="0.8"/>
          <circle cx="10.5" cy="0" r="2.1" fill="none" stroke="#CFC397" strokeWidth="1.2"/>
          <g transform="translate(-4.5,-0.6)">
            <g fill="#F2BDD2"><circle cx="0" cy="-3" r="2.2"/><circle cx="2.85" cy="-0.9" r="2.2"/><circle cx="1.76" cy="2.4" r="2.2"/><circle cx="-1.76" cy="2.4" r="2.2"/><circle cx="-2.85" cy="-0.9" r="2.2"/></g>
            <circle r="1.4" fill="#F7DE8C"/>
          </g>
          <g transform="translate(3.2,0.6)">
            <g fill="#F9D2E0"><circle cx="0" cy="-2.6" r="1.9"/><circle cx="2.47" cy="-0.8" r="1.9"/><circle cx="1.53" cy="2.1" r="1.9"/><circle cx="-1.53" cy="2.1" r="1.9"/><circle cx="-2.47" cy="-0.8" r="1.9"/></g>
            <circle r="1.2" fill="#F7DE8C"/>
          </g>
        </g>
        <circle cx="41" cy="55" r="4.6" fill="#3D3547"/><circle cx="59" cy="55" r="4.6" fill="#3D3547"/>
        <circle cx="42.4" cy="53.6" r="1.3" fill="#FFFFFF" opacity="0.9"/><circle cx="60.4" cy="53.6" r="1.3" fill="#FFFFFF" opacity="0.9"/>
        <ellipse cx="29" cy="63" rx="5" ry="3.6" fill="#F58AA0" opacity="0.8"/><ellipse cx="71" cy="63" rx="5" ry="3.6" fill="#F58AA0" opacity="0.8"/>
        <circle cx="50" cy="83" r="4.6" fill="none" stroke="#8ECFE2" strokeWidth="3"/>
        <rect x="42.5" y="68" width="15" height="9.5" rx="4.75" fill="#9BD6E8" stroke="#6FBBD1" strokeWidth="1"/>
        <circle cx="50" cy="72.7" r="2.2" fill="#D2EFF8"/>
      </symbol>
      <symbol id="ch-rabbit" viewBox="0 0 100 100">
        <ellipse cx="37" cy="27" rx="8" ry="19" fill="#FBFBFB" stroke="#EFE6E9" strokeWidth="1"/><ellipse cx="63" cy="27" rx="8" ry="19" fill="#FBFBFB" stroke="#EFE6E9" strokeWidth="1"/>
        <ellipse cx="37" cy="28" rx="3.4" ry="12" fill="#F3B2C0"/><ellipse cx="63" cy="28" rx="3.4" ry="12" fill="#F3B2C0"/>
        <circle cx="50" cy="60" r="27" fill="#FBFBFB" stroke="#EFE6E9" strokeWidth="1"/>
        <circle cx="40" cy="58" r="3.4" fill="#3D3547"/><circle cx="60" cy="58" r="3.4" fill="#3D3547"/>
        <circle cx="33" cy="66" r="3.6" fill="#F8CBD5"/><circle cx="67" cy="66" r="3.6" fill="#F8CBD5"/>
        <ellipse cx="50" cy="65" rx="2.6" ry="1.9" fill="#EF8FA3"/>
        <path d="M46 68 Q50 71 54 68" fill="none" stroke="#C79AA6" strokeWidth="1.8" strokeLinecap="round"/>
      </symbol>
      <symbol id="ch-cat" viewBox="0 0 100 100">
        <polygon points="28,44 30,20 48,36" fill="#AAB2BD"/><polygon points="72,44 70,20 52,36" fill="#AAB2BD"/>
        <polygon points="31,40 32,27 43,36" fill="#F3B7C2"/><polygon points="69,40 68,27 57,36" fill="#F3B7C2"/>
        <circle cx="50" cy="60" r="26" fill="#AAB2BD"/>
        <path d="M14 58 H29 M14 64 H29 M86 58 H71 M86 64 H71" stroke="#C4CAD2" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="41" cy="58" r="3.3" fill="#3D3547"/><circle cx="59" cy="58" r="3.3" fill="#3D3547"/>
        <path d="M46.5 64 L50 67.5 L53.5 64 Z" fill="#F19AAB"/>
        <path d="M50 67.5 Q46 71 42 70 M50 67.5 Q54 71 58 70" fill="none" stroke="#7C828C" strokeWidth="1.6" strokeLinecap="round"/>
        <circle cx="34" cy="64" r="3.2" fill="#EBC3CC" opacity="0.8"/><circle cx="66" cy="64" r="3.2" fill="#EBC3CC" opacity="0.8"/>
      </symbol>
      <symbol id="ch-bear" viewBox="0 0 100 100">
        <circle cx="33" cy="33" r="10" fill="#C79A6B"/><circle cx="67" cy="33" r="10" fill="#C79A6B"/>
        <circle cx="33" cy="33" r="4.6" fill="#E7CBA4"/><circle cx="67" cy="33" r="4.6" fill="#E7CBA4"/>
        <circle cx="50" cy="58" r="27" fill="#C79A6B"/>
        <ellipse cx="50" cy="67" rx="14" ry="11" fill="#F0DDC2"/>
        <circle cx="41" cy="54" r="3.3" fill="#4A3826"/><circle cx="59" cy="54" r="3.3" fill="#4A3826"/>
        <ellipse cx="50" cy="62" rx="3.6" ry="2.7" fill="#5A4632"/>
        <path d="M50 65 V69 M50 69 Q45.5 71 43 68 M50 69 Q54.5 71 57 68" fill="none" stroke="#7A614A" strokeWidth="1.7" strokeLinecap="round"/>
      </symbol>
      <symbol id="ch-fox" viewBox="0 0 100 100">
        <polygon points="26,44 28,18 47,33" fill="#EC8A46"/><polygon points="74,44 72,18 53,33" fill="#EC8A46"/>
        <polygon points="29,40 30,24 41,33" fill="#3D3547"/><polygon points="71,40 70,24 59,33" fill="#3D3547"/>
        <circle cx="50" cy="56" r="26" fill="#EC8A46"/>
        <path d="M34 60 Q50 65 66 60 Q58 79 50 81 Q42 79 34 60 Z" fill="#FBF3EA"/>
        <circle cx="41" cy="53" r="3.2" fill="#3D3547"/><circle cx="59" cy="53" r="3.2" fill="#3D3547"/>
        <ellipse cx="50" cy="66" rx="3.4" ry="2.6" fill="#3D3547"/>
      </symbol>
      <symbol id="ch-dog" viewBox="0 0 100 100">
        <ellipse cx="27" cy="52" rx="9" ry="16" fill="#A9794C"/><ellipse cx="73" cy="52" rx="9" ry="16" fill="#A9794C"/>
        <circle cx="50" cy="56" r="26" fill="#DDB183"/>
        <circle cx="40" cy="54" r="3.3" fill="#3D3547"/><circle cx="60" cy="54" r="3.3" fill="#3D3547"/>
        <ellipse cx="50" cy="63" rx="12" ry="9.5" fill="#F1E1CC"/>
        <ellipse cx="50" cy="62" rx="3.6" ry="2.7" fill="#3D3547"/>
        <path d="M50 65 V69 M50 69 Q46 71 44 69 M50 69 Q54 71 56 69" fill="none" stroke="#9A7A55" strokeWidth="1.6" strokeLinecap="round"/>
        <path d="M50 69 q1 5 6 6" fill="none" stroke="#EF8FA3" strokeWidth="3" strokeLinecap="round"/>
      </symbol>
      <symbol id="ch-hamster" viewBox="0 0 100 100">
        <circle cx="34" cy="38" r="7" fill="#D9B589"/><circle cx="66" cy="38" r="7" fill="#D9B589"/>
        <circle cx="34" cy="38" r="3.4" fill="#F0DDC4"/><circle cx="66" cy="38" r="3.4" fill="#F0DDC4"/>
        <circle cx="50" cy="58" r="27" fill="#EBCEA6"/>
        <ellipse cx="33" cy="64" rx="9" ry="8" fill="#F3E3CC"/><ellipse cx="67" cy="64" rx="9" ry="8" fill="#F3E3CC"/>
        <circle cx="42" cy="55" r="3.2" fill="#3D3547"/><circle cx="58" cy="55" r="3.2" fill="#3D3547"/>
        <ellipse cx="50" cy="61" rx="2.6" ry="1.9" fill="#B07A6A"/>
        <path d="M50 63 V66" stroke="#B79A72" strokeWidth="1.5" strokeLinecap="round"/>
      </symbol>
      <symbol id="ch-panda" viewBox="0 0 100 100">
        <circle cx="32" cy="34" r="9" fill="#33383E"/><circle cx="68" cy="34" r="9" fill="#33383E"/>
        <circle cx="50" cy="58" r="27" fill="#FBFBFB" stroke="#EAEAEC" strokeWidth="1"/>
        <ellipse cx="40" cy="56" rx="6" ry="8" fill="#33383E" transform="rotate(-18 40 56)"/>
        <ellipse cx="60" cy="56" rx="6" ry="8" fill="#33383E" transform="rotate(18 60 56)"/>
        <circle cx="41" cy="57" r="2.5" fill="#FBFBFB"/><circle cx="59" cy="57" r="2.5" fill="#FBFBFB"/>
        <ellipse cx="50" cy="66" rx="3.4" ry="2.6" fill="#33383E"/>
        <path d="M50 69 Q46 72 44 70 M50 69 Q54 72 56 70" fill="none" stroke="#33383E" strokeWidth="1.5" strokeLinecap="round"/>
      </symbol>
      <symbol id="ch-koala" viewBox="0 0 100 100">
        <circle cx="27" cy="42" r="13" fill="#AEB6BE"/><circle cx="73" cy="42" r="13" fill="#AEB6BE"/>
        <circle cx="27" cy="42" r="7" fill="#C9CFD5"/><circle cx="73" cy="42" r="7" fill="#C9CFD5"/>
        <circle cx="50" cy="58" r="25" fill="#AEB6BE"/>
        <circle cx="41" cy="55" r="3.2" fill="#3D3547"/><circle cx="59" cy="55" r="3.2" fill="#3D3547"/>
        <ellipse cx="50" cy="65" rx="6" ry="8" fill="#5B6068"/>
      </symbol>
      <symbol id="ch-penguin" viewBox="0 0 100 100">
        <circle cx="50" cy="56" r="27" fill="#3C4550"/>
        <ellipse cx="50" cy="61" rx="17.5" ry="20" fill="#FBFBFB"/>
        <circle cx="42" cy="54" r="3.2" fill="#3C4550"/><circle cx="58" cy="54" r="3.2" fill="#3C4550"/>
        <polygon points="44,61 56,61 50,68" fill="#EF9A34"/>
        <circle cx="34" cy="60" r="3.2" fill="#F4A9B4" opacity="0.7"/><circle cx="66" cy="60" r="3.2" fill="#F4A9B4" opacity="0.7"/>
      </symbol>
      <symbol id="ch-frog" viewBox="0 0 100 100">
        <circle cx="50" cy="62" r="25" fill="#7BBE6A"/>
        <path d="M36 65 Q50 77 64 65" fill="none" stroke="#3D6B32" strokeWidth="2.6" strokeLinecap="round"/>
        <circle cx="44" cy="59" r="1.4" fill="#3D6B32"/><circle cx="56" cy="59" r="1.4" fill="#3D6B32"/>
        <circle cx="37" cy="41" r="11" fill="#7BBE6A"/><circle cx="63" cy="41" r="11" fill="#7BBE6A"/>
        <circle cx="37" cy="40" r="6.4" fill="#FBFBFB"/><circle cx="63" cy="40" r="6.4" fill="#FBFBFB"/>
        <circle cx="37" cy="41" r="3" fill="#3D3547"/><circle cx="63" cy="41" r="3" fill="#3D3547"/>
        <circle cx="31" cy="66" r="3.3" fill="#F3A98C" opacity="0.5"/><circle cx="69" cy="66" r="3.3" fill="#F3A98C" opacity="0.5"/>
      </symbol>
      <symbol id="ch-tiger" viewBox="0 0 100 100">
        <circle cx="33" cy="34" r="8" fill="#EEA24A"/><circle cx="67" cy="34" r="8" fill="#EEA24A"/>
        <circle cx="33" cy="34" r="3.8" fill="#C9772E"/><circle cx="67" cy="34" r="3.8" fill="#C9772E"/>
        <circle cx="50" cy="56" r="26" fill="#EEA24A"/>
        <g stroke="#3D3547" strokeWidth="3" strokeLinecap="round"><path d="M50 30 V38 M40 32 L42 39 M60 32 L58 39 M27 50 L34 53 M73 50 L66 53 M27 62 L34 62 M73 62 L66 62"/></g>
        <ellipse cx="50" cy="64" rx="12" ry="9" fill="#F7E3C6"/>
        <circle cx="41" cy="53" r="3.2" fill="#3D3547"/><circle cx="59" cy="53" r="3.2" fill="#3D3547"/>
        <path d="M46 62 L50 65 L54 62 Z" fill="#B5504E"/>
        <path d="M50 65 V69 M50 69 Q46 71 44 69 M50 69 Q54 71 56 69" fill="none" stroke="#B98A50" strokeWidth="1.5" strokeLinecap="round"/>
      </symbol>
      <symbol id="ch-unicorn" viewBox="0 0 100 100">
        <polygon points="50,10 45,30 55,30" fill="#F7D24E"/>
        <path d="M46 26 H54 M47 22 H53 M48 18 H52" stroke="#E0B63A" strokeWidth="1.2"/>
        <polygon points="34,34 30,20 44,32" fill="#F3EDF8"/><polygon points="66,34 70,20 56,32" fill="#F3EDF8"/>
        <g fill="#F6A6C4"><circle cx="27" cy="40" r="7"/><circle cx="24" cy="52" r="7"/></g>
        <g fill="#A7B7EA"><circle cx="73" cy="40" r="7"/><circle cx="76" cy="52" r="7"/></g>
        <circle cx="50" cy="58" r="25" fill="#FBF7FD"/>
        <path d="M38 56 q3 4 6 0 M56 56 q3 4 6 0" stroke="#3D3547" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
        <ellipse cx="50" cy="64" rx="2.6" ry="1.9" fill="#EFA8BE"/>
        <circle cx="34" cy="63" r="3.4" fill="#F1B7CC" opacity="0.8"/><circle cx="66" cy="63" r="3.4" fill="#F1B7CC" opacity="0.8"/>
      </symbol>
      <symbol id="ch-dino" viewBox="0 0 100 100">
        <g fill="#5FA86E"><polygon points="40,26 44,16 48,26"/><polygon points="50,24 54,13 58,24"/><polygon points="60,26 64,17 68,26"/></g>
        <circle cx="50" cy="58" r="27" fill="#7CC08A"/>
        <ellipse cx="42" cy="52" rx="7" ry="8" fill="#FBFBFB"/><ellipse cx="58" cy="52" rx="7" ry="8" fill="#FBFBFB"/>
        <circle cx="43" cy="53" r="3" fill="#3D3547"/><circle cx="57" cy="53" r="3" fill="#3D3547"/>
        <circle cx="44" cy="66" r="1.4" fill="#4A8757"/><circle cx="56" cy="66" r="1.4" fill="#4A8757"/>
        <path d="M40 70 Q50 76 60 70" fill="none" stroke="#3B6B44" strokeWidth="2.4" strokeLinecap="round"/>
        <circle cx="33" cy="64" r="3.4" fill="#F3A98C" opacity="0.5"/><circle cx="67" cy="64" r="3.4" fill="#F3A98C" opacity="0.5"/>
      </symbol>
      <symbol id="ch-robot" viewBox="0 0 100 100">
        <path d="M50 20 V30" stroke="#8A94A6" strokeWidth="2.4"/><circle cx="50" cy="18" r="4" fill="#EC7B6A"/>
        <rect x="26" y="30" width="48" height="46" rx="14" fill="#C2CAD6"/>
        <rect x="20" y="46" width="6" height="12" rx="3" fill="#8A94A6"/><rect x="74" y="46" width="6" height="12" rx="3" fill="#8A94A6"/>
        <rect x="32" y="40" width="36" height="24" rx="9" fill="#2B3242"/>
        <circle cx="43" cy="52" r="4.2" fill="#6FD3E0"/><circle cx="57" cy="52" r="4.2" fill="#6FD3E0"/>
        <path d="M44 60 Q50 63 56 60" fill="none" stroke="#6FD3E0" strokeWidth="2" strokeLinecap="round"/>
      </symbol>
      <symbol id="ch-ghost" viewBox="0 0 100 100">
        <path d="M28 60 a22 24 0 0 1 44 0 V78 l-7 -6 l-7 6 l-8 -6 l-8 6 l-7 -6 Z" fill="#EEEAF6" stroke="#DED8EC" strokeWidth="1"/>
        <circle cx="42" cy="54" r="3.6" fill="#3D3547"/><circle cx="58" cy="54" r="3.6" fill="#3D3547"/>
        <ellipse cx="50" cy="60" rx="2.4" ry="3" fill="#3D3547"/>
        <circle cx="35" cy="60" r="3.2" fill="#F1B7CC" opacity="0.7"/><circle cx="65" cy="60" r="3.2" fill="#F1B7CC" opacity="0.7"/>
      </symbol>
      <symbol id="ch-octopus" viewBox="0 0 100 100">
        <path d="M26 66 q-2 10 4 12 q3 -2 3 -8 M38 72 q0 10 5 11 q3 -3 2 -9 M62 72 q0 10 -5 11 q-3 -3 -2 -9 M74 66 q2 10 -4 12 q-3 -2 -3 -8" fill="#F08AA6"/>
        <path d="M24 58 a26 24 0 0 1 52 0 V70 H24 Z" fill="#F49DB6"/>
        <circle cx="42" cy="52" r="4" fill="#3D3547"/><circle cx="58" cy="52" r="4" fill="#3D3547"/>
        <path d="M45 60 Q50 63 55 60" fill="none" stroke="#C24C6A" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="34" cy="58" r="3.2" fill="#F6C0CE" opacity="0.8"/><circle cx="66" cy="58" r="3.2" fill="#F6C0CE" opacity="0.8"/>
      </symbol>
    </defs></svg>
  )
}
