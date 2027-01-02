/**
 * ПОДАЦИ ЗА ИГРУ: ПРОНАЂИ РАЗЛИКЕ (3 нивоа: 5, 10 и 15 разлика)
 * Свака сцена има заједничку основу (560×400) и тачно 5, 10 или 15 добро размакнутих разлика
 * са својим (cx, cy, r), описом на ћирилици, и leftSvg / rightSvg слојем.
 */

export const SPOT_DIFF_LEVELS = [
  { level: 1, title: 'Ниво 1', desc: '5 разлика', count: 5, rewardPts: 30, rewardStars: 1 },
  { level: 2, title: 'Ниво 2', desc: '10 разлика', count: 10, rewardPts: 55, rewardStars: 2 },
  { level: 3, title: 'Ниво 3', desc: '15 разлика', count: 15, rewardPts: 85, rewardStars: 3 }
];

export const SPOT_DIFF_SCENES = [
  // ================= НИВО 1: 5 РАЗЛИКА =================
  {
    id: 'sd-1-park',
    level: 1,
    title: 'Сунчани парк',
    baseSvg: `
      <rect width="560" height="400" fill="#BAE6FD"/>
      <ellipse cx="140" cy="325" rx="220" ry="90" fill="#86EFAC"/>
      <ellipse cx="430" cy="335" rx="230" ry="95" fill="#4ADE80"/>
      <rect x="0" y="295" width="560" height="105" fill="#22C55E"/>
      <!-- Кућица у парку -->
      <rect x="176" y="200" width="136" height="104" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="3"/>
      <rect x="224" y="242" width="40" height="62" rx="5" fill="#92400E" stroke="#451A03" stroke-width="2.5"/>
      <circle cx="256" cy="274" r="3.5" fill="#FACC15"/>
      <rect x="188" y="220" width="28" height="28" rx="4" fill="#BAE6FD" stroke="#0284C7" stroke-width="2.5"/>
      <rect x="272" y="220" width="28" height="28" rx="4" fill="#BAE6FD" stroke="#0284C7" stroke-width="2.5"/>
      <!-- Дрво лево -->
      <rect x="64" y="220" width="24" height="90" rx="5" fill="#92400E"/>
      <circle cx="76" cy="188" r="48" fill="#16A34A" stroke="#14532D" stroke-width="3"/>
      <!-- Клупа десно -->
      <rect x="372" y="264" width="102" height="14" rx="4" fill="#B45309" stroke="#78350F" stroke-width="2"/>
      <rect x="372" y="284" width="102" height="10" rx="3" fill="#B45309" stroke="#78350F" stroke-width="2"/>
      <line x1="386" y1="294" x2="386" y2="314" stroke="#334155" stroke-width="4"/>
      <line x1="460" y1="294" x2="460" y2="314" stroke="#334155" stroke-width="4"/>
      <!-- Паткица на барици -->
      <ellipse cx="448" cy="360" rx="76" ry="26" fill="#38BDF8" stroke="#0284C7" stroke-width="2.5"/>
      <g transform="translate(432,350)">
        <ellipse cx="0" cy="4" rx="18" ry="12" fill="#FACC15" stroke="#CA8A04" stroke-width="2"/>
        <circle cx="14" cy="-8" r="10" fill="#FACC15" stroke="#CA8A04" stroke-width="2"/>
        <polygon points="22,-9 30,-6 22,-3" fill="#F97316"/>
        <circle cx="16" cy="-10" r="2" fill="#0F172A"/>
      </g>
    `,
    differences: [
      {
        id: 'd1', cx: 82, cy: 66, r: 44, label: 'Сунце има наочаре',
        leftSvg: `<circle cx="82" cy="66" r="34" fill="#FDE047" stroke="#F59E0B" stroke-width="3.5"/><circle cx="71" cy="60" r="3.5" fill="#78350F"/><circle cx="93" cy="60" r="3.5" fill="#78350F"/><path d="M72,74 Q82,82 92,74" fill="none" stroke="#78350F" stroke-width="2.8" stroke-linecap="round"/>`,
        rightSvg: `<circle cx="82" cy="66" r="34" fill="#FDE047" stroke="#F59E0B" stroke-width="3.5"/><rect x="61" y="54" width="18" height="12" rx="4" fill="#1E293B"/><rect x="85" y="54" width="18" height="12" rx="4" fill="#1E293B"/><line x1="79" y1="60" x2="85" y2="60" stroke="#1E293B" stroke-width="3"/><path d="M72,74 Q82,82 92,74" fill="none" stroke="#78350F" stroke-width="2.8" stroke-linecap="round"/>`
      },
      {
        id: 'd2', cx: 244, cy: 162, r: 52, label: 'Боја крова кућице',
        leftSvg: `<polygon points="158,204 244,126 330,204" fill="#EF4444" stroke="#991B1B" stroke-width="3.5" stroke-linejoin="round"/>`,
        rightSvg: `<polygon points="158,204 244,126 330,204" fill="#7C3AED" stroke="#4C1D95" stroke-width="3.5" stroke-linejoin="round"/>`
      },
      {
        id: 'd3', cx: 454, cy: 74, r: 44, label: 'Недостаје облак на небу',
        leftSvg: `<g fill="#FFFFFF" stroke="#93C5FD" stroke-width="2"><circle cx="432" cy="76" r="20"/><circle cx="456" cy="68" r="25"/><circle cx="482" cy="78" r="19"/></g>`,
        rightSvg: ``
      },
      {
        id: 'd4', cx: 146, cy: 356, r: 34, label: 'Црвена лопта на трави',
        leftSvg: `<circle cx="146" cy="356" r="22" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/><path d="M128,348 Q146,356 164,348 M128,364 Q146,356 164,364" fill="none" stroke="#FFFFFF" stroke-width="2.5"/>`,
        rightSvg: `<circle cx="146" cy="356" r="22" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2.5"/><path d="M128,348 Q146,356 164,348 M128,364 Q146,356 164,364" fill="none" stroke="#FFFFFF" stroke-width="2.5"/>`
      },
      {
        id: 'd5', cx: 422, cy: 236, r: 34, label: 'Птичица на клупи',
        leftSvg: ``,
        rightSvg: `<g transform="translate(422,246)"><ellipse cx="0" cy="0" rx="16" ry="11" fill="#F97316" stroke="#9A3412" stroke-width="2"/><circle cx="12" cy="-9" r="9" fill="#F97316" stroke="#9A3412" stroke-width="2"/><polygon points="20,-10 28,-7 20,-4" fill="#FACC15"/><circle cx="14" cy="-11" r="2" fill="#0F172A"/></g>`
      }
    ]
  },
  {
    id: 'sd-1-sea',
    level: 1,
    title: 'Весело море',
    baseSvg: `
      <rect width="560" height="230" fill="#BAE6FD"/>
      <rect x="0" y="230" width="560" height="170" fill="#38BDF8"/>
      <path d="M0,230 Q70,218 140,230 T280,230 T420,230 T560,230" fill="none" stroke="#0284C7" stroke-width="4"/>
      <circle cx="486" cy="64" r="36" fill="#FDE047" stroke="#F59E0B" stroke-width="3.5"/>
      <!-- Острво -->
      <path d="M360,260 Q450,204 544,260 Z" fill="#FDE68A" stroke="#D97706" stroke-width="3"/>
      <rect x="448" y="160" width="14" height="66" rx="4" fill="#92400E"/>
      <path d="M455,164 Q414,132 396,162 M455,164 Q496,132 514,162 M455,164 Q455,120 486,132" fill="none" stroke="#16A34A" stroke-width="14" stroke-linecap="round"/>
      <!-- Бродић -->
      <polygon points="86,216 116,258 264,258 294,216" fill="#EF4444" stroke="#991B1B" stroke-width="3"/>
      <rect x="184" y="102" width="12" height="114" fill="#78350F"/>
      <polygon points="196,108 276,204 196,204" fill="#FFFFFF" stroke="#0284C7" stroke-width="2.5"/>
      <circle cx="152" cy="236" r="9" fill="#BAE6FD" stroke="#FFFFFF" stroke-width="2.5"/>
      <circle cx="228" cy="236" r="9" fill="#BAE6FD" stroke="#FFFFFF" stroke-width="2.5"/>
    `,
    differences: [
      {
        id: 's1', cx: 148, cy: 170, r: 38, label: 'Боја малог једра',
        leftSvg: `<polygon points="184,126 114,204 184,204" fill="#FACC15" stroke="#CA8A04" stroke-width="2.5"/>`,
        rightSvg: `<polygon points="184,126 114,204 184,204" fill="#EC4899" stroke="#9D174D" stroke-width="2.5"/>`
      },
      {
        id: 's2', cx: 214, cy: 96, r: 28, label: 'Заставица на врху јарбола',
        leftSvg: `<polygon points="196,102 232,90 196,78" fill="#22C55E" stroke="#15803D" stroke-width="2"/>`,
        rightSvg: ``
      },
      {
        id: 's3', cx: 120, cy: 76, r: 36, label: 'Галеб на небу',
        leftSvg: `<path d="M92,76 Q106,58 120,76 Q134,58 148,76" fill="none" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>`,
        rightSvg: ``
      },
      {
        id: 's4', cx: 158, cy: 332, r: 42, label: 'Рибица у води',
        leftSvg: `<g transform="translate(158,332)"><polygon points="-24,0 -40,-14 -40,14" fill="#F97316"/><ellipse cx="0" cy="0" rx="26" ry="16" fill="#FB923C" stroke="#9A3412" stroke-width="2.5"/><circle cx="12" cy="-4" r="3" fill="#0F172A"/></g>`,
        rightSvg: `<g transform="translate(158,332) scale(-1,1)"><polygon points="-24,0 -40,-14 -40,14" fill="#F97316"/><ellipse cx="0" cy="0" rx="26" ry="16" fill="#FB923C" stroke="#9A3412" stroke-width="2.5"/><circle cx="12" cy="-4" r="3" fill="#0F172A"/></g>`
      },
      {
        id: 's5', cx: 432, cy: 340, r: 38, label: 'Морска звезда',
        leftSvg: ``,
        rightSvg: `<polygon points="432,312 440,330 460,332 445,345 450,364 432,354 414,364 419,345 404,332 424,330" fill="#F43F5E" stroke="#9F1239" stroke-width="2.5"/>`
      }
    ]
  },

  // ================= НИВО 2: 10 РАЗЛИКА =================
  {
    id: 'sd-2-room',
    level: 2,
    title: 'Дечја соба',
    baseSvg: `
      <rect width="560" height="290" fill="#FEF9C3"/>
      <rect x="0" y="290" width="560" height="110" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
      <!-- Прозор -->
      <rect x="210" y="42" width="140" height="112" rx="8" fill="#BAE6FD" stroke="#78350F" stroke-width="5"/>
      <line x1="280" y1="42" x2="280" y2="154" stroke="#78350F" stroke-width="4"/>
      <line x1="210" y1="98" x2="350" y2="98" stroke="#78350F" stroke-width="4"/>
      <!-- Полица лево -->
      <rect x="34" y="128" width="132" height="12" rx="4" fill="#B45309"/>
      <rect x="46" y="88" width="18" height="40" rx="2" fill="#EF4444"/><rect x="68" y="94" width="18" height="34" rx="2" fill="#3B82F6"/>
      <rect x="90" y="84" width="18" height="44" rx="2" fill="#22C55E"/>
      <!-- Кревет лево -->
      <rect x="32" y="226" width="180" height="72" rx="10" fill="#93C5FD" stroke="#1D4ED8" stroke-width="3"/>
      <rect x="32" y="196" width="18" height="114" rx="4" fill="#92400E"/>
      <rect x="198" y="240" width="16" height="70" rx="4" fill="#92400E"/>
      <!-- Сто десно -->
      <rect x="356" y="228" width="168" height="14" rx="4" fill="#B45309"/>
      <rect x="368" y="242" width="12" height="66" fill="#92400E"/>
      <rect x="500" y="242" width="12" height="66" fill="#92400E"/>
      <!-- Тепих -->
      <ellipse cx="280" cy="350" rx="110" ry="34" fill="#FCA5A5" stroke="#EF4444" stroke-width="3"/>
    `,
    differences: [
      {
        id: 'r1', cx: 136, cy: 106, r: 28, label: 'Трофеј на полици',
        leftSvg: `<path d="M126,92 L146,92 L142,114 L130,114 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="2"/><rect x="128" y="114" width="16" height="12" fill="#CA8A04"/>`,
        rightSvg: ``
      },
      {
        id: 'r2', cx: 245, cy: 70, r: 26, label: 'Сунце кроз прозор',
        leftSvg: `<circle cx="245" cy="70" r="16" fill="#FACC15"/>`,
        rightSvg: `<path d="M250,56 A15,15 0 1,0 250,84 Q240,70 250,56 Z" fill="#FDE047" stroke="#CA8A04" stroke-width="1.5"/>`
      },
      {
        id: 'r3', cx: 454, cy: 84, r: 34, label: 'Боја зидног сата',
        leftSvg: `<circle cx="454" cy="84" r="28" fill="#FFFFFF" stroke="#3B82F6" stroke-width="4"/><line x1="454" y1="84" x2="454" y2="66" stroke="#1E293B" stroke-width="3"/><line x1="454" y1="84" x2="470" y2="84" stroke="#EF4444" stroke-width="3"/>`,
        rightSvg: `<circle cx="454" cy="84" r="28" fill="#FFFFFF" stroke="#EC4899" stroke-width="4"/><line x1="454" y1="84" x2="454" y2="66" stroke="#1E293B" stroke-width="3"/><line x1="454" y1="84" x2="438" y2="84" stroke="#EF4444" stroke-width="3"/>`
      },
      {
        id: 'r4', cx: 76, cy: 214, r: 30, label: 'Боја јастука на кревету',
        leftSvg: `<rect x="52" y="200" width="48" height="26" rx="10" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2.5"/>`,
        rightSvg: `<rect x="52" y="200" width="48" height="26" rx="10" fill="#F472B6" stroke="#BE185D" stroke-width="2.5"/>`
      },
      {
        id: 'r5', cx: 148, cy: 262, r: 28, label: 'Звезда на покривачу',
        leftSvg: `<polygon points="148,242 153,254 166,255 156,263 159,276 148,269 137,276 140,263 130,255 143,254" fill="#FACC15" stroke="#CA8A04" stroke-width="1.8"/>`,
        rightSvg: `<circle cx="148" cy="260" r="16" fill="#FACC15" stroke="#CA8A04" stroke-width="1.8"/>`
      },
      {
        id: 'r6', cx: 398, cy: 196, r: 30, label: 'Стона лампа',
        leftSvg: `<rect x="392" y="208" width="12" height="20" fill="#475569"/><polygon points="376,208 420,208 410,180 386,180" fill="#22C55E" stroke="#15803D" stroke-width="2.5"/>`,
        rightSvg: `<rect x="392" y="208" width="12" height="20" fill="#475569"/><polygon points="376,208 420,208 410,180 386,180" fill="#F97316" stroke="#C2410C" stroke-width="2.5"/>`
      },
      {
        id: 'r7', cx: 478, cy: 204, r: 28, label: 'Шоља на столу',
        leftSvg: `<rect x="466" y="196" width="24" height="30" rx="5" fill="#38BDF8" stroke="#0284C7" stroke-width="2.5"/><path d="M490,204 Q500,210 490,218" fill="none" stroke="#0284C7" stroke-width="3"/>`,
        rightSvg: ``
      },
      {
        id: 'r8', cx: 280, cy: 350, r: 34, label: 'Срце на тепиху',
        leftSvg: ``,
        rightSvg: `<path d="M280,364 C264,352 260,338 272,336 C278,335 280,342 280,342 C280,342 282,335 288,336 C300,338 296,352 280,364 Z" fill="#FFFFFF" stroke="#BE185D" stroke-width="2"/>`
      },
      {
        id: 'r9', cx: 92, cy: 350, r: 30, label: 'Фудбалска лопта на поду',
        leftSvg: `<circle cx="92" cy="350" r="22" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/><polygon points="92,340 100,347 97,357 87,357 84,347" fill="#1E293B"/>`,
        rightSvg: ``
      },
      {
        id: 'r10', cx: 454, cy: 348, r: 30, label: 'Меда играчка на поду',
        leftSvg: `<g transform="translate(454,354)"><circle cx="-12" cy="-22" r="6" fill="#92400E"/><circle cx="12" cy="-22" r="6" fill="#92400E"/><ellipse cx="0" cy="4" rx="18" ry="18" fill="#B45309"/><circle cx="0" cy="-12" r="14" fill="#B45309"/><circle cx="-5" cy="-14" r="2.2" fill="#0F172A"/><circle cx="5" cy="-14" r="2.2" fill="#0F172A"/></g>`,
        rightSvg: `<g transform="translate(454,354)"><circle cx="-12" cy="-22" r="6" fill="#92400E"/><circle cx="12" cy="-22" r="6" fill="#92400E"/><ellipse cx="0" cy="4" rx="18" ry="18" fill="#B45309"/><circle cx="0" cy="-12" r="14" fill="#B45309"/><circle cx="-5" cy="-14" r="2.2" fill="#0F172A"/><circle cx="5" cy="-14" r="2.2" fill="#0F172A"/><polygon points="-10,2 0,7 -10,12" fill="#EF4444"/><polygon points="10,2 0,7 10,12" fill="#EF4444"/></g>`
      }
    ]
  },
  {
    id: 'sd-2-picnic',
    level: 2,
    title: 'Шумски пикник',
    baseSvg: `
      <rect width="560" height="230" fill="#DBEAFE"/>
      <rect x="0" y="220" width="560" height="180" fill="#4ADE80"/>
      <!-- Ћебе за пикник -->
      <polygon points="150,276 410,276 456,374 104,374" fill="#FEF2F2" stroke="#EF4444" stroke-width="3.5"/>
      <line x1="220" y1="276" x2="194" y2="374" stroke="#FCA5A5" stroke-width="6"/>
      <line x1="340" y1="276" x2="366" y2="374" stroke="#FCA5A5" stroke-width="6"/>
      <!-- Два дрвета -->
      <rect x="54" y="186" width="22" height="72" fill="#92400E"/><circle cx="65" cy="154" r="46" fill="#16A34A"/>
      <rect x="484" y="186" width="22" height="72" fill="#92400E"/><circle cx="495" cy="154" r="46" fill="#16A34A"/>
      <!-- Корпа -->
      <path d="M242,270 L318,270 L308,314 L252,314 Z" fill="#D97706" stroke="#78350F" stroke-width="3"/>
      <path d="M254,270 Q280,234 306,270" fill="none" stroke="#78350F" stroke-width="5"/>
    `,
    differences: [
      { id: 'p1', cx: 88, cy: 58, r: 34, label: 'Сунце на небу', leftSvg: `<circle cx="88" cy="58" r="28" fill="#FDE047" stroke="#F59E0B" stroke-width="3"/>`, rightSvg: `<circle cx="88" cy="58" r="28" fill="#FB923C" stroke="#EA580C" stroke-width="3"/>` },
      { id: 'p2', cx: 280, cy: 64, r: 38, label: 'Облак у средини', leftSvg: `<g fill="#FFFFFF"><circle cx="258" cy="66" r="18"/><circle cx="280" cy="58" r="24"/><circle cx="304" cy="68" r="17"/></g>`, rightSvg: `` },
      { id: 'p3', cx: 432, cy: 68, r: 30, label: 'Птица у лету', leftSvg: ``, rightSvg: `<path d="M406,68 Q418,52 432,68 Q446,52 458,68" fill="none" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>` },
      { id: 'p4', cx: 65, cy: 148, r: 28, label: 'Јабука на левом дрвету', leftSvg: `<circle cx="52" cy="146" r="9" fill="#EF4444"/><circle cx="80" cy="160" r="9" fill="#EF4444"/>`, rightSvg: `<circle cx="52" cy="146" r="9" fill="#FACC15"/><circle cx="80" cy="160" r="9" fill="#FACC15"/>` },
      { id: 'p5', cx: 495, cy: 148, r: 28, label: 'Гнездо на десном дрвету', leftSvg: ``, rightSvg: `<path d="M474,154 Q495,172 516,154 Z" fill="#92400E" stroke="#451A03" stroke-width="2"/>` },
      { id: 'p6', cx: 196, cy: 326, r: 28, label: 'Кришка лубенице', leftSvg: `<path d="M172,332 Q196,304 220,332 Z" fill="#EF4444" stroke="#16A34A" stroke-width="5"/>`, rightSvg: `<path d="M172,332 Q196,304 220,332 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="5"/>` },
      { id: 'p7', cx: 364, cy: 326, r: 28, label: 'Торта на ћебету', leftSvg: `<rect x="346" y="314" width="36" height="24" rx="5" fill="#FBCFE8" stroke="#DB2777" stroke-width="2.5"/><line x1="364" y1="302" x2="364" y2="314" stroke="#F97316" stroke-width="4"/>`, rightSvg: `` },
      { id: 'p8', cx: 280, cy: 348, r: 28, label: 'Чаша сока', leftSvg: `<rect x="268" y="332" width="24" height="30" rx="4" fill="#FB923C" stroke="#C2410C" stroke-width="2.5"/>`, rightSvg: `<rect x="268" y="332" width="24" height="30" rx="4" fill="#A855F7" stroke="#6B21A8" stroke-width="2.5"/>` },
      { id: 'p9', cx: 64, cy: 336, r: 28, label: 'Печурка лево', leftSvg: `<rect x="58" y="340" width="12" height="16" fill="#FEF3C7"/><path d="M44,342 Q64,316 84,342 Z" fill="#EF4444"/>`, rightSvg: `` },
      { id: 'p10', cx: 500, cy: 336, r: 28, label: 'Лептир десно', leftSvg: `<ellipse cx="490" cy="332" rx="10" ry="8" fill="#EC4899"/><ellipse cx="510" cy="332" rx="10" ry="8" fill="#EC4899"/><rect x="498" y="324" width="4" height="20" fill="#1E293B"/>`, rightSvg: `<ellipse cx="490" cy="332" rx="10" ry="8" fill="#3B82F6"/><ellipse cx="510" cy="332" rx="10" ry="8" fill="#3B82F6"/><rect x="498" y="324" width="4" height="20" fill="#1E293B"/>` }
    ]
  },

  // ================= НИВО 3: 15 РАЗЛИКА =================
  {
    id: 'sd-3-circus',
    level: 3,
    title: 'Весели циркус',
    baseSvg: `
      <rect width="560" height="260" fill="#BAE6FD"/>
      <rect x="0" y="256" width="560" height="144" fill="#4ADE80"/>
      <!-- Циркуски шатор -->
      <rect x="130" y="168" width="300" height="128" fill="#FFFFFF" stroke="#B91C1C" stroke-width="3"/>
      <rect x="170" y="168" width="40" height="128" fill="#EF4444"/>
      <rect x="260" y="168" width="40" height="128" fill="#EF4444"/>
      <rect x="350" y="168" width="40" height="128" fill="#EF4444"/>
      <polygon points="110,172 280,68 450,172" fill="#EF4444" stroke="#991B1B" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="210,172 280,68 350,172" fill="#FEF08A"/>
      <!-- Улаз шатора -->
      <path d="M242,296 L242,232 Q280,206 318,232 L318,296 Z" fill="#1E1B4B"/>
      <!-- Стаза -->
      <polygon points="242,296 318,296 360,400 200,400" fill="#FDE68A"/>
    `,
    differences: [
      { id: 'c1', cx: 66, cy: 58, r: 30, label: 'Сунце лево горе', leftSvg: `<circle cx="66" cy="58" r="24" fill="#FDE047" stroke="#F59E0B" stroke-width="3"/>`, rightSvg: `<circle cx="66" cy="58" r="24" fill="#F97316" stroke="#C2410C" stroke-width="3"/>` },
      { id: 'c2', cx: 162, cy: 62, r: 28, label: 'Облачић лево', leftSvg: `<g fill="#FFFFFF"><circle cx="148" cy="64" r="14"/><circle cx="164" cy="58" r="18"/><circle cx="180" cy="64" r="13"/></g>`, rightSvg: `` },
      { id: 'c3', cx: 280, cy: 48, r: 28, label: 'Заставица на врху шатора', leftSvg: `<line x1="280" y1="68" x2="280" y2="30" stroke="#78350F" stroke-width="4"/><polygon points="280,30 314,42 280,54" fill="#3B82F6"/>`, rightSvg: `<line x1="280" y1="68" x2="280" y2="30" stroke="#78350F" stroke-width="4"/><polygon points="280,30 314,42 280,54" fill="#22C55E"/>` },
      { id: 'c4', cx: 404, cy: 62, r: 28, label: 'Птица десно горе', leftSvg: ``, rightSvg: `<path d="M384,62 Q394,48 404,62 Q414,48 424,62" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>` },
      { id: 'c5', cx: 496, cy: 68, r: 30, label: 'Црвени балон десно', leftSvg: `<ellipse cx="496" cy="64" rx="18" ry="22" fill="#EC4899" stroke="#9D174D" stroke-width="2.5"/><line x1="496" y1="86" x2="496" y2="112" stroke="#64748B" stroke-width="2"/>`, rightSvg: `<ellipse cx="496" cy="64" rx="18" ry="22" fill="#38BDF8" stroke="#0284C7" stroke-width="2.5"/><line x1="496" y1="86" x2="496" y2="112" stroke="#64748B" stroke-width="2"/>` },
      { id: 'c6', cx: 64, cy: 174, r: 28, label: 'Жути балон лево', leftSvg: `<ellipse cx="64" cy="170" rx="18" ry="22" fill="#FACC15" stroke="#CA8A04" stroke-width="2.5"/><line x1="64" y1="192" x2="64" y2="236" stroke="#64748B" stroke-width="2"/>`, rightSvg: `` },
      { id: 'c7', cx: 280, cy: 136, r: 28, label: 'Звезда на крову шатора', leftSvg: `<polygon points="280,114 286,128 302,130 290,140 293,156 280,148 267,156 270,140 258,130 274,128" fill="#EF4444" stroke="#991B1B" stroke-width="2"/>`, rightSvg: `<circle cx="280" cy="136" r="18" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2"/>` },
      { id: 'c8', cx: 150, cy: 230, r: 26, label: 'Круг на левом зиду', leftSvg: `<circle cx="150" cy="230" r="14" fill="#3B82F6"/>`, rightSvg: `<rect x="138" y="218" width="24" height="24" rx="4" fill="#22C55E"/>` },
      { id: 'c9', cx: 410, cy: 230, r: 26, label: 'Круг на десном зиду', leftSvg: `<circle cx="410" cy="230" r="14" fill="#FACC15"/>`, rightSvg: `` },
      { id: 'c10', cx: 502, cy: 214, r: 30, label: 'Дрво поред шатора', leftSvg: `<rect x="496" y="220" width="12" height="44" fill="#92400E"/><circle cx="502" cy="204" r="26" fill="#16A34A"/>`, rightSvg: `<rect x="496" y="220" width="12" height="44" fill="#92400E"/><polygon points="502,172 476,226 528,226" fill="#15803D"/>` },
      { id: 'c11', cx: 74, cy: 332, r: 32, label: 'Шарена лопта лево доле', leftSvg: `<circle cx="74" cy="332" r="22" fill="#A855F7" stroke="#6B21A8" stroke-width="2.5"/><circle cx="74" cy="332" r="9" fill="#FDE047"/>`, rightSvg: `<circle cx="74" cy="332" r="22" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/><circle cx="74" cy="332" r="9" fill="#FFFFFF"/>` },
      { id: 'c12', cx: 164, cy: 356, r: 26, label: 'Цвет поред стазе лево', leftSvg: `<circle cx="164" cy="356" r="13" fill="#EC4899"/><circle cx="164" cy="356" r="5" fill="#FDE047"/>`, rightSvg: `` },
      { id: 'c13', cx: 280, cy: 344, r: 30, label: 'Шешир на стази', leftSvg: ``, rightSvg: `<rect x="262" y="324" width="36" height="24" rx="4" fill="#1E293B"/><rect x="252" y="346" width="56" height="8" rx="4" fill="#1E293B"/><rect x="262" y="340" width="36" height="6" fill="#EF4444"/>` },
      { id: 'c14', cx: 398, cy: 356, r: 26, label: 'Поклон кутија десно', leftSvg: `<rect x="382" y="340" width="32" height="30" rx="5" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2"/><rect x="395" y="340" width="6" height="30" fill="#FDE047"/>`, rightSvg: `<rect x="382" y="340" width="32" height="30" rx="5" fill="#F97316" stroke="#C2410C" stroke-width="2"/><rect x="395" y="340" width="6" height="30" fill="#FFFFFF"/>` },
      { id: 'c15', cx: 492, cy: 334, r: 30, label: 'Зека десно доле', leftSvg: `<g transform="translate(492,340)"><ellipse cx="-7" cy="-22" rx="5" ry="14" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/><ellipse cx="7" cy="-22" rx="5" ry="14" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/><circle cx="0" cy="-2" r="13" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/><circle cx="-4" cy="-4" r="2" fill="#0F172A"/><circle cx="4" cy="-4" r="2" fill="#0F172A"/></g>`, rightSvg: `` }
    ]
  },
  {
    id: 'sd-3-city',
    level: 3,
    title: 'Шарена улица',
    baseSvg: `
      <rect width="560" height="260" fill="#E0F2FE"/>
      <rect x="0" y="258" width="560" height="44" fill="#CBD5E1"/>
      <rect x="0" y="302" width="560" height="98" fill="#475569"/>
      <line x1="20" y1="352" x2="540" y2="352" stroke="#FDE047" stroke-width="6" stroke-dasharray="28 22"/>
      <!-- Зграда 1 -->
      <rect x="36" y="102" width="120" height="156" rx="6" fill="#FDE68A" stroke="#D97706" stroke-width="3"/>
      <rect x="56" y="124" width="28" height="28" rx="4" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
      <rect x="108" y="124" width="28" height="28" rx="4" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
      <rect x="56" y="172" width="28" height="28" rx="4" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
      <rect x="108" y="172" width="28" height="28" rx="4" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
      <!-- Зграда 2 -->
      <rect x="210" y="76" width="136" height="182" rx="6" fill="#FBCFE8" stroke="#DB2777" stroke-width="3"/>
      <rect x="234" y="104" width="32" height="32" rx="4" fill="#FFFFFF" stroke="#BE185D" stroke-width="2"/>
      <rect x="290" y="104" width="32" height="32" rx="4" fill="#FFFFFF" stroke="#BE185D" stroke-width="2"/>
      <rect x="260" y="210" width="36" height="48" rx="5" fill="#9D174D"/>
      <!-- Зграда 3 -->
      <rect x="404" y="114" width="120" height="144" rx="6" fill="#BBF7D0" stroke="#16A34A" stroke-width="3"/>
      <rect x="424" y="138" width="28" height="28" rx="4" fill="#FFFFFF" stroke="#15803D" stroke-width="2"/>
      <rect x="476" y="138" width="28" height="28" rx="4" fill="#FFFFFF" stroke="#15803D" stroke-width="2"/>
    `,
    differences: [
      { id: 'u1', cx: 88, cy: 52, r: 28, label: 'Облак лево', leftSvg: `<g fill="#FFFFFF"><circle cx="72" cy="54" r="14"/><circle cx="88" cy="48" r="18"/><circle cx="104" cy="54" r="13"/></g>`, rightSvg: `` },
      { id: 'u2', cx: 184, cy: 54, r: 26, label: 'Авион на небу', leftSvg: ``, rightSvg: `<path d="M164,54 L204,54 M180,40 L190,68" stroke="#3B82F6" stroke-width="6" stroke-linecap="round"/>` },
      { id: 'u3', cx: 472, cy: 52, r: 30, label: 'Сунце десно горе', leftSvg: `<circle cx="472" cy="52" r="24" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>`, rightSvg: `<circle cx="472" cy="52" r="16" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>` },
      { id: 'u4', cx: 96, cy: 234, r: 26, label: 'Врата прве зграде', leftSvg: `<rect x="80" y="214" width="32" height="44" rx="4" fill="#92400E"/>`, rightSvg: `<rect x="80" y="214" width="32" height="44" rx="4" fill="#3B82F6"/>` },
      { id: 'u5', cx: 278, cy: 56, r: 26, label: 'Антена на средњој згради', leftSvg: `<line x1="278" y1="76" x2="278" y2="40" stroke="#334155" stroke-width="4"/><circle cx="278" cy="38" r="6" fill="#EF4444"/>`, rightSvg: `` },
      { id: 'u6', cx: 250, cy: 174, r: 26, label: 'Леви прозор средње зграде', leftSvg: `<rect x="234" y="158" width="32" height="32" rx="4" fill="#FFFFFF" stroke="#BE185D" stroke-width="2"/>`, rightSvg: `<rect x="234" y="158" width="32" height="32" rx="4" fill="#FDE047" stroke="#BE185D" stroke-width="2"/>` },
      { id: 'u7', cx: 306, cy: 174, r: 26, label: 'Десни прозор средње зграде', leftSvg: `<rect x="290" y="158" width="32" height="32" rx="4" fill="#FFFFFF" stroke="#BE185D" stroke-width="2"/>`, rightSvg: `<circle cx="306" cy="174" r="16" fill="#38BDF8" stroke="#BE185D" stroke-width="2"/>` },
      { id: 'u8', cx: 184, cy: 232, r: 26, label: 'Семафор на тротоару', leftSvg: `<rect x="176" y="206" width="16" height="42" rx="4" fill="#1E293B"/><circle cx="184" cy="216" r="4.5" fill="#EF4444"/><circle cx="184" cy="228" r="4.5" fill="#FACC15"/><circle cx="184" cy="240" r="4.5" fill="#22C55E"/>`, rightSvg: `<rect x="176" y="206" width="16" height="42" rx="4" fill="#1E293B"/><circle cx="184" cy="216" r="4.5" fill="#22C55E"/><circle cx="184" cy="228" r="4.5" fill="#FACC15"/><circle cx="184" cy="240" r="4.5" fill="#EF4444"/>` },
      { id: 'u9', cx: 376, cy: 232, r: 28, label: 'Дрво између зграда', leftSvg: `<rect x="372" y="242" width="8" height="24" fill="#92400E"/><circle cx="376" cy="226" r="20" fill="#22C55E"/>`, rightSvg: `` },
      { id: 'u10', cx: 464, cy: 222, r: 26, label: 'Тенда на трећој згради', leftSvg: `<polygon points="418,214 510,214 504,234 424,234" fill="#EF4444" stroke="#991B1B" stroke-width="2"/>`, rightSvg: `<polygon points="418,214 510,214 504,234 424,234" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2"/>` },
      { id: 'u11', cx: 112, cy: 332, r: 38, label: 'Боја аутомобила лево', leftSvg: `<g transform="translate(112,334)"><rect x="-38" y="-12" width="76" height="24" rx="6" fill="#EF4444"/><rect x="-22" y="-26" width="44" height="18" rx="6" fill="#EF4444"/><circle cx="-22" cy="14" r="10" fill="#0F172A"/><circle cx="22" cy="14" r="10" fill="#0F172A"/></g>`, rightSvg: `<g transform="translate(112,334)"><rect x="-38" y="-12" width="76" height="24" rx="6" fill="#FACC15"/><rect x="-22" y="-26" width="44" height="18" rx="6" fill="#FACC15"/><circle cx="-22" cy="14" r="10" fill="#0F172A"/><circle cx="22" cy="14" r="10" fill="#0F172A"/></g>` },
      { id: 'u12', cx: 280, cy: 336, r: 32, label: 'Бицикл на путу', leftSvg: ``, rightSvg: `<g transform="translate(280,338)"><circle cx="-18" cy="10" r="12" fill="none" stroke="#FFFFFF" stroke-width="3.5"/><circle cx="18" cy="10" r="12" fill="none" stroke="#FFFFFF" stroke-width="3.5"/><path d="M-18,10 L0,10 L10,-6 L-8,-6 Z" fill="none" stroke="#38BDF8" stroke-width="3"/></g>` },
      { id: 'u13', cx: 446, cy: 332, r: 40, label: 'Аутобус десно', leftSvg: `<g transform="translate(446,334)"><rect x="-46" y="-24" width="92" height="38" rx="8" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2.5"/><rect x="-36" y="-16" width="20" height="16" rx="3" fill="#BAE6FD"/><rect x="-10" y="-16" width="20" height="16" rx="3" fill="#BAE6FD"/><rect x="16" y="-16" width="20" height="16" rx="3" fill="#BAE6FD"/><circle cx="-26" cy="16" r="10" fill="#0F172A"/><circle cx="26" cy="16" r="10" fill="#0F172A"/></g>`, rightSvg: `<g transform="translate(446,334)"><rect x="-46" y="-24" width="92" height="38" rx="8" fill="#10B981" stroke="#047857" stroke-width="2.5"/><rect x="-36" y="-16" width="20" height="16" rx="3" fill="#BAE6FD"/><rect x="-10" y="-16" width="20" height="16" rx="3" fill="#BAE6FD"/><rect x="16" y="-16" width="20" height="16" rx="3" fill="#BAE6FD"/><circle cx="-26" cy="16" r="10" fill="#0F172A"/><circle cx="26" cy="16" r="10" fill="#0F172A"/></g>` },
      { id: 'u14', cx: 34, cy: 280, r: 24, label: 'Поштанско сандуче лево', leftSvg: `<rect x="24" y="264" width="20" height="28" rx="5" fill="#FACC15" stroke="#CA8A04" stroke-width="2"/>`, rightSvg: `` },
      { id: 'u15', cx: 532, cy: 280, r: 24, label: 'Хидрант десно', leftSvg: ``, rightSvg: `<rect x="524" y="266" width="16" height="26" rx="6" fill="#EF4444" stroke="#991B1B" stroke-width="2"/>` }
    ]
  }
];
