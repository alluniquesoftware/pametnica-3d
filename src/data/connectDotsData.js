/**
 * ПОДАЦИ ЗА ИГРУ: СПОЈИ ТАЧКЕ (3 нивоа тежине, 12 слика)
 * Све координате су у viewBox="0 0 560 400", без укрштања линија,
 * са богатом илустрацијом у боји која се појављује када се све тачке споје.
 */

export const CONNECT_DOTS_LEVELS = [
  { level: 1, title: 'Ниво 1', desc: 'Лако (10–12 тачака)', rewardPts: 25, rewardStars: 1 },
  { level: 2, title: 'Ниво 2', desc: 'Средње (16–20 тачака)', rewardPts: 40, rewardStars: 2 },
  { level: 3, title: 'Ниво 3', desc: 'Теже (24–30 тачака)', rewardPts: 60, rewardStars: 3 }
];

export const CONNECT_DOTS_PICTURES = [
  // ================= НИВО 1 (10–12 тачака) =================
  {
    id: 'cd-1-house',
    level: 1,
    title: 'Кућица',
    spokenName: 'кућицу',
    strokeColor: '#E11D48',
    fillColor: '#FFF1F2',
    points: [
      [150, 330], [150, 195], [115, 195], [280, 75], [345, 122],
      [345, 82], [385, 82], [385, 152], [445, 195], [410, 195], [410, 330]
    ],
    revealSvg: `
      <rect x="150" y="195" width="260" height="135" fill="#FEF3C7" stroke="#D97706" stroke-width="3"/>
      <polygon points="115,195 280,75 445,195" fill="#EF4444" stroke="#991B1B" stroke-width="3" stroke-linejoin="round"/>
      <rect x="345" y="82" width="40" height="60" fill="#B45309" stroke="#78350F" stroke-width="2.5"/>
      <rect x="250" y="245" width="60" height="85" rx="8" fill="#92400E" stroke="#451A03" stroke-width="2.5"/>
      <circle cx="298" cy="290" r="4.5" fill="#FACC15"/>
      <rect x="176" y="225" width="52" height="50" rx="6" fill="#BAE6FD" stroke="#0284C7" stroke-width="2.5"/>
      <line x1="202" y1="225" x2="202" y2="275" stroke="#0284C7" stroke-width="2"/>
      <line x1="176" y1="250" x2="228" y2="250" stroke="#0284C7" stroke-width="2"/>
      <rect x="332" y="225" width="52" height="50" rx="6" fill="#BAE6FD" stroke="#0284C7" stroke-width="2.5"/>
      <line x1="358" y1="225" x2="358" y2="275" stroke="#0284C7" stroke-width="2"/>
      <line x1="332" y1="250" x2="384" y2="250" stroke="#0284C7" stroke-width="2"/>
      <circle cx="280" cy="148" r="18" fill="#BAE6FD" stroke="#0284C7" stroke-width="2.5"/>
    `
  },
  {
    id: 'cd-1-star',
    level: 1,
    title: 'Звезда',
    spokenName: 'звезду',
    strokeColor: '#D97706',
    fillColor: '#FEF9C3',
    points: [
      [280, 52], [322, 152], [430, 162], [348, 232], [374, 338],
      [280, 282], [186, 338], [212, 232], [130, 162], [238, 152]
    ],
    revealSvg: `
      <polygon points="280,52 322,152 430,162 348,232 374,338 280,282 186,338 212,232 130,162 238,152"
        fill="#FDE047" stroke="#CA8A04" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="252" cy="196" r="8" fill="#1E293B"/>
      <circle cx="308" cy="196" r="8" fill="#1E293B"/>
      <circle cx="249" cy="193" r="2.8" fill="#FFFFFF"/>
      <circle cx="305" cy="193" r="2.8" fill="#FFFFFF"/>
      <ellipse cx="234" cy="216" rx="11" ry="6" fill="#FB7185" opacity="0.5"/>
      <ellipse cx="326" cy="216" rx="11" ry="6" fill="#FB7185" opacity="0.5"/>
      <path d="M258,224 Q280,244 302,224" fill="none" stroke="#92400E" stroke-width="4.5" stroke-linecap="round"/>
    `
  },
  {
    id: 'cd-1-tree',
    level: 1,
    title: 'Јелкица',
    spokenName: 'јелкицу',
    strokeColor: '#15803D',
    fillColor: '#DCFCE7',
    points: [
      [280, 48], [358, 138], [318, 138], [392, 218], [344, 218],
      [424, 300], [312, 300], [312, 355], [248, 355], [248, 300],
      [136, 300], [216, 218], [168, 218], [242, 138], [202, 138]
    ].slice(0, 11).length === 11 ? [
      [280, 52], [362, 146], [318, 146], [408, 240], [346, 240],
      [428, 312], [312, 312], [312, 358], [248, 358], [248, 312], [132, 312], [214, 240], [152, 240], [242, 146], [198, 146]
    ] : [],
    revealSvg: `
      <rect x="248" y="312" width="64" height="46" rx="4" fill="#92400E" stroke="#451A03" stroke-width="3"/>
      <polygon points="280,52 362,146 318,146 408,240 346,240 428,312 132,312 214,240 152,240 242,146 198,146"
        fill="#22C55E" stroke="#15803D" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="280" cy="128" r="10" fill="#EF4444"/><circle cx="242" cy="196" r="10" fill="#FACC15"/>
      <circle cx="322" cy="204" r="10" fill="#3B82F6"/><circle cx="212" cy="276" r="10" fill="#EC4899"/>
      <circle cx="288" cy="268" r="10" fill="#FACC15"/><circle cx="356" cy="284" r="10" fill="#EF4444"/>
    `
  },
  {
    id: 'cd-1-boat',
    level: 1,
    title: 'Бродић',
    spokenName: 'бродић',
    strokeColor: '#0284C7',
    fillColor: '#E0F2FE',
    points: [
      [110, 265], [155, 336], [405, 336], [450, 265], [300, 265],
      [300, 240], [412, 240], [296, 68], [272, 68], [272, 118],
      [158, 240], [272, 240], [272, 265]
    ],
    revealSvg: `
      <polygon points="110,265 155,336 405,336 450,265" fill="#EF4444" stroke="#991B1B" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="272" y="68" width="24" height="197" fill="#92400E" stroke="#451A03" stroke-width="2.5"/>
      <polygon points="296,74 412,240 296,240" fill="#FFFFFF" stroke="#0284C7" stroke-width="3"/>
      <polygon points="272,118 158,240 272,240" fill="#FEF08A" stroke="#CA8A04" stroke-width="3"/>
      <circle cx="215" cy="300" r="12" fill="#BAE6FD" stroke="#FFFFFF" stroke-width="3"/>
      <circle cx="280" cy="300" r="12" fill="#BAE6FD" stroke="#FFFFFF" stroke-width="3"/>
      <circle cx="345" cy="300" r="12" fill="#BAE6FD" stroke="#FFFFFF" stroke-width="3"/>
      <path d="M70,348 Q130,334 190,348 T310,348 T430,348 T500,348" fill="none" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/>
    `
  },

  // ================= НИВО 2 (16–20 тачака) =================
  {
    id: 'cd-2-rocket',
    level: 2,
    title: 'Ракета',
    spokenName: 'ракету',
    strokeColor: '#7C3AED',
    fillColor: '#F3E8FF',
    points: [
      [280, 42], [326, 98], [344, 175], [344, 248], [402, 296],
      [392, 340], [336, 304], [322, 326], [306, 362], [280, 336],
      [254, 362], [238, 326], [224, 304], [168, 340], [158, 296],
      [216, 248], [216, 175], [234, 98]
    ],
    revealSvg: `
      <path d="M280,42 Q344,100 344,248 L322,310 L238,310 L216,248 Q216,100 280,42 Z" fill="#F8FAFC" stroke="#475569" stroke-width="3.5"/>
      <path d="M280,42 Q316,74 330,118 L230,118 Q244,74 280,42 Z" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/>
      <polygon points="344,248 402,296 392,340 336,304" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/>
      <polygon points="216,248 158,296 168,340 224,304" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/>
      <polygon points="238,310 322,310 306,362 280,336 254,362" fill="#F97316" stroke="#C2410C" stroke-width="2.5"/>
      <circle cx="280" cy="182" r="34" fill="#38BDF8" stroke="#0369A1" stroke-width="6"/>
      <circle cx="268" cy="170" r="8" fill="#FFFFFF" opacity="0.65"/>
      <circle cx="280" cy="256" r="14" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>
    `
  },
  {
    id: 'cd-2-fish',
    level: 2,
    title: 'Рибица',
    spokenName: 'рибицу',
    strokeColor: '#0EA5E9',
    fillColor: '#E0F2FE',
    points: [
      [446, 200], [412, 146], [344, 108], [286, 68], [250, 108],
      [182, 134], [126, 174], [68, 120], [88, 200], [68, 280],
      [126, 226], [182, 266], [244, 294], [286, 332], [322, 296],
      [388, 268], [428, 234], [408, 210]
    ],
    revealSvg: `
      <polygon points="126,174 68,120 88,200 68,280 126,226" fill="#F97316" stroke="#C2410C" stroke-width="3"/>
      <polygon points="250,108 286,68 344,108" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>
      <polygon points="244,294 286,332 322,296" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>
      <ellipse cx="286" cy="200" rx="158" ry="96" fill="#38BDF8" stroke="#0369A1" stroke-width="3.5"/>
      <path d="M232,114 Q256,200 232,286" fill="none" stroke="#FACC15" stroke-width="14" opacity="0.8"/>
      <path d="M294,106 Q318,200 294,294" fill="none" stroke="#FACC15" stroke-width="14" opacity="0.8"/>
      <circle cx="384" cy="176" r="14" fill="#FFFFFF" stroke="#0369A1" stroke-width="2.5"/>
      <circle cx="388" cy="176" r="7" fill="#0F172A"/>
      <path d="M402,226 Q424,226 436,214" fill="none" stroke="#0369A1" stroke-width="4" stroke-linecap="round"/>
    `
  },
  {
    id: 'cd-2-butterfly',
    level: 2,
    title: 'Лептир',
    spokenName: 'лептира',
    strokeColor: '#EC4899',
    fillColor: '#FCE7F3',
    points: [
      [280, 118], [326, 72], [412, 72], [462, 128], [446, 200],
      [380, 224], [434, 264], [418, 330], [344, 344], [296, 286],
      [280, 320], [264, 286], [216, 344], [142, 330], [126, 264],
      [180, 224], [114, 200], [98, 128], [148, 72], [234, 72]
    ],
    revealSvg: `
      <ellipse cx="184" cy="146" rx="84" ry="70" fill="#F472B6" stroke="#BE185D" stroke-width="3.5"/>
      <ellipse cx="376" cy="146" rx="84" ry="70" fill="#F472B6" stroke="#BE185D" stroke-width="3.5"/>
      <ellipse cx="198" cy="282" rx="64" ry="56" fill="#FACC15" stroke="#CA8A04" stroke-width="3.5"/>
      <ellipse cx="362" cy="282" rx="64" ry="56" fill="#FACC15" stroke="#CA8A04" stroke-width="3.5"/>
      <circle cx="176" cy="142" r="24" fill="#FEF08A"/><circle cx="384" cy="142" r="24" fill="#FEF08A"/>
      <circle cx="196" cy="284" r="18" fill="#38BDF8"/><circle cx="364" cy="284" r="18" fill="#38BDF8"/>
      <rect x="262" y="106" width="36" height="210" rx="18" fill="#334155" stroke="#0F172A" stroke-width="3"/>
      <path d="M270,108 Q248,66 232,68 M290,108 Q312,66 328,68" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
      <circle cx="232" cy="68" r="6" fill="#EC4899"/><circle cx="328" cy="68" r="6" fill="#EC4899"/>
    `
  },
  {
    id: 'cd-2-car',
    level: 2,
    title: 'Аутић',
    spokenName: 'аутић',
    strokeColor: '#2563EB',
    fillColor: '#DBEAFE',
    points: [
      [82, 286], [82, 214], [148, 200], [198, 128], [344, 128],
      [402, 198], [474, 214], [474, 286], [428, 286], [412, 326],
      [364, 326], [348, 286], [212, 286], [196, 326], [148, 326],
      [132, 286]
    ],
    revealSvg: `
      <path d="M82,286 L82,214 L148,200 L198,128 L344,128 L402,198 L474,214 L474,286 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="208,144 272,144 272,198 172,198" fill="#BAE6FD" stroke="#0284C7" stroke-width="2.5"/>
      <polygon points="286,144 338,144 382,198 286,198" fill="#BAE6FD" stroke="#0284C7" stroke-width="2.5"/>
      <circle cx="172" cy="292" r="38" fill="#334155" stroke="#0F172A" stroke-width="3.5"/>
      <circle cx="172" cy="292" r="16" fill="#E2E8F0"/>
      <circle cx="388" cy="292" r="38" fill="#334155" stroke="#0F172A" stroke-width="3.5"/>
      <circle cx="388" cy="292" r="16" fill="#E2E8F0"/>
      <rect x="454" y="226" width="20" height="22" rx="5" fill="#FACC15" stroke="#CA8A04" stroke-width="2"/>
    `
  },

  // ================= НИВО 3 (24–30 тачака) =================
  {
    id: 'cd-3-cat',
    level: 3,
    title: 'Маца',
    spokenName: 'мацу',
    strokeColor: '#EA580C',
    fillColor: '#FFEDD5',
    points: [
      [212, 134], [204, 66], [254, 102], [306, 102], [356, 66],
      [348, 134], [364, 174], [344, 212], [368, 250], [374, 304],
      [414, 286], [446, 232], [472, 240], [450, 308], [398, 344],
      [338, 348], [312, 348], [296, 326], [280, 348], [244, 348],
      [204, 348], [186, 296], [200, 244], [216, 212], [196, 174]
    ],
    revealSvg: `
      <path d="M362,316 Q442,312 456,238" fill="none" stroke="#F97316" stroke-width="22" stroke-linecap="round"/>
      <ellipse cx="280" cy="284" rx="88" ry="68" fill="#FB923C" stroke="#C2410C" stroke-width="3.5"/>
      <polygon points="210,136 204,66 260,108" fill="#FB923C" stroke="#C2410C" stroke-width="3"/>
      <polygon points="350,136 356,66 300,108" fill="#FB923C" stroke="#C2410C" stroke-width="3"/>
      <polygon points="218,128 214,84 248,112" fill="#FDA4AF"/>
      <polygon points="342,128 346,84 312,112" fill="#FDA4AF"/>
      <circle cx="280" cy="164" r="68" fill="#FB923C" stroke="#C2410C" stroke-width="3.5"/>
      <ellipse cx="280" cy="296" rx="46" ry="44" fill="#FEF3C7"/>
      <circle cx="254" cy="154" r="9" fill="#1E293B"/><circle cx="306" cy="154" r="9" fill="#1E293B"/>
      <circle cx="251" cy="151" r="3" fill="#FFFFFF"/><circle cx="303" cy="151" r="3" fill="#FFFFFF"/>
      <polygon points="272,172 288,172 280,182" fill="#FB7185"/>
      <path d="M266,188 Q280,200 294,188" fill="none" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M226,174 L182,166 M226,186 L180,190 M334,174 L378,166 M334,186 L380,190" stroke="#78350F" stroke-width="2.6" stroke-linecap="round"/>
    `
  },
  {
    id: 'cd-3-dino',
    level: 3,
    title: 'Диносаурус',
    spokenName: 'диносауруса',
    strokeColor: '#16A34A',
    fillColor: '#DCFCE7',
    points: [
      [112, 316], [164, 286], [206, 232], [250, 206], [298, 200],
      [334, 152], [354, 96], [380, 62], [428, 62], [462, 86],
      [462, 118], [414, 126], [394, 166], [384, 224], [382, 282],
      [388, 344], [344, 344], [338, 294], [284, 294], [278, 344],
      [232, 344], [228, 294], [180, 306], [134, 336], [96, 338], [86, 322]
    ],
    revealSvg: `
      <path d="M96,330 Q180,284 220,224 Q264,196 312,196 Q344,142 362,76 Q384,56 432,62 Q466,74 462,114 Q432,126 408,124 Q388,186 384,274 L388,344 L344,344 L338,292 L284,292 L278,344 L232,344 L228,292 Q158,318 96,330 Z"
        fill="#4ADE80" stroke="#15803D" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="424" cy="84" r="7" fill="#1E293B"/><circle cx="422" cy="82" r="2.2" fill="#FFFFFF"/>
      <path d="M430,108 Q448,110 458,100" fill="none" stroke="#14532D" stroke-width="3" stroke-linecap="round"/>
      <circle cx="272" cy="236" r="14" fill="#16A34A" opacity="0.5"/>
      <circle cx="318" cy="248" r="18" fill="#16A34A" opacity="0.5"/>
      <circle cx="236" cy="264" r="11" fill="#16A34A" opacity="0.5"/>
    `
  },
  {
    id: 'cd-3-castle',
    level: 3,
    title: 'Замак',
    spokenName: 'замак',
    strokeColor: '#4F46E5',
    fillColor: '#EEF2FF',
    points: [
      [104, 344], [104, 152], [86, 152], [134, 76], [182, 152],
      [164, 152], [164, 206], [204, 206], [204, 180], [234, 180],
      [234, 128], [218, 128], [280, 50], [342, 128], [326, 128],
      [326, 180], [356, 180], [356, 206], [396, 206], [396, 152],
      [378, 152], [426, 76], [474, 152], [456, 152], [456, 344],
      [320, 344], [280, 272], [240, 344]
    ],
    revealSvg: `
      <rect x="104" y="152" width="60" height="192" fill="#E0E7FF" stroke="#4338CA" stroke-width="3"/>
      <rect x="396" y="152" width="60" height="192" fill="#E0E7FF" stroke="#4338CA" stroke-width="3"/>
      <rect x="164" y="206" width="232" height="138" fill="#EEF2FF" stroke="#4338CA" stroke-width="3"/>
      <rect x="234" y="128" width="92" height="216" fill="#E0E7FF" stroke="#4338CA" stroke-width="3"/>
      <polygon points="86,152 134,76 182,152" fill="#EC4899" stroke="#9D174D" stroke-width="3"/>
      <polygon points="378,152 426,76 474,152" fill="#EC4899" stroke="#9D174D" stroke-width="3"/>
      <polygon points="218,128 280,50 342,128" fill="#6366F1" stroke="#3730A3" stroke-width="3"/>
      <path d="M242,344 L242,292 A38,38 0 0,1 318,292 L318,344 Z" fill="#92400E" stroke="#451A03" stroke-width="3"/>
      <rect x="122" y="196" width="24" height="36" rx="12" fill="#38BDF8" stroke="#0369A1" stroke-width="2.5"/>
      <rect x="414" y="196" width="24" height="36" rx="12" fill="#38BDF8" stroke="#0369A1" stroke-width="2.5"/>
      <rect x="266" y="164" width="28" height="42" rx="14" fill="#38BDF8" stroke="#0369A1" stroke-width="2.5"/>
    `
  },
  {
    id: 'cd-3-elephant',
    level: 3,
    title: 'Слонче',
    spokenName: 'слонче',
    strokeColor: '#0284C7',
    fillColor: '#E0F2FE',
    points: [
      [114, 240], [116, 178], [150, 128], [216, 108], [278, 114],
      [316, 86], [364, 86], [404, 116], [420, 162], [452, 206],
      [476, 232], [472, 260], [446, 260], [426, 236], [408, 206],
      [396, 242], [388, 286], [392, 344], [344, 344], [340, 294],
      [286, 294], [282, 344], [234, 344], [230, 294], [190, 294],
      [184, 344], [136, 344], [134, 280], [98, 276], [88, 256]
    ],
    revealSvg: `
      <ellipse cx="242" cy="212" rx="128" ry="96" fill="#93C5FD" stroke="#1D4ED8" stroke-width="3.5"/>
      <rect x="136" y="268" width="48" height="76" rx="14" fill="#60A5FA" stroke="#1D4ED8" stroke-width="3"/>
      <rect x="234" y="268" width="48" height="76" rx="14" fill="#60A5FA" stroke="#1D4ED8" stroke-width="3"/>
      <rect x="342" y="268" width="48" height="76" rx="14" fill="#60A5FA" stroke="#1D4ED8" stroke-width="3"/>
      <circle cx="358" cy="156" r="68" fill="#93C5FD" stroke="#1D4ED8" stroke-width="3.5"/>
      <path d="M408,166 Q442,206 462,238 Q466,256 446,256 Q424,234 398,196" fill="#93C5FD" stroke="#1D4ED8" stroke-width="3.5"/>
      <ellipse cx="304" cy="166" rx="46" ry="56" fill="#60A5FA" stroke="#1D4ED8" stroke-width="3"/>
      <ellipse cx="308" cy="170" rx="28" ry="36" fill="#FBCFE8"/>
      <circle cx="384" cy="142" r="8" fill="#1E293B"/><circle cx="382" cy="139" r="2.6" fill="#FFFFFF"/>
    `
  }
];
