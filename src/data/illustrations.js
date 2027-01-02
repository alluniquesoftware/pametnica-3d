/**
 * Библиотека уграђених, потпуно јасних и недвосмислених SVG илустрација
 * за свих 32 речи, 12 сцена реченица и Мислиша такмичарске задатке.
 */

import { getMislisaVisual } from './mislisaVisuals.js?v=23';

export const SVG_ILLUSTRATIONS = {
  // =========================================================
  // НИВО 1 (3 СЛОВА): ПАС, САТ, ЛУК, ОКО, НОС, МЕД, МИШ, ЗЕЦ
  // =========================================================
  dog: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <circle cx="80" cy="84" r="56" fill="#FFE6C2"/>
    <ellipse cx="38" cy="74" rx="18" ry="30" transform="rotate(-18 38 74)" fill="#A85D2B"/>
    <ellipse cx="122" cy="74" rx="18" ry="30" transform="rotate(18 122 74)" fill="#A85D2B"/>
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
    <circle cx="40" cy="40" r="18" fill="#FF6B57"/>
    <circle cx="120" cy="40" r="18" fill="#FF6B57"/>
    <line x1="48" y1="130" x2="36" y2="144" stroke="#24304A" stroke-width="8" stroke-linecap="round"/>
    <line x1="112" y1="130" x2="124" y2="144" stroke="#24304A" stroke-width="8" stroke-linecap="round"/>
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

  onion: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <path d="M80 54 Q66 28 56 16" stroke="#24C48E" stroke-width="9" stroke-linecap="round" fill="none"/>
    <path d="M80 54 Q80 26 82 12" stroke="#18A977" stroke-width="9" stroke-linecap="round" fill="none"/>
    <path d="M80 54 Q96 28 106 18" stroke="#24C48E" stroke-width="9" stroke-linecap="round" fill="none"/>
    <path d="M80 48 C54 62 34 80 36 106 C38 130 58 140 80 140 C102 140 122 130 124 106 C126 80 106 62 80 48 Z" fill="#E69E45" stroke="#B87022" stroke-width="4"/>
    <path d="M80 52 C66 72 58 102 64 136" stroke="#C87E2C" stroke-width="3.5" fill="none"/>
    <path d="M80 52 C94 72 102 102 96 136" stroke="#C87E2C" stroke-width="3.5" fill="none"/>
    <path d="M80 52 L80 138" stroke="#C87E2C" stroke-width="3" fill="none"/>
    <ellipse cx="58" cy="96" rx="7" ry="14" transform="rotate(-14 58 96)" fill="rgba(255,255,255,0.32)"/>
    <path d="M72 140 L68 150 M80 140 L80 152 M88 140 L92 150" stroke="#A67443" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,

  eye: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <path d="M40 52 L32 36 M60 44 L56 26 M80 41 L80 22 M100 44 L104 26 M120 52 L128 36" stroke="#24304A" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M16 84 Q80 28 144 84 Q80 140 16 84 Z" fill="#FFFFFF" stroke="#24304A" stroke-width="5.5" stroke-linejoin="round"/>
    <circle cx="80" cy="84" r="30" fill="#3B9EFF" stroke="#1E6CC2" stroke-width="4"/>
    <circle cx="80" cy="84" r="15" fill="#182238"/>
    <circle cx="69" cy="73" r="7" fill="#FFFFFF"/>
    <circle cx="91" cy="92" r="3.5" fill="rgba(255,255,255,0.75)"/>
  </svg>`,

  nose: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <!-- Нежно лице у позадини са јасно истакнутим носом и стрелицом -->
    <circle cx="72" cy="82" r="54" fill="#FFE2C6" stroke="#E8B98E" stroke-width="4"/>
    <circle cx="52" cy="66" r="5.5" fill="#566482"/>
    <circle cx="92" cy="66" r="5.5" fill="#566482"/>
    <path d="M56 112 Q72 122 88 112" stroke="#8C624A" stroke-width="4" stroke-linecap="round" fill="none"/>
    <!-- Истакнут нос у центру -->
    <path d="M72 64 L79 88 C84 96 76 102 68 99 C62 97 62 90 66 86" fill="#FFB997" stroke="#D95338" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="72" cy="89" r="16" fill="none" stroke="#FF6B57" stroke-width="3.5" stroke-dasharray="6 4"/>
    <!-- Јасна црвена стрелица која показује право на нос -->
    <line x1="146" y1="88" x2="100" y2="88" stroke="#FF4D5A" stroke-width="7" stroke-linecap="round"/>
    <polygon points="94,88 112,77 112,99" fill="#FF4D5A"/>
  </svg>`,

  honey: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <!-- Тегла меда са златним капима и пчелицом -->
    <rect x="44" y="42" width="66" height="16" rx="8" fill="#B86B35" stroke="#8A4B20" stroke-width="3.5"/>
    <path d="M48 58 L106 58 C118 70 122 92 118 118 C114 134 102 142 77 142 C52 142 40 134 36 118 C32 92 36 70 48 58 Z" fill="#FFB930" stroke="#D68A00" stroke-width="4"/>
    <path d="M44 58 Q56 80 66 66 Q76 88 86 68 Q98 84 110 60" fill="#FFE066" stroke="#E09400" stroke-width="3"/>
    <rect x="52" y="88" width="50" height="28" rx="8" fill="#FFF7DC" stroke="#E6B24C" stroke-width="2.5"/>
    <polygon points="77,94 84,98 84,106 77,110 70,106 70,98" fill="#FFB930"/>
    <!-- Пчелица поред тегле -->
    <ellipse cx="130" cy="48" rx="14" ry="10" fill="#FFD34D" stroke="#24304A" stroke-width="3"/>
    <line x1="126" y1="39" x2="126" y2="57" stroke="#24304A" stroke-width="3.5"/>
    <line x1="134" y1="39" x2="134" y2="57" stroke="#24304A" stroke-width="3.5"/>
    <ellipse cx="126" cy="34" rx="7" ry="5" fill="#E3F2FF" stroke="#7EB8F0" stroke-width="2"/>
    <ellipse cx="136" cy="34" rx="7" ry="5" fill="#E3F2FF" stroke="#7EB8F0" stroke-width="2"/>
  </svg>`,

  mouse: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <path d="M124 114 Q148 114 146 92 Q144 76 130 82" stroke="#FF9BB3" stroke-width="6" stroke-linecap="round" fill="none"/>
    <circle cx="44" cy="50" r="24" fill="#9AA5B8" stroke="#6E7A90" stroke-width="4"/>
    <circle cx="44" cy="50" r="14" fill="#FFB8CB"/>
    <circle cx="116" cy="50" r="24" fill="#9AA5B8" stroke="#6E7A90" stroke-width="4"/>
    <circle cx="116" cy="50" r="14" fill="#FFB8CB"/>
    <ellipse cx="80" cy="92" rx="44" ry="38" fill="#B0BACB" stroke="#6E7A90" stroke-width="4"/>
    <circle cx="64" cy="84" r="6" fill="#24304A"/>
    <circle cx="96" cy="84" r="6" fill="#24304A"/>
    <circle cx="66" cy="82" r="2" fill="#FFF"/>
    <circle cx="98" cy="82" r="2" fill="#FFF"/>
    <ellipse cx="80" cy="102" rx="9" ry="7" fill="#FF6B8B"/>
    <line x1="26" y1="98" x2="54" y2="100" stroke="#566482" stroke-width="3" stroke-linecap="round"/>
    <line x1="28" y1="108" x2="54" y2="106" stroke="#566482" stroke-width="3" stroke-linecap="round"/>
    <line x1="134" y1="98" x2="106" y2="100" stroke="#566482" stroke-width="3" stroke-linecap="round"/>
    <line x1="132" y1="108" x2="106" y2="106" stroke="#566482" stroke-width="3" stroke-linecap="round"/>
  </svg>`,

  rabbit: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="58" cy="46" rx="14" ry="36" transform="rotate(-10 58 46)" fill="#FFFFFF" stroke="#B6C4D9" stroke-width="4"/>
    <ellipse cx="58" cy="48" rx="7" ry="24" transform="rotate(-10 58 48)" fill="#FFB8CB"/>
    <ellipse cx="102" cy="46" rx="14" ry="36" transform="rotate(10 102 46)" fill="#FFFFFF" stroke="#B6C4D9" stroke-width="4"/>
    <ellipse cx="102" cy="48" rx="7" ry="24" transform="rotate(10 102 48)" fill="#FFB8CB"/>
    <circle cx="80" cy="100" r="42" fill="#FFFFFF" stroke="#B6C4D9" stroke-width="4"/>
    <circle cx="64" cy="92" r="6.5" fill="#24304A"/>
    <circle cx="96" cy="92" r="6.5" fill="#24304A"/>
    <circle cx="66" cy="90" r="2.2" fill="#FFF"/>
    <circle cx="98" cy="90" r="2.2" fill="#FFF"/>
    <ellipse cx="52" cy="104" rx="7" ry="5" fill="#FFD1DF"/>
    <ellipse cx="108" cy="104" rx="7" ry="5" fill="#FFD1DF"/>
    <polygon points="73,102 87,102 80,110" fill="#FF6B8B"/>
    <path d="M70 115 Q75 121 80 115 Q85 121 90 115" stroke="#24304A" stroke-width="3.5" stroke-linecap="round" fill="none"/>
  </svg>`,

  // =========================================================
  // НИВО 2 (4 СЛОВА): МАМА, ТАТА, КУЋА, ВОДА, АУТО, СЛОН, РИБА, СНЕГ
  // =========================================================
  mama: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <!-- Недвосмислен, топао портрет МАМЕ: дуга таласаста коса, минђуше, огрлица, ружичаста хаљина са срцем -->
    <circle cx="80" cy="80" r="72" fill="#FFF0F5"/>
    <!-- Дуга таласаста коса позади -->
    <path d="M32 76 C24 106 30 132 42 140 L118 140 C130 132 136 106 128 76 C126 36 108 18 80 18 C52 18 34 36 32 76 Z" fill="#7A4424"/>
    <!-- Рамена и розе хаљина -->
    <path d="M36 146 C40 120 58 112 80 112 C102 112 120 120 124 146 Z" fill="#F05D95" stroke="#C93B72" stroke-width="3.5"/>
    <!-- Врат и бисерна огрлица -->
    <rect x="70" y="100" width="20" height="18" rx="8" fill="#FFD9BD"/>
    <circle cx="67" cy="117" r="4" fill="#FFFFFF"/><circle cx="75" cy="121" r="4" fill="#FFFFFF"/>
    <circle cx="85" cy="121" r="4" fill="#FFFFFF"/><circle cx="93" cy="117" r="4" fill="#FFFFFF"/>
    <!-- Мало срце на хаљини -->
    <path d="M80 138 C72 132 69 127 74 125 C77 124 79 126 80 128 C81 126 83 124 86 125 C91 127 88 132 80 138 Z" fill="#FFE0EB"/>
    <!-- Лице -->
    <ellipse cx="80" cy="72" rx="34" ry="37" fill="#FFE0C6"/>
    <!-- Златне минђуше -->
    <circle cx="45" cy="82" r="5" fill="#FFD34D" stroke="#D68A00" stroke-width="2"/>
    <circle cx="115" cy="82" r="5" fill="#FFD34D" stroke="#D68A00" stroke-width="2"/>
    <!-- Шишке / коса напред -->
    <path d="M44 68 C48 40 68 32 88 38 C102 42 112 52 115 68 C106 50 90 46 74 48 C60 50 50 58 44 68 Z" fill="#7A4424"/>
    <!-- Очи са трепавицама -->
    <circle cx="66" cy="72" r="5" fill="#24304A"/>
    <circle cx="94" cy="72" r="5" fill="#24304A"/>
    <circle cx="68" cy="70" r="1.8" fill="#FFF"/>
    <circle cx="96" cy="70" r="1.8" fill="#FFF"/>
    <path d="M58 67 L62 69 M102 67 L98 69" stroke="#24304A" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Румени образи и топли осмех -->
    <ellipse cx="56" cy="82" rx="6" ry="4" fill="#FFB3C6"/>
    <ellipse cx="104" cy="82" rx="6" ry="4" fill="#FFB3C6"/>
    <path d="M68 88 Q80 98 92 88" stroke="#D94A6B" stroke-width="4" stroke-linecap="round" fill="none"/>
  </svg>`,

  tata: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <!-- Недвосмислен, топао портрет ТАТЕ: кратка коса, бркови и брадица, плава кошуља и кравата -->
    <circle cx="80" cy="80" r="72" fill="#EBF5FF"/>
    <!-- Рамена и плава кошуља -->
    <path d="M30 148 C34 118 54 110 80 110 C106 110 126 118 130 148 Z" fill="#3B9EFF" stroke="#1E73CE" stroke-width="3.5"/>
    <!-- Бела крагна и црвено-наранџаста кравата -->
    <polygon points="62,110 80,126 70,110" fill="#FFFFFF"/>
    <polygon points="98,110 80,126 90,110" fill="#FFFFFF"/>
    <polygon points="80,122 86,128 83,148 77,148 74,128" fill="#FF5E4D" stroke="#C93728" stroke-width="2"/>
    <!-- Врат -->
    <rect x="69" y="98" width="22" height="18" rx="8" fill="#F7C9A5"/>
    <!-- Уши -->
    <circle cx="44" cy="74" r="8" fill="#F7C9A5"/>
    <circle cx="116" cy="74" r="8" fill="#F7C9A5"/>
    <!-- Лице -->
    <rect x="46" y="36" width="68" height="72" rx="32" fill="#FFD9BC"/>
    <!-- Кратка мушка фризура -->
    <path d="M44 62 C44 30 62 20 82 20 C104 20 116 32 116 62 C110 46 98 42 80 42 C62 42 50 48 44 62 Z" fill="#463529"/>
    <!-- Обрве и очи -->
    <path d="M56 60 Q65 56 72 60" stroke="#463529" stroke-width="3.8" stroke-linecap="round" fill="none"/>
    <path d="M88 60 Q95 56 104 60" stroke="#463529" stroke-width="3.8" stroke-linecap="round" fill="none"/>
    <circle cx="65" cy="70" r="5" fill="#24304A"/>
    <circle cx="95" cy="70" r="5" fill="#24304A"/>
    <circle cx="67" cy="68" r="1.8" fill="#FFF"/>
    <circle cx="97" cy="68" r="1.8" fill="#FFF"/>
    <!-- Бркови и брадица + осмех -->
    <path d="M52 86 C52 106 66 112 80 112 C94 112 108 106 108 86 C100 94 92 98 80 98 C68 98 60 94 52 86 Z" fill="#594334"/>
    <path d="M62 85 Q71 79 80 84 Q89 79 98 85 Q89 89 80 87 Q71 89 62 85 Z" fill="#463529"/>
    <path d="M70 92 Q80 98 90 92" stroke="#FFFFFF" stroke-width="3.8" stroke-linecap="round" fill="none"/>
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

  water: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <!-- Велике блиставе плаве капи воде + чаша пуна воде -->
    <path d="M44 58 L54 134 C55 140 64 144 80 144 C96 144 105 140 106 134 L116 58 Z" fill="#EBF7FF" stroke="#62B4FF" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M49 82 Q65 74 80 82 Q95 90 111 82 L105 132 C104 137 95 140 80 140 C65 140 56 137 55 132 Z" fill="#3B9EFF"/>
    <path d="M55 104 Q68 99 80 104 Q92 109 104 104" stroke="#8AD0FF" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <!-- Велика кап воде изнад чаше -->
    <path d="M80 16 C80 16 100 40 100 52 C100 63 91 71 80 71 C69 71 60 63 60 52 C60 40 80 16 80 16 Z" fill="#2B93FF" stroke="#1870CE" stroke-width="3.5"/>
    <ellipse cx="73" cy="48" rx="4" ry="8" transform="rotate(14 73 48)" fill="rgba(255,255,255,0.55)"/>
    <circle cx="42" cy="40" r="6" fill="#70C2FF"/>
    <circle cx="118" cy="36" r="5" fill="#70C2FF"/>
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

  elephant: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="34" cy="78" rx="26" ry="36" fill="#8FA8C8" stroke="#6B85A8" stroke-width="4"/>
    <ellipse cx="34" cy="80" rx="16" ry="24" fill="#FFB8CB"/>
    <ellipse cx="126" cy="78" rx="26" ry="36" fill="#8FA8C8" stroke="#6B85A8" stroke-width="4"/>
    <ellipse cx="126" cy="80" rx="16" ry="24" fill="#FFB8CB"/>
    <circle cx="80" cy="78" r="42" fill="#9EB7D6" stroke="#6B85A8" stroke-width="4"/>
    <!-- Сурла -->
    <path d="M70 96 C70 124 74 142 94 142 C104 142 108 134 102 128 C96 122 88 128 88 118 L88 96 Z" fill="#9EB7D6" stroke="#6B85A8" stroke-width="4" stroke-linejoin="round"/>
    <!-- Кљове -->
    <path d="M62 96 Q54 108 62 114" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" fill="none"/>
    <path d="M98 96 Q106 108 98 114" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" fill="none"/>
    <circle cx="64" cy="72" r="6" fill="#24304A"/>
    <circle cx="96" cy="72" r="6" fill="#24304A"/>
    <circle cx="66" cy="70" r="2" fill="#FFF"/>
    <circle cx="98" cy="70" r="2" fill="#FFF"/>
  </svg>`,

  fish: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <circle cx="80" cy="80" r="70" fill="#E3F5FF"/>
    <polygon points="116,80 144,54 144,106" fill="#FF6B57" stroke="#D94632" stroke-width="4" stroke-linejoin="round"/>
    <path d="M76 48 Q92 30 102 52 Z" fill="#FFB930"/>
    <path d="M76 112 Q92 130 102 108 Z" fill="#FFB930"/>
    <ellipse cx="76" cy="80" rx="48" ry="32" fill="#FF844B" stroke="#D95328" stroke-width="4"/>
    <path d="M74 49 Q84 80 74 111" stroke="#FFF4D6" stroke-width="9" fill="none"/>
    <path d="M96 54 Q104 80 96 106" stroke="#FFF4D6" stroke-width="7" fill="none"/>
    <circle cx="48" cy="74" r="7" fill="#FFFFFF"/>
    <circle cx="46" cy="74" r="4" fill="#24304A"/>
    <path d="M32 88 Q42 94 48 88" stroke="#24304A" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    <circle cx="24" cy="54" r="6" fill="#FFFFFF" stroke="#62B4FF" stroke-width="2.5"/>
    <circle cx="34" cy="38" r="4" fill="#FFFFFF" stroke="#62B4FF" stroke-width="2"/>
  </svg>`,

  snow: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="140" height="140" rx="28" fill="#CFE9FF"/>
    <!-- Снежни брег -->
    <path d="M10 120 Q80 96 150 120 L150 150 L10 150 Z" fill="#FFFFFF"/>
    <!-- Снешко Белић -->
    <circle cx="80" cy="112" r="24" fill="#FFFFFF" stroke="#B6D6F2" stroke-width="3.5"/>
    <circle cx="80" cy="76" r="18" fill="#FFFFFF" stroke="#B6D6F2" stroke-width="3.5"/>
    <rect x="65" y="48" width="30" height="14" rx="4" fill="#24304A"/>
    <rect x="59" y="58" width="42" height="5" rx="2.5" fill="#FF6B57"/>
    <circle cx="74" cy="73" r="3" fill="#24304A"/>
    <circle cx="86" cy="73" r="3" fill="#24304A"/>
    <polygon points="80,77 95,81 80,83" fill="#FF8433"/>
    <rect x="66" y="92" width="28" height="7" rx="3.5" fill="#FF6B57"/>
    <!-- Крупне пахуље снега -->
    <g stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round">
      <line x1="34" y1="32" x2="34" y2="52"/><line x1="24" y1="42" x2="44" y2="42"/>
      <line x1="27" y1="35" x2="41" y2="49"/><line x1="41" y1="35" x2="27" y2="49"/>
      <line x1="126" y1="36" x2="126" y2="56"/><line x1="116" y1="46" x2="136" y2="46"/>
      <line x1="119" y1="39" x2="133" y2="53"/><line x1="133" y1="39" x2="119" y2="53"/>
    </g>
    <circle cx="38" cy="84" r="5" fill="#FFFFFF"/><circle cx="126" cy="88" r="5" fill="#FFFFFF"/>
  </svg>`,

  // =========================================================
  // НИВО 3 (5 СЛОВА): МАЧКА, ЛОПТА, ПТИЦА, СУНЦЕ, ШКОЛА, ЦВЕЋЕ, КЊИГА, БАЛОН
  // =========================================================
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

  bird: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <line x1="22" y1="128" x2="138" y2="128" stroke="#9C6334" stroke-width="8" stroke-linecap="round"/>
    <line x1="68" y1="114" x2="68" y2="128" stroke="#FF922B" stroke-width="4.5"/>
    <line x1="88" y1="114" x2="88" y2="128" stroke="#FF922B" stroke-width="4.5"/>
    <!-- Реп -->
    <polygon points="108,88 144,68 138,98" fill="#2484E6"/>
    <!-- Тело птице -->
    <ellipse cx="78" cy="86" rx="40" ry="30" fill="#3B9EFF" stroke="#1E6CC2" stroke-width="4"/>
    <ellipse cx="70" cy="96" rx="24" ry="16" fill="#FFE066"/>
    <!-- Крило -->
    <path d="M68 78 Q94 60 106 86 Q88 102 68 88 Z" fill="#1E73CE"/>
    <!-- Кљун и око -->
    <polygon points="38,76 18,84 40,90" fill="#FF922B" stroke="#D96B00" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="52" cy="74" r="6" fill="#FFFFFF"/>
    <circle cx="50" cy="74" r="3.5" fill="#24304A"/>
  </svg>`,

  sun: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#FFB930" stroke-width="10" stroke-linecap="round">
      <line x1="80" y1="14" x2="80" y2="30"/><line x1="80" y1="130" x2="80" y2="146"/>
      <line x1="14" y1="80" x2="30" y2="80"/><line x1="130" y1="80" x2="146" y2="80"/>
      <line x1="33" y1="33" x2="45" y2="45"/><line x1="115" y1="115" x2="127" y2="127"/>
      <line x1="127" y1="33" x2="115" y2="45"/><line x1="45" y1="115" x2="33" y2="127"/>
    </g>
    <circle cx="80" cy="80" r="40" fill="#FFD34D" stroke="#FFAA00" stroke-width="4"/>
    <circle cx="67" cy="75" r="5" fill="#4A2E00"/>
    <circle cx="93" cy="75" r="5" fill="#4A2E00"/>
    <path d="M66 90 Q80 104 94 90" stroke="#4A2E00" stroke-width="4.5" stroke-linecap="round" fill="none"/>
  </svg>`,

  school: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <!-- Школска зграда са звоником, сатом и заставицом (без исписаног назива) -->
    <line x1="80" y1="14" x2="80" y2="36" stroke="#24304A" stroke-width="3.5"/>
    <polygon points="80,14 102,20 80,26" fill="#FF6B57"/>
    <rect x="64" y="34" width="32" height="24" rx="4" fill="#FFD68A" stroke="#D99B38" stroke-width="3"/>
    <circle cx="80" cy="46" r="8" fill="#FFFFFF" stroke="#24304A" stroke-width="2.5"/>
    <line x1="80" y1="46" x2="80" y2="41" stroke="#24304A" stroke-width="2"/>
    <line x1="80" y1="46" x2="84" y2="46" stroke="#FF6B57" stroke-width="2"/>
    <rect x="18" y="74" width="124" height="62" rx="6" fill="#FFCC70" stroke="#D99632" stroke-width="4"/>
    <polygon points="12,76 80,46 148,76" fill="#E65A47" stroke="#BA3A29" stroke-width="4" stroke-linejoin="round"/>
    <!-- Велика школска врата -->
    <rect x="66" y="100" width="28" height="36" rx="4" fill="#9C5A2C"/>
    <line x1="80" y1="100" x2="80" y2="136" stroke="#6E3B18" stroke-width="2.5"/>
    <!-- Прозори учионица -->
    <rect x="28" y="88" width="24" height="22" rx="4" fill="#8CD0FF" stroke="#FFFFFF" stroke-width="3"/>
    <rect x="108" y="88" width="24" height="22" rx="4" fill="#8CD0FF" stroke="#FFFFFF" stroke-width="3"/>
    <rect x="10" y="136" width="140" height="8" rx="4" fill="#24C48E"/>
  </svg>`,

  flowers: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <!-- Букет од 3 шарена цвета -->
    <path d="M52 72 Q60 110 74 142" stroke="#1E9E6E" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M80 56 L80 142" stroke="#1E9E6E" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M108 72 Q100 110 86 142" stroke="#1E9E6E" stroke-width="6" fill="none" stroke-linecap="round"/>
    <ellipse cx="52" cy="116" rx="16" ry="8" transform="rotate(-30 52 116)" fill="#24C48E"/>
    <ellipse cx="108" cy="116" rx="16" ry="8" transform="rotate(30 108 116)" fill="#24C48E"/>
    <!-- Леви цвет (црвени) -->
    <circle cx="48" cy="60" r="10" fill="#FF6B57"/><circle cx="36" cy="70" r="10" fill="#FF6B57"/>
    <circle cx="60" cy="70" r="10" fill="#FF6B57"/><circle cx="48" cy="80" r="10" fill="#FF6B57"/>
    <circle cx="48" cy="70" r="9" fill="#FFD34D"/>
    <!-- Десни цвет (розе) -->
    <circle cx="112" cy="60" r="10" fill="#F06BA8"/><circle cx="100" cy="70" r="10" fill="#F06BA8"/>
    <circle cx="124" cy="70" r="10" fill="#F06BA8"/><circle cx="112" cy="80" r="10" fill="#F06BA8"/>
    <circle cx="112" cy="70" r="9" fill="#FFD34D"/>
    <!-- Средњи цвет (плаво-бели) -->
    <circle cx="80" cy="34" r="11" fill="#4BA8FF"/><circle cx="66" cy="46" r="11" fill="#4BA8FF"/>
    <circle cx="94" cy="46" r="11" fill="#4BA8FF"/><circle cx="80" cy="58" r="11" fill="#4BA8FF"/>
    <circle cx="80" cy="46" r="10" fill="#FFB930"/>
  </svg>`,

  book: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <!-- Отворена шарена књига -->
    <path d="M16 48 Q48 36 80 50 Q112 36 144 48 L144 126 Q112 114 80 128 Q48 114 16 126 Z" fill="#3B9EFF" stroke="#1E6CC2" stroke-width="4" stroke-linejoin="round"/>
    <path d="M24 44 Q52 34 80 48 L80 120 Q52 108 24 118 Z" fill="#FFFFFF" stroke="#CFDDF0" stroke-width="3"/>
    <path d="M136 44 Q108 34 80 48 L80 120 Q108 108 136 118 Z" fill="#FFFDF5" stroke="#CFDDF0" stroke-width="3"/>
    <line x1="36" y1="64" x2="68" y2="68" stroke="#8CA4C4" stroke-width="4" stroke-linecap="round"/>
    <line x1="36" y1="80" x2="68" y2="84" stroke="#8CA4C4" stroke-width="4" stroke-linecap="round"/>
    <line x1="36" y1="96" x2="62" y2="99" stroke="#8CA4C4" stroke-width="4" stroke-linecap="round"/>
    <circle cx="108" cy="76" r="14" fill="#FFD34D"/>
    <line x1="92" y1="100" x2="124" y2="96" stroke="#8CA4C4" stroke-width="4" stroke-linecap="round"/>
    <!-- Црвени обележивач -->
    <polygon points="86,44 96,44 96,80 91,72 86,80" fill="#FF5E57"/>
  </svg>`,

  balloon: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <path d="M80 118 Q68 130 82 140 Q92 148 76 154" stroke="#7A8AA6" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <polygon points="74,116 86,116 80,108" fill="#D93B32"/>
    <ellipse cx="80" cy="64" rx="42" ry="48" fill="#FF5757" stroke="#D93B32" stroke-width="4"/>
    <ellipse cx="62" cy="48" rx="10" ry="18" transform="rotate(-18 62 48)" fill="rgba(255,255,255,0.42)"/>
  </svg>`,

  // =========================================================
  // НИВО 4 (6 СЛОВА): ЈАБУКА, КОЊИЋИ, ЗВЕЗДА, РАКЕТА, ЛЕПТИР, МЕДВЕД, ЖИРАФА, КРУШКА
  // =========================================================
  apple: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <path d="M80 42 Q84 22 96 18" stroke="#8A5226" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path d="M82 34 Q108 18 116 38 Q96 48 82 34 Z" fill="#24C48E"/>
    <path d="M80 48 C56 34 28 54 32 88 C36 122 60 138 80 132 C100 138 124 122 128 88 C132 54 104 34 80 48 Z" fill="#FF4D5A"/>
    <ellipse cx="56" cy="72" rx="8" ry="16" transform="rotate(-18 56 72)" fill="rgba(255,255,255,0.4)"/>
  </svg>`,

  horses: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <!-- ДВА слатка коњића један поред другог (множина КОЊИЋИ) -->
    <rect x="10" y="122" width="140" height="24" rx="12" fill="#8AE0B4"/>
    <!-- Леви коњић -->
    <g transform="translate(8,14)">
      <path d="M16 74 Q6 86 12 96" stroke="#5C3216" stroke-width="6" stroke-linecap="round" fill="none"/>
      <rect x="24" y="88" width="8" height="24" rx="4" fill="#B86B35"/>
      <rect x="52" y="88" width="8" height="24" rx="4" fill="#B86B35"/>
      <ellipse cx="42" cy="78" rx="22" ry="15" fill="#C97A40"/>
      <path d="M52 72 L60 44 L72 50 L62 78 Z" fill="#C97A40"/>
      <ellipse cx="66" cy="48" rx="14" ry="10" fill="#C97A40"/>
      <polygon points="56,36 60,24 66,38" fill="#B86B35"/>
      <path d="M50 42 Q46 54 52 66" stroke="#5C3216" stroke-width="6" stroke-linecap="round" fill="none"/>
      <circle cx="68" cy="46" r="3" fill="#24304A"/>
    </g>
    <!-- Десни коњић -->
    <g transform="translate(76,20)">
      <path d="M16 70 Q6 82 12 92" stroke="#7A4424" stroke-width="6" stroke-linecap="round" fill="none"/>
      <rect x="24" y="84" width="8" height="22" rx="4" fill="#E69A5B"/>
      <rect x="50" y="84" width="8" height="22" rx="4" fill="#E69A5B"/>
      <ellipse cx="40" cy="74" rx="20" ry="14" fill="#F2AE72"/>
      <path d="M50 68 L58 42 L68 48 L58 74 Z" fill="#F2AE72"/>
      <ellipse cx="64" cy="46" rx="13" ry="9" fill="#F2AE72"/>
      <polygon points="54,34 58,24 64,36" fill="#E69A5B"/>
      <path d="M48 40 Q44 52 50 62" stroke="#7A4424" stroke-width="5.5" stroke-linecap="round" fill="none"/>
      <circle cx="66" cy="44" r="3" fill="#24304A"/>
    </g>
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

  butterfly: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <path d="M74 52 Q62 28 52 32" stroke="#24304A" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M86 52 Q98 28 108 32" stroke="#24304A" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="51" cy="32" r="4" fill="#FF6B57"/><circle cx="109" cy="32" r="4" fill="#FF6B57"/>
    <!-- Горња крила -->
    <ellipse cx="46" cy="66" rx="34" ry="26" transform="rotate(-18 46 66)" fill="#FF8C42" stroke="#D95D1E" stroke-width="4"/>
    <ellipse cx="114" cy="66" rx="34" ry="26" transform="rotate(18 114 66)" fill="#FF8C42" stroke="#D95D1E" stroke-width="4"/>
    <!-- Доња крила -->
    <ellipse cx="52" cy="108" rx="26" ry="22" transform="rotate(20 52 108)" fill="#FFD34D" stroke="#D68A00" stroke-width="4"/>
    <ellipse cx="108" cy="108" rx="26" ry="22" transform="rotate(-20 108 108)" fill="#FFD34D" stroke="#D68A00" stroke-width="4"/>
    <!-- Шаре на крилима -->
    <circle cx="42" cy="62" r="9" fill="#3B9EFF"/><circle cx="118" cy="62" r="9" fill="#3B9EFF"/>
    <circle cx="52" cy="108" r="7" fill="#E85D9E"/><circle cx="108" cy="108" r="7" fill="#E85D9E"/>
    <!-- Тело лептира -->
    <rect x="72" y="48" width="16" height="74" rx="8" fill="#24304A"/>
  </svg>`,

  bear: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <circle cx="46" cy="40" r="16" fill="#8C532B"/><circle cx="46" cy="40" r="8" fill="#D9A06E"/>
    <circle cx="114" cy="40" r="16" fill="#8C532B"/><circle cx="114" cy="40" r="8" fill="#D9A06E"/>
    <ellipse cx="80" cy="112" rx="40" ry="34" fill="#9E6034"/>
    <ellipse cx="80" cy="114" rx="22" ry="20" fill="#E3B386"/>
    <circle cx="80" cy="68" r="34" fill="#9E6034"/>
    <ellipse cx="80" cy="78" rx="18" ry="13" fill="#F2CCA4"/>
    <circle cx="67" cy="62" r="5" fill="#24304A"/><circle cx="93" cy="62" r="5" fill="#24304A"/>
    <ellipse cx="80" cy="73" rx="7" ry="5" fill="#24304A"/>
    <path d="M74 82 Q80 88 86 82" stroke="#24304A" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="52" cy="136" rx="14" ry="10" fill="#8C532B"/><ellipse cx="108" cy="136" rx="14" ry="10" fill="#8C532B"/>
  </svg>`,

  giraffe: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <!-- Дуги врат и шаре жирафе -->
    <rect x="64" y="64" width="32" height="86" rx="14" fill="#FFD152" stroke="#D99816" stroke-width="4"/>
    <circle cx="74" cy="96" r="7" fill="#C46B24"/><circle cx="88" cy="118" r="8" fill="#C46B24"/><circle cx="72" cy="134" r="6" fill="#C46B24"/>
    <!-- Рошчићи -->
    <line x1="66" y1="36" x2="60" y2="18" stroke="#D99816" stroke-width="5" stroke-linecap="round"/>
    <line x1="94" y1="36" x2="100" y2="18" stroke="#D99816" stroke-width="5" stroke-linecap="round"/>
    <circle cx="60" cy="17" r="6" fill="#A65218"/><circle cx="100" cy="17" r="6" fill="#A65218"/>
    <!-- Уши -->
    <ellipse cx="44" cy="48" rx="14" ry="8" transform="rotate(-15 44 48)" fill="#FFD152" stroke="#D99816" stroke-width="3.5"/>
    <ellipse cx="116" cy="48" rx="14" ry="8" transform="rotate(15 116 48)" fill="#FFD152" stroke="#D99816" stroke-width="3.5"/>
    <!-- Глава -->
    <ellipse cx="80" cy="58" rx="28" ry="26" fill="#FFD152" stroke="#D99816" stroke-width="4"/>
    <ellipse cx="80" cy="70" rx="20" ry="13" fill="#FFF0C2"/>
    <circle cx="68" cy="52" r="5" fill="#24304A"/><circle cx="92" cy="52" r="5" fill="#24304A"/>
    <circle cx="73" cy="68" r="3" fill="#8A4B20"/><circle cx="87" cy="68" r="3" fill="#8A4B20"/>
    <path d="M72 76 Q80 82 88 76" stroke="#8A4B20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`,

  pear: `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <path d="M80 34 Q84 18 94 14" stroke="#8A5226" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path d="M82 28 Q106 14 114 32 Q96 42 82 28 Z" fill="#24C48E"/>
    <path d="M80 36 C64 36 58 54 54 72 C48 90 36 100 40 120 C44 138 62 146 80 146 C98 146 116 138 120 120 C124 100 112 90 106 72 C102 54 96 36 80 36 Z" fill="#B5E03B" stroke="#7EA818" stroke-width="4.5"/>
    <ellipse cx="60" cy="110" rx="7" ry="14" transform="rotate(-14 60 110)" fill="rgba(255,255,255,0.4)"/>
  </svg>`,

  // =========================================================
  // СЦЕНЕ ЗА СЛАГАЊЕ РЕЧЕНИЦА (потпуно недвосмислене сцене)
  // =========================================================
  scene_cat_water: `<svg viewBox="0 0 260 140" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="248" height="128" rx="22" fill="#FFF9EE"/>
    <!-- Мачка пије из плаве чиније -->
    <ellipse cx="176" cy="108" rx="34" ry="12" fill="#3B9EFF"/>
    <path d="M142 108 L148 124 L204 124 L210 108 Z" fill="#FF6B57"/>
    <path d="M62 66 L68 38 L88 54 Z" fill="#FF9F43"/><path d="M122 66 L116 38 L96 54 Z" fill="#FF9F43"/>
    <ellipse cx="92" cy="80" rx="34" ry="30" fill="#FFB15E"/>
    <circle cx="80" cy="76" r="5" fill="#24304A"/><circle cx="104" cy="76" r="5" fill="#24304A"/>
    <ellipse cx="128" cy="96" rx="9" ry="6" fill="#FF6B81"/>
    <path d="M158 96 Q166 86 174 96" stroke="#74C4FF" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <circle cx="186" cy="90" r="4" fill="#3B9EFF"/>
  </svg>`,

  scene_dog_ball: `<svg viewBox="0 0 260 140" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="248" height="128" rx="22" fill="#ECFBF4"/>
    <rect x="6" y="102" width="248" height="32" rx="12" fill="#9EE8C8"/>
    <!-- Пас трчи ка лопти -->
    <ellipse cx="86" cy="84" rx="32" ry="20" fill="#E69A5B"/>
    <circle cx="116" cy="64" r="22" fill="#E69A5B"/>
    <ellipse cx="100" cy="62" rx="9" ry="15" transform="rotate(18 100 62)" fill="#A85D2B"/>
    <circle cx="124" cy="60" r="4" fill="#24304A"/><circle cx="136" cy="66" r="4.5" fill="#24304A"/>
    <line x1="66" y1="98" x2="54" y2="116" stroke="#B86B35" stroke-width="7" stroke-linecap="round"/>
    <line x1="104" y1="98" x2="118" y2="114" stroke="#B86B35" stroke-width="7" stroke-linecap="round"/>
    <!-- Лопта испред пса -->
    <circle cx="198" cy="92" r="22" fill="#FFFFFF" stroke="#24304A" stroke-width="3.5"/>
    <polygon points="198,80 208,88 204,100 192,100 188,88" fill="#FF6B57"/>
    <line x1="156" y1="88" x2="168" y2="88" stroke="#566482" stroke-width="3" stroke-linecap="round"/>
    <line x1="152" y1="98" x2="166" y2="98" stroke="#566482" stroke-width="3" stroke-linecap="round"/>
  </svg>`,

  scene_bird_sing: `<svg viewBox="0 0 260 140" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="248" height="128" rx="22" fill="#EDF7FF"/>
    <line x1="30" y1="112" x2="176" y2="112" stroke="#9C6334" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="96" cy="78" rx="34" ry="24" fill="#3B9EFF"/>
    <ellipse cx="102" cy="86" rx="20" ry="12" fill="#FFE066"/>
    <polygon points="128,70 146,76 128,82" fill="#FF922B"/>
    <circle cx="116" cy="68" r="4.5" fill="#24304A"/>
    <text x="164" y="64" font-size="32" fill="#FF6B57" font-weight="900">♪</text>
    <text x="196" y="48" font-size="36" fill="#24C48E" font-weight="900">♫</text>
    <text x="218" y="80" font-size="26" fill="#FFB930" font-weight="900">♪</text>
  </svg>`,

  scene_dad_car: `<svg viewBox="0 0 260 140" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="248" height="128" rx="22" fill="#EDF6FF"/>
    <rect x="6" y="108" width="248" height="26" rx="10" fill="#CFD9E8"/>
    <!-- Плави ауто са татом (бркови) унутра -->
    <rect x="44" y="68" width="172" height="40" rx="16" fill="#2B8EF5"/>
    <path d="M74 70 L92 34 L168 34 L188 70 Z" fill="#5CB2FF"/>
    <rect x="96" y="40" width="68" height="28" rx="6" fill="#E8F6FF"/>
    <!-- Тата вози -->
    <circle cx="136" cy="54" r="11" fill="#FFD9BC"/>
    <path d="M126 50 C128 42 144 42 146 50 Z" fill="#463529"/>
    <path d="M130 59 Q136 56 142 59" stroke="#463529" stroke-width="3" stroke-linecap="round"/>
    <circle cx="84" cy="108" r="16" fill="#24304A"/><circle cx="84" cy="108" r="7" fill="#DCE5F2"/>
    <circle cx="176" cy="108" r="16" fill="#24304A"/><circle cx="176" cy="108" r="7" fill="#DCE5F2"/>
    <rect x="204" y="80" width="12" height="9" rx="4" fill="#FFD34D"/>
  </svg>`,

  scene_mom_cake: `<svg viewBox="0 0 260 140" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="248" height="128" rx="22" fill="#FFF2F7"/>
    <!-- Мама (дуга коса, розе) -->
    <circle cx="76" cy="54" r="24" fill="#7A4424"/>
    <circle cx="76" cy="56" r="18" fill="#FFE0C6"/>
    <circle cx="70" cy="54" r="3" fill="#24304A"/><circle cx="82" cy="54" r="3" fill="#24304A"/>
    <path d="M70 64 Q76 69 82 64" stroke="#D94A6B" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M48 118 C52 88 100 88 104 118 Z" fill="#F05D95"/>
    <!-- Укусан колач / торта -->
    <rect x="136" y="72" width="84" height="44" rx="10" fill="#FFE2A8" stroke="#D99B38" stroke-width="3.5"/>
    <path d="M136 78 Q150 92 164 78 Q178 92 192 78 Q206 92 220 78 L220 70 L136 70 Z" fill="#FF7EA5"/>
    <circle cx="156" cy="64" r="7" fill="#FF4D5A"/><circle cx="178" cy="62" r="7" fill="#FF4D5A"/><circle cx="200" cy="64" r="7" fill="#FF4D5A"/>
  </svg>`,

  scene_rabbit_carrot: `<svg viewBox="0 0 260 140" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="248" height="128" rx="22" fill="#ECFBF4"/>
    <!-- Зец -->
    <ellipse cx="78" cy="40" rx="9" ry="24" fill="#FFFFFF" stroke="#B6C4D9" stroke-width="3"/>
    <ellipse cx="102" cy="40" rx="9" ry="24" fill="#FFFFFF" stroke="#B6C4D9" stroke-width="3"/>
    <circle cx="90" cy="78" r="28" fill="#FFFFFF" stroke="#B6C4D9" stroke-width="3.5"/>
    <circle cx="82" cy="72" r="4" fill="#24304A"/><circle cx="100" cy="72" r="4" fill="#24304A"/>
    <circle cx="94" cy="82" r="4.5" fill="#FF6B8B"/>
    <!-- Велика шаргарепа -->
    <polygon points="122,86 196,64 196,104" fill="#FF7F2A" stroke="#D95B08" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M196 84 L220 72 M196 84 L224 84 M196 84 L220 96" stroke="#24C48E" stroke-width="6" stroke-linecap="round"/>
  </svg>`,

  scene_apple_tree: `<svg viewBox="0 0 260 140" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="248" height="128" rx="22" fill="#EDF8FF"/>
    <rect x="118" y="76" width="24" height="54" rx="6" fill="#9C6334"/>
    <circle cx="130" cy="54" r="42" fill="#2CC98E"/>
    <circle cx="98" cy="64" r="26" fill="#24B880"/>
    <circle cx="162" cy="64" r="26" fill="#24B880"/>
    <!-- Велика црвена јабука високо на врху -->
    <circle cx="130" cy="34" r="14" fill="#FF4D5A" stroke="#FFFFFF" stroke-width="2.5"/>
    <path d="M130 20 Q136 12 142 16" stroke="#188058" stroke-width="3" fill="none"/>
  </svg>`,

  scene_bird_tree: `<svg viewBox="0 0 260 140" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="248" height="128" rx="22" fill="#E8F6FF"/>
    <!-- Високо зелено дрво -->
    <rect x="118" y="88" width="22" height="42" rx="6" fill="#9C6334"/>
    <circle cx="129" cy="76" r="32" fill="#24C48E"/>
    <!-- Мала птица лети ИЗНАД дрвета -->
    <ellipse cx="130" cy="28" rx="18" ry="11" fill="#3B9EFF"/>
    <polygon points="146,26 158,30 146,34" fill="#FF922B"/>
    <path d="M118 24 Q106 10 126 20" stroke="#1E6CC2" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="138" cy="26" r="2.5" fill="#FFFFFF"/>
  </svg>`,

  scene_kids_school: `<svg viewBox="0 0 260 140" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="248" height="128" rx="22" fill="#FFF8E8"/>
    <circle cx="40" cy="32" r="16" fill="#FFD34D"/>
    <!-- Школа десно -->
    <rect x="150" y="54" width="84" height="68" rx="6" fill="#FFCC70" stroke="#D99632" stroke-width="3.5"/>
    <polygon points="142,56 192,26 242,56" fill="#E65A47"/>
    <rect x="180" y="86" width="24" height="36" rx="4" fill="#9C5A2C"/>
    <!-- Весела деца са ранчевима -->
    <circle cx="64" cy="72" r="14" fill="#FFE0C6"/><rect x="52" y="88" width="24" height="32" rx="8" fill="#3B9EFF"/>
    <circle cx="106" cy="74" r="14" fill="#FFE0C6"/><rect x="94" y="90" width="24" height="30" rx="8" fill="#F05D95"/>
  </svg>`,

  scene_butterfly_flower: `<svg viewBox="0 0 260 140" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="248" height="128" rx="22" fill="#EFFBF5"/>
    <!-- Велики црвени цвет -->
    <line x1="154" y1="82" x2="154" y2="132" stroke="#1E9E6E" stroke-width="7" stroke-linecap="round"/>
    <circle cx="154" cy="60" r="14" fill="#FF4D5A"/><circle cx="136" cy="74" r="14" fill="#FF4D5A"/>
    <circle cx="172" cy="74" r="14" fill="#FF4D5A"/><circle cx="154" cy="88" r="14" fill="#FF4D5A"/>
    <circle cx="154" cy="74" r="11" fill="#FFD34D"/>
    <!-- Шарени лептир слеће на цвет -->
    <ellipse cx="96" cy="48" rx="20" ry="15" transform="rotate(-20 96 48)" fill="#FF8C42"/>
    <ellipse cx="122" cy="48" rx="20" ry="15" transform="rotate(20 122 48)" fill="#3B9EFF"/>
    <rect x="105" y="38" width="8" height="32" rx="4" fill="#24304A"/>
  </svg>`,

  scene_bear_honey: `<svg viewBox="0 0 260 140" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="248" height="128" rx="22" fill="#EAF9F0"/>
    <!-- Јелке у шуми -->
    <polygon points="40,34 18,116 62,116" fill="#1FA373"/>
    <polygon points="218,30 194,116 242,116" fill="#1FA373"/>
    <!-- Меда и тегла меда -->
    <circle cx="94" cy="44" r="10" fill="#8C532B"/><circle cx="126" cy="44" r="10" fill="#8C532B"/>
    <circle cx="110" cy="62" r="22" fill="#9E6034"/>
    <ellipse cx="110" cy="100" rx="26" ry="24" fill="#9E6034"/>
    <circle cx="102" cy="58" r="3.5" fill="#24304A"/><circle cx="118" cy="58" r="3.5" fill="#24304A"/>
    <ellipse cx="110" cy="68" rx="10" ry="7" fill="#F2CCA4"/>
    <rect x="142" y="76" width="38" height="44" rx="12" fill="#FFB930" stroke="#D68A00" stroke-width="3.5"/>
    <rect x="144" y="68" width="34" height="10" rx="5" fill="#B86B35"/>
  </svg>`,

  // =========================================================
  // ДИЈАГРАМИ ЗА МИСЛИША ТАКМИЧАРСКЕ ЗАДАТКЕ
  // =========================================================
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
    <g stroke="#FFFFFF" stroke-width="3">
      <rect x="70" y="96" width="46" height="36" rx="8" fill="#3B9EFF"/>
      <rect x="118" y="96" width="46" height="36" rx="8" fill="#3B9EFF"/>
      <rect x="166" y="96" width="46" height="36" rx="8" fill="#3B9EFF"/>
      <rect x="214" y="96" width="46" height="36" rx="8" fill="#3B9EFF"/>
      <rect x="94" y="58" width="46" height="36" rx="8" fill="#24C48E"/>
      <rect x="142" y="58" width="46" height="36" rx="8" fill="#24C48E"/>
      <rect x="190" y="58" width="46" height="36" rx="8" fill="#24C48E"/>
      <rect x="142" y="20" width="46" height="36" rx="8" fill="#FF6B57"/>
    </g>
  </svg>`,

  mislisa_scale: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="348" height="138" rx="18" fill="#F6FAFF" stroke="#CFE3FA" stroke-width="3"/>
    <polygon points="180,92 162,130 198,130" fill="#566482"/>
    <rect x="70" y="84" width="220" height="10" rx="5" fill="#24304A"/>
    <rect x="78" y="50" width="34" height="34" rx="8" fill="#FFB930" stroke="#D68A00" stroke-width="3"/>
    <text x="95" y="73" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="900" font-size="16" fill="#4A2E00">?</text>
    <circle cx="132" cy="70" r="12" fill="#3B9EFF"/>
    <text x="132" y="75" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="800" font-size="12" fill="#FFF">2</text>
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
  '👁️', '👃', '👩', '👨', '🌳', '🌈', '🎵', '🧩', '✏️', '🚲', '🚂', '👑'
];

/**
 * Рендерује визуелни приказ (base64 слику, SVG кључ или emoji) у HTML стринг.
 */
export function renderMediaHtml(item) {
  if (!item) return '<span class="picture-card-emoji">✨</span>';

  if (item.imageData && typeof item.imageData === 'string' && item.imageData.startsWith('data:image')) {
    return `<img src="${item.imageData}" alt="" loading="lazy" />`;
  }

  if (item.imageUrl && typeof item.imageUrl === 'string') {
    return `<img src="${item.imageUrl}" alt="" loading="lazy" />`;
  }

  if (item.svgKey) {
    const misVisual = getMislisaVisual(item.svgKey);
    if (misVisual) return misVisual;
    if (SVG_ILLUSTRATIONS[item.svgKey]) return SVG_ILLUSTRATIONS[item.svgKey];
  }

  const icon = item.icon || '🌟';
  return `<span class="picture-card-emoji">${icon}</span>`;
}
