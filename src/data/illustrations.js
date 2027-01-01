/**
 * Библиотека уграђених SVG илустрација и одабраних иконица
 * Све илустрације су чисте, векторске и прилагођене деци.
 */

export const SVG_ILLUSTRATIONS = {
  // === Слике за речи ===
  dog: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <circle cx="80" cy="84" r="56" fill="#FFE6C2"/>
    <ellipse cx="40" cy="74" rx="18" ry="30" transform="rotate(-18 40 74)" fill="#B86B35"/>
    <ellipse cx="120" cy="74" rx="18" ry="30" transform="rotate(18 120 74)" fill="#B86B35"/>
    <circle cx="80" cy="82" r="42" fill="#E69A5B"/>
    <ellipse cx="80" cy="96" rx="24" ry="18" fill="#FFF2DC"/>
    <circle cx="64" cy="74" r="7" fill="#24304A"/>
    <circle cx="96" cy="74" r="7" fill="#24304A"/>
    <circle cx="66" cy="71" r="2.5" fill="#FFF"/>
    <circle cx="98" cy="71" r="2.5" fill="#FFF"/>
    <ellipse cx="80" cy="88" rx="10" ry="7" fill="#24304A"/>
    <path d="M72 98 Q80 108 88 98" stroke="#24304A" stroke-width="4" stroke-linecap="round" fill="none"/>
    <ellipse cx="80" cy="108" rx="7" ry="9" fill="#FF6B81"/>
  </svg>`,

  clock: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <circle cx="42" cy="40" r="18" fill="#FF6B57"/>
    <circle cx="118" cy="40" r="18" fill="#FF6B57"/>
    <circle cx="80" cy="86" r="54" fill="#3B9EFF"/>
    <circle cx="80" cy="86" r="44" fill="#FFFFFF"/>
    <circle cx="80" cy="52" r="4" fill="#24304A"/>
    <circle cx="114" cy="86" r="4" fill="#24304A"/>
    <circle cx="80" cy="120" r="4" fill="#24304A"/>
    <circle cx="46" cy="86" r="4" fill="#24304A"/>
    <line x1="80" y1="86" x2="80" y2="60" stroke="#24304A" stroke-width="6" stroke-linecap="round"/>
    <line x1="80" y1="86" x2="102" y2="96" stroke="#FF6B57" stroke-width="5" stroke-linecap="round"/>
    <circle cx="80" cy="86" r="6" fill="#FFB930"/>
  </svg>`,

  house: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="34" y="74" width="92" height="62" rx="10" fill="#FFE6B3" stroke="#E8B968" stroke-width="4"/>
    <path d="M20 80 L80 26 L140 80 Z" fill="#FF6B57" stroke="#D94632" stroke-width="4" stroke-linejoin="round"/>
    <rect x="104" y="34" width="16" height="28" rx="4" fill="#D94632"/>
    <rect x="68" y="96" width="24" height="40" rx="6" fill="#B86B35"/>
    <circle cx="86" cy="116" r="3" fill="#FFD34D"/>
    <rect x="44" y="90" width="18" height="18" rx="4" fill="#7EC8FF" stroke="#FFFFFF" stroke-width="3"/>
    <rect x="98" y="90" width="18" height="18" rx="4" fill="#7EC8FF" stroke="#FFFFFF" stroke-width="3"/>
  </svg>`,

  car: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="18" y="76" width="124" height="40" rx="16" fill="#3B9EFF"/>
    <path d="M40 78 L54 46 L108 46 L124 78 Z" fill="#62B4FF"/>
    <path d="M58 52 L78 52 L78 74 L48 74 Z" fill="#E6F5FF"/>
    <path d="M84 52 L104 52 L114 74 L84 74 Z" fill="#E6F5FF"/>
    <circle cx="46" cy="116" r="18" fill="#24304A"/>
    <circle cx="46" cy="116" r="8" fill="#DCE5F2"/>
    <circle cx="114" cy="116" r="18" fill="#24304A"/>
    <circle cx="114" cy="116" r="8" fill="#DCE5F2"/>
    <rect x="128" y="88" width="12" height="10" rx="4" fill="#FFD34D"/>
  </svg>`,

  cat: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <path d="M36 68 L44 28 L72 52 Z" fill="#FF9F43"/>
    <path d="M124 68 L116 28 L88 52 Z" fill="#FF9F43"/>
    <path d="M44 62 L49 38 L66 54 Z" fill="#FFD1DF"/>
    <path d="M116 62 L111 38 L94 54 Z" fill="#FFD1DF"/>
    <ellipse cx="80" cy="88" rx="48" ry="42" fill="#FFB15E"/>
    <circle cx="62" cy="82" r="7" fill="#24304A"/>
    <circle cx="98" cy="82" r="7" fill="#24304A"/>
    <circle cx="64" cy="79" r="2.5" fill="#FFF"/>
    <circle cx="100" cy="79" r="2.5" fill="#FFF"/>
    <polygon points="73,92 87,92 80,100" fill="#FF6B81"/>
    <path d="M68 104 Q74 111 80 104 Q86 111 92 104" stroke="#24304A" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <line x1="24" y1="90" x2="50" y2="94" stroke="#24304A" stroke-width="3" stroke-linecap="round"/>
    <line x1="24" y1="102" x2="50" y2="100" stroke="#24304A" stroke-width="3" stroke-linecap="round"/>
    <line x1="136" y1="90" x2="110" y2="94" stroke="#24304A" stroke-width="3" stroke-linecap="round"/>
    <line x1="136" y1="102" x2="110" y2="100" stroke="#24304A" stroke-width="3" stroke-linecap="round"/>
  </svg>`,

  ball: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <circle cx="80" cy="80" r="56" fill="#FFFFFF" stroke="#24304A" stroke-width="5"/>
    <polygon points="80,54 102,70 94,96 66,96 58,70" fill="#24304A"/>
    <polygon points="80,24 96,36 80,54 64,36" fill="#3B9EFF"/>
    <polygon points="130,66 122,90 102,70 116,46" fill="#FF6B57"/>
    <polygon points="30,66 38,90 58,70 44,46" fill="#24C48E"/>
    <polygon points="56,128 66,96 94,96 104,128 80,136" fill="#FFB930"/>
  </svg>`,

  sun: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#FFB930" stroke-width="10" stroke-linecap="round">
      <line x1="80" y1="14" x2="80" y2="30"/>
      <line x1="80" y1="130" x2="80" y2="146"/>
      <line x1="14" y1="80" x2="30" y2="80"/>
      <line x1="130" y1="80" x2="146" y2="80"/>
      <line x1="33" y1="33" x2="45" y2="45"/>
      <line x1="115" y1="115" x2="127" y2="127"/>
      <line x1="127" y1="33" x2="115" y2="45"/>
      <line x1="45" y1="115" x2="33" y2="127"/>
    </g>
    <circle cx="80" cy="80" r="40" fill="#FFD34D" stroke="#FFAA00" stroke-width="4"/>
    <circle cx="67" cy="75" r="5" fill="#4A2E00"/>
    <circle cx="93" cy="75" r="5" fill="#4A2E00"/>
    <path d="M66 90 Q80 104 94 90" stroke="#4A2E00" stroke-width="4.5" stroke-linecap="round" fill="none"/>
  </svg>`,

  apple: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <path d="M80 42 Q84 22 96 18" stroke="#8A5226" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path d="M82 34 Q108 18 116 38 Q96 48 82 34 Z" fill="#24C48E"/>
    <path d="M80 48 C56 34 28 54 32 88 C36 122 60 138 80 132 C100 138 124 122 128 88 C132 54 104 34 80 48 Z" fill="#FF4D5A"/>
    <ellipse cx="56" cy="72" rx="8" ry="16" transform="rotate(-18 56 72)" fill="rgba(255,255,255,0.4)"/>
  </svg>`,

  star: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <polygon points="80,18 99,58 142,64 111,94 118,138 80,117 42,138 49,94 18,64 61,58"
      fill="#FFD34D" stroke="#F0A500" stroke-width="6" stroke-linejoin="round"/>
    <circle cx="68" cy="78" r="5" fill="#4A2E00"/>
    <circle cx="92" cy="78" r="5" fill="#4A2E00"/>
    <path d="M70 92 Q80 101 90 92" stroke="#4A2E00" stroke-width="4" stroke-linecap="round" fill="none"/>
  </svg>`,

  rocket: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <path d="M62 118 L44 134 L52 100 Z" fill="#FF6B57"/>
    <path d="M98 118 L116 134 L108 100 Z" fill="#FF6B57"/>
    <path d="M68 126 Q80 150 92 126 Z" fill="#FFB930"/>
    <path d="M80 18 C104 42 108 82 102 122 L58 122 C52 82 56 42 80 18 Z" fill="#FFFFFF" stroke="#24304A" stroke-width="4"/>
    <path d="M80 18 C91 29 98 42 101 54 L59 54 C62 42 69 29 80 18 Z" fill="#FF6B57"/>
    <circle cx="80" cy="78" r="16" fill="#62B4FF" stroke="#24304A" stroke-width="4"/>
    <circle cx="75" cy="73" r="4" fill="#FFFFFF"/>
  </svg>`,

  // === Дијаграми за Мислиша такмичарске задатке ===
  mislisa_apples: `<svg viewBox="0 0 360 130" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="344" height="114" rx="20" fill="#FFFDF5" stroke="#F0DFB8" stroke-width="3"/>
    <text x="26" y="34" font-family="Nunito,sans-serif" font-weight="800" font-size="14" fill="#8A5200">КОРПА 1</text>
    <text x="200" y="34" font-family="Nunito,sans-serif" font-weight="800" font-size="14" fill="#8A5200">КОРПА 2</text>
    <g transform="translate(26,46)">
      <circle cx="20" cy="30" r="16" fill="#FF5A5F"/><path d="M20 14 Q24 6 30 8" stroke="#24C48E" stroke-width="4" fill="none"/>
      <circle cx="58" cy="30" r="16" fill="#FF5A5F"/><path d="M58 14 Q62 6 68 8" stroke="#24C48E" stroke-width="4" fill="none"/>
      <circle cx="96" cy="30" r="16" fill="#FF5A5F"/><path d="M96 14 Q100 6 106 8" stroke="#24C48E" stroke-width="4" fill="none"/>
      <circle cx="134" cy="30" r="16" fill="#24C48E"/><path d="M134 14 Q138 6 144 8" stroke="#13966A" stroke-width="4" fill="none"/>
    </g>
    <g transform="translate(200,46)">
      <circle cx="20" cy="30" r="16" fill="#24C48E"/><path d="M20 14 Q24 6 30 8" stroke="#13966A" stroke-width="4" fill="none"/>
      <circle cx="58" cy="30" r="16" fill="#24C48E"/><path d="M58 14 Q62 6 68 8" stroke="#13966A" stroke-width="4" fill="none"/>
      <circle cx="96" cy="30" r="16" fill="#FF5A5F"/><path d="M96 14 Q100 6 106 8" stroke="#24C48E" stroke-width="4" fill="none"/>
    </g>
  </svg>`,

  mislisa_pattern: `<svg viewBox="0 0 380 110" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="368" height="98" rx="18" fill="#F4F9FF" stroke="#CFE3FA" stroke-width="3"/>
    <circle cx="44" cy="55" r="22" fill="#FF6B57"/>
    <rect x="82" y="33" width="44" height="44" rx="8" fill="#3B9EFF"/>
    <polygon points="164,31 188,77 140,77" fill="#24C48E"/>
    <circle cx="222" cy="55" r="22" fill="#FF6B57"/>
    <rect x="260" y="33" width="44" height="44" rx="8" fill="#3B9EFF"/>
    <rect x="318" y="31" width="46" height="48" rx="12" fill="#FFF4D6" stroke="#FFB930" stroke-width="3" stroke-dasharray="6 4"/>
    <text x="341" y="64" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="900" font-size="28" fill="#D68A00">?</text>
  </svg>`,

  mislisa_cubes: `<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="328" height="138" rx="18" fill="#FFFDF5" stroke="#F0DFB8" stroke-width="3"/>
    <!-- Доњи ред: 4 коцке -->
    <g stroke="#FFFFFF" stroke-width="3">
      <rect x="70" y="96" width="46" height="36" rx="8" fill="#3B9EFF"/>
      <rect x="118" y="96" width="46" height="36" rx="8" fill="#3B9EFF"/>
      <rect x="166" y="96" width="46" height="36" rx="8" fill="#3B9EFF"/>
      <rect x="214" y="96" width="46" height="36" rx="8" fill="#3B9EFF"/>
      <!-- Средњи ред: 3 коцке -->
      <rect x="94" y="58" width="46" height="36" rx="8" fill="#24C48E"/>
      <rect x="142" y="58" width="46" height="36" rx="8" fill="#24C48E"/>
      <rect x="190" y="58" width="46" height="36" rx="8" fill="#24C48E"/>
      <!-- Горњи ред: 1 коцка -->
      <rect x="142" y="20" width="46" height="36" rx="8" fill="#FF6B57"/>
    </g>
  </svg>`,

  mislisa_scale: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="348" height="138" rx="18" fill="#F6FAFF" stroke="#CFE3FA" stroke-width="3"/>
    <!-- Вага -->
    <polygon points="180,92 162,130 198,130" fill="#566482"/>
    <rect x="70" y="84" width="220" height="10" rx="5" fill="#24304A"/>
    <!-- Леви тас: 1 тегла + 2 коцкице -->
    <rect x="78" y="50" width="34" height="34" rx="8" fill="#FFB930" stroke="#D68A00" stroke-width="3"/>
    <text x="95" y="73" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="900" font-size="16" fill="#4A2E00">?</text>
    <circle cx="132" cy="70" r="12" fill="#3B9EFF"/>
    <text x="132" y="75" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="800" font-size="12" fill="#FFF">2</text>
    <!-- Десни тас: 3 куглице по 3 -->
    <circle cx="212" cy="70" r="12" fill="#24C48E"/>
    <text x="212" y="75" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="800" font-size="12" fill="#FFF">3</text>
    <circle cx="242" cy="70" r="12" fill="#24C48E"/>
    <text x="242" y="75" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="800" font-size="12" fill="#FFF">3</text>
    <circle cx="272" cy="70" r="12" fill="#24C48E"/>
    <text x="272" y="75" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="800" font-size="12" fill="#FFF">3</text>
    <text x="180" y="34" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="15" fill="#24304A">ВАГА ЈЕ У РАВНОТЕЖИ (=)</text>
  </svg>`
};

export const ICON_GALLERY = [
  '🐶', '🐱', '🐰', '🐻', '🦁', '🐘', '🦒', '🐟', '🐦', '🦋', '🐴', '🐭',
  '🍎', '🍐', '🍌', '🍓', '🥕', '🧅', '🍯', '🧀', '🎂', '💧',
  '🏠', '🚗', '🚀', '⚽', '🎈', '📚', '🏫', '⏰', '☀️', '⭐', '🌸', '❄️',
  '👁️', '👃', '👩‍👧', '👨‍👧', '🌳', '🌈', '🎵', '🧩', '✏️', '🚲', '🚂', '👑'
];

/**
 * Рендерује визуелни приказ (base64 слику, SVG кључ или emoji) у HTML стринг.
 */
export function renderMediaHtml(item) {
  if (!item) return '<span class="picture-card-emoji">✨</span>';

  if (item.imageData && typeof item.imageData === 'string' && item.imageData.startsWith('data:image')) {
    return `<img src="${item.imageData}" alt="" loading="lazy" />`;
  }

  if (item.svgKey && SVG_ILLUSTRATIONS[item.svgKey]) {
    return SVG_ILLUSTRATIONS[item.svgKey];
  }

  const icon = item.icon || '🌟';
  return `<span class="picture-card-emoji">${icon}</span>`;
}
