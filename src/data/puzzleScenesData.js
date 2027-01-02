/**
 * ПОДАЦИ ЗА ИГРУ: ПУЗЛЕ (3 нивоа: 4, 8 и 12 делова • 6 богатих сцена)
 * Све сцене су у пуном формату 640×480 тако да сваки део пузле има јасне боје и детаље.
 */

export const PUZZLE_LEVELS = [
  { level: 1, title: 'Ниво 1', desc: '4 дела (2×2)', cols: 2, rows: 2, pieces: 4, rewardPts: 25, rewardStars: 1 },
  { level: 2, title: 'Ниво 2', desc: '8 делова (4×2)', cols: 4, rows: 2, pieces: 8, rewardPts: 45, rewardStars: 2 },
  { level: 3, title: 'Ниво 3', desc: '12 делова (4×3)', cols: 4, rows: 3, pieces: 12, rewardPts: 70, rewardStars: 3 }
];

export const PUZZLE_SCENES = [
  {
    id: 'pz-meadow',
    title: 'Сунчана ливада',
    svgContent: `
      <rect width="640" height="480" fill="#BAE6FD"/>
      <!-- Дуга -->
      <path d="M90,310 A230,230 0 0,1 550,310" fill="none" stroke="#EF4444" stroke-width="18"/>
      <path d="M108,310 A212,212 0 0,1 532,310" fill="none" stroke="#F97316" stroke-width="18"/>
      <path d="M126,310 A194,194 0 0,1 514,310" fill="none" stroke="#FACC15" stroke-width="18"/>
      <path d="M144,310 A176,176 0 0,1 496,310" fill="none" stroke="#22C55E" stroke-width="18"/>
      <path d="M162,310 A158,158 0 0,1 478,310" fill="none" stroke="#3B82F6" stroke-width="18"/>
      <!-- Сунце -->
      <circle cx="96" cy="86" r="46" fill="#FDE047" stroke="#F59E0B" stroke-width="4"/>
      <circle cx="82" cy="78" r="5" fill="#78350F"/><circle cx="110" cy="78" r="5" fill="#78350F"/>
      <path d="M84,96 Q96,108 108,96" fill="none" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Облаци -->
      <g fill="#FFFFFF"><circle cx="480" cy="78" r="28"/><circle cx="516" cy="72" r="34"/><circle cx="554" cy="80" r="26"/></g>
      <!-- Брда и ливада -->
      <ellipse cx="180" cy="365" rx="280" ry="120" fill="#86EFAC"/>
      <ellipse cx="480" cy="375" rx="260" ry="115" fill="#4ADE80"/>
      <rect x="0" y="340" width="640" height="140" fill="#22C55E"/>
      <!-- Језерце -->
      <ellipse cx="496" cy="410" rx="108" ry="42" fill="#38BDF8" stroke="#0284C7" stroke-width="3"/>
      <!-- Кућица -->
      <rect x="190" y="246" width="166" height="128" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="4"/>
      <polygon points="164,252 273,162 382,252" fill="#EF4444" stroke="#991B1B" stroke-width="4" stroke-linejoin="round"/>
      <rect x="316" y="170" width="28" height="44" fill="#92400E"/>
      <rect x="248" y="294" width="50" height="80" rx="6" fill="#92400E" stroke="#451A03" stroke-width="3"/>
      <circle cx="288" cy="336" r="4" fill="#FACC15"/>
      <rect x="204" y="274" width="34" height="34" rx="5" fill="#BAE6FD" stroke="#0284C7" stroke-width="3"/>
      <rect x="308" y="274" width="34" height="34" rx="5" fill="#BAE6FD" stroke="#0284C7" stroke-width="3"/>
      <!-- Дрво лево -->
      <rect x="74" y="270" width="28" height="106" rx="6" fill="#92400E"/>
      <circle cx="88" cy="236" r="54" fill="#16A34A" stroke="#14532D" stroke-width="3"/>
      <circle cx="66" cy="222" r="9" fill="#EF4444"/><circle cx="106" cy="244" r="9" fill="#EF4444"/><circle cx="92" cy="206" r="9" fill="#EF4444"/>
      <!-- Цветићи и лептир -->
      <g transform="translate(150,418)"><circle cx="0" cy="0" r="14" fill="#F472B6"/><circle cx="0" cy="0" r="6" fill="#FDE047"/></g>
      <g transform="translate(230,434)"><circle cx="0" cy="0" r="14" fill="#A855F7"/><circle cx="0" cy="0" r="6" fill="#FDE047"/></g>
      <g transform="translate(330,420)"><circle cx="0" cy="0" r="14" fill="#FACC15"/><circle cx="0" cy="0" r="6" fill="#F97316"/></g>
      <g transform="translate(460,260)">
        <ellipse cx="-20" cy="-6" rx="18" ry="14" fill="#EC4899" stroke="#9D174D" stroke-width="2.5"/>
        <ellipse cx="20" cy="-6" rx="18" ry="14" fill="#EC4899" stroke="#9D174D" stroke-width="2.5"/>
        <ellipse cx="-14" cy="12" rx="12" ry="10" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>
        <ellipse cx="14" cy="12" rx="12" ry="10" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>
        <rect x="-4" y="-18" width="8" height="36" rx="4" fill="#1E293B"/>
      </g>
    `
  },
  {
    id: 'pz-ocean',
    title: 'Подводни свет',
    svgContent: `
      <defs>
        <linearGradient id="pz-sea-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#1D4ED8"/>
        </linearGradient>
      </defs>
      <rect width="640" height="480" fill="url(#pz-sea-g)"/>
      <!-- Песковито дно -->
      <path d="M0,390 Q180,356 360,392 T640,382 L640,480 L0,480 Z" fill="#FDE68A" stroke="#D97706" stroke-width="3"/>
      <!-- Корали и алге -->
      <path d="M74,420 Q60,340 86,280 M74,360 Q40,330 34,290 M74,340 Q106,320 116,285" fill="none" stroke="#F43F5E" stroke-width="18" stroke-linecap="round"/>
      <path d="M554,424 Q536,340 562,276 M554,360 Q590,332 600,294" fill="none" stroke="#10B981" stroke-width="18" stroke-linecap="round"/>
      <!-- Срећни кит -->
      <g transform="translate(260,180)">
        <path d="M-120,0 Q-166,-44 -186,-16 Q-166,12 -144,18 Q-168,46 -140,56 Q-116,32 -98,18 Z" fill="#2563EB" stroke="#1E3A8A" stroke-width="3.5"/>
        <ellipse cx="14" cy="10" rx="126" ry="74" fill="#3B82F6" stroke="#1E3A8A" stroke-width="4"/>
        <path d="M-84,48 Q16,96 122,42 Q66,68 -84,48 Z" fill="#DBEAFE"/>
        <circle cx="88" cy="-8" r="10" fill="#FFFFFF"/><circle cx="91" cy="-8" r="5" fill="#0F172A"/>
        <path d="M76,26 Q106,38 128,16" fill="none" stroke="#1E3A8A" stroke-width="4" stroke-linecap="round"/>
        <!-- Водоскок -->
        <path d="M18,-64 Q0,-116 -24,-104 M18,-64 Q36,-116 60,-104" fill="none" stroke="#E0F2FE" stroke-width="8" stroke-linecap="round"/>
      </g>
      <!-- Љубичаста хоботница -->
      <g transform="translate(476,296)">
        <circle cx="0" cy="-16" r="46" fill="#A855F7" stroke="#6B21A8" stroke-width="3.5"/>
        <path d="M-38,20 Q-60,64 -34,82 M-18,26 Q-26,74 -6,86 M18,26 Q26,74 6,86 M38,20 Q60,64 34,82" fill="none" stroke="#A855F7" stroke-width="14" stroke-linecap="round"/>
        <circle cx="-16" cy="-18" r="9" fill="#FFFFFF"/><circle cx="-15" cy="-18" r="4.5" fill="#0F172A"/>
        <circle cx="16" cy="-18" r="9" fill="#FFFFFF"/><circle cx="17" cy="-18" r="4.5" fill="#0F172A"/>
        <path d="M-12,4 Q0,16 12,4" fill="none" stroke="#581C87" stroke-width="3.5" stroke-linecap="round"/>
      </g>
      <!-- Наранџаста рибица -->
      <g transform="translate(176,338)">
        <polygon points="-38,0 -66,-24 -66,24" fill="#F97316" stroke="#9A3412" stroke-width="3"/>
        <ellipse cx="0" cy="0" rx="44" ry="28" fill="#FB923C" stroke="#9A3412" stroke-width="3"/>
        <rect x="-12" y="-26" width="12" height="52" fill="#FFFFFF" opacity="0.85"/>
        <circle cx="22" cy="-6" r="5" fill="#0F172A"/>
      </g>
      <!-- Мехурићи и морска звезда -->
      <g fill="none" stroke="#E0F2FE" stroke-width="3">
        <circle cx="408" cy="112" r="14"/><circle cx="432" cy="76" r="10"/><circle cx="144" cy="108" r="12"/><circle cx="290" cy="316" r="11"/>
      </g>
      <polygon points="326,392 336,416 362,418 342,434 348,458 326,444 304,458 310,434 290,418 316,416" fill="#F43F5E" stroke="#9F1239" stroke-width="3"/>
    `
  },
  {
    id: 'pz-space',
    title: 'Свемирска авантура',
    svgContent: `
      <rect width="640" height="480" fill="#1E1B4B"/>
      <!-- Звезде -->
      <g fill="#FEF08A">
        <circle cx="64" cy="74" r="5"/><circle cx="164" cy="48" r="4"/><circle cx="280" cy="86" r="6"/>
        <circle cx="446" cy="54" r="5"/><circle cx="576" cy="96" r="6"/><circle cx="94" cy="364" r="5"/>
        <circle cx="546" cy="392" r="5"/><circle cx="380" cy="420" r="4"/><circle cx="220" cy="436" r="6"/>
      </g>
      <!-- Сатурн са прстеном -->
      <g transform="translate(496,154)">
        <ellipse cx="0" cy="0" rx="92" ry="26" transform="rotate(-18)" fill="none" stroke="#FDE047" stroke-width="14"/>
        <circle cx="0" cy="0" r="52" fill="#F97316" stroke="#C2410C" stroke-width="4"/>
        <path d="M-86,28 A92,26 -18 0,0 86,-28" fill="none" stroke="#FACC15" stroke-width="14"/>
      </g>
      <!-- Плава планета Земља -->
      <g transform="translate(126,356)">
        <circle cx="0" cy="0" r="76" fill="#3B82F6" stroke="#93C5FD" stroke-width="4"/>
        <path d="M-44,-34 Q-10,-52 24,-22 Q44,0 10,26 Q-30,44 -54,10 Z" fill="#22C55E"/>
        <circle cx="36" cy="30" r="22" fill="#22C55E"/>
      </g>
      <!-- Насмејани Месец -->
      <g transform="translate(124,116)">
        <circle cx="0" cy="0" r="54" fill="#FEF08A" stroke="#EAB308" stroke-width="4"/>
        <circle cx="-18" cy="-14" r="10" fill="#FDE047"/><circle cx="22" cy="18" r="12" fill="#FDE047"/>
        <circle cx="-14" cy="-4" r="5" fill="#78350F"/><circle cx="14" cy="-4" r="5" fill="#78350F"/>
        <path d="M-12,16 Q0,28 12,16" fill="none" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>
      </g>
      <!-- Велика ракета -->
      <g transform="translate(320,256) rotate(24)">
        <path d="M0,-128 Q56,-64 56,64 L36,104 L-36,104 L-56,64 Q-56,-64 0,-128 Z" fill="#F8FAFC" stroke="#475569" stroke-width="4"/>
        <path d="M0,-128 Q32,-92 44,-52 L-44,-52 Q-32,-92 0,-128 Z" fill="#EF4444"/>
        <polygon points="56,42 98,94 86,126 42,96" fill="#EF4444" stroke="#991B1B" stroke-width="3"/>
        <polygon points="-56,42 -98,94 -86,126 -42,96" fill="#EF4444" stroke="#991B1B" stroke-width="3"/>
        <polygon points="-32,104 32,104 18,166 0,142 -18,166" fill="#F97316"/>
        <polygon points="-16,104 16,104 0,146" fill="#FDE047"/>
        <circle cx="0" cy="-6" r="28" fill="#38BDF8" stroke="#0369A1" stroke-width="6"/>
      </g>
    `
  },
  {
    id: 'pz-farm',
    title: 'Весела фарма',
    svgContent: `
      <rect width="640" height="480" fill="#DBEAFE"/>
      <circle cx="546" cy="76" r="42" fill="#FACC15" stroke="#F59E0B" stroke-width="4"/>
      <g fill="#FFFFFF"><circle cx="120" cy="74" r="26"/><circle cx="154" cy="68" r="32"/><circle cx="188" cy="78" r="24"/></g>
      <ellipse cx="200" cy="360" rx="290" ry="130" fill="#86EFAC"/>
      <ellipse cx="500" cy="370" rx="250" ry="120" fill="#4ADE80"/>
      <rect x="0" y="330" width="640" height="150" fill="#22C55E"/>
      <!-- Црвена штала -->
      <polygon points="74,230 184,132 294,230 294,358 74,358" fill="#EF4444" stroke="#991B1B" stroke-width="4" stroke-linejoin="round"/>
      <rect x="136" y="256" width="96" height="102" fill="#7F1D1D" stroke="#FFFFFF" stroke-width="5"/>
      <line x1="136" y1="256" x2="232" y2="358" stroke="#FFFFFF" stroke-width="5"/>
      <line x1="232" y1="256" x2="136" y2="358" stroke="#FFFFFF" stroke-width="5"/>
      <rect x="162" y="180" width="44" height="42" fill="#FEF08A" stroke="#FFFFFF" stroke-width="4"/>
      <!-- Дрвена ограда -->
      <rect x="304" y="314" width="320" height="12" fill="#D97706"/><rect x="304" y="344" width="320" height="12" fill="#D97706"/>
      ${[326, 396, 466, 536, 606].map((x) => `<rect x="${x}" y="294" width="14" height="74" rx="3" fill="#B45309"/>`).join('')}
      <!-- Зелени трактор -->
      <g transform="translate(432,374)">
        <rect x="-76" y="-44" width="118" height="54" rx="10" fill="#16A34A" stroke="#14532D" stroke-width="3.5"/>
        <rect x="-12" y="-92" width="56" height="54" rx="8" fill="#BAE6FD" stroke="#14532D" stroke-width="4"/>
        <rect x="-66" y="-76" width="12" height="34" rx="4" fill="#334155"/>
        <circle cx="24" cy="14" r="38" fill="#1E293B" stroke="#0F172A" stroke-width="4"/><circle cx="24" cy="14" r="16" fill="#FACC15"/>
        <circle cx="-54" cy="24" r="24" fill="#1E293B" stroke="#0F172A" stroke-width="4"/><circle cx="-54" cy="24" r="10" fill="#FACC15"/>
      </g>
      <!-- Розе прасе лево доле -->
      <g transform="translate(154,414)">
        <ellipse cx="0" cy="0" rx="42" ry="28" fill="#FBCFE8" stroke="#DB2777" stroke-width="3"/>
        <circle cx="34" cy="-8" r="22" fill="#FBCFE8" stroke="#DB2777" stroke-width="3"/>
        <ellipse cx="48" cy="-4" rx="9" ry="7" fill="#F472B6" stroke="#BE185D" stroke-width="2"/>
        <circle cx="36" cy="-14" r="3.5" fill="#1E293B"/>
      </g>
    `
  },
  {
    id: 'pz-forest',
    title: 'Шумска дружина',
    svgContent: `
      <rect width="640" height="480" fill="#E0F2FE"/>
      <!-- Планине у позадини -->
      <polygon points="0,330 160,120 330,330" fill="#94A3B8"/><polygon points="220,330 430,96 640,330" fill="#64748B"/>
      <polygon points="122,170 160,120 198,170" fill="#FFFFFF"/><polygon points="384,148 430,96 476,148" fill="#FFFFFF"/>
      <!-- Шума и ливада -->
      <rect x="0" y="300" width="640" height="180" fill="#4ADE80"/>
      <!-- Поток -->
      <path d="M290,300 Q340,380 250,480 L356,480 Q426,380 352,300 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="3"/>
      <!-- Јелке -->
      ${[[88,210],[176,228],[548,206]].map(([x,y]) => `
        <rect x="${x-12}" y="${y+70}" width="24" height="42" fill="#78350F"/>
        <polygon points="${x},${y-60} ${x-52},${y+22} ${x+52},${y+22}" fill="#15803D"/>
        <polygon points="${x},${y-18} ${x-62},${y+74} ${x+62},${y+74}" fill="#16A34A"/>
      `).join('')}
      <!-- Меда лево -->
      <g transform="translate(154,370)">
        <circle cx="-26" cy="-58" r="14" fill="#92400E"/><circle cx="26" cy="-58" r="14" fill="#92400E"/>
        <ellipse cx="0" cy="18" rx="44" ry="48" fill="#B45309" stroke="#451A03" stroke-width="3.5"/>
        <ellipse cx="0" cy="24" rx="26" ry="30" fill="#FDE68A"/>
        <circle cx="0" cy="-32" r="36" fill="#B45309" stroke="#451A03" stroke-width="3.5"/>
        <ellipse cx="0" cy="-22" rx="16" ry="12" fill="#FDE68A"/>
        <circle cx="-12" cy="-38" r="4.5" fill="#1E293B"/><circle cx="12" cy="-38" r="4.5" fill="#1E293B"/>
        <ellipse cx="0" cy="-26" rx="6" ry="4" fill="#1E293B"/>
      </g>
      <!-- Зека десно -->
      <g transform="translate(476,374)">
        <ellipse cx="-14" cy="-64" rx="10" ry="30" fill="#FFFFFF" stroke="#64748B" stroke-width="3"/>
        <ellipse cx="14" cy="-64" rx="10" ry="30" fill="#FFFFFF" stroke="#64748B" stroke-width="3"/>
        <ellipse cx="0" cy="16" rx="34" ry="40" fill="#FFFFFF" stroke="#64748B" stroke-width="3"/>
        <circle cx="0" cy="-24" r="28" fill="#FFFFFF" stroke="#64748B" stroke-width="3"/>
        <circle cx="-10" cy="-28" r="4" fill="#1E293B"/><circle cx="10" cy="-28" r="4" fill="#1E293B"/>
        <polygon points="-4,-18 4,-18 0,-12" fill="#F472B6"/>
      </g>
      <!-- Печурке -->
      <g transform="translate(566,420)">
        <rect x="-10" y="0" width="20" height="28" rx="6" fill="#FEF3C7" stroke="#92400E" stroke-width="2.5"/>
        <path d="M-32,4 Q0,-36 32,4 Z" fill="#EF4444" stroke="#991B1B" stroke-width="3"/>
        <circle cx="-10" cy="-8" r="5" fill="#FFFFFF"/><circle cx="10" cy="-12" r="4" fill="#FFFFFF"/>
      </g>
    `
  },
  {
    id: 'pz-train',
    title: 'Шарени возић',
    svgContent: `
      <rect width="640" height="480" fill="#BAE6FD"/>
      <!-- Балон на врућ ваздух -->
      <g transform="translate(520,108)">
        <ellipse cx="0" cy="-10" rx="46" ry="54" fill="#EC4899" stroke="#9D174D" stroke-width="3.5"/>
        <path d="M0,-64 Q-22,-10 0,44 M0,-64 Q22,-10 0,44" fill="none" stroke="#FDE047" stroke-width="10"/>
        <rect x="-14" y="54" width="28" height="20" rx="4" fill="#B45309" stroke="#451A03" stroke-width="2.5"/>
        <line x1="-12" y1="42" x2="-10" y2="54" stroke="#451A03" stroke-width="2"/>
        <line x1="12" y1="42" x2="10" y2="54" stroke="#451A03" stroke-width="2"/>
      </g>
      <!-- Сунце и облаци -->
      <circle cx="86" cy="78" r="38" fill="#FDE047" stroke="#F59E0B" stroke-width="4"/>
      <g fill="#FFFFFF"><circle cx="240" cy="78" r="24"/><circle cx="272" cy="72" r="30"/><circle cx="304" cy="80" r="22"/></g>
      <!-- Зелена брда и река -->
      <rect x="0" y="310" width="640" height="170" fill="#4ADE80"/>
      <rect x="0" y="388" width="640" height="92" fill="#38BDF8"/>
      <!-- Камени мост -->
      <path d="M0,336 L640,336 L640,418 L556,418 A66,66 0 0,0 424,418 L364,418 A66,66 0 0,0 232,418 L172,418 A66,66 0 0,0 40,418 L0,418 Z"
        fill="#CBD5E1" stroke="#475569" stroke-width="4"/>
      <!-- Пруга -->
      <rect x="0" y="324" width="640" height="12" fill="#64748B"/>
      <!-- Локомотива + 2 вагона -->
      <g transform="translate(88,214)">
        <!-- Дим -->
        <circle cx="36" cy="-26" r="18" fill="#FFFFFF" opacity="0.9"/><circle cx="64" cy="-48" r="24" fill="#FFFFFF" opacity="0.85"/>
        <!-- Локомотива -->
        <rect x="14" y="18" width="136" height="72" rx="12" fill="#EF4444" stroke="#991B1B" stroke-width="3.5"/>
        <rect x="78" y="-18" width="72" height="58" rx="10" fill="#FACC15" stroke="#CA8A04" stroke-width="3.5"/>
        <rect x="92" y="-4" width="42" height="28" rx="5" fill="#BAE6FD" stroke="#0284C7" stroke-width="2.5"/>
        <rect x="26" y="-12" width="24" height="32" rx="4" fill="#334155"/>
        <circle cx="48" cy="94" r="22" fill="#1E293B"/><circle cx="48" cy="94" r="9" fill="#FDE047"/>
        <circle cx="118" cy="94" r="22" fill="#1E293B"/><circle cx="118" cy="94" r="9" fill="#FDE047"/>
        <!-- Вагон 1 -->
        <rect x="174" y="12" width="132" height="78" rx="12" fill="#3B82F6" stroke="#1D4ED8" stroke-width="3.5"/>
        <rect x="192" y="28" width="40" height="30" rx="6" fill="#E0F2FE"/><rect x="248" y="28" width="40" height="30" rx="6" fill="#E0F2FE"/>
        <circle cx="206" cy="94" r="20" fill="#1E293B"/><circle cx="276" cy="94" r="20" fill="#1E293B"/>
        <!-- Вагон 2 -->
        <rect x="330" y="12" width="132" height="78" rx="12" fill="#10B981" stroke="#047857" stroke-width="3.5"/>
        <rect x="348" y="28" width="40" height="30" rx="6" fill="#FEF9C3"/><rect x="404" y="28" width="40" height="30" rx="6" fill="#FEF9C3"/>
        <circle cx="362" cy="94" r="20" fill="#1E293B"/><circle cx="432" cy="94" r="20" fill="#1E293B"/>
        <!-- Спојнице -->
        <rect x="150" y="64" width="24" height="10" fill="#334155"/><rect x="306" y="64" width="24" height="10" fill="#334155"/>
      </g>
    `
  }
];
