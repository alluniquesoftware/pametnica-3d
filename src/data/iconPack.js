/**
 * Чисте, јасно исцртане дечје векторске SVG иконице за све игре, меније, заглавље и лавиринте.
 * - 100% офлајн, оштре на свим екранима (телефон, таблет, рачунар)
 * - Уједначен, весео дечји илустровани стил са јасним облицима и топлим бојама
 * - Аутоматски спаја већ постојеће SVG_ILLUSTRATIONS и мапира емоџије у чисте SVG цртеже
 */

import { SVG_ILLUSTRATIONS } from './illustrations.js?v=30';

export const KIDS_ICON_SVGS = {
  // =========================================================
  // УИ, МЕНИ, ЗАГЛАВЉЕ И 3Д СТРЕЛИЦЕ
  // =========================================================
  ui_trophy: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 30 H18 C18 52 28 62 40 62" fill="none" stroke="#E09400" stroke-width="8" stroke-linecap="round"/>
    <path d="M88 30 H102 C102 52 92 62 80 62" fill="none" stroke="#E09400" stroke-width="8" stroke-linecap="round"/>
    <path d="M30 20 H90 V50 C90 70 76 82 60 82 C44 82 30 70 30 50 Z" fill="#FFD147" stroke="#C97D00" stroke-width="5" stroke-linejoin="round"/>
    <path d="M40 30 V48 C40 58 46 66 52 70" fill="none" stroke="#FFF4B8" stroke-width="6" stroke-linecap="round"/>
    <rect x="52" y="80" width="16" height="16" rx="4" fill="#E69B00"/>
    <rect x="36" y="94" width="48" height="14" rx="7" fill="#C97D00"/>
    <polygon points="60,34 64,44 74,45 66,52 68,62 60,57 52,62 54,52 46,45 56,44" fill="#FFF8D6"/>
  </svg>`,

  ui_star: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <polygon points="60,12 74,42 107,46 82,69 89,102 60,85 31,102 38,69 13,46 46,42" fill="#FFD038" stroke="#D98A00" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="50" cy="58" r="4" fill="#24304A"/>
    <circle cx="70" cy="58" r="4" fill="#24304A"/>
    <path d="M52 70 Q60 77 68 70" fill="none" stroke="#24304A" stroke-width="4" stroke-linecap="round"/>
    <circle cx="42" cy="64" r="4" fill="#FF92A5" opacity="0.7"/>
    <circle cx="78" cy="64" r="4" fill="#FF92A5" opacity="0.7"/>
  </svg>`,

  ui_user: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="60" r="52" fill="#E1F1FF"/>
    <circle cx="60" cy="44" r="22" fill="#3B9EFF" stroke="#1974D2" stroke-width="4"/>
    <path d="M24 98 C28 74 44 68 60 68 C76 68 92 74 96 98" fill="#3B9EFF" stroke="#1974D2" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  ui_sound_on: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 46 H40 L66 24 V96 L40 74 H20 C16 74 14 71 14 67 V53 C14 49 16 46 20 46 Z" fill="#3B9EFF" stroke="#1974D2" stroke-width="5" stroke-linejoin="round"/>
    <path d="M78 44 C86 52 86 68 78 76" fill="none" stroke="#24C48E" stroke-width="7" stroke-linecap="round"/>
    <path d="M92 32 C106 46 106 74 92 88" fill="none" stroke="#24C48E" stroke-width="7" stroke-linecap="round"/>
  </svg>`,

  ui_sound_off: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 46 H40 L66 24 V96 L40 74 H20 C16 74 14 71 14 67 V53 C14 49 16 46 20 46 Z" fill="#94A3B8" stroke="#64748B" stroke-width="5" stroke-linejoin="round"/>
    <line x1="78" y1="42" x2="104" y2="78" stroke="#F0485A" stroke-width="8" stroke-linecap="round"/>
    <line x1="104" y1="42" x2="78" y2="78" stroke="#F0485A" stroke-width="8" stroke-linecap="round"/>
  </svg>`,

  ui_gear: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M52 14 H68 L72 28 C76 30 80 32 83 35 L97 29 L105 43 L94 53 C95 57 95 63 94 67 L105 77 L97 91 L83 85 C80 88 76 90 72 92 L68 106 H52 L48 92 C44 90 40 88 37 85 L23 91 L15 77 L26 67 C25 63 25 57 26 53 L15 43 L23 29 L37 35 C40 32 44 30 48 28 Z" fill="#64748B" stroke="#334155" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="60" cy="60" r="18" fill="#FFFFFF" stroke="#334155" stroke-width="5"/>
  </svg>`,

  ui_reset: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M90 54 A34 34 0 1 1 78 29" fill="none" stroke="#D97706" stroke-width="11" stroke-linecap="round"/>
    <polygon points="88,16 94,42 68,36" fill="#D97706"/>
  </svg>`,

  ui_words: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="48" width="44" height="44" rx="12" fill="#FF7863" stroke="#D94632" stroke-width="4.5"/>
    <text x="36" y="79" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="800" font-size="28" fill="#FFF">А</text>
    <rect x="62" y="48" width="44" height="44" rx="12" fill="#3B9EFF" stroke="#1974D2" stroke-width="4.5"/>
    <text x="84" y="79" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="800" font-size="28" fill="#FFF">Б</text>
    <rect x="38" y="12" width="44" height="44" rx="12" fill="#FFB930" stroke="#D68A00" stroke-width="4.5"/>
    <text x="60" y="43" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="800" font-size="28" fill="#5A3300">В</text>
  </svg>`,

  ui_sentences: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="16" width="66" height="86" rx="14" fill="#FFFFFF" stroke="#13966A" stroke-width="5"/>
    <line x1="34" y1="38" x2="72" y2="38" stroke="#24C48E" stroke-width="6" stroke-linecap="round"/>
    <line x1="34" y1="56" x2="72" y2="56" stroke="#8CE0B8" stroke-width="6" stroke-linecap="round"/>
    <line x1="34" y1="74" x2="58" y2="74" stroke="#8CE0B8" stroke-width="6" stroke-linecap="round"/>
    <g transform="translate(82 64) rotate(35)">
      <rect x="-8" y="-32" width="16" height="48" rx="4" fill="#FFB930" stroke="#C97D00" stroke-width="3.5"/>
      <polygon points="-8,16 8,16 0,30" fill="#FFE0B5" stroke="#C97D00" stroke-width="3"/>
      <rect x="-8" y="-38" width="16" height="10" rx="3" fill="#FF6B81"/>
    </g>
  </svg>`,

  ui_math: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="14" width="42" height="42" rx="12" fill="#3B9EFF" stroke="#1974D2" stroke-width="4"/>
    <path d="M35 24 V46 M24 35 H46" stroke="#FFF" stroke-width="6" stroke-linecap="round"/>
    <rect x="64" y="14" width="42" height="42" rx="12" fill="#FF6B57" stroke="#D94632" stroke-width="4"/>
    <line x1="74" y1="35" x2="96" y2="35" stroke="#FFF" stroke-width="6" stroke-linecap="round"/>
    <rect x="14" y="64" width="42" height="42" rx="12" fill="#FFB930" stroke="#D68A00" stroke-width="4"/>
    <path d="M26 76 L44 94 M44 76 L26 94" stroke="#FFF" stroke-width="6" stroke-linecap="round"/>
    <rect x="64" y="64" width="42" height="42" rx="12" fill="#24C48E" stroke="#13966A" stroke-width="4"/>
    <path d="M74 80 H96 M74 92 H96" stroke="#FFF" stroke-width="6" stroke-linecap="round"/>
  </svg>`,

  ui_mislisa: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 14 C38 14 24 30 24 50 C24 64 33 74 42 82 V92 H78 V82 C87 74 96 64 96 50 C96 30 82 14 60 14 Z" fill="#FFE066" stroke="#D68A00" stroke-width="5" stroke-linejoin="round"/>
    <rect x="44" y="92" width="32" height="12" rx="6" fill="#64748B"/>
    <path d="M46 50 Q52 40 60 50 Q68 40 74 50" fill="none" stroke="#D68A00" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="60" y1="50" x2="60" y2="76" stroke="#D68A00" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="60" y1="4" x2="60" y2="10" stroke="#FFB930" stroke-width="5" stroke-linecap="round"/>
    <line x1="12" y1="48" x2="18" y2="48" stroke="#FFB930" stroke-width="5" stroke-linecap="round"/>
    <line x1="102" y1="48" x2="108" y2="48" stroke="#FFB930" stroke-width="5" stroke-linecap="round"/>
  </svg>`,

  ui_fun: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="16" y="34" width="88" height="54" rx="26" fill="#F272B6" stroke="#BE3776" stroke-width="5"/>
    <path d="M40 50 V72 M29 61 H51" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
    <circle cx="80" cy="54" r="6" fill="#FFE066"/>
    <circle cx="90" cy="66" r="6" fill="#6EE7B7"/>
    <circle cx="70" cy="66" r="6" fill="#93C5FD"/>
    <circle cx="80" cy="76" r="5" fill="#FFFFFF"/>
  </svg>`,

  ui_duel: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="38" cy="58" r="28" fill="#3B9EFF" stroke="#1974D2" stroke-width="5"/>
    <circle cx="82" cy="58" r="28" fill="#FF6B57" stroke="#D94632" stroke-width="5"/>
    <circle cx="60" cy="58" r="20" fill="#FFD147" stroke="#FFFFFF" stroke-width="4"/>
    <text x="60" y="65" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="800" font-size="18" fill="#6B3E00">ВС</text>
  </svg>`,

  ui_maze: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="14" width="92" height="92" rx="18" fill="#FFF8EB" stroke="#E85D9E" stroke-width="6"/>
    <path d="M14 44 H54 V28 M42 74 H82 V44 H106 M42 106 V74 M72 106 V86" fill="none" stroke="#E85D9E" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="28" cy="28" r="8" fill="#24C48E"/>
    <circle cx="90" cy="90" r="9" fill="#FFB930"/>
  </svg>`,

  ui_memory: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="24" width="56" height="72" rx="14" transform="rotate(-10 42 60)" fill="#3B9EFF" stroke="#1974D2" stroke-width="5"/>
    <rect x="48" y="22" width="56" height="72" rx="14" transform="rotate(8 76 58)" fill="#FFFFFF" stroke="#FFB930" stroke-width="5"/>
    <polygon points="76,40 81,52 94,53 84,62 87,74 76,68 65,74 68,62 58,53 71,52" fill="#FFB930"/>
  </svg>`,

  ui_quiz: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="60" r="48" fill="#FFD147" stroke="#D68A00" stroke-width="5"/>
    <path d="M44 44 C44 32 76 32 76 46 C76 56 60 58 60 69" fill="none" stroke="#182238" stroke-width="10" stroke-linecap="round"/>
    <circle cx="60" cy="86" r="6.5" fill="#182238"/>
  </svg>`,

  ui_connect_dots: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M26 84 L48 32 L92 48 L74 92" fill="none" stroke="#F43F5E" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="10 7"/>
    <circle cx="26" cy="84" r="14" fill="#10B981" stroke="#047857" stroke-width="4"/>
    <text x="26" y="89" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="900" font-size="14" fill="#FFFFFF">1</text>
    <circle cx="48" cy="32" r="14" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4"/>
    <text x="48" y="37" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="900" font-size="14" fill="#FFFFFF">2</text>
    <circle cx="92" cy="48" r="12" fill="#F59E0B" stroke="#B45309" stroke-width="3.5"/>
    <text x="92" y="53" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="900" font-size="13" fill="#FFFFFF">3</text>
    <circle cx="74" cy="92" r="11" fill="#A855F7" stroke="#6B21A8" stroke-width="3.5"/>
    <text x="74" y="96" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="900" font-size="12" fill="#FFFFFF">4</text>
  </svg>`,

  ui_puzzle: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 24 H56 V36 C65 36 65 50 56 50 V62 H44 C44 53 30 53 30 62 H22 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4" stroke-linejoin="round"/>
    <path d="M56 24 H96 V62 H84 C84 71 70 71 70 62 H56 V50 C65 50 65 36 56 36 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="4" stroke-linejoin="round"/>
    <path d="M22 62 H30 C30 53 44 53 44 62 H56 V74 C47 74 47 88 56 88 V98 H22 Z" fill="#10B981" stroke="#047857" stroke-width="4" stroke-linejoin="round"/>
    <path d="M56 62 H70 C70 71 84 71 84 62 H96 V98 H56 V88 C47 88 47 74 56 74 Z" fill="#F43F5E" stroke="#BE123C" stroke-width="4" stroke-linejoin="round"/>
  </svg>`,

  ui_spot_diff: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="24" width="46" height="58" rx="10" fill="#BAE6FD" stroke="#0284C7" stroke-width="4"/>
    <rect x="56" y="34" width="46" height="58" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="4"/>
    <circle cx="37" cy="48" r="10" fill="#FACC15"/>
    <circle cx="79" cy="58" r="10" fill="#EF4444"/>
    <circle cx="76" cy="60" r="22" fill="#FFFFFF" fill-opacity="0.35" stroke="#10B981" stroke-width="6"/>
    <line x1="92" y1="76" x2="108" y2="96" stroke="#047857" stroke-width="9" stroke-linecap="round"/>
  </svg>`,

  arrow_up: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
    <path d="M40 14 L66 44 H50 V66 H30 V44 H14 Z" fill="#3B9EFF" stroke="#1974D2" stroke-width="4.5" stroke-linejoin="round"/>
  </svg>`,

  arrow_down: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
    <path d="M40 66 L14 36 H30 V14 H50 V36 H66 Z" fill="#3B9EFF" stroke="#1974D2" stroke-width="4.5" stroke-linejoin="round"/>
  </svg>`,

  arrow_left: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 40 L44 14 V30 H66 V50 H44 V66 Z" fill="#3B9EFF" stroke="#1974D2" stroke-width="4.5" stroke-linejoin="round"/>
  </svg>`,

  arrow_right: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
    <path d="M66 40 L36 66 V50 H14 V30 H36 V14 Z" fill="#3B9EFF" stroke="#1974D2" stroke-width="4.5" stroke-linejoin="round"/>
  </svg>`,

  // =========================================================
  // ЖИВОТИЊЕ (МЕМОРИЈА, ЛАВИРИНТИ, ЗАБАВНИ КВИЗ)
  // =========================================================
  fox: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <polygon points="20,16 48,42 18,58" fill="#EA580C" stroke="#9A3412" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="100,16 72,42 102,58" fill="#EA580C" stroke="#9A3412" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="25,25 41,40 24,50" fill="#1E293B"/>
    <polygon points="95,25 79,40 96,50" fill="#1E293B"/>
    <path d="M16 60 C16 38 42 32 60 32 C78 32 104 38 104 60 L92 78 L60 104 L28 78 Z" fill="#F97316" stroke="#9A3412" stroke-width="4" stroke-linejoin="round"/>
    <path d="M18 66 Q40 66 60 102 Q80 66 102 66 L90 79 L60 103 L30 79 Z" fill="#FFFFFF"/>
    <circle cx="44" cy="64" r="5" fill="#182238"/>
    <circle cx="76" cy="64" r="5" fill="#182238"/>
    <circle cx="46" cy="62" r="1.8" fill="#FFFFFF"/>
    <circle cx="78" cy="62" r="1.8" fill="#FFFFFF"/>
    <polygon points="52,88 68,88 60,97" fill="#182238"/>
  </svg>`,

  arctic_fox: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <polygon points="20,16 48,42 18,58" fill="#F8FAFC" stroke="#64748B" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="100,16 72,42 102,58" fill="#F8FAFC" stroke="#64748B" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="26,26 41,41 25,50" fill="#BAE6FD"/>
    <polygon points="94,26 79,41 95,50" fill="#BAE6FD"/>
    <path d="M16 60 C16 38 42 32 60 32 C78 32 104 38 104 60 L92 78 L60 104 L28 78 Z" fill="#FFFFFF" stroke="#64748B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M22 68 Q42 68 60 100 Q78 68 98 68 L90 78 L60 102 L30 78 Z" fill="#E0F2FE"/>
    <circle cx="44" cy="64" r="5" fill="#0F172A"/>
    <circle cx="76" cy="64" r="5" fill="#0F172A"/>
    <circle cx="46" cy="62" r="1.8" fill="#FFFFFF"/>
    <circle cx="78" cy="62" r="1.8" fill="#FFFFFF"/>
    <polygon points="52,88 68,88 60,97" fill="#0F172A"/>
  </svg>`,

  lion: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <g fill="#D97706" stroke="#92400E" stroke-width="3.5">
      <circle cx="60" cy="20" r="15"/><circle cx="88" cy="30" r="15"/>
      <circle cx="100" cy="58" r="15"/><circle cx="90" cy="86" r="15"/>
      <circle cx="60" cy="98" r="15"/><circle cx="30" cy="86" r="15"/>
      <circle cx="20" cy="58" r="15"/><circle cx="32" cy="30" r="15"/>
    </g>
    <circle cx="60" cy="60" r="36" fill="#D97706"/>
    <circle cx="36" cy="34" r="9" fill="#FBBF24" stroke="#92400E" stroke-width="3"/>
    <circle cx="84" cy="34" r="9" fill="#FBBF24" stroke="#92400E" stroke-width="3"/>
    <circle cx="60" cy="62" r="30" fill="#FDE047" stroke="#B45309" stroke-width="3.5"/>
    <ellipse cx="60" cy="76" rx="16" ry="11" fill="#FEF9C3"/>
    <circle cx="48" cy="56" r="4.5" fill="#182238"/>
    <circle cx="72" cy="56" r="4.5" fill="#182238"/>
    <polygon points="60,64 52,72 68,72" fill="#92400E"/>
    <path d="M51 79 Q60 85 69 79" fill="none" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,

  panda: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="30" cy="32" r="15" fill="#1E293B"/>
    <circle cx="90" cy="32" r="15" fill="#1E293B"/>
    <circle cx="60" cy="64" r="40" fill="#FFFFFF" stroke="#334155" stroke-width="4.5"/>
    <ellipse cx="44" cy="60" rx="11" ry="13" transform="rotate(-14 44 60)" fill="#1E293B"/>
    <ellipse cx="76" cy="60" rx="11" ry="13" transform="rotate(14 76 60)" fill="#1E293B"/>
    <circle cx="46" cy="58" r="3.5" fill="#FFFFFF"/>
    <circle cx="74" cy="58" r="3.5" fill="#FFFFFF"/>
    <ellipse cx="60" cy="74" rx="7" ry="5" fill="#1E293B"/>
    <path d="M52 84 Q60 90 68 84" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="34" cy="74" r="5" fill="#FDA4AF" opacity="0.8"/>
    <circle cx="86" cy="74" r="5" fill="#FDA4AF" opacity="0.8"/>
  </svg>`,

  frog: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="38" cy="36" r="16" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>
    <circle cx="82" cy="36" r="16" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>
    <circle cx="38" cy="36" r="9" fill="#FFFFFF"/>
    <circle cx="82" cy="36" r="9" fill="#FFFFFF"/>
    <circle cx="38" cy="36" r="4.5" fill="#182238"/>
    <circle cx="82" cy="36" r="4.5" fill="#182238"/>
    <ellipse cx="60" cy="72" rx="44" ry="32" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>
    <ellipse cx="60" cy="84" rx="30" ry="15" fill="#DCFCE7"/>
    <path d="M36 72 Q60 88 84 72" fill="none" stroke="#15803D" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,

  bee: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <!-- Прозирна крилца горе -->
    <ellipse cx="52" cy="34" rx="16" ry="22" transform="rotate(-24 52 34)" fill="#E0F2FE" stroke="#38BDF8" stroke-width="4"/>
    <ellipse cx="76" cy="34" rx="16" ry="22" transform="rotate(24 76 34)" fill="#E0F2FE" stroke="#38BDF8" stroke-width="4"/>
    <!-- Жалац позади -->
    <polygon points="98,66 112,72 98,78" fill="#1E293B"/>
    <!-- Пругасто тело пчеле -->
    <ellipse cx="68" cy="72" rx="32" ry="24" fill="#FDE047" stroke="#1E293B" stroke-width="4.5"/>
    <path d="M56 50 Q62 72 56 94" fill="none" stroke="#1E293B" stroke-width="8"/>
    <path d="M72 48 Q78 72 72 96" fill="none" stroke="#1E293B" stroke-width="8"/>
    <path d="M86 54 Q90 72 86 90" fill="none" stroke="#1E293B" stroke-width="7"/>
    <ellipse cx="68" cy="72" rx="32" ry="24" fill="none" stroke="#1E293B" stroke-width="4.5"/>
    <!-- Глава и пипци -->
    <path d="M26 52 Q18 34 14 34 M36 50 Q34 32 28 28" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="13" cy="34" r="4" fill="#1E293B"/><circle cx="28" cy="27" r="4" fill="#1E293B"/>
    <circle cx="34" cy="68" r="19" fill="#FACC15" stroke="#1E293B" stroke-width="4.5"/>
    <circle cx="27" cy="64" r="4" fill="#1E293B"/><circle cx="28" cy="63" r="1.4" fill="#FFFFFF"/>
    <circle cx="40" cy="64" r="4" fill="#1E293B"/><circle cx="41" cy="63" r="1.4" fill="#FFFFFF"/>
    <path d="M26 75 Q33 81 40 75" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
    <circle cx="22" cy="72" r="3.5" fill="#FB7185" opacity="0.65"/>
  </svg>`,

  turtle: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="96" cy="64" r="14" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>
    <circle cx="101" cy="60" r="3" fill="#182238"/>
    <rect x="26" y="78" width="14" height="16" rx="6" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>
    <rect x="72" y="78" width="14" height="16" rx="6" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>
    <path d="M18 78 C18 40 88 40 88 78 Z" fill="#16A34A" stroke="#14532D" stroke-width="4.5"/>
    <polygon points="53,48 67,56 67,70 53,76 39,70 39,56" fill="#86EFAC" stroke="#14532D" stroke-width="3"/>
    <rect x="14" y="74" width="78" height="10" rx="5" fill="#FDE68A" stroke="#B45309" stroke-width="3"/>
  </svg>`,

  dolphin: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 82 Q36 22 86 46 C98 52 108 58 106 66 C94 68 88 64 82 70 C72 82 48 80 34 94 L22 98 L28 84 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M48 40 Q56 20 66 42" fill="#0EA5E9" stroke="#0284C7" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="84" cy="54" r="4" fill="#182238"/>
    <path d="M22 104 Q40 96 58 104 T96 104" fill="none" stroke="#7DD3FC" stroke-width="5" stroke-linecap="round"/>
  </svg>`,

  owl: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <polygon points="28,22 44,36 24,46" fill="#92400E"/>
    <polygon points="92,22 76,36 96,46" fill="#92400E"/>
    <ellipse cx="60" cy="66" rx="38" ry="42" fill="#B45309" stroke="#78350F" stroke-width="4.5"/>
    <ellipse cx="60" cy="82" rx="22" ry="22" fill="#FDE68A"/>
    <circle cx="44" cy="54" r="14" fill="#FFFFFF" stroke="#78350F" stroke-width="3.5"/>
    <circle cx="76" cy="54" r="14" fill="#FFFFFF" stroke="#78350F" stroke-width="3.5"/>
    <circle cx="44" cy="54" r="6" fill="#182238"/>
    <circle cx="76" cy="54" r="6" fill="#182238"/>
    <polygon points="60,60 53,72 67,72" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>
  </svg>`,

  unicorn: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <polygon points="60,8 50,42 70,42" fill="#FFD147" stroke="#D97706" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M24 58 C24 38 42 30 60 30 C78 30 96 42 96 64 C96 86 80 100 60 100 C40 100 24 84 24 58 Z" fill="#FFFFFF" stroke="#C084FC" stroke-width="4.5"/>
    <path d="M24 54 Q18 36 38 30 Q30 46 34 62" fill="#F472B6"/>
    <path d="M84 36 Q102 40 98 60 Q92 48 84 48" fill="#60A5FA"/>
    <circle cx="48" cy="60" r="4.5" fill="#182238"/>
    <circle cx="72" cy="60" r="4.5" fill="#182238"/>
    <ellipse cx="60" cy="80" rx="18" ry="12" fill="#FCE7F3"/>
    <path d="M52 82 Q60 88 68 82" fill="none" stroke="#BE185D" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,

  dino: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M36 96 V62 C36 36 52 20 76 20 C94 20 104 30 104 42 C104 52 94 58 80 58 H66 V96 H54 V84 H48 V96 Z" fill="#34D399" stroke="#047857" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M36 74 L14 82 L36 88 Z" fill="#34D399" stroke="#047857" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="40,34 28,38 38,46" fill="#F59E0B"/>
    <polygon points="36,50 24,54 36,62" fill="#F59E0B"/>
    <circle cx="82" cy="34" r="4.5" fill="#182238"/>
    <path d="M84 46 H98" stroke="#047857" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,

  penguin: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="60" cy="64" rx="34" ry="42" fill="#1E293B" stroke="#0F172A" stroke-width="4"/>
    <ellipse cx="60" cy="70" rx="22" ry="30" fill="#FFFFFF"/>
    <circle cx="48" cy="46" r="5" fill="#FFFFFF"/>
    <circle cx="72" cy="46" r="5" fill="#FFFFFF"/>
    <circle cx="48" cy="46" r="2.5" fill="#0F172A"/>
    <circle cx="72" cy="46" r="2.5" fill="#0F172A"/>
    <polygon points="60,52 52,62 68,62" fill="#F97316"/>
    <ellipse cx="44" cy="104" rx="11" ry="6" fill="#F97316"/>
    <ellipse cx="76" cy="104" rx="11" ry="6" fill="#F97316"/>
  </svg>`,

  polar_bear: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="34" r="14" fill="#F8FAFC" stroke="#94A3B8" stroke-width="4"/>
    <circle cx="88" cy="34" r="14" fill="#F8FAFC" stroke="#94A3B8" stroke-width="4"/>
    <circle cx="60" cy="64" r="38" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4.5"/>
    <ellipse cx="60" cy="76" rx="18" ry="14" fill="#E0F2FE"/>
    <circle cx="46" cy="56" r="4.5" fill="#182238"/>
    <circle cx="74" cy="56" r="4.5" fill="#182238"/>
    <ellipse cx="60" cy="71" rx="7" ry="5" fill="#182238"/>
    <path d="M52 82 Q60 88 68 82" fill="none" stroke="#182238" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,

  reindeer: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M40 34 L28 12 M34 22 L20 24 M80 34 L92 12 M86 22 L100 24" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="60" cy="66" rx="34" ry="36" fill="#B45309" stroke="#78350F" stroke-width="4"/>
    <ellipse cx="60" cy="80" rx="20" ry="14" fill="#FDE68A"/>
    <circle cx="46" cy="58" r="4.5" fill="#182238"/>
    <circle cx="74" cy="58" r="4.5" fill="#182238"/>
    <circle cx="60" cy="74" r="9" fill="#EF4444" stroke="#B91C1C" stroke-width="3"/>
  </svg>`,

  squirrel: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <!-- Велики чупави увијени реп веверице -->
    <path d="M48 94 C14 96 6 52 24 28 C38 12 62 22 54 44 C48 58 38 62 46 74 Z" fill="#EA580C" stroke="#9A3412" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M26 74 C16 58 22 36 38 28" fill="none" stroke="#FDBA74" stroke-width="6" stroke-linecap="round"/>
    <!-- Тело и глава са шиљатим ушима -->
    <ellipse cx="70" cy="78" rx="22" ry="24" fill="#F97316" stroke="#9A3412" stroke-width="4"/>
    <ellipse cx="74" cy="82" rx="11" ry="15" fill="#FFEDD5"/>
    <polygon points="60,20 72,34 56,38" fill="#EA580C" stroke="#9A3412" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="84,20 74,34 90,38" fill="#EA580C" stroke="#9A3412" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="74" cy="46" r="19" fill="#F97316" stroke="#9A3412" stroke-width="4"/>
    <circle cx="80" cy="43" r="4" fill="#182238"/><circle cx="81" cy="42" r="1.4" fill="#FFFFFF"/>
    <circle cx="94" cy="48" r="4" fill="#182238"/>
    <!-- Жир у шапицама -->
    <ellipse cx="96" cy="78" rx="9" ry="10" fill="#B45309" stroke="#78350F" stroke-width="3"/>
    <path d="M86 73 C86 66 106 66 106 73 Z" fill="#78350F"/>
  </svg>`,

  dragon: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 46 L10 26 L36 36 Z" fill="#F472B6" stroke="#BE185D" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M98 46 L110 26 L84 36 Z" fill="#F472B6" stroke="#BE185D" stroke-width="3.5" stroke-linejoin="round"/>
    <ellipse cx="60" cy="64" rx="34" ry="34" fill="#22C55E" stroke="#15803D" stroke-width="4.5"/>
    <ellipse cx="60" cy="78" rx="22" ry="14" fill="#BBF7D0"/>
    <circle cx="46" cy="54" r="5" fill="#182238"/>
    <circle cx="74" cy="54" r="5" fill="#182238"/>
    <circle cx="52" cy="74" r="3" fill="#15803D"/>
    <circle cx="68" cy="74" r="3" fill="#15803D"/>
    <path d="M48 84 Q60 92 72 84" fill="none" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  wolf: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <!-- Високе шиљате вучје уши -->
    <polygon points="22,12 46,38 22,52" fill="#475569" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="98,12 74,38 98,52" fill="#475569" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="27,22 41,38 27,45" fill="#E2E8F0"/>
    <polygon points="93,22 79,38 93,45" fill="#E2E8F0"/>
    <!-- Чупави вучји образи и силуета главе -->
    <path d="M22 50 C24 34 44 28 60 28 C76 28 96 34 98 50 L106 66 L94 74 L98 84 L60 106 L22 84 L26 74 L14 66 Z" fill="#64748B" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <!-- Бела вучја маска око очију и њушке -->
    <path d="M26 68 Q40 50 54 62 L60 72 L66 62 Q80 50 94 68 L84 86 L60 104 L36 86 Z" fill="#F1F5F9"/>
    <!-- Тамна пруга низ чело ка њушци -->
    <path d="M50 32 L60 66 L70 32 Z" fill="#475569"/>
    <!-- Оштре ћилибарно-жуте вучје очи -->
    <ellipse cx="44" cy="58" rx="7" ry="5" transform="rotate(14 44 58)" fill="#FACC15" stroke="#1E293B" stroke-width="2.5"/>
    <ellipse cx="76" cy="58" rx="7" ry="5" transform="rotate(-14 76 58)" fill="#FACC15" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="45" cy="58" r="2.8" fill="#0F172A"/>
    <circle cx="75" cy="58" r="2.8" fill="#0F172A"/>
    <!-- Вучја њушка, нос и мали очњаци -->
    <polygon points="50,76 70,76 60,87" fill="#0F172A"/>
    <path d="M46 90 Q60 97 74 90" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
    <polygon points="50,91 54,91 52,97" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.5"/>
    <polygon points="66,91 70,91 68,97" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.5"/>
  </svg>`,

  horse: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <!-- Грива -->
    <path d="M44 20 C24 28 18 54 24 88 L42 86 C38 62 42 42 54 28 Z" fill="#451A03" stroke="#290F02" stroke-width="3.5"/>
    <!-- Уши -->
    <polygon points="48,18 60,30 44,34" fill="#B45309" stroke="#78350F" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="66,18 76,32 60,32" fill="#B45309" stroke="#78350F" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- Врат и издужена коњска глава -->
    <path d="M36 98 L44 36 C56 26 78 30 88 46 L104 68 C108 76 100 88 88 86 L72 78 L66 98 Z" fill="#B45309" stroke="#78350F" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- Бела лиса и њушка -->
    <path d="M84 56 L102 68 C104 76 98 84 88 84 L78 76 Z" fill="#FDE68A"/>
    <circle cx="72" cy="48" r="4.5" fill="#182238"/><circle cx="73" cy="47" r="1.5" fill="#FFFFFF"/>
    <circle cx="94" cy="70" r="3" fill="#451A03"/>
  </svg>`,

  whale: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M52 28 Q52 12 40 16 M52 28 Q52 12 64 16" fill="none" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/>
    <path d="M90 66 L110 46 L104 68 L112 82 L88 78 Z" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M12 68 C12 40 42 32 70 36 C88 40 96 54 96 72 C96 88 82 96 56 96 C28 96 12 86 12 68 Z" fill="#2563EB" stroke="#1E3A8A" stroke-width="4.5"/>
    <path d="M18 76 Q50 72 92 78 C88 90 74 95 52 95 C32 95 20 88 18 76 Z" fill="#DBEAFE"/>
    <circle cx="34" cy="60" r="4.5" fill="#FFFFFF"/>
    <circle cx="34" cy="60" r="2.2" fill="#0F172A"/>
  </svg>`,

  octopus: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <!-- Тачно 8 пипака хоботнице! -->
    <g fill="none" stroke="#9333EA" stroke-width="7" stroke-linecap="round">
      <path d="M30 62 Q12 72 16 86"/>
      <path d="M34 70 Q18 92 28 102"/>
      <path d="M44 74 Q36 98 44 106"/>
      <path d="M54 76 Q52 100 58 108"/>
      <path d="M66 76 Q68 100 62 108"/>
      <path d="M76 74 Q84 98 76 106"/>
      <path d="M86 70 Q102 92 92 102"/>
      <path d="M90 62 Q108 72 104 86"/>
    </g>
    <circle cx="60" cy="48" r="32" fill="#A855F7" stroke="#6B21A8" stroke-width="4.5"/>
    <circle cx="48" cy="46" r="6" fill="#FFFFFF"/>
    <circle cx="72" cy="46" r="6" fill="#FFFFFF"/>
    <circle cx="48" cy="46" r="3" fill="#182238"/>
    <circle cx="72" cy="46" r="3" fill="#182238"/>
    <path d="M51 60 Q60 67 69 60" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,

  // =========================================================
  // ХРАНА, ВОЋЕ, ПРИРОДА И ПРЕДМЕТИ
  // =========================================================
  cheese: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 48 L88 24 L106 48 V92 H16 Z" fill="#FFD147" stroke="#D97706" stroke-width="5" stroke-linejoin="round"/>
    <line x1="16" y1="48" x2="106" y2="48" stroke="#D97706" stroke-width="4"/>
    <circle cx="42" cy="70" r="8" fill="#F59E0B"/>
    <circle cx="72" cy="64" r="6" fill="#F59E0B"/>
    <circle cx="84" cy="80" r="7" fill="#F59E0B"/>
  </svg>`,

  carrot: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M74 28 Q84 12 96 18 M74 28 Q94 22 104 34 M74 28 Q78 8 68 14" fill="none" stroke="#22C55E" stroke-width="7" stroke-linecap="round"/>
    <path d="M62 28 C78 26 94 42 90 58 L30 104 C22 108 16 100 20 92 Z" fill="#FB923C" stroke="#C2410C" stroke-width="4.5" stroke-linejoin="round"/>
    <line x1="58" y1="46" x2="70" y2="56" stroke="#C2410C" stroke-width="4" stroke-linecap="round"/>
    <line x1="42" y1="64" x2="54" y2="74" stroke="#C2410C" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  milk: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 24 H88 L80 102 H40 Z" fill="#E0F2FE" stroke="#38BDF8" stroke-width="5" stroke-linejoin="round"/>
    <path d="M35 44 H85 L80 98 H40 Z" fill="#FFFFFF"/>
    <ellipse cx="60" cy="44" rx="25" ry="6" fill="#F0F9FF" stroke="#7DD3FC" stroke-width="2.5"/>
  </svg>`,

  bone: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 48 C22 44 14 52 18 60 C14 68 22 76 32 72 H88 C98 76 106 68 102 60 C106 52 98 44 88 48 Z" fill="#FFFDF7" stroke="#94A3B8" stroke-width="5" stroke-linejoin="round"/>
  </svg>`,

  acorn: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 16 V28" stroke="#78350F" stroke-width="7" stroke-linecap="round"/>
    <path d="M30 48 C30 82 46 98 60 104 C74 98 90 82 90 48 Z" fill="#D97706" stroke="#92400E" stroke-width="4.5"/>
    <path d="M22 50 C22 30 98 30 98 50 Z" fill="#78350F" stroke="#451A03" stroke-width="4"/>
  </svg>`,

  strawberry: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 16 L46 32 L34 26 L42 40 H78 L86 26 L74 32 Z" fill="#22C55E" stroke="#15803D" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M30 44 C30 34 90 34 90 44 C92 76 74 102 60 106 C46 102 28 76 30 44 Z" fill="#F43F5E" stroke="#BE123C" stroke-width="4.5"/>
    <circle cx="48" cy="58" r="3" fill="#FDE047"/>
    <circle cx="72" cy="58" r="3" fill="#FDE047"/>
    <circle cx="60" cy="72" r="3" fill="#FDE047"/>
    <circle cx="48" cy="82" r="3" fill="#FDE047"/>
    <circle cx="72" cy="82" r="3" fill="#FDE047"/>
  </svg>`,

  watermelon: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 48 C14 92 106 92 106 48 Z" fill="#16A34A" stroke="#14532D" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M22 50 C22 82 98 82 98 50 Z" fill="#F43F5E"/>
    <circle cx="44" cy="60" r="3.5" fill="#182238"/>
    <circle cx="60" cy="66" r="3.5" fill="#182238"/>
    <circle cx="76" cy="60" r="3.5" fill="#182238"/>
  </svg>`,

  banana: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M88 22 C96 58 68 96 22 92 C18 86 24 78 32 76 C60 72 76 50 78 24 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="5" stroke-linejoin="round"/>
    <path d="M78 22 L88 22" stroke="#78350F" stroke-width="7" stroke-linecap="round"/>
  </svg>`,

  grapes: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 16 V30" stroke="#15803D" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="74" cy="22" rx="14" ry="8" fill="#4ADE80" stroke="#15803D" stroke-width="3"/>
    <circle cx="44" cy="44" r="13" fill="#9333EA" stroke="#6B21A8" stroke-width="3.5"/>
    <circle cx="60" cy="44" r="13" fill="#A855F7" stroke="#6B21A8" stroke-width="3.5"/>
    <circle cx="76" cy="44" r="13" fill="#9333EA" stroke="#6B21A8" stroke-width="3.5"/>
    <circle cx="52" cy="64" r="13" fill="#A855F7" stroke="#6B21A8" stroke-width="3.5"/>
    <circle cx="68" cy="64" r="13" fill="#9333EA" stroke="#6B21A8" stroke-width="3.5"/>
    <circle cx="60" cy="84" r="13" fill="#A855F7" stroke="#6B21A8" stroke-width="3.5"/>
  </svg>`,

  sunflower: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="22" r="14" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>
    <circle cx="60" cy="98" r="14" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>
    <circle cx="22" cy="60" r="14" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>
    <circle cx="98" cy="60" r="14" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>
    <circle cx="33" cy="33" r="14" fill="#FDE047" stroke="#CA8A04" stroke-width="3"/>
    <circle cx="87" cy="33" r="14" fill="#FDE047" stroke="#CA8A04" stroke-width="3"/>
    <circle cx="33" cy="87" r="14" fill="#FDE047" stroke="#CA8A04" stroke-width="3"/>
    <circle cx="87" cy="87" r="14" fill="#FDE047" stroke="#CA8A04" stroke-width="3"/>
    <circle cx="60" cy="60" r="24" fill="#92400E" stroke="#78350F" stroke-width="4"/>
    <circle cx="52" cy="56" r="3" fill="#FFF"/>
    <circle cx="68" cy="56" r="3" fill="#FFF"/>
    <path d="M52 67 Q60 73 68 67" fill="none" stroke="#FFF" stroke-width="3" stroke-linecap="round"/>
  </svg>`,

  rainbow: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 86 A50 50 0 0 1 110 86" fill="none" stroke="#EF4444" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M16 86 A44 44 0 0 1 104 86" fill="none" stroke="#F97316" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M22 86 A38 38 0 0 1 98 86" fill="none" stroke="#FACC15" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M28 86 A32 32 0 0 1 92 86" fill="none" stroke="#22C55E" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M34 86 A26 26 0 0 1 86 86" fill="none" stroke="#38BDF8" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M40 86 A20 20 0 0 1 80 86" fill="none" stroke="#3B82F6" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M46 86 A14 14 0 0 1 74 86" fill="none" stroke="#9333EA" stroke-width="6.5" stroke-linecap="round"/>
    <circle cx="24" cy="88" r="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3"/>
    <circle cx="96" cy="88" r="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3"/>
  </svg>`,

  train: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="42" width="54" height="40" rx="8" fill="#EF4444" stroke="#B91C1C" stroke-width="4.5"/>
    <rect x="66" y="26" width="32" height="56" rx="8" fill="#3B9EFF" stroke="#1D4ED8" stroke-width="4.5"/>
    <rect x="74" y="34" width="16" height="16" rx="4" fill="#E0F2FE"/>
    <rect x="30" y="24" width="14" height="20" rx="4" fill="#334155"/>
    <circle cx="36" cy="88" r="11" fill="#FFD147" stroke="#B45309" stroke-width="4"/>
    <circle cx="62" cy="88" r="11" fill="#FFD147" stroke="#B45309" stroke-width="4"/>
    <circle cx="86" cy="88" r="11" fill="#FFD147" stroke="#B45309" stroke-width="4"/>
  </svg>`,

  icecream: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <polygon points="40,58 80,58 60,108" fill="#F59E0B" stroke="#B45309" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="46" cy="48" r="18" fill="#F472B6" stroke="#DB2777" stroke-width="3.5"/>
    <circle cx="74" cy="48" r="18" fill="#6EE7B7" stroke="#059669" stroke-width="3.5"/>
    <circle cx="60" cy="34" r="19" fill="#FFFBEB" stroke="#D97706" stroke-width="3.5"/>
    <circle cx="60" cy="18" r="6" fill="#EF4444"/>
  </svg>`,

  cake: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="56" y="22" width="8" height="20" rx="3" fill="#3B9EFF"/>
    <path d="M60 10 C66 16 66 22 60 24 C54 22 54 16 60 10 Z" fill="#F97316"/>
    <rect x="24" y="42" width="72" height="54" rx="12" fill="#FDE68A" stroke="#D97706" stroke-width="4.5"/>
    <path d="M24 54 Q36 68 48 54 Q60 68 72 54 Q84 68 96 54 V46 C96 42 92 42 88 42 H32 C28 42 24 42 24 46 Z" fill="#F472B6"/>
    <rect x="16" y="94" width="88" height="10" rx="5" fill="#CBD5E1"/>
  </svg>`,

  boat: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <line x1="60" y1="20" x2="60" y2="76" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>
    <polygon points="60,22 96,68 60,68" fill="#FF6B57" stroke="#D94632" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="56,30 28,68 56,68" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4" stroke-linejoin="round"/>
    <path d="M18 76 H102 L90 98 H30 Z" fill="#3B9EFF" stroke="#1974D2" stroke-width="4.5" stroke-linejoin="round"/>
  </svg>`,

  gem: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <polygon points="34,24 86,24 106,50 60,102 14,50" fill="#38BDF8" stroke="#0284C7" stroke-width="5" stroke-linejoin="round"/>
    <polyline points="14,50 106,50" stroke="#BAE6FD" stroke-width="4"/>
    <polyline points="34,24 46,50 60,102 74,50 86,24" fill="none" stroke="#E0F2FE" stroke-width="3.5"/>
  </svg>`,

  planet: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="60" cy="60" rx="52" ry="18" transform="rotate(-20 60 60)" fill="none" stroke="#F59E0B" stroke-width="9"/>
    <circle cx="60" cy="60" r="30" fill="#A855F7" stroke="#7E22CE" stroke-width="4.5"/>
    <path d="M14 76 A52 18 -20 0 0 106 44" fill="none" stroke="#FDE047" stroke-width="7" stroke-linecap="round"/>
  </svg>`,

  shell: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 22 C88 22 104 48 96 76 C90 94 74 98 60 98 C46 98 30 94 24 76 C16 48 32 22 60 22 Z" fill="#FBCFE8" stroke="#DB2777" stroke-width="4.5"/>
    <path d="M60 96 V24 M60 96 L34 38 M60 96 L86 38" stroke="#F472B6" stroke-width="4" stroke-linecap="round"/>
    <circle cx="60" cy="70" r="10" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="3"/>
  </svg>`,

  crown: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 86 L24 34 L48 56 L60 26 L72 56 L96 34 L102 86 Z" fill="#FFD147" stroke="#C97D00" stroke-width="5" stroke-linejoin="round"/>
    <rect x="18" y="84" width="84" height="14" rx="7" fill="#F59E0B" stroke="#C97D00" stroke-width="4"/>
    <circle cx="60" cy="64" r="6" fill="#EF4444"/>
    <circle cx="38" cy="70" r="5" fill="#3B9EFF"/>
    <circle cx="82" cy="70" r="5" fill="#22C55E"/>
  </svg>`,

  bamboo: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="52" y="16" width="16" height="88" rx="6" fill="#22C55E" stroke="#15803D" stroke-width="4"/>
    <line x1="50" y1="44" x2="70" y2="44" stroke="#14532D" stroke-width="4"/>
    <line x1="50" y1="74" x2="70" y2="74" stroke="#14532D" stroke-width="4"/>
    <ellipse cx="84" cy="36" rx="18" ry="8" transform="rotate(-24 84 36)" fill="#4ADE80" stroke="#15803D" stroke-width="3"/>
    <ellipse cx="36" cy="64" rx="18" ry="8" transform="rotate(24 36 64)" fill="#4ADE80" stroke="#15803D" stroke-width="3"/>
  </svg>`,

  station: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <polygon points="14,50 60,20 106,50" fill="#EF4444" stroke="#B91C1C" stroke-width="4.5" stroke-linejoin="round"/>
    <rect x="22" y="50" width="76" height="50" rx="6" fill="#FFF7ED" stroke="#C2410C" stroke-width="4.5"/>
    <rect x="48" y="68" width="24" height="32" rx="4" fill="#3B9EFF" stroke="#1974D2" stroke-width="3.5"/>
    <circle cx="60" cy="40" r="9" fill="#FFFFFF" stroke="#B91C1C" stroke-width="3"/>
  </svg>`,

  egg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 16 C82 16 94 52 94 74 C94 94 78 106 60 106 C42 106 26 94 26 74 C26 52 38 16 60 16 Z" fill="#FEF3C7" stroke="#D97706" stroke-width="4.5"/>
    <circle cx="48" cy="56" r="8" fill="#86EFAC"/>
    <circle cx="72" cy="76" r="10" fill="#86EFAC"/>
    <circle cx="70" cy="44" r="5" fill="#86EFAC"/>
  </svg>`,

  firetruck: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="42" width="66" height="40" rx="8" fill="#EF4444" stroke="#B91C1C" stroke-width="4.5"/>
    <path d="M76 48 H98 L106 64 V82 H76 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="4.5" stroke-linejoin="round"/>
    <rect x="82" y="54" width="16" height="12" rx="3" fill="#E0F2FE"/>
    <line x1="20" y1="34" x2="72" y2="34" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
    <circle cx="34" cy="86" r="12" fill="#1E293B" stroke="#FFFFFF" stroke-width="3.5"/>
    <circle cx="88" cy="86" r="12" fill="#1E293B" stroke="#FFFFFF" stroke-width="3.5"/>
  </svg>`,

  fire: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 14 C82 36 96 54 92 78 C88 96 74 106 60 106 C44 106 28 94 28 74 C28 56 40 44 48 34 C48 44 54 46 58 40 C58 28 58 20 60 14 Z" fill="#F97316" stroke="#C2410C" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M60 52 C72 64 76 76 72 88 C68 96 64 98 60 98 C54 98 46 92 46 82 C46 72 54 62 60 52 Z" fill="#FDE047"/>
  </svg>`,

  wizard: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <polygon points="60,10 26,64 94,64" fill="#6366F1" stroke="#3730A3" stroke-width="4.5" stroke-linejoin="round"/>
    <ellipse cx="60" cy="64" rx="46" ry="12" fill="#4F46E5" stroke="#3730A3" stroke-width="4"/>
    <circle cx="60" cy="86" r="20" fill="#FFE2C6" stroke="#D9A173" stroke-width="3.5"/>
    <polygon points="60,28 63,36 71,37 65,42 67,50 60,46 53,50 55,42 49,37 57,36" fill="#FDE047"/>
    <circle cx="53" cy="84" r="3" fill="#182238"/>
    <circle cx="67" cy="84" r="3" fill="#182238"/>
  </svg>`,

  castle: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="48" width="22" height="54" fill="#E2E8F0" stroke="#64748B" stroke-width="4"/>
    <rect x="78" y="48" width="22" height="54" fill="#E2E8F0" stroke="#64748B" stroke-width="4"/>
    <rect x="38" y="58" width="44" height="44" fill="#F8FAFC" stroke="#64748B" stroke-width="4"/>
    <polygon points="16,48 31,20 46,48" fill="#E85D9E" stroke="#BE3776" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="74,48 89,20 104,48" fill="#E85D9E" stroke="#BE3776" stroke-width="4" stroke-linejoin="round"/>
    <path d="M50 102 V80 A10 10 0 0 1 70 80 V102 Z" fill="#92400E"/>
  </svg>`,

  skates: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M36 22 H62 V58 C78 60 90 66 90 80 H32 Z" fill="#3B9EFF" stroke="#1974D2" stroke-width="4.5" stroke-linejoin="round"/>
    <line x1="22" y1="96" x2="98" y2="96" stroke="#64748B" stroke-width="7" stroke-linecap="round"/>
    <line x1="42" y1="80" x2="42" y2="96" stroke="#64748B" stroke-width="5"/>
    <line x1="78" y1="80" x2="78" y2="96" stroke="#64748B" stroke-width="5"/>
  </svg>`,

  skis: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <line x1="28" y1="98" x2="74" y2="18" stroke="#EF4444" stroke-width="11" stroke-linecap="round"/>
    <line x1="48" y1="102" x2="94" y2="22" stroke="#3B9EFF" stroke-width="11" stroke-linecap="round"/>
    <circle cx="51" cy="58" r="7" fill="#FFFFFF"/>
    <circle cx="71" cy="62" r="7" fill="#FFFFFF"/>
  </svg>`,

  igloo: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 92 A44 44 0 0 1 104 92 Z" fill="#E0F2FE" stroke="#38BDF8" stroke-width="5"/>
    <line x1="26" y1="68" x2="94" y2="68" stroke="#7DD3FC" stroke-width="3.5"/>
    <path d="M44 92 V74 A16 16 0 0 1 76 74 V92 Z" fill="#0284C7"/>
  </svg>`,

  pine_tree: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="52" y="84" width="16" height="20" rx="3" fill="#92400E"/>
    <polygon points="60,14 26,56 94,56" fill="#22C55E" stroke="#15803D" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="60,36 20,86 100,86" fill="#16A34A" stroke="#15803D" stroke-width="4" stroke-linejoin="round"/>
  </svg>`,

  oak_tree: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="50" y="68" width="20" height="36" rx="5" fill="#92400E" stroke="#78350F" stroke-width="3.5"/>
    <circle cx="40" cy="52" r="24" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>
    <circle cx="80" cy="52" r="24" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>
    <circle cx="60" cy="36" r="26" fill="#22C55E" stroke="#15803D" stroke-width="4"/>
  </svg>`,

  scarf: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="22" y="30" width="76" height="26" rx="13" fill="#EF4444" stroke="#B91C1C" stroke-width="4.5"/>
    <rect x="64" y="48" width="24" height="52" rx="8" fill="#EF4444" stroke="#B91C1C" stroke-width="4.5"/>
    <line x1="64" y1="68" x2="88" y2="68" stroke="#FDE047" stroke-width="6"/>
    <line x1="64" y1="84" x2="88" y2="84" stroke="#FDE047" stroke-width="6"/>
  </svg>`,

  sled: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="22" y="46" width="68" height="14" rx="7" fill="#D97706" stroke="#92400E" stroke-width="4"/>
    <path d="M18 82 H90 C102 82 106 72 100 62" fill="none" stroke="#EF4444" stroke-width="8" stroke-linecap="round"/>
    <line x1="36" y1="60" x2="36" y2="82" stroke="#92400E" stroke-width="6"/>
    <line x1="74" y1="60" x2="74" y2="82" stroke="#92400E" stroke-width="6"/>
  </svg>`,

  moon: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M78 22 A42 42 0 1 0 98 84 A32 32 0 1 1 78 22 Z" fill="#FDE047" stroke="#CA8A04" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="84" cy="36" r="5" fill="#FACC15"/>
  </svg>`,

  piano: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="16" y="28" width="88" height="64" rx="10" fill="#FFFFFF" stroke="#1E293B" stroke-width="5"/>
    <line x1="38" y1="28" x2="38" y2="92" stroke="#1E293B" stroke-width="3.5"/>
    <line x1="60" y1="28" x2="60" y2="92" stroke="#1E293B" stroke-width="3.5"/>
    <line x1="82" y1="28" x2="82" y2="92" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="30" y="28" width="16" height="36" rx="3" fill="#1E293B"/>
    <rect x="52" y="28" width="16" height="36" rx="3" fill="#1E293B"/>
    <rect x="74" y="28" width="16" height="36" rx="3" fill="#1E293B"/>
  </svg>`,

  basketball: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="60" r="46" fill="#F97316" stroke="#C2410C" stroke-width="5"/>
    <line x1="14" y1="60" x2="106" y2="60" stroke="#7C2D12" stroke-width="4"/>
    <line x1="60" y1="14" x2="60" y2="106" stroke="#7C2D12" stroke-width="4"/>
    <path d="M28 28 Q50 60 28 92 M92 28 Q70 60 92 92" fill="none" stroke="#7C2D12" stroke-width="4"/>
  </svg>`,

  tennis: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <g transform="rotate(-38 56 56)">
      <ellipse cx="56" cy="40" rx="24" ry="30" fill="#E0F2FE" stroke="#2563EB" stroke-width="6"/>
      <line x1="42" y1="16" x2="42" y2="64" stroke="#93C5FD" stroke-width="2.5"/>
      <line x1="56" y1="12" x2="56" y2="68" stroke="#93C5FD" stroke-width="2.5"/>
      <line x1="70" y1="16" x2="70" y2="64" stroke="#93C5FD" stroke-width="2.5"/>
      <line x1="34" y1="28" x2="78" y2="28" stroke="#93C5FD" stroke-width="2.5"/>
      <line x1="34" y1="42" x2="78" y2="42" stroke="#93C5FD" stroke-width="2.5"/>
      <line x1="38" y1="56" x2="74" y2="56" stroke="#93C5FD" stroke-width="2.5"/>
      <rect x="51" y="70" width="10" height="36" rx="4" fill="#1E293B"/>
    </g>
    <circle cx="88" cy="76" r="18" fill="#BEF264" stroke="#65A30D" stroke-width="4"/>
    <path d="M76 64 Q86 76 76 88 M100 64 Q90 76 100 88" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,

  fireworks: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="60" r="46" fill="#1E1B4B"/>
    <line x1="60" y1="60" x2="60" y2="20" stroke="#FACC15" stroke-width="6" stroke-linecap="round"/>
    <line x1="60" y1="60" x2="92" y2="34" stroke="#F472B6" stroke-width="6" stroke-linecap="round"/>
    <line x1="60" y1="60" x2="96" y2="70" stroke="#38BDF8" stroke-width="6" stroke-linecap="round"/>
    <line x1="60" y1="60" x2="60" y2="100" stroke="#4ADE80" stroke-width="6" stroke-linecap="round"/>
    <line x1="60" y1="60" x2="26" y2="82" stroke="#FB923C" stroke-width="6" stroke-linecap="round"/>
    <line x1="60" y1="60" x2="26" y2="38" stroke="#A78BFA" stroke-width="6" stroke-linecap="round"/>
    <circle cx="60" cy="60" r="10" fill="#FFFFFF"/>
  </svg>`,

  beach: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="90" cy="28" r="14" fill="#FACC15"/>
    <path d="M16 96 Q60 74 104 96 Z" fill="#FDE68A" stroke="#D97706" stroke-width="3.5"/>
    <line x1="56" y1="42" x2="66" y2="88" stroke="#92400E" stroke-width="5" stroke-linecap="round"/>
    <path d="M22 48 C30 22 76 18 90 42 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="4" stroke-linejoin="round"/>
    <path d="M44 46 C48 26 64 24 68 44 Z" fill="#FFFFFF"/>
  </svg>`,

  lollipop: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <line x1="60" y1="74" x2="60" y2="108" stroke="#94A3B8" stroke-width="7" stroke-linecap="round"/>
    <circle cx="60" cy="46" r="30" fill="#F472B6" stroke="#DB2777" stroke-width="4.5"/>
    <path d="M60 46 m-16 0 a16 16 0 1 0 32 0 a10 10 0 1 0 -20 0" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
  </svg>`,

  helmet: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 68 C16 34 40 20 68 20 C94 20 106 38 106 60 L110 68 L22 72 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M36 38 Q56 30 74 34" fill="none" stroke="#E0F2FE" stroke-width="7" stroke-linecap="round"/>
    <path d="M30 52 Q52 46 72 48" fill="none" stroke="#93C5FD" stroke-width="6" stroke-linecap="round"/>
    <rect x="18" y="64" width="90" height="10" rx="5" fill="#1E293B"/>
    <path d="M36 74 L52 102 L72 74" fill="none" stroke="#334155" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="46" y="96" width="14" height="10" rx="4" fill="#EF4444"/>
  </svg>`,

  spring_flower: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="30" r="18" fill="#F472B6" stroke="#DB2777" stroke-width="3.5"/>
    <circle cx="88" cy="52" r="18" fill="#F472B6" stroke="#DB2777" stroke-width="3.5"/>
    <circle cx="78" cy="86" r="18" fill="#F472B6" stroke="#DB2777" stroke-width="3.5"/>
    <circle cx="42" cy="86" r="18" fill="#F472B6" stroke="#DB2777" stroke-width="3.5"/>
    <circle cx="32" cy="52" r="18" fill="#F472B6" stroke="#DB2777" stroke-width="3.5"/>
    <circle cx="60" cy="60" r="16" fill="#FACC15" stroke="#CA8A04" stroke-width="3.5"/>
  </svg>`,

  autumn_leaf: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 16 C86 30 98 56 84 82 C74 96 60 98 60 98 C60 98 46 96 36 82 C22 56 34 30 60 16 Z" fill="#F97316" stroke="#C2410C" stroke-width="4.5"/>
    <line x1="60" y1="34" x2="60" y2="108" stroke="#9A3412" stroke-width="5" stroke-linecap="round"/>
    <line x1="60" y1="54" x2="42" y2="44" stroke="#9A3412" stroke-width="4" stroke-linecap="round"/>
    <line x1="60" y1="68" x2="78" y2="58" stroke="#9A3412" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  palette: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 18 C32 18 14 38 14 62 C14 86 34 102 60 102 C74 102 82 94 82 86 C82 78 76 74 82 68 C88 62 106 66 106 50 C106 30 86 18 60 18 Z" fill="#FDE68A" stroke="#D97706" stroke-width="5"/>
    <circle cx="42" cy="46" r="9" fill="#EF4444"/>
    <circle cx="64" cy="36" r="9" fill="#3B82F6"/>
    <circle cx="84" cy="46" r="9" fill="#22C55E"/>
    <circle cx="36" cy="70" r="9" fill="#A855F7"/>
    <circle cx="60" cy="84" r="8" fill="#FFFFFF" stroke="#D97706" stroke-width="3.5"/>
  </svg>`,

  dice: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="20" width="80" height="80" rx="18" fill="#FFFFFF" stroke="#3B82F6" stroke-width="5.5"/>
    <circle cx="42" cy="42" r="7.5" fill="#1E293B"/>
    <circle cx="78" cy="42" r="7.5" fill="#1E293B"/>
    <circle cx="60" cy="60" r="7.5" fill="#EF4444"/>
    <circle cx="42" cy="78" r="7.5" fill="#1E293B"/>
    <circle cx="78" cy="78" r="7.5" fill="#1E293B"/>
  </svg>`,

  paw: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="30" cy="46" rx="11" ry="15" transform="rotate(-18 30 46)" fill="#B45309" stroke="#78350F" stroke-width="4"/>
    <ellipse cx="50" cy="30" rx="11" ry="15" transform="rotate(-6 50 30)" fill="#B45309" stroke="#78350F" stroke-width="4"/>
    <ellipse cx="72" cy="30" rx="11" ry="15" transform="rotate(6 72 30)" fill="#B45309" stroke="#78350F" stroke-width="4"/>
    <ellipse cx="90" cy="46" rx="11" ry="15" transform="rotate(18 90 46)" fill="#B45309" stroke="#78350F" stroke-width="4"/>
    <path d="M36 74 C36 58 50 52 60 52 C70 52 84 58 84 74 C84 90 74 98 60 94 C46 98 36 90 36 74 Z" fill="#D97706" stroke="#78350F" stroke-width="4.5"/>
  </svg>`,

  earth: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="60" r="44" fill="#38BDF8" stroke="#0284C7" stroke-width="5"/>
    <path d="M34 40 C44 32 58 34 62 46 C66 56 54 66 44 68 C34 70 26 54 34 40 Z" fill="#22C55E"/>
    <path d="M72 48 C84 44 96 56 92 70 C88 82 74 88 66 78 C60 70 62 52 72 48 Z" fill="#22C55E"/>
    <path d="M48 84 C54 80 64 84 62 94 C54 96 46 92 48 84 Z" fill="#22C55E"/>
    <circle cx="60" cy="60" r="44" fill="none" stroke="#0284C7" stroke-width="5"/>
  </svg>`,

  log: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="18" y="42" width="76" height="40" rx="18" fill="#B45309" stroke="#78350F" stroke-width="5"/>
    <ellipse cx="90" cy="62" rx="14" ry="20" fill="#FDE68A" stroke="#78350F" stroke-width="5"/>
    <ellipse cx="90" cy="62" rx="6" ry="9" fill="none" stroke="#B45309" stroke-width="3"/>
    <path d="M32 54 L66 54 M40 68 L68 68" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  cap: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 72 C22 40 42 26 64 26 C86 26 98 44 98 72 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="5"/>
    <path d="M62 26 L62 72" stroke="#60A5FA" stroke-width="4"/>
    <path d="M14 72 C14 66 28 66 64 66 C92 66 110 72 110 78 C110 86 90 86 64 82 L22 80 Z" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="4.5"/>
    <circle cx="62" cy="24" r="6" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>
  </svg>`,

  thermometer: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="48" y="14" width="24" height="68" rx="12" fill="#E0F2FE" stroke="#0284C7" stroke-width="5"/>
    <circle cx="60" cy="88" r="20" fill="#EF4444" stroke="#B91C1C" stroke-width="5"/>
    <rect x="55" y="34" width="10" height="48" rx="5" fill="#EF4444"/>
    <line x1="76" y1="30" x2="86" y2="30" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/>
    <line x1="76" y1="46" x2="84" y2="46" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/>
    <line x1="76" y1="62" x2="86" y2="62" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  chick: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="60" cy="72" rx="30" ry="26" fill="#FDE047" stroke="#CA8A04" stroke-width="4.5"/>
    <circle cx="60" cy="44" r="22" fill="#FDE047" stroke="#CA8A04" stroke-width="4.5"/>
    <circle cx="52" cy="40" r="4" fill="#1E293B"/>
    <circle cx="68" cy="40" r="4" fill="#1E293B"/>
    <polygon points="54,48 66,48 60,57" fill="#F97316" stroke="#C2410C" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M50 96 L46 106 M70 96 L74 106" stroke="#EA580C" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,

  mug: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M84 54 C100 54 102 80 84 80" fill="none" stroke="#EA580C" stroke-width="6.5" stroke-linecap="round"/>
    <rect x="24" y="42" width="60" height="54" rx="14" fill="#FB923C" stroke="#C2410C" stroke-width="5"/>
    <path d="M40 30 Q44 22 40 16 M56 30 Q60 22 56 16 M70 30 Q74 22 70 16" fill="none" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
    <rect x="34" y="56" width="40" height="12" rx="6" fill="#FEF3C7"/>
  </svg>`,

  lemon: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 62 C22 36 44 26 60 26 C76 26 98 36 98 62 C98 86 76 96 60 96 C44 96 22 86 22 62 Z" fill="#FDE047" stroke="#CA8A04" stroke-width="5"/>
    <circle cx="18" cy="62" r="6" fill="#FDE047" stroke="#CA8A04" stroke-width="4"/>
    <circle cx="102" cy="62" r="6" fill="#FDE047" stroke="#CA8A04" stroke-width="4"/>
    <path d="M60 26 C64 12 80 12 84 22 C74 28 66 28 60 26 Z" fill="#22C55E" stroke="#15803D" stroke-width="3.5"/>
  </svg>`,

  bicycle: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="30" cy="80" r="20" fill="#E0F2FE" stroke="#1E293B" stroke-width="5.5"/>
    <circle cx="90" cy="80" r="20" fill="#E0F2FE" stroke="#1E293B" stroke-width="5.5"/>
    <path d="M30 80 L54 50 L82 50 L90 80 M54 50 L62 80 L30 80" fill="none" stroke="#EF4444" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M46 44 L62 44 M78 40 L92 40" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
  </svg>`,

  cheetah: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="30" cy="30" r="12" fill="#F59E0B" stroke="#92400E" stroke-width="4"/>
    <circle cx="90" cy="30" r="12" fill="#F59E0B" stroke="#92400E" stroke-width="4"/>
    <circle cx="30" cy="30" r="5" fill="#1E293B"/><circle cx="90" cy="30" r="5" fill="#1E293B"/>
    <path d="M22 60 C22 34 42 26 60 26 C78 26 98 34 98 60 C98 86 78 102 60 102 C42 102 22 86 22 60 Z" fill="#FBBF24" stroke="#92400E" stroke-width="4.5"/>
    <ellipse cx="60" cy="82" rx="18" ry="13" fill="#FEF3C7"/>
    <!-- Гепардове пеге -->
    <circle cx="42" cy="40" r="3.5" fill="#1E293B"/><circle cx="60" cy="35" r="3.5" fill="#1E293B"/><circle cx="78" cy="40" r="3.5" fill="#1E293B"/>
    <circle cx="32" cy="56" r="3.5" fill="#1E293B"/><circle cx="88" cy="56" r="3.5" fill="#1E293B"/>
    <circle cx="34" cy="74" r="3.5" fill="#1E293B"/><circle cx="86" cy="74" r="3.5" fill="#1E293B"/>
    <!-- Препознатљиве црне "сузне" пруге гепарда -->
    <path d="M46 62 Q43 74 47 86 M74 62 Q77 74 73 86" fill="none" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="46" cy="58" r="5" fill="#1E293B"/><circle cx="74" cy="58" r="5" fill="#1E293B"/>
    <circle cx="47" cy="56" r="1.6" fill="#FFFFFF"/><circle cx="75" cy="56" r="1.6" fill="#FFFFFF"/>
    <polygon points="52,74 68,74 60,83" fill="#1E293B"/>
  </svg>`,

  spider: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <!-- Тачно 8 ногу паука (4 лево + 4 десно)! -->
    <g fill="none" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M46 46 L26 24 L14 34"/>
      <path d="M44 54 L20 44 L10 58"/>
      <path d="M44 64 L20 68 L12 84"/>
      <path d="M48 74 L28 88 L22 104"/>
      <path d="M74 46 L94 24 L106 34"/>
      <path d="M76 54 L100 44 L110 58"/>
      <path d="M76 64 L100 68 L108 84"/>
      <path d="M72 74 L92 88 L98 104"/>
    </g>
    <circle cx="60" cy="72" r="23" fill="#334155" stroke="#0F172A" stroke-width="4"/>
    <circle cx="60" cy="44" r="15" fill="#1E293B" stroke="#0F172A" stroke-width="4"/>
    <circle cx="54" cy="42" r="4.5" fill="#FFFFFF"/><circle cx="66" cy="42" r="4.5" fill="#FFFFFF"/>
    <circle cx="54" cy="42" r="2.2" fill="#0F172A"/><circle cx="66" cy="42" r="2.2" fill="#0F172A"/>
  </svg>`,

  ant: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <!-- Тачно 6 ногу мрава (3 пара)! -->
    <g fill="none" stroke="#7F1D1D" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M44 66 L32 82 L22 96"/>
      <path d="M58 68 L54 86 L46 98"/>
      <path d="M68 68 L74 86 L82 98"/>
      <path d="M48 54 L36 42 L26 36"/>
      <path d="M60 52 L56 38 L50 32"/>
      <path d="M72 54 L80 42 L90 36"/>
    </g>
    <ellipse cx="28" cy="64" rx="17" ry="13" fill="#B91C1C" stroke="#7F1D1D" stroke-width="4"/>
    <ellipse cx="58" cy="62" rx="14" ry="11" fill="#DC2626" stroke="#7F1D1D" stroke-width="4"/>
    <circle cx="84" cy="56" r="15" fill="#EF4444" stroke="#7F1D1D" stroke-width="4"/>
    <path d="M90 42 L102 24 L110 26 M82 42 L86 24 L94 20" fill="none" stroke="#7F1D1D" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="90" cy="54" r="4" fill="#FFFFFF"/><circle cx="91" cy="54" r="2" fill="#1E293B"/>
  </svg>`,

  eagle: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <!-- Раширена смеђа крила орла -->
    <path d="M10 48 C24 22 48 34 60 50 C72 34 96 22 110 48 C96 74 76 74 60 64 C44 74 24 74 10 48 Z" fill="#78350F" stroke="#451A03" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M48 64 L40 94 L60 88 L80 94 L72 64 Z" fill="#92400E" stroke="#451A03" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- Бела глава белоглавог орла и кукасти жути кљун -->
    <circle cx="60" cy="46" r="20" fill="#FFFFFF" stroke="#451A03" stroke-width="4"/>
    <path d="M48 39 L56 42 M72 39 L64 42" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
    <circle cx="52" cy="44" r="3.5" fill="#1E293B"/><circle cx="68" cy="44" r="3.5" fill="#1E293B"/>
    <path d="M52 52 L68 52 L64 66 Q60 72 56 66 Z" fill="#FACC15" stroke="#B45309" stroke-width="3" stroke-linejoin="round"/>
  </svg>`,

  hummingbird: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <!-- Лепршава смарагдна крила колибрија -->
    <path d="M48 56 C24 22 40 12 62 42 Z" fill="#10B981" stroke="#047857" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M56 58 C46 18 68 14 70 46 Z" fill="#34D399" stroke="#047857" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- Реп, смарагдно тело и црвено грло -->
    <polygon points="34,76 12,96 42,88" fill="#059669" stroke="#047857" stroke-width="3.5" stroke-linejoin="round"/>
    <ellipse cx="56" cy="68" rx="22" ry="15" transform="rotate(-18 56 68)" fill="#10B981" stroke="#047857" stroke-width="4"/>
    <path d="M62 56 C72 54 78 64 70 72 C62 72 58 64 62 56 Z" fill="#F43F5E"/>
    <circle cx="72" cy="52" r="14" fill="#10B981" stroke="#047857" stroke-width="4"/>
    <circle cx="76" cy="49" r="3.2" fill="#1E293B"/><circle cx="77" cy="48" r="1.1" fill="#FFFFFF"/>
    <!-- Дуг танак игличаст кљун колибрија -->
    <line x1="84" y1="53" x2="112" y2="57" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,

  swallow: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <!-- Препознатљиви рачвасти реп ласте! -->
    <polygon points="44,72 10,64 32,80 14,98 48,84" fill="#1E3A8A" stroke="#0F172A" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- Широка тамноплава крила у лету -->
    <path d="M52 60 C24 28 36 16 68 48 Z" fill="#1D4ED8" stroke="#0F172A" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="64" cy="68" rx="24" ry="15" fill="#1E3A8A" stroke="#0F172A" stroke-width="4"/>
    <!-- Бели стомачић и црвенкасто грло ласте -->
    <path d="M48 70 Q64 84 82 72 Q68 78 48 70 Z" fill="#FFFFFF"/>
    <circle cx="84" cy="58" r="13" fill="#1E3A8A" stroke="#0F172A" stroke-width="4"/>
    <circle cx="88" cy="55" r="3" fill="#FFFFFF"/><circle cx="89" cy="55" r="1.5" fill="#0F172A"/>
    <polygon points="96,56 108,60 96,64" fill="#F97316"/>
  </svg>`,

  sparrow: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <!-- Грана -->
    <line x1="16" y1="98" x2="104" y2="98" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>
    <!-- Ножице -->
    <path d="M54 84 L52 98 M68 84 L70 98" stroke="#92400E" stroke-width="4" stroke-linecap="round"/>
    <!-- Округли смеђи врабац -->
    <polygon points="34,70 16,62 24,78" fill="#78350F" stroke="#451A03" stroke-width="3.5" stroke-linejoin="round"/>
    <ellipse cx="58" cy="68" rx="28" ry="22" fill="#B45309" stroke="#78350F" stroke-width="4"/>
    <ellipse cx="56" cy="76" rx="18" ry="12" fill="#FEF3C7"/>
    <ellipse cx="52" cy="66" rx="15" ry="9" fill="#92400E"/>
    <circle cx="78" cy="48" r="16" fill="#A16207" stroke="#713F12" stroke-width="4"/>
    <path d="M68 42 C72 32 88 32 92 42 Z" fill="#64748B"/>
    <circle cx="84" cy="46" r="3.5" fill="#1E293B"/><circle cx="85" cy="45" r="1.2" fill="#FFFFFF"/>
    <polygon points="93,46 105,50 93,54" fill="#D97706" stroke="#78350F" stroke-width="2.5"/>
  </svg>`,

  camel: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M30 100 L30 74 M44 100 L44 74 M68 100 L68 74 M80 100 L80 74" stroke="#B45309" stroke-width="6" stroke-linecap="round"/>
    <path d="M22 74 C22 50 32 34 44 34 C54 34 54 52 60 52 C66 52 66 34 76 34 C86 34 90 54 88 74 Z" fill="#F59E0B" stroke="#92400E" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M80 68 C88 54 90 36 100 32 C108 30 112 40 104 46 L94 48 L88 72" fill="#F59E0B" stroke="#92400E" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="101" cy="38" r="3" fill="#1E293B"/>
  </svg>`,

  kangaroo: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <!-- Дуги снажни реп кенгура -->
    <path d="M46 84 C24 94 14 88 12 76" fill="none" stroke="#D97706" stroke-width="11" stroke-linecap="round"/>
    <path d="M46 84 C24 94 14 88 12 76" fill="none" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>
    <!-- Велике ноге за скакање -->
    <path d="M58 90 L52 104 L76 104" fill="none" stroke="#B45309" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Тело и глава кенгура -->
    <ellipse cx="62" cy="74" rx="22" ry="26" fill="#F59E0B" stroke="#78350F" stroke-width="4"/>
    <ellipse cx="58" cy="24" rx="6" ry="14" transform="rotate(-12 58 24)" fill="#D97706" stroke="#78350F" stroke-width="3.5"/>
    <ellipse cx="74" cy="24" rx="6" ry="14" transform="rotate(14 74 24)" fill="#D97706" stroke="#78350F" stroke-width="3.5"/>
    <ellipse cx="72" cy="40" rx="18" ry="14" fill="#F59E0B" stroke="#78350F" stroke-width="4"/>
    <circle cx="78" cy="38" r="3.2" fill="#1E293B"/>
    <circle cx="90" cy="42" r="3.5" fill="#451A03"/>
    <!-- Торба на стомаку са бебом кенгуром која вири! -->
    <circle cx="76" cy="64" r="9" fill="#FBBF24" stroke="#78350F" stroke-width="3"/>
    <circle cx="79" cy="63" r="2.2" fill="#1E293B"/>
    <path d="M54 68 C56 88 86 88 88 68 Z" fill="#FEF3C7" stroke="#78350F" stroke-width="3.5"/>
  </svg>`,

  lizard: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <!-- Препознатљив увијени спирални реп камелеона -->
    <path d="M36 78 C16 80 12 60 24 54 C34 50 38 64 28 68" fill="none" stroke="#16A34A" stroke-width="9" stroke-linecap="round"/>
    <!-- Шарено тело камелеона (мења боје!) -->
    <path d="M34 76 C36 46 68 38 86 52 L98 44 L106 60 L90 74 C72 80 48 80 34 76 Z" fill="#22C55E" stroke="#14532D" stroke-width="4" stroke-linejoin="round"/>
    <!-- Шарене пруге на леђима -->
    <path d="M52 48 L48 74" stroke="#FACC15" stroke-width="6" stroke-linecap="round"/>
    <path d="M66 46 L64 74" stroke="#38BDF8" stroke-width="6" stroke-linecap="round"/>
    <path d="M80 50 L78 72" stroke="#F472B6" stroke-width="6" stroke-linecap="round"/>
    <!-- Велика округла ока камелеона и ноге -->
    <circle cx="90" cy="56" r="7" fill="#FFFFFF" stroke="#14532D" stroke-width="3"/>
    <circle cx="91" cy="56" r="3" fill="#1E293B"/>
    <path d="M50 78 L46 96 M78 74 L84 94" stroke="#15803D" stroke-width="6" stroke-linecap="round"/>
  </svg>`,

  rooster: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M46 28 C44 16 56 14 58 24 C62 14 74 16 70 28 C78 22 84 30 76 38 L46 38 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="3.5"/>
    <circle cx="60" cy="62" r="30" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4.5"/>
    <circle cx="48" cy="56" r="4.5" fill="#1E293B"/><circle cx="72" cy="56" r="4.5" fill="#1E293B"/>
    <polygon points="52,66 68,66 60,78" fill="#FACC15" stroke="#CA8A04" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="60" cy="86" rx="8" ry="10" fill="#EF4444" stroke="#B91C1C" stroke-width="3"/>
  </svg>`,

  beaver: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <!-- Равни мрежасти реп дабра! -->
    <ellipse cx="26" cy="86" rx="20" ry="11" transform="rotate(-18 26 86)" fill="#475569" stroke="#1E293B" stroke-width="4"/>
    <line x1="16" y1="84" x2="36" y2="88" stroke="#94A3B8" stroke-width="2.5"/>
    <!-- Тело и глава дабра -->
    <ellipse cx="64" cy="78" rx="28" ry="24" fill="#92400E" stroke="#451A03" stroke-width="4"/>
    <circle cx="46" cy="30" r="8" fill="#78350F" stroke="#451A03" stroke-width="3.5"/>
    <circle cx="82" cy="30" r="8" fill="#78350F" stroke="#451A03" stroke-width="3.5"/>
    <circle cx="64" cy="48" r="24" fill="#B45309" stroke="#451A03" stroke-width="4"/>
    <ellipse cx="64" cy="58" rx="14" ry="9" fill="#FDE68A"/>
    <!-- Два велика бела предња зуба -->
    <rect x="57" y="62" width="6.5" height="12" rx="2" fill="#FFFFFF" stroke="#451A03" stroke-width="2.5"/>
    <rect x="64.5" y="62" width="6.5" height="12" rx="2" fill="#FFFFFF" stroke="#451A03" stroke-width="2.5"/>
    <circle cx="54" cy="44" r="3.8" fill="#1E293B"/><circle cx="74" cy="44" r="3.8" fill="#1E293B"/>
    <ellipse cx="64" cy="52" rx="6" ry="4" fill="#451A03"/>
  </svg>`,

  caterpillar: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="26" cy="76" r="14" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>
    <circle cx="48" cy="70" r="15" fill="#22C55E" stroke="#15803D" stroke-width="4"/>
    <circle cx="70" cy="74" r="15" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>
    <circle cx="90" cy="56" r="18" fill="#86EFAC" stroke="#15803D" stroke-width="4.5"/>
    <path d="M84 40 L78 24 M96 40 L104 26" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>
    <circle cx="86" cy="54" r="3.5" fill="#1E293B"/><circle cx="96" cy="54" r="3.5" fill="#1E293B"/>
  </svg>`,

  snail: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 88 L96 88 C104 88 106 76 96 74 L76 74 C76 58 26 68 18 88 Z" fill="#FDE68A" stroke="#B45309" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="48" cy="62" r="24" fill="#FB923C" stroke="#C2410C" stroke-width="4.5"/>
    <path d="M48 62 m-12 0 a12 12 0 1 0 24 0 a7 7 0 1 0 -14 0" fill="none" stroke="#9A3412" stroke-width="4" stroke-linecap="round"/>
    <path d="M90 74 L96 52 M98 74 L106 54" stroke="#B45309" stroke-width="4" stroke-linecap="round"/>
    <circle cx="96" cy="50" r="4" fill="#1E293B"/><circle cx="106" cy="52" r="4" fill="#1E293B"/>
  </svg>`,

  rhino: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <!-- Снажно тело носорога из профила -->
    <rect x="24" y="76" width="16" height="24" rx="5" fill="#64748B" stroke="#334155" stroke-width="4"/>
    <rect x="58" y="76" width="16" height="24" rx="5" fill="#64748B" stroke="#334155" stroke-width="4"/>
    <ellipse cx="50" cy="64" rx="36" ry="26" fill="#94A3B8" stroke="#334155" stroke-width="4.5"/>
    <!-- Глава носорога и два карактеристична рога -->
    <path d="M70 50 C82 44 98 50 104 68 C104 78 92 84 78 80 Z" fill="#94A3B8" stroke="#334155" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="94,58 112,34 104,66" fill="#F8FAFC" stroke="#334155" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="84,52 94,40 92,56" fill="#E2E8F0" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="84" cy="62" r="3.8" fill="#1E293B"/>
  </svg>`,

  firefighter: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="66" r="28" fill="#FDE68A" stroke="#D97706" stroke-width="4.5"/>
    <path d="M24 54 C24 28 42 20 60 20 C78 20 96 28 96 54 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="4.5"/>
    <rect x="18" y="48" width="84" height="10" rx="5" fill="#DC2626" stroke="#991B1B" stroke-width="3.5"/>
    <circle cx="60" cy="38" r="8" fill="#FACC15" stroke="#B45309" stroke-width="3"/>
    <circle cx="50" cy="66" r="4" fill="#1E293B"/><circle cx="70" cy="66" r="4" fill="#1E293B"/>
    <path d="M52 78 Q60 85 68 78" fill="none" stroke="#92400E" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  chef: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="70" r="26" fill="#FDE68A" stroke="#D97706" stroke-width="4.5"/>
    <path d="M34 50 C24 38 34 22 48 26 C54 16 68 16 74 26 C88 22 96 38 86 50 Z" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4.5"/>
    <rect x="36" y="46" width="48" height="10" rx="4" fill="#F1F5F9" stroke="#94A3B8" stroke-width="3.5"/>
    <circle cx="50" cy="70" r="4" fill="#1E293B"/><circle cx="70" cy="70" r="4" fill="#1E293B"/>
    <path d="M52 82 Q60 88 68 82" fill="none" stroke="#92400E" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  juice_cup: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M62 14 L74 14 L64 46" fill="none" stroke="#EF4444" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <polygon points="34,42 86,42 78,104 42,104" fill="#FB923C" stroke="#C2410C" stroke-width="5" stroke-linejoin="round"/>
    <rect x="30" y="34" width="60" height="12" rx="6" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4"/>
    <circle cx="60" cy="74" r="12" fill="#FDE047" stroke="#CA8A04" stroke-width="3"/>
  </svg>`,

  blue_circle: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="60" r="42" fill="#3B82F6" stroke="#1D4ED8" stroke-width="6"/>
    <circle cx="46" cy="44" r="12" fill="#93C5FD" opacity="0.6"/>
  </svg>`,

  red_circle: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="60" r="42" fill="#EF4444" stroke="#B91C1C" stroke-width="6"/>
    <circle cx="46" cy="44" r="12" fill="#FCA5A5" opacity="0.6"/>
  </svg>`,

  drum: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="22" y="42" width="76" height="52" rx="12" fill="#EF4444" stroke="#B91C1C" stroke-width="5"/>
    <ellipse cx="60" cy="44" rx="38" ry="12" fill="#FEF3C7" stroke="#B91C1C" stroke-width="5"/>
    <path d="M26 56 L44 90 L60 56 L76 90 L94 56" fill="none" stroke="#FACC15" stroke-width="4.5" stroke-linejoin="round"/>
    <line x1="26" y1="22" x2="54" y2="42" stroke="#92400E" stroke-width="5" stroke-linecap="round"/>
    <line x1="94" y1="22" x2="66" y2="42" stroke="#92400E" stroke-width="5" stroke-linecap="round"/>
  </svg>`,

  doctor: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <!-- Бели мантил и стетоскоп лекара -->
    <path d="M24 106 C26 82 40 74 60 74 C80 74 94 82 96 106 Z" fill="#FFFFFF" stroke="#0284C7" stroke-width="4.5"/>
    <path d="M44 76 C44 94 76 94 76 76" fill="none" stroke="#334155" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="60" cy="94" r="6" fill="#38BDF8" stroke="#334155" stroke-width="3"/>
    <!-- Насмејано лице и лекарска капа са црвеним крстом -->
    <circle cx="60" cy="50" r="24" fill="#FDE68A" stroke="#D97706" stroke-width="4"/>
    <rect x="40" y="14" width="40" height="20" rx="6" fill="#FFFFFF" stroke="#0284C7" stroke-width="3.5"/>
    <path d="M60 18 V30 M54 24 H66" stroke="#EF4444" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="51" cy="50" r="3.5" fill="#1E293B"/><circle cx="69" cy="50" r="3.5" fill="#1E293B"/>
    <path d="M53 60 Q60 66 67 60" fill="none" stroke="#92400E" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,

  // === Специјалне јасне иконице за Забавни квиз ===
  temp_zero: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="26" y="14" width="24" height="68" rx="12" fill="#E0F2FE" stroke="#0284C7" stroke-width="5"/>
    <circle cx="38" cy="88" r="18" fill="#38BDF8" stroke="#0284C7" stroke-width="5"/>
    <rect x="33" y="62" width="10" height="22" rx="5" fill="#38BDF8"/>
    <text x="84" y="54" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="800" font-size="30" fill="#0284C7">0°</text>
    <g stroke="#38BDF8" stroke-width="4" stroke-linecap="round">
      <line x1="84" y1="68" x2="84" y2="98"/><line x1="69" y1="83" x2="99" y2="83"/>
      <line x1="73" y1="72" x2="95" y2="94"/><line x1="95" y1="72" x2="73" y2="94"/>
    </g>
  </svg>`,

  temp_warm: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="24" y="14" width="24" height="68" rx="12" fill="#FEF3C7" stroke="#EA580C" stroke-width="5"/>
    <circle cx="36" cy="88" r="18" fill="#EF4444" stroke="#B91C1C" stroke-width="5"/>
    <rect x="31" y="28" width="10" height="54" rx="5" fill="#EF4444"/>
    <text x="84" y="54" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="800" font-size="28" fill="#EA580C">20°</text>
    <circle cx="84" cy="84" r="14" fill="#FDE047" stroke="#F59E0B" stroke-width="4"/>
  </svg>`,

  hot_chocolate: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M84 54 C102 54 102 82 84 82" fill="none" stroke="#B91C1C" stroke-width="7" stroke-linecap="round"/>
    <rect x="22" y="44" width="62" height="54" rx="14" fill="#EF4444" stroke="#991B1B" stroke-width="4.5"/>
    <ellipse cx="53" cy="46" rx="28" ry="10" fill="#78350F" stroke="#451A03" stroke-width="3.5"/>
    <circle cx="44" cy="44" r="6" fill="#FFFFFF"/><circle cx="58" cy="46" r="6" fill="#FFFFFF"/><circle cx="66" cy="42" r="5" fill="#FFFFFF"/>
    <path d="M38 30 Q42 20 38 14 M54 28 Q58 18 54 12 M70 30 Q74 20 70 14" fill="none" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  lemonade: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M68 12 L78 12 L64 46" fill="none" stroke="#22C55E" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="84" cy="44" r="16" fill="#FACC15" stroke="#CA8A04" stroke-width="4"/>
    <polygon points="32,38 82,38 74,104 40,104" fill="#FEF08A" stroke="#CA8A04" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="36,52 78,52 72,100 42,100" fill="#FDE047"/>
    <circle cx="52" cy="76" r="4" fill="#FFFFFF" opacity="0.8"/><circle cx="64" cy="66" r="3.5" fill="#FFFFFF" opacity="0.8"/>
  </svg>`,

  water_glass: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <polygon points="30,26 90,26 80,104 40,104" fill="#E0F2FE" stroke="#0284C7" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="34,48 86,48 78,100 42,100" fill="#38BDF8"/>
    <ellipse cx="60" cy="48" rx="26" ry="7" fill="#7DD3FC" stroke="#0284C7" stroke-width="3"/>
    <circle cx="48" cy="72" r="4" fill="#FFFFFF" opacity="0.85"/>
    <circle cx="68" cy="84" r="5" fill="#FFFFFF" opacity="0.85"/>
  </svg>`,

  soda_cup: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M62 12 L76 12 L64 42" fill="none" stroke="#1E293B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <polygon points="32,42 88,42 78,104 42,104" fill="#EF4444" stroke="#991B1B" stroke-width="4.5" stroke-linejoin="round"/>
    <rect x="46" y="44" width="10" height="58" fill="#FFFFFF"/>
    <rect x="64" y="44" width="10" height="58" fill="#FFFFFF"/>
    <rect x="26" y="34" width="68" height="12" rx="6" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4"/>
  </svg>`,

  mix_blue_yellow: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="38" cy="60" r="28" fill="#3B82F6" stroke="#1D4ED8" stroke-width="5"/>
    <circle cx="82" cy="60" r="28" fill="#FDE047" stroke="#CA8A04" stroke-width="5"/>
    <circle cx="60" cy="60" r="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3"/>
    <path d="M60 52 V68 M52 60 H68" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,

  mix_red_yellow: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="38" cy="60" r="28" fill="#EF4444" stroke="#B91C1C" stroke-width="5"/>
    <circle cx="82" cy="60" r="28" fill="#FDE047" stroke="#CA8A04" stroke-width="5"/>
    <circle cx="60" cy="60" r="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3"/>
    <path d="M60 52 V68 M52 60 H68" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,

  three_colors: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="36" r="22" fill="#EF4444" stroke="#B91C1C" stroke-width="4.5"/>
    <circle cx="36" cy="78" r="22" fill="#FACC15" stroke="#CA8A04" stroke-width="4.5"/>
    <circle cx="84" cy="78" r="22" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4.5"/>
  </svg>`,

  pilot: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="68" r="26" fill="#FDE68A" stroke="#D97706" stroke-width="4.5"/>
    <path d="M22 46 L60 22 L98 46 L88 56 L32 56 Z" fill="#1E3A8A" stroke="#0F172A" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="60" cy="38" r="7" fill="#FACC15"/>
    <circle cx="50" cy="68" r="4" fill="#1E293B"/><circle cx="70" cy="68" r="4" fill="#1E293B"/>
    <path d="M52 80 Q60 86 68 80" fill="none" stroke="#92400E" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  sunglasses: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="42" width="40" height="30" rx="12" fill="#1E293B" stroke="#0F172A" stroke-width="5"/>
    <rect x="66" y="42" width="40" height="30" rx="12" fill="#1E293B" stroke="#0F172A" stroke-width="5"/>
    <path d="M54 54 Q60 48 66 54" fill="none" stroke="#0F172A" stroke-width="5.5"/>
    <line x1="22" y1="50" x2="34" y2="62" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
    <line x1="74" y1="50" x2="86" y2="62" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  ear: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M44 36 C44 18 82 18 84 48 C86 72 68 78 64 90 C60 102 44 102 42 88" fill="#FDBA74" stroke="#C2410C" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M54 44 C56 34 72 36 72 52 C72 64 60 66 58 76" fill="none" stroke="#C2410C" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,

  swimmer: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="72" cy="40" r="14" fill="#FDE68A" stroke="#D97706" stroke-width="4"/>
    <path d="M58 36 C60 24 84 24 86 36 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="3.5"/>
    <path d="M26 66 L54 52 L88 66" fill="none" stroke="#F59E0B" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M12 80 Q28 70 44 80 T76 80 T108 80" fill="none" stroke="#0284C7" stroke-width="6" stroke-linecap="round"/>
    <path d="M12 96 Q28 86 44 96 T76 96 T108 96" fill="none" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/>
  </svg>`,

  lightbulb: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M36 52 C36 32 48 20 60 20 C72 20 84 32 84 52 C84 64 74 72 72 82 L48 82 C46 72 36 64 36 52 Z" fill="#FDE047" stroke="#CA8A04" stroke-width="5"/>
    <rect x="46" y="82" width="28" height="16" rx="5" fill="#94A3B8" stroke="#475569" stroke-width="4"/>
    <line x1="60" y1="6" x2="60" y2="14" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="20" y1="48" x2="28" y2="48" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="92" y1="48" x2="100" y2="48" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,

  hedgehog: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 76 L26 42 L40 50 L50 28 L64 44 L78 30 L84 54 L100 66 L94 86 L24 86 Z" fill="#78350F" stroke="#451A03" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M62 56 C78 52 96 62 104 78 C92 88 74 88 60 86 Z" fill="#FDE68A" stroke="#92400E" stroke-width="4"/>
    <circle cx="84" cy="68" r="4" fill="#1E293B"/>
    <circle cx="104" cy="76" r="4.5" fill="#1E293B"/>
  </svg>`,

  crab: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M26 52 C14 38 18 22 32 26 L36 44 M94 52 C106 38 102 22 88 26 L84 44" fill="#EF4444" stroke="#B91C1C" stroke-width="4.5" stroke-linejoin="round"/>
    <ellipse cx="60" cy="68" rx="34" ry="24" fill="#EF4444" stroke="#B91C1C" stroke-width="5"/>
    <circle cx="48" cy="48" r="6" fill="#FFFFFF" stroke="#B91C1C" stroke-width="3"/><circle cx="48" cy="48" r="3" fill="#1E293B"/>
    <circle cx="72" cy="48" r="6" fill="#FFFFFF" stroke="#B91C1C" stroke-width="3"/><circle cx="72" cy="48" r="3" fill="#1E293B"/>
    <path d="M32 84 L20 98 M44 90 L38 104 M76 90 L82 104 M88 84 L100 98" stroke="#B91C1C" stroke-width="5" stroke-linecap="round"/>
  </svg>`,

  tooth: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M30 44 C30 24 46 22 60 30 C74 22 90 24 90 44 C90 66 84 98 72 98 C64 98 64 78 60 78 C56 78 56 98 48 98 C36 98 30 66 30 44 Z" fill="#FFFFFF" stroke="#38BDF8" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M44 42 C46 34 52 34 56 38" fill="none" stroke="#BAE6FD" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  goat: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M42 36 C34 18 24 20 26 32 M78 36 C86 18 96 20 94 32" fill="none" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="60" cy="64" rx="28" ry="30" fill="#F8FAFC" stroke="#64748B" stroke-width="4.5"/>
    <polygon points="52,92 68,92 60,108" fill="#CBD5E1" stroke="#64748B" stroke-width="3.5"/>
    <circle cx="48" cy="56" r="4.5" fill="#1E293B"/><circle cx="72" cy="56" r="4.5" fill="#1E293B"/>
    <ellipse cx="60" cy="74" rx="10" ry="6" fill="#FDA4AF"/>
  </svg>`,

  sheep: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="42" cy="40" r="16" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4"/>
    <circle cx="60" cy="34" r="16" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4"/>
    <circle cx="78" cy="40" r="16" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4"/>
    <circle cx="36" cy="62" r="16" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4"/>
    <circle cx="84" cy="62" r="16" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4"/>
    <circle cx="60" cy="68" r="24" fill="#FDE68A" stroke="#78350F" stroke-width="4.5"/>
    <circle cx="50" cy="64" r="4.5" fill="#1E293B"/><circle cx="70" cy="64" r="4.5" fill="#1E293B"/>
    <path d="M54 78 Q60 84 66 78" fill="none" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,

  leaf: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 92 C24 44 58 20 96 24 C96 64 72 96 24 92 Z" fill="#22C55E" stroke="#15803D" stroke-width="5" stroke-linejoin="round"/>
    <path d="M22 94 L82 36" stroke="#14532D" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,

  hibiscus: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="30" r="20" fill="#FB7185" stroke="#E11D48" stroke-width="4"/>
    <circle cx="88" cy="52" r="20" fill="#FB7185" stroke="#E11D48" stroke-width="4"/>
    <circle cx="78" cy="86" r="20" fill="#FB7185" stroke="#E11D48" stroke-width="4"/>
    <circle cx="42" cy="86" r="20" fill="#FB7185" stroke="#E11D48" stroke-width="4"/>
    <circle cx="32" cy="52" r="20" fill="#FB7185" stroke="#E11D48" stroke-width="4"/>
    <circle cx="60" cy="60" r="14" fill="#FDE047" stroke="#CA8A04" stroke-width="3.5"/>
  </svg>`,

  wave: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 84 C26 42 54 24 82 34 C96 40 94 58 76 58 C64 58 62 46 72 44 C56 44 48 64 68 74 C82 80 96 76 106 84 L106 96 L14 96 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="5" stroke-linejoin="round"/>
  </svg>`,

  hand: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M36 62 L36 32 C36 26 46 26 46 32 L46 54 L46 22 C46 16 56 16 56 22 L56 54 L56 24 C56 18 66 18 66 24 L66 56 L66 32 C66 26 76 26 76 32 L76 62 L84 52 C90 46 98 54 92 62 L78 88 C74 96 66 102 56 102 C42 102 36 90 36 76 Z" fill="#FDBA74" stroke="#C2410C" stroke-width="4.5" stroke-linejoin="round"/>
  </svg>`,

  bread: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 74 C18 42 36 30 60 30 C84 30 102 42 102 74 C102 88 92 94 60 94 C28 94 18 88 18 74 Z" fill="#F59E0B" stroke="#B45309" stroke-width="5"/>
    <path d="M40 42 L48 58 M60 38 L66 56 M80 44 L84 60" stroke="#FEF3C7" stroke-width="5" stroke-linecap="round"/>
  </svg>`,

  zebra: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="64" r="34" fill="#FFFFFF" stroke="#1E293B" stroke-width="5"/>
    <path d="M36 44 L52 54 M84 44 L68 54 M30 62 L46 66 M90 62 L74 66" stroke="#1E293B" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="60" cy="82" rx="18" ry="12" fill="#CBD5E1" stroke="#1E293B" stroke-width="4"/>
    <circle cx="48" cy="56" r="4.5" fill="#1E293B"/><circle cx="72" cy="56" r="4.5" fill="#1E293B"/>
  </svg>`,

  tiger: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="34" r="13" fill="#F97316" stroke="#9A3412" stroke-width="4"/>
    <circle cx="88" cy="34" r="13" fill="#F97316" stroke="#9A3412" stroke-width="4"/>
    <circle cx="60" cy="64" r="36" fill="#FB923C" stroke="#9A3412" stroke-width="4.5"/>
    <path d="M60 28 L60 44 M46 32 L52 44 M74 32 L68 44 M26 60 L38 62 M94 60 L82 62" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="60" cy="76" rx="16" ry="12" fill="#FFF7ED"/>
    <circle cx="46" cy="58" r="4.5" fill="#1E293B"/><circle cx="74" cy="58" r="4.5" fill="#1E293B"/>
    <polygon points="54,70 66,70 60,78" fill="#1E293B"/>
  </svg>`,

  cow: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="26" cy="46" rx="12" ry="8" fill="#FFFFFF" stroke="#334155" stroke-width="4"/>
    <ellipse cx="94" cy="46" rx="12" ry="8" fill="#FFFFFF" stroke="#334155" stroke-width="4"/>
    <circle cx="60" cy="62" r="34" fill="#FFFFFF" stroke="#334155" stroke-width="4.5"/>
    <circle cx="42" cy="46" r="12" fill="#334155"/>
    <ellipse cx="60" cy="80" rx="22" ry="14" fill="#FDA4AF" stroke="#E11D48" stroke-width="3.5"/>
    <circle cx="48" cy="56" r="4.5" fill="#1E293B"/><circle cx="72" cy="56" r="4.5" fill="#1E293B"/>
    <circle cx="52" cy="80" r="3" fill="#9F1239"/><circle cx="68" cy="80" r="3" fill="#9F1239"/>
  </svg>`,

  duck: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="56" cy="78" rx="34" ry="22" fill="#FDE047" stroke="#CA8A04" stroke-width="4.5"/>
    <circle cx="72" cy="44" r="20" fill="#FDE047" stroke="#CA8A04" stroke-width="4.5"/>
    <path d="M90 44 C104 42 108 54 90 54 Z" fill="#F97316" stroke="#C2410C" stroke-width="3.5"/>
    <circle cx="76" cy="40" r="4" fill="#1E293B"/>
  </svg>`,

  airplane: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 66 L54 54 L66 18 L80 22 L72 54 L104 54 C110 54 110 66 104 66 L72 66 L80 98 L66 102 L54 66 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="5" stroke-linejoin="round"/>
  </svg>`,

  cloud: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 88 C20 88 14 78 16 66 C18 54 28 48 38 50 C42 32 62 24 78 34 C86 38 90 46 90 52 C102 54 108 64 106 74 C104 84 96 88 86 88 Z" fill="#E0F2FE" stroke="#38BDF8" stroke-width="5" stroke-linejoin="round"/>
  </svg>`,

  rowboat: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 66 L104 66 L90 92 L30 92 Z" fill="#D97706" stroke="#78350F" stroke-width="5" stroke-linejoin="round"/>
    <line x1="48" y1="66" x2="26" y2="38" stroke="#78350F" stroke-width="5.5" stroke-linecap="round"/>
    <line x1="72" y1="66" x2="94" y2="38" stroke="#78350F" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M12 98 Q36 90 60 98 T108 98" fill="none" stroke="#38BDF8" stroke-width="5.5" stroke-linecap="round"/>
  </svg>`,

  blueberry: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="46" cy="70" r="24" fill="#3B82F6" stroke="#1E40AF" stroke-width="4.5"/>
    <circle cx="76" cy="64" r="22" fill="#2563EB" stroke="#1E3A8A" stroke-width="4.5"/>
    <circle cx="60" cy="44" r="20" fill="#60A5FA" stroke="#1D4ED8" stroke-width="4.5"/>
    <path d="M54 26 L60 32 L66 26" fill="none" stroke="#1E3A8A" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,

  truck: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="38" width="60" height="46" rx="8" fill="#38BDF8" stroke="#0284C7" stroke-width="5"/>
    <path d="M74 52 L98 52 L106 66 L106 84 L74 84 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="34" cy="88" r="12" fill="#334155" stroke="#0F172A" stroke-width="4"/>
    <circle cx="88" cy="88" r="12" fill="#334155" stroke="#0F172A" stroke-width="4"/>
  </svg>`,

  pencil: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <g transform="rotate(45 60 60)">
      <rect x="46" y="18" width="28" height="68" rx="4" fill="#FACC15" stroke="#CA8A04" stroke-width="4.5"/>
      <rect x="46" y="14" width="28" height="14" rx="4" fill="#FB7185" stroke="#E11D48" stroke-width="4"/>
      <polygon points="46,86 74,86 60,110" fill="#FDE68A" stroke="#CA8A04" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="55,100 65,100 60,110" fill="#1E293B"/>
    </g>
  </svg>`,

  scissors: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <line x1="36" y1="78" x2="96" y2="26" stroke="#94A3B8" stroke-width="8" stroke-linecap="round"/>
    <line x1="36" y1="42" x2="96" y2="94" stroke="#64748B" stroke-width="8" stroke-linecap="round"/>
    <circle cx="30" cy="40" r="14" fill="none" stroke="#EF4444" stroke-width="7"/>
    <circle cx="30" cy="80" r="14" fill="none" stroke="#EF4444" stroke-width="7"/>
    <circle cx="62" cy="60" r="5" fill="#1E293B"/>
  </svg>`,

  medal: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <polygon points="36,16 54,16 62,50 48,50" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4"/>
    <polygon points="84,16 66,16 58,50 72,50" fill="#EF4444" stroke="#B91C1C" stroke-width="4"/>
    <circle cx="60" cy="76" r="28" fill="#FACC15" stroke="#CA8A04" stroke-width="5"/>
    <polygon points="60,58 65,70 78,70 68,78 72,90 60,82 48,90 52,78 42,70 55,70" fill="#FEF08A" stroke="#B45309" stroke-width="2.5"/>
  </svg>`,

  gift: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="22" y="46" width="76" height="58" rx="10" fill="#F472B6" stroke="#DB2777" stroke-width="5"/>
    <rect x="18" y="34" width="84" height="18" rx="6" fill="#FB7185" stroke="#E11D48" stroke-width="5"/>
    <rect x="52" y="34" width="16" height="70" fill="#FACC15" stroke="#CA8A04" stroke-width="3.5"/>
    <path d="M60 34 C44 14 28 24 44 34 M60 34 C76 14 92 24 76 34" fill="#FACC15" stroke="#CA8A04" stroke-width="4"/>
  </svg>`,

  snowman: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="84" r="26" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4.5"/>
    <circle cx="60" cy="46" r="20" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4.5"/>
    <rect x="44" y="14" width="32" height="16" rx="4" fill="#1E293B"/>
    <rect x="36" y="26" width="48" height="6" rx="3" fill="#1E293B"/>
    <circle cx="53" cy="44" r="3.5" fill="#1E293B"/><circle cx="67" cy="44" r="3.5" fill="#1E293B"/>
    <polygon points="60,48 76,52 60,55" fill="#F97316"/>
    <rect x="44" y="62" width="32" height="8" rx="4" fill="#EF4444"/>
  </svg>`
};

const EMOJI_TO_ICON_KEY = {
  '🏆': 'ui_trophy',
  '⭐': 'ui_star',
  '👤': 'ui_user',
  '🔊': 'ui_sound_on',
  '🔇': 'ui_sound_off',
  '⚙️': 'ui_gear',
  '↺': 'ui_reset',
  '📝': 'ui_sentences',
  '🧮': 'ui_math',
  '🧠': 'ui_mislisa',
  '🎮': 'ui_fun',
  '⚔️': 'ui_duel',
  '🧭': 'ui_maze',
  '🃏': 'ui_memory',
  '❓': 'ui_quiz',
  '⬆️': 'arrow_up',
  '⬇️': 'arrow_down',
  '⬅️': 'arrow_left',
  '➡️': 'arrow_right',

  '🐶': 'dog',
  '🐱': 'cat',
  '🐰': 'rabbit',
  '🐻': 'bear',
  '🐭': 'mouse',
  '🦊': 'fox',
  '🦁': 'lion',
  '🐼': 'panda',
  '🐸': 'frog',
  '🦋': 'butterfly',
  '🐝': 'bee',
  '🐢': 'turtle',
  '🐬': 'dolphin',
  '🦉': 'owl',
  '🦄': 'unicorn',
  '🦖': 'dino',
  '🐘': 'elephant',
  '🦒': 'giraffe',
  '🐟': 'fish',
  '🐦': 'bird',
  '🐴': 'horses',
  '🐎': 'horses',
  '🐧': 'penguin',
  '🐻‍❄️': 'polar_bear',
  '🦌': 'reindeer',
  '🐿️': 'squirrel',
  '🐉': 'dragon',
  '🐺': 'wolf',
  '🐋': 'whale',
  '🐙': 'octopus',

  '🍎': 'apple',
  '🍐': 'pear',
  '🍓': 'strawberry',
  '🍉': 'watermelon',
  '🍌': 'banana',
  '🍇': 'grapes',
  '🥕': 'carrot',
  '🧀': 'cheese',
  '🍯': 'honey',
  '🥛': 'milk',
  '🦴': 'bone',
  '🌰': 'acorn',
  '🍦': 'icecream',
  '🎂': 'cake',
  '🍭': 'lollipop',
  '🧅': 'onion',
  '💧': 'water',

  '🌻': 'sunflower',
  '🌸': 'spring_flower',
  '🍂': 'autumn_leaf',
  '🌈': 'rainbow',
  '☀️': 'sun',
  '🌙': 'moon',
  '❄️': 'snow',
  '🌲': 'pine_tree',
  '🌳': 'oak_tree',
  '🎋': 'bamboo',

  '🚀': 'rocket',
  '🚂': 'train',
  '🚗': 'car',
  '⛵': 'boat',
  '🚒': 'firetruck',
  '🎈': 'balloon',
  '⚽': 'ball',
  '🏀': 'basketball',
  '🎾': 'tennis',
  '📚': 'book',
  '🏠': 'house',
  '🏡': 'house',
  '🏫': 'school',
  '🏰': 'castle',
  '🚉': 'station',
  '💎': 'gem',
  '🪐': 'planet',
  '🐚': 'shell',
  '👑': 'crown',
  '🥚': 'egg',
  '🔥': 'fire',
  '🧙': 'wizard',
  '⛸️': 'skates',
  '🎿': 'skis',
  '🧊': 'igloo',
  '🧣': 'scarf',
  '🛷': 'sled',
  '🎹': 'piano',
  '🎆': 'fireworks',
  '🏖️': 'beach',
  '🪖': 'helmet',
  '⏰': 'clock',
  '👁️': 'eye',
  '👀': 'eye',
  '👃': 'nose',
  '🎨': 'palette',
  '🎲': 'dice',
  '🐾': 'paw',
  '🌍': 'earth',
  '🪵': 'log',
  '🧢': 'cap',
  '🌡️': 'thermometer',
  '🐤': 'chick',
  '🐥': 'chick',
  '☕': 'mug',
  '🍋': 'lemon',
  '🚲': 'bicycle',
  '🐆': 'cheetah',
  '🕷️': 'spider',
  '🐜': 'ant',
  '🦅': 'eagle',
  '🐪': 'camel',
  '🦘': 'kangaroo',
  '🦎': 'lizard',
  '🐓': 'rooster',
  '🦫': 'beaver',
  '🐛': 'caterpillar',
  '🐌': 'snail',
  '🦏': 'rhino',
  '👨‍🚒': 'firefighter',
  '👨‍🍳': 'chef',
  '🥤': 'juice_cup',
  '🧃': 'juice_cup',
  '🔵': 'blue_circle',
  '🔴': 'red_circle',
  '🥁': 'drum',
  '👩‍⚕️': 'doctor',
  '👨‍✈️': 'pilot',
  '🕶️': 'sunglasses',
  '👂': 'ear',
  '🏊': 'swimmer',
  '💡': 'lightbulb',
  '🦔': 'hedgehog',
  '🦀': 'crab',
  '🦷': 'tooth',
  '🐐': 'goat',
  '🐑': 'sheep',
  '🍃': 'leaf',
  '🌺': 'hibiscus',
  '🌊': 'wave',
  '✋': 'hand',
  '🍞': 'bread',
  '🦓': 'zebra',
  '🐯': 'tiger',
  '🐄': 'cow',
  '🦆': 'duck',
  '✈️': 'airplane',
  '☁️': 'cloud',
  '🚣': 'rowboat',
  '🫐': 'blueberry',
  '🚚': 'truck',
  '✏️': 'pencil',
  '✂️': 'scissors',
  '🏅': 'medal',
  '🎁': 'gift',
  '👩': 'mama',
  '👨': 'tata',
  '⛄': 'snowman'
};

const svgImageCache = new Map();

export function getKidsIconSvg(keyOrEmoji) {
  if (!keyOrEmoji) return null;
  const raw = String(keyOrEmoji).trim();
  const mappedKey = EMOJI_TO_ICON_KEY[raw] || raw;
  return KIDS_ICON_SVGS[mappedKey] || SVG_ILLUSTRATIONS[mappedKey] || null;
}

/**
 * Враћа чисту дечју векторску SVG иконицу (или уредни fallback ако је непознат емоџи).
 */
export function renderKidsIcon(keyOrEmoji, className = 'kids-svg-icon') {
  const svg = getKidsIconSvg(keyOrEmoji);
  if (svg) {
    return `<span class="${className}" aria-hidden="true">${svg}</span>`;
  }
  return `<span class="${className} kids-svg-fallback" aria-hidden="true">${keyOrEmoji || ''}</span>`;
}

/**
 * Враћа кеширану HTMLImageElement слику од векторског SVG-а за оштро цртање на Canvas-у (Лавиринти).
 */
export function getKidsIconCanvasImage(keyOrEmoji, onLoad = null) {
  const svg = getKidsIconSvg(keyOrEmoji);
  if (!svg) return null;

  const key = EMOJI_TO_ICON_KEY[String(keyOrEmoji).trim()] || String(keyOrEmoji).trim();
  const cached = svgImageCache.get(key);
  if (cached) {
    if (cached.complete && cached.naturalWidth > 0) return cached;
    if (onLoad) cached.addEventListener('load', onLoad, { once: true });
    return null;
  }

  const img = new Image();
  if (onLoad) img.addEventListener('load', onLoad, { once: true });
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  svgImageCache.set(key, img);
  return img.complete && img.naturalWidth > 0 ? img : null;
}

/**
 * Побољшани приказ слике за речи и реченице: прво отпремљена слика, па svgKey, па чисти векторски SVG за емоџи.
 */
export function renderEnhancedMediaHtml(item) {
  if (!item) return '';
  if (item.imageData) {
    return `<img src="${item.imageData}" alt="${item.word || item.sentence || 'Слика'}" class="picture-card-img" />`;
  }
  if (item.svgKey && SVG_ILLUSTRATIONS[item.svgKey]) {
    return SVG_ILLUSTRATIONS[item.svgKey];
  }
  const svg = getKidsIconSvg(item.icon);
  if (svg) {
    return `<div class="picture-card-svg-wrap" aria-hidden="true">${svg}</div>`;
  }
  return `<span class="picture-card-emoji" aria-hidden="true">${item.icon || '🌟'}</span>`;
}
