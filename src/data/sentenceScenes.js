/**
 * Анимиране илустроване сцене (340×190) за СВАКУ од 62 реченице у игри „Слагање реченица”.
 * Свака сцена директно и недвосмислено приказује радњу, ликове, боје и окружење решења,
 * са нежним дечјим CSS анимацијама (дисање и З-з-з за лава који спава, махање репом,
 * скакање зеца и жабе, окретање точкова, пливање рибица, падање снега, летење ракете...).
 */

const SKY_DAY = `
  <rect width="340" height="190" fill="#D8F0FF"/>
  <circle cx="294" cy="36" r="18" fill="#FFE066" opacity="0.9"/>
  <g class="anim-float" opacity="0.88">
    <ellipse cx="66" cy="36" rx="22" ry="11" fill="#FFFFFF"/>
    <ellipse cx="82" cy="32" rx="16" ry="10" fill="#FFFFFF"/>
    <ellipse cx="222" cy="40" rx="18" ry="9" fill="#FFFFFF"/>
    <ellipse cx="236" cy="37" rx="14" ry="8" fill="#FFFFFF"/>
  </g>
`;

const MEADOW_BG = `
  ${SKY_DAY}
  <path d="M0 132 Q85 112 170 128 T340 124 L340 190 L0 190 Z" fill="#86EFAC"/>
  <path d="M0 144 Q110 130 220 142 T340 138 L340 190 L0 190 Z" fill="#4ADE80"/>
`;

const NIGHT_BG = `
  <rect width="340" height="190" fill="#1E2B58"/>
  <circle cx="48" cy="38" r="2.5" fill="#FEF08A" class="anim-twinkle"/>
  <circle cx="96" cy="24" r="2" fill="#FFFFFF" class="anim-twinkle-delay"/>
  <circle cx="254" cy="30" r="2.5" fill="#FEF08A" class="anim-twinkle"/>
  <circle cx="298" cy="54" r="2" fill="#FFFFFF" class="anim-twinkle-delay"/>
  <circle cx="142" cy="46" r="2" fill="#FEF08A" class="anim-twinkle"/>
  <circle cx="212" cy="22" r="2" fill="#FFFFFF" class="anim-twinkle-delay"/>
`;

const WATER_BG = `
  <rect width="340" height="190" fill="#BAE6FD"/>
  <path d="M0 72 Q42 62 85 72 T170 72 T255 72 T340 72 L340 190 L0 190 Z" fill="#38BDF8"/>
  <path d="M0 116 Q42 106 85 116 T170 116 T255 116 T340 116 L340 190 L0 190 Z" fill="#0284C7"/>
`;

const SNOW_BG = `
  <rect width="340" height="190" fill="#DCEEFF"/>
  <ellipse cx="74" cy="32" rx="34" ry="15" fill="#FFFFFF" opacity="0.92"/>
  <ellipse cx="100" cy="28" rx="22" ry="12" fill="#FFFFFF" opacity="0.92"/>
  <ellipse cx="252" cy="34" rx="36" ry="15" fill="#FFFFFF" opacity="0.92"/>
  <path d="M0 144 Q90 126 175 140 T340 136 L340 190 L0 190 Z" fill="#FFFFFF"/>
  <path d="M0 156 Q120 144 240 156 T340 152 L340 190 L0 190 Z" fill="#EEF6FF"/>
`;

const ROOM_BG = `
  <rect width="340" height="190" fill="#FFF7E6"/>
  <rect x="0" y="138" width="340" height="52" fill="#FDE68A"/>
  <line x1="0" y1="138" x2="340" y2="138" stroke="#F59E0B" stroke-width="3"/>
  <rect x="242" y="22" width="70" height="62" rx="8" fill="#BAE6FD" stroke="#D97706" stroke-width="4"/>
  <line x1="277" y1="22" x2="277" y2="84" stroke="#D97706" stroke-width="3"/>
  <line x1="242" y1="53" x2="312" y2="53" stroke="#D97706" stroke-width="3"/>
`;

const FALLING_SNOW = `
  <g fill="#FFFFFF" stroke="#93C5FD" stroke-width="1">
    <circle cx="48" cy="20" r="5" class="anim-snow-1"/>
    <circle cx="118" cy="10" r="4" class="anim-snow-2"/>
    <circle cx="176" cy="26" r="5.5" class="anim-snow-3"/>
    <circle cx="238" cy="14" r="4.5" class="anim-snow-1"/>
    <circle cx="294" cy="24" r="5" class="anim-snow-2"/>
    <circle cx="84" cy="40" r="4" class="anim-snow-3"/>
    <circle cx="206" cy="36" r="4.5" class="anim-snow-2"/>
  </g>
`;

function wrapScene(inner) {
  return `<svg class="sentence-scene-svg" viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${inner}</svg>`;
}

export const SENTENCE_ANIMATED_SCENES = {
  // =========================================================================
  // НИВО 1 (21 реченица од 3 речи)
  // =========================================================================

  // 1. МАЧКА ПИЈЕ ВОДУ.
  's1-1': wrapScene(`
    ${ROOM_BG}
    <!-- Чинија са водом -->
    <ellipse cx="222" cy="152" rx="42" ry="12" fill="#38BDF8" stroke="#0284C7" stroke-width="3"/>
    <path d="M180 152 L190 172 L254 172 L264 152 Z" fill="#FB7185" stroke="#BE123C" stroke-width="3.5" stroke-linejoin="round"/>
    <g class="anim-bubble-1">
      <circle cx="212" cy="136" r="4" fill="#38BDF8"/>
      <circle cx="228" cy="130" r="3" fill="#7DD3FC"/>
    </g>
    <!-- Мачка се сагиње и пије воду -->
    <g class="anim-drink">
      <ellipse cx="122" cy="134" rx="42" ry="26" fill="#FDBA74" stroke="#C2410C" stroke-width="4"/>
      <path d="M84 128 Q58 96 74 82" fill="none" stroke="#FDBA74" stroke-width="11" stroke-linecap="round"/>
      <path d="M84 128 Q58 96 74 82" fill="none" stroke="#C2410C" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="166" cy="116" r="24" fill="#FDBA74" stroke="#C2410C" stroke-width="4"/>
      <polygon points="150,98 156,78 168,94" fill="#FDBA74" stroke="#C2410C" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="170,94 184,78 188,100" fill="#FDBA74" stroke="#C2410C" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="174" cy="112" r="3.5" fill="#1E293B"/>
      <ellipse cx="192" cy="128" rx="6" ry="9" fill="#F43F5E" class="anim-hop-fast"/>
      <line x1="184" y1="118" x2="202" y2="114" stroke="#9A3412" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="184" y1="123" x2="202" y2="124" stroke="#9A3412" stroke-width="2.5" stroke-linecap="round"/>
    </g>
  `),

  // 2. ПАС ЈУРИ ЛОПТУ.
  's1-2': wrapScene(`
    ${MEADOW_BG}
    <!-- Линије брзине -->
    <g stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" opacity="0.85">
      <line x1="36" y1="126" x2="64" y2="126"/>
      <line x1="26" y1="138" x2="58" y2="138"/>
    </g>
    <!-- Пас трчи -->
    <g class="anim-run">
      <ellipse cx="116" cy="128" rx="36" ry="22" fill="#D97706" stroke="#78350F" stroke-width="4"/>
      <path d="M84 120 Q68 104 76 96" fill="none" stroke="#B45309" stroke-width="8" stroke-linecap="round"/>
      <path d="M96 146 L84 166 M112 146 L120 166 M136 146 L152 164" stroke="#78350F" stroke-width="7" stroke-linecap="round"/>
      <circle cx="154" cy="106" r="22" fill="#F59E0B" stroke="#78350F" stroke-width="4"/>
      <ellipse cx="142" cy="106" rx="8" ry="15" transform="rotate(24 142 106)" fill="#92400E" stroke="#78350F" stroke-width="3"/>
      <circle cx="163" cy="101" r="3.8" fill="#1E293B"/>
      <circle cx="176" cy="108" r="4.5" fill="#1E293B"/>
      <path d="M164 116 Q170 122 175 116" fill="none" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>
    </g>
    <!-- Лопта одскаче напред -->
    <g class="anim-kick">
      <circle cx="256" cy="134" r="22" fill="#FFFFFF" stroke="#1E293B" stroke-width="4"/>
      <polygon points="256,120 266,128 262,140 250,140 246,128" fill="#1E293B"/>
      <circle cx="256" cy="134" r="22" fill="none" stroke="#1E293B" stroke-width="4"/>
    </g>
  `),

  // 3. СУНЦЕ ЛЕПО СИЈА.
  's1-3': wrapScene(`
    <rect width="340" height="190" fill="#BAE6FD"/>
    <path d="M0 144 Q90 120 170 138 T340 132 L340 190 L0 190 Z" fill="#4ADE80"/>
    <!-- Велики зраци сунца који се полако окрећу -->
    <g class="anim-spin-slow" style="transform-origin: 170px 84px;">
      <g stroke="#F59E0B" stroke-width="8" stroke-linecap="round">
        <line x1="170" y1="16" x2="170" y2="32"/>
        <line x1="170" y1="136" x2="170" y2="152"/>
        <line x1="102" y1="84" x2="118" y2="84"/>
        <line x1="222" y1="84" x2="238" y2="84"/>
        <line x1="122" y1="36" x2="134" y2="48"/>
        <line x1="206" y1="120" x2="218" y2="132"/>
        <line x1="218" y1="36" x2="206" y2="48"/>
        <line x1="134" y1="120" x2="122" y2="132"/>
      </g>
    </g>
    <circle cx="170" cy="84" r="42" fill="#FDE047" stroke="#F59E0B" stroke-width="5"/>
    <circle cx="156" cy="78" r="4.5" fill="#1E293B"/>
    <circle cx="184" cy="78" r="4.5" fill="#1E293B"/>
    <circle cx="146" cy="88" r="5" fill="#FB7185" opacity="0.5"/>
    <circle cx="194" cy="88" r="5" fill="#FB7185" opacity="0.5"/>
    <path d="M156 94 Q170 108 184 94" fill="none" stroke="#B45309" stroke-width="4.5" stroke-linecap="round"/>
  `),

  // 4. ПТИЦА ПЕВА ПЕСМУ.
  's1-4': wrapScene(`
    ${SKY_DAY}
    <!-- Грана -->
    <path d="M20 152 Q120 132 230 144" fill="none" stroke="#92400E" stroke-width="12" stroke-linecap="round"/>
    <ellipse cx="72" cy="128" rx="18" ry="9" transform="rotate(-24 72 128)" fill="#22C55E" stroke="#15803D" stroke-width="3"/>
    <ellipse cx="212" cy="134" rx="16" ry="8" transform="rotate(18 212 134)" fill="#22C55E" stroke="#15803D" stroke-width="3"/>
    <!-- Птица -->
    <g class="anim-float">
      <ellipse cx="136" cy="112" rx="34" ry="26" fill="#38BDF8" stroke="#0284C7" stroke-width="4"/>
      <ellipse cx="128" cy="116" rx="18" ry="11" fill="#0EA5E9" class="anim-flap"/>
      <circle cx="164" cy="88" r="20" fill="#38BDF8" stroke="#0284C7" stroke-width="4"/>
      <circle cx="170" cy="84" r="3.8" fill="#1E293B"/>
      <polygon points="182,84 202,90 182,96" fill="#F97316" stroke="#C2410C" stroke-width="3" stroke-linejoin="round"/>
      <line x1="128" y1="136" x2="126" y2="148" stroke="#EA580C" stroke-width="4" stroke-linecap="round"/>
      <line x1="146" y1="136" x2="148" y2="148" stroke="#EA580C" stroke-width="4" stroke-linecap="round"/>
    </g>
    <!-- Музичке ноте које лебде из кљуна -->
    <text x="214" y="82" font-size="30" font-weight="900" fill="#EC4899" class="anim-note-1">♪</text>
    <text x="248" y="62" font-size="34" font-weight="900" fill="#8B5CF6" class="anim-note-2">♫</text>
    <text x="278" y="84" font-size="26" font-weight="900" fill="#F59E0B" class="anim-note-1">♪</text>
  `),

  // 5. ДЕТЕ ЧИТА КЊИГУ.
  's1-5': wrapScene(`
    ${ROOM_BG}
    <!-- Насмејано дете -->
    <circle cx="170" cy="64" r="28" fill="#FDE68A" stroke="#D97706" stroke-width="4"/>
    <path d="M142 58 C144 32 196 32 198 58 C186 48 154 48 142 58 Z" fill="#78350F"/>
    <circle cx="160" cy="64" r="3.5" fill="#1E293B"/>
    <circle cx="180" cy="64" r="3.5" fill="#1E293B"/>
    <path d="M162 76 Q170 82 178 76" fill="none" stroke="#92400E" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="136" y="92" width="68" height="46" rx="18" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4"/>
    <!-- Велика отворена књига -->
    <g class="anim-float">
      <path d="M112 110 Q140 100 170 112 Q200 100 228 110 L224 166 Q198 156 170 168 Q142 156 116 166 Z" fill="#FFFFFF" stroke="#0284C7" stroke-width="4.5" stroke-linejoin="round"/>
      <line x1="170" y1="112" x2="170" y2="168" stroke="#0284C7" stroke-width="3.5"/>
      <g stroke="#94A3B8" stroke-width="3" stroke-linecap="round">
        <line x1="126" y1="126" x2="158" y2="126"/>
        <line x1="126" y1="138" x2="156" y2="138"/>
        <line x1="126" y1="150" x2="152" y2="150"/>
        <line x1="182" y1="126" x2="214" y2="126"/>
        <line x1="182" y1="138" x2="212" y2="138"/>
        <line x1="182" y1="150" x2="206" y2="150"/>
      </g>
    </g>
    <text x="84" y="88" font-size="22" fill="#F59E0B" class="anim-twinkle">✦</text>
    <text x="242" y="96" font-size="22" fill="#EC4899" class="anim-twinkle-delay">✦</text>
  `),

  // 6. РИБА ПЛИВА БРЗО.
  's1-6': wrapScene(`
    ${WATER_BG}
    <g stroke="#E0F2FE" stroke-width="4" stroke-linecap="round" opacity="0.85">
      <line x1="42" y1="108" x2="96" y2="108"/>
      <line x1="56" y1="122" x2="104" y2="122"/>
      <line x1="48" y1="136" x2="92" y2="136"/>
    </g>
    <g class="anim-swim">
      <polygon points="154,122 120,96 124,148" fill="#FB923C" stroke="#C2410C" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="198" cy="122" rx="48" ry="28" fill="#F97316" stroke="#C2410C" stroke-width="4.5"/>
      <path d="M184 96 Q198 76 212 96" fill="#FACC15" stroke="#C2410C" stroke-width="3.5"/>
      <circle cx="222" cy="114" r="6" fill="#FFFFFF"/><circle cx="224" cy="114" r="3" fill="#1E293B"/>
      <path d="M226 130 Q234 134 240 128" fill="none" stroke="#9A3412" stroke-width="3" stroke-linecap="round"/>
    </g>
    <circle cx="268" cy="108" r="6" fill="#FFFFFF" opacity="0.8" class="anim-bubble-1"/>
    <circle cx="284" cy="86" r="8" fill="#FFFFFF" opacity="0.7" class="anim-bubble-2"/>
    <circle cx="256" cy="78" r="5" fill="#FFFFFF" opacity="0.8" class="anim-bubble-1"/>
  `),

  // 7. ЗЕЦ СКАЧЕ ВИСОКО.
  's1-7': wrapScene(`
    ${MEADOW_BG}
    <path d="M72 154 Q170 40 268 154" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="8 8" opacity="0.85"/>
    <g class="anim-hop">
      <ellipse cx="154" cy="48" rx="9" ry="24" transform="rotate(-14 154 48)" fill="#FFFFFF" stroke="#64748B" stroke-width="4"/>
      <ellipse cx="182" cy="48" rx="9" ry="24" transform="rotate(14 182 48)" fill="#FFFFFF" stroke="#64748B" stroke-width="4"/>
      <ellipse cx="154" cy="48" rx="4" ry="15" transform="rotate(-14 154 48)" fill="#FDA4AF"/>
      <ellipse cx="182" cy="48" rx="4" ry="15" transform="rotate(14 182 48)" fill="#FDA4AF"/>
      <ellipse cx="168" cy="106" rx="28" ry="22" fill="#FFFFFF" stroke="#64748B" stroke-width="4"/>
      <circle cx="136" cy="108" r="9" fill="#FFFFFF" stroke="#64748B" stroke-width="3.5"/>
      <circle cx="170" cy="78" r="22" fill="#FFFFFF" stroke="#64748B" stroke-width="4"/>
      <circle cx="162" cy="74" r="3.5" fill="#1E293B"/><circle cx="178" cy="74" r="3.5" fill="#1E293B"/>
      <circle cx="170" cy="82" r="4" fill="#FB7185"/>
    </g>
  `),

  // 8. СНЕГ ПАДА ТИХО.
  's1-8': wrapScene(`
    ${SNOW_BG}
    <polygon points="74,150 96,94 118,150" fill="#16A34A" stroke="#15803D" stroke-width="3.5"/>
    <polygon points="232,148 258,86 284,148" fill="#16A34A" stroke="#15803D" stroke-width="3.5"/>
    <polygon points="84,118 96,94 108,118" fill="#FFFFFF"/>
    <polygon points="244,112 258,86 272,112" fill="#FFFFFF"/>
    ${FALLING_SNOW}
    <g stroke="#60A5FA" stroke-width="3" stroke-linecap="round" class="anim-snow-2">
      <line x1="170" y1="54" x2="170" y2="86"/>
      <line x1="154" y1="70" x2="186" y2="70"/>
      <line x1="159" y1="59" x2="181" y2="81"/>
      <line x1="181" y1="59" x2="159" y2="81"/>
    </g>
  `),

  // 9. МЕДА ВОЛИ МЕД.
  's1-9': wrapScene(`
    ${MEADOW_BG}
    <!-- Меда грли теглу меда -->
    <circle cx="114" cy="54" r="14" fill="#92400E" stroke="#451A03" stroke-width="4"/>
    <circle cx="164" cy="54" r="14" fill="#92400E" stroke="#451A03" stroke-width="4"/>
    <ellipse cx="140" cy="134" rx="42" ry="38" fill="#B45309" stroke="#451A03" stroke-width="4"/>
    <circle cx="140" cy="80" r="32" fill="#B45309" stroke="#451A03" stroke-width="4"/>
    <ellipse cx="140" cy="88" rx="14" ry="10" fill="#FDE68A"/>
    <circle cx="128" cy="74" r="4" fill="#1E293B"/><circle cx="152" cy="74" r="4" fill="#1E293B"/>
    <ellipse cx="140" cy="84" rx="6" ry="4" fill="#451A03"/>
    <!-- Велика тегла меда -->
    <g class="anim-float">
      <rect x="196" y="88" width="64" height="68" rx="18" fill="#FACC15" stroke="#B45309" stroke-width="4.5"/>
      <rect x="204" y="76" width="48" height="14" rx="6" fill="#EF4444" stroke="#991B1B" stroke-width="3.5"/>
      <path d="M200 94 Q212 114 222 98 Q232 116 244 98 Q252 108 258 94" fill="#F59E0B"/>
      <text x="228" y="132" text-anchor="middle" font-size="18" font-weight="900" fill="#78350F">МЕД</text>
    </g>
    <!-- Срце између меде и меда -->
    <path d="M182 54 C182 44 168 44 168 54 C168 64 182 74 182 74 C182 74 196 64 196 54 C196 44 182 44 182 54 Z" fill="#F43F5E" class="anim-twinkle"/>
  `),

  // 10. БАЛОН ЛЕТИ ВИСОКО.
  's1-10': wrapScene(`
    ${SKY_DAY}
    <path d="M0 166 Q120 152 240 164 T340 160 L340 190 L0 190 Z" fill="#4ADE80"/>
    <g class="anim-float-high">
      <path d="M170 120 Q162 140 174 156" fill="none" stroke="#64748B" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="170" cy="72" rx="34" ry="42" fill="#EF4444" stroke="#B91C1C" stroke-width="4.5"/>
      <ellipse cx="156" cy="56" rx="8" ry="14" transform="rotate(-18 156 56)" fill="#FCA5A5" opacity="0.65"/>
      <polygon points="164,114 176,114 170,122" fill="#EF4444"/>
    </g>
    <path d="M116 112 L116 86 M110 94 L116 86 L122 94" fill="none" stroke="#0284C7" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" class="anim-float"/>
    <path d="M224 106 L224 80 M218 88 L224 80 L230 88" fill="none" stroke="#0284C7" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" class="anim-float"/>
  `),

  // 11. РАКЕТА ЛЕТИ ДАЛЕКО.
  's1-11': wrapScene(`
    ${NIGHT_BG}
    <circle cx="282" cy="48" r="22" fill="#FDE047" opacity="0.9"/>
    <g class="anim-float-high">
      <g transform="rotate(38 164 98)">
        <polygon points="150,132 178,132 164,174" fill="#F97316" class="anim-twinkle"/>
        <polygon points="156,132 172,132 164,158" fill="#FDE047"/>
        <path d="M164 36 C188 58 190 96 184 132 L144 132 C138 96 140 58 164 36 Z" fill="#F8FAFC" stroke="#475569" stroke-width="4"/>
        <path d="M164 36 C176 48 182 60 184 72 L144 72 C146 60 152 48 164 36 Z" fill="#EF4444"/>
        <polygon points="144,104 124,132 144,128" fill="#EF4444" stroke="#B91C1C" stroke-width="3"/>
        <polygon points="184,104 204,132 184,128" fill="#EF4444" stroke="#B91C1C" stroke-width="3"/>
        <circle cx="164" cy="94" r="13" fill="#38BDF8" stroke="#0284C7" stroke-width="4"/>
      </g>
    </g>
  `),

  // 12. МАМА ВОЛИ ДЕЦУ.
  's1-12': wrapScene(`
    ${ROOM_BG}
    <!-- Мама у средини -->
    <circle cx="170" cy="64" r="24" fill="#FDE68A" stroke="#D97706" stroke-width="4"/>
    <path d="M142 66 C140 32 200 32 198 66 C202 84 192 94 186 92 C190 60 150 60 154 92 C148 94 138 84 142 66 Z" fill="#92400E"/>
    <circle cx="162" cy="64" r="3.2" fill="#1E293B"/><circle cx="178" cy="64" r="3.2" fill="#1E293B"/>
    <path d="M162 74 Q170 81 178 74" fill="none" stroke="#BE123C" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M144 92 L196 92 L206 164 L134 164 Z" fill="#F472B6" stroke="#DB2777" stroke-width="4" stroke-linejoin="round"/>
    <!-- Дечак лево и девојчица десно -->
    <circle cx="96" cy="96" r="18" fill="#FDE68A" stroke="#D97706" stroke-width="3.5"/>
    <rect x="78" y="116" width="36" height="48" rx="12" fill="#38BDF8" stroke="#0284C7" stroke-width="3.5"/>
    <circle cx="90" cy="95" r="2.8" fill="#1E293B"/><circle cx="102" cy="95" r="2.8" fill="#1E293B"/>
    <path d="M90 104 Q96 109 102 104" fill="none" stroke="#92400E" stroke-width="2.5" stroke-linecap="round"/>

    <circle cx="244" cy="96" r="18" fill="#FDE68A" stroke="#D97706" stroke-width="3.5"/>
    <path d="M226 116 L262 116 L268 164 L220 164 Z" fill="#A855F7" stroke="#7E22CE" stroke-width="3.5"/>
    <circle cx="238" cy="95" r="2.8" fill="#1E293B"/><circle cx="250" cy="95" r="2.8" fill="#1E293B"/>
    <path d="M238 104 Q244 109 250 104" fill="none" stroke="#92400E" stroke-width="2.5" stroke-linecap="round"/>

    <!-- Велика плутајућа срца -->
    <g class="anim-float">
      <path d="M126 56 C126 46 112 46 112 56 C112 66 126 76 126 76 C126 76 140 66 140 56 C140 46 126 46 126 56 Z" fill="#F43F5E"/>
      <path d="M216 56 C216 46 202 46 202 56 C202 66 216 76 216 76 C216 76 230 66 230 56 C230 46 216 46 216 56 Z" fill="#F43F5E"/>
    </g>
  `),

  // 13. ТАТА ЧИТА ПРИЧУ.
  's1-13': wrapScene(`
    ${ROOM_BG}
    <!-- Тата са наочарима и књигом -->
    <circle cx="116" cy="64" r="24" fill="#FDE68A" stroke="#D97706" stroke-width="4"/>
    <path d="M92 56 C94 34 138 34 140 56 Z" fill="#475569"/>
    <circle cx="107" cy="64" r="6" fill="none" stroke="#1E293B" stroke-width="3"/>
    <circle cx="125" cy="64" r="6" fill="none" stroke="#1E293B" stroke-width="3"/>
    <path d="M108 77 Q116 83 124 77" fill="none" stroke="#92400E" stroke-width="3" stroke-linecap="round"/>
    <rect x="86" y="90" width="60" height="72" rx="16" fill="#22C55E" stroke="#15803D" stroke-width="4"/>
    <!-- Отворена књига -->
    <path d="M126 112 L170 122 L214 112 L210 156 L170 166 L130 156 Z" fill="#FFFFFF" stroke="#0284C7" stroke-width="4" stroke-linejoin="round"/>
    <line x1="170" y1="122" x2="170" y2="166" stroke="#0284C7" stroke-width="3"/>
    <!-- Облачић приче (замак + звезда) -->
    <g class="anim-float">
      <ellipse cx="242" cy="58" rx="46" ry="30" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="3.5"/>
      <rect x="224" y="54" width="36" height="22" fill="#A78BFA" stroke="#6D28D9" stroke-width="2.5"/>
      <polygon points="222,54 232,40 242,54" fill="#F43F5E"/>
      <polygon points="242,54 252,40 262,54" fill="#F43F5E"/>
      <text x="206" y="50" font-size="18" fill="#F59E0B">★</text>
    </g>
  `),

  // 14. СЛОН ИМА СУРЛУ.
  's1-14': wrapScene(`
    ${MEADOW_BG}
    <!-- Велики слатки слон маше дугом сурлом -->
    <ellipse cx="136" cy="122" rx="50" ry="38" fill="#94A3B8" stroke="#475569" stroke-width="4"/>
    <rect x="102" y="148" width="18" height="26" rx="6" fill="#94A3B8" stroke="#475569" stroke-width="3.5"/>
    <rect x="150" y="148" width="18" height="26" rx="6" fill="#94A3B8" stroke="#475569" stroke-width="3.5"/>
    <ellipse cx="164" cy="96" rx="22" ry="30" fill="#CBD5E1" stroke="#475569" stroke-width="4"/>
    <circle cx="192" cy="94" r="30" fill="#94A3B8" stroke="#475569" stroke-width="4"/>
    <circle cx="204" cy="86" r="4.5" fill="#1E293B"/>
    <!-- Покретна дуга сурла -->
    <path d="M216 100 C248 106 258 134 274 120 C282 112 276 100 268 106" fill="none" stroke="#94A3B8" stroke-width="18" stroke-linecap="round" class="anim-sway"/>
    <path d="M216 100 C248 106 258 134 274 120" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round" class="anim-sway"/>
    <!-- Капљице воде из сурле -->
    <g class="anim-bubble-1" fill="#38BDF8">
      <circle cx="282" cy="88" r="5"/>
      <circle cx="296" cy="76" r="4"/>
      <circle cx="272" cy="74" r="4"/>
    </g>
  `),

  // 15. МИШ ЈЕДЕ СИР.
  's1-15': wrapScene(`
    ${ROOM_BG}
    <!-- Жути сир са рупама -->
    <polygon points="186,158 278,158 264,102 186,128" fill="#FDE047" stroke="#CA8A04" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="216" cy="142" r="7" fill="#F59E0B"/>
    <circle cx="246" cy="134" r="9" fill="#F59E0B"/>
    <circle cx="256" cy="150" r="5" fill="#F59E0B"/>
    <!-- Миш грицка сир -->
    <g class="anim-drink">
      <path d="M90 144 Q62 130 68 112" fill="none" stroke="#F472B6" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="128" cy="138" rx="38" ry="24" fill="#CBD5E1" stroke="#475569" stroke-width="4"/>
      <circle cx="152" cy="108" r="16" fill="#CBD5E1" stroke="#475569" stroke-width="3.5"/>
      <circle cx="152" cy="108" r="9" fill="#FDA4AF"/>
      <circle cx="166" cy="130" r="4" fill="#1E293B"/>
      <circle cx="182" cy="138" r="5" fill="#FB7185"/>
    </g>
  `),

  // 16. САТ КУЦА ГЛАСНО.
  's1-16': wrapScene(`
    ${ROOM_BG}
    <!-- Звучни таласи -->
    <g stroke="#EF4444" stroke-width="4" fill="none" stroke-linecap="round" class="anim-twinkle">
      <path d="M88 62 Q70 94 88 126"/>
      <path d="M68 50 Q46 94 68 138"/>
      <path d="M252 62 Q270 94 252 126"/>
      <path d="M272 50 Q294 94 272 138"/>
    </g>
    <!-- Будилник који звецка -->
    <g class="anim-ring" style="transform-origin: 170px 96px;">
      <circle cx="132" cy="48" r="18" fill="#FACC15" stroke="#B45309" stroke-width="4"/>
      <circle cx="208" cy="48" r="18" fill="#FACC15" stroke="#B45309" stroke-width="4"/>
      <circle cx="170" cy="100" r="50" fill="#EF4444" stroke="#991B1B" stroke-width="5"/>
      <circle cx="170" cy="100" r="38" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="3"/>
      <line x1="170" y1="100" x2="170" y2="74" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
      <line x1="170" y1="100" x2="192" y2="108" stroke="#EF4444" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="170" cy="100" r="5" fill="#1E293B"/>
    </g>
    <text x="170" y="176" text-anchor="middle" font-size="16" font-weight="800" fill="#B91C1C">ТИК — ТАК!</text>
  `),

  // 17. ЗВЕЗДА СИЈА НОЋУ.
  's1-17': wrapScene(`
    ${NIGHT_BG}
    <path d="M62 42 C46 48 44 74 62 82 C48 84 34 72 34 58 C34 44 48 36 62 42 Z" fill="#FDE047"/>
    <path d="M0 156 Q100 134 190 150 T340 146 L340 190 L0 190 Z" fill="#0F172A"/>
    <!-- Велика сјајна звезда -->
    <g class="anim-twinkle" style="transform-origin: 184px 86px;">
      <circle cx="184" cy="86" r="52" fill="#FDE047" opacity="0.22"/>
      <polygon points="184,32 199,68 238,71 208,96 218,134 184,113 150,134 160,96 130,71 169,68" fill="#FDE047" stroke="#F59E0B" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="174" cy="84" r="3.5" fill="#1E293B"/><circle cx="194" cy="84" r="3.5" fill="#1E293B"/>
      <path d="M176 96 Q184 103 192 96" fill="none" stroke="#B45309" stroke-width="3.5" stroke-linecap="round"/>
    </g>
  `),

  // 18. ЦВЕЋЕ ЛЕПО МИРИШЕ.
  's1-18': wrapScene(`
    ${MEADOW_BG}
    <!-- Мирисни таласи који се дижу -->
    <g fill="none" stroke="#EC4899" stroke-width="3.5" stroke-linecap="round" class="anim-steam">
      <path d="M104 72 Q94 56 106 42 Q116 28 104 18"/>
      <path d="M170 64 Q160 48 172 34 Q182 20 170 12"/>
      <path d="M236 72 Q226 56 238 42 Q248 28 236 18"/>
    </g>
    <!-- Три весела цвета који се њишу -->
    <g class="anim-sway" style="transform-origin: 170px 168px;">
      <line x1="104" y1="168" x2="104" y2="108" stroke="#15803D" stroke-width="6" stroke-linecap="round"/>
      <line x1="170" y1="168" x2="170" y2="96" stroke="#15803D" stroke-width="7" stroke-linecap="round"/>
      <line x1="236" y1="168" x2="236" y2="108" stroke="#15803D" stroke-width="6" stroke-linecap="round"/>
      <circle cx="104" cy="98" r="20" fill="#FB7185" stroke="#E11D48" stroke-width="4"/><circle cx="104" cy="98" r="8" fill="#FDE047"/>
      <circle cx="170" cy="88" r="24" fill="#A855F7" stroke="#7E22CE" stroke-width="4"/><circle cx="170" cy="88" r="10" fill="#FDE047"/>
      <circle cx="236" cy="98" r="20" fill="#38BDF8" stroke="#0284C7" stroke-width="4"/><circle cx="236" cy="98" r="8" fill="#FDE047"/>
    </g>
  `),

  // 19. ВОЗ ИДЕ БРЗО.
  's1-19': wrapScene(`
    ${MEADOW_BG}
    <line x1="0" y1="166" x2="340" y2="166" stroke="#475569" stroke-width="6"/>
    <!-- Дим из локомотиве -->
    <g fill="#FFFFFF" opacity="0.9" class="anim-steam">
      <circle cx="232" cy="54" r="12"/>
      <circle cx="206" cy="40" r="15"/>
      <circle cx="176" cy="30" r="12"/>
    </g>
    <!-- Воз са точковима -->
    <g class="anim-run">
      <rect x="44" y="102" width="74" height="46" rx="8" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4"/>
      <rect x="56" y="112" width="20" height="16" rx="4" fill="#E0F2FE"/>
      <rect x="86" y="112" width="20" height="16" rx="4" fill="#E0F2FE"/>
      <line x1="118" y1="136" x2="132" y2="136" stroke="#1E293B" stroke-width="5"/>
      <rect x="132" y="88" width="128" height="60" rx="10" fill="#EF4444" stroke="#B91C1C" stroke-width="4"/>
      <rect x="142" y="68" width="46" height="24" rx="6" fill="#EF4444" stroke="#B91C1C" stroke-width="4"/>
      <rect x="150" y="76" width="28" height="18" rx="4" fill="#BAE6FD"/>
      <rect x="224" y="64" width="18" height="26" rx="4" fill="#334155"/>
      <circle cx="68" cy="154" r="13" fill="#1E293B" stroke="#FACC15" stroke-width="4"/>
      <circle cx="100" cy="154" r="13" fill="#1E293B" stroke="#FACC15" stroke-width="4"/>
      <circle cx="158" cy="154" r="14" fill="#1E293B" stroke="#FACC15" stroke-width="4"/>
      <circle cx="200" cy="154" r="14" fill="#1E293B" stroke="#FACC15" stroke-width="4"/>
      <circle cx="242" cy="154" r="14" fill="#1E293B" stroke="#FACC15" stroke-width="4"/>
    </g>
  `),

  // 20. ЖАБА СКАЧЕ ВЕСЕЛО.
  's1-20': wrapScene(`
    ${WATER_BG}
    <ellipse cx="90" cy="152" rx="46" ry="15" fill="#22C55E" stroke="#15803D" stroke-width="4"/>
    <ellipse cx="250" cy="152" rx="46" ry="15" fill="#22C55E" stroke="#15803D" stroke-width="4"/>
    <path d="M98 140 Q170 50 242 140" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-dasharray="7 7" opacity="0.8"/>
    <g class="anim-hop">
      <ellipse cx="170" cy="112" rx="34" ry="24" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>
      <circle cx="152" cy="88" r="12" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>
      <circle cx="188" cy="88" r="12" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>
      <circle cx="152" cy="88" r="6" fill="#FFFFFF"/><circle cx="152" cy="88" r="3" fill="#1E293B"/>
      <circle cx="188" cy="88" r="6" fill="#FFFFFF"/><circle cx="188" cy="88" r="3" fill="#1E293B"/>
      <path d="M152 114 Q170 128 188 114" fill="none" stroke="#14532D" stroke-width="4" stroke-linecap="round"/>
    </g>
  `),

  // 21. ЛАВ СПАВА МИРНО.  (★ Специјално анимирана сцена на захтев корисника!)
  's1-21': wrapScene(`
    ${MEADOW_BG}
    <!-- Мека сенка на трави -->
    <ellipse cx="164" cy="160" rx="92" ry="16" fill="#22C55E" opacity="0.55"/>
    <!-- Лав који мирно спава и лагано дише -->
    <g class="anim-breathe" style="transform-origin: 164px 144px;">
      <!-- Реп -->
      <path d="M236 138 Q266 134 268 116" fill="none" stroke="#D97706" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="272" cy="112" rx="10" ry="7" fill="#92400E"/>
      <!-- Склупчано тело -->
      <ellipse cx="178" cy="136" rx="64" ry="30" fill="#FBBF24" stroke="#B45309" stroke-width="4"/>
      <!-- Предње шапе на којима одмара главу -->
      <ellipse cx="102" cy="154" rx="22" ry="11" fill="#F59E0B" stroke="#B45309" stroke-width="3.5"/>
      <!-- Велика мекана грива -->
      <circle cx="116" cy="116" r="38" fill="#D97706" stroke="#92400E" stroke-width="4"/>
      <!-- Глава лава -->
      <circle cx="116" cy="118" r="28" fill="#FDE047" stroke="#B45309" stroke-width="3.5"/>
      <circle cx="94" cy="96" r="9" fill="#F59E0B" stroke="#92400E" stroke-width="3"/>
      <circle cx="138" cy="96" r="9" fill="#F59E0B" stroke="#92400E" stroke-width="3"/>
      <!-- Затворене очи (мирно спава!) -->
      <path d="M100 116 Q106 123 112 116" fill="none" stroke="#451A03" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M120 116 Q126 123 132 116" fill="none" stroke="#451A03" stroke-width="3.5" stroke-linecap="round"/>
      <polygon points="111,124 121,124 116,130" fill="#92400E"/>
      <path d="M108 134 Q116 139 124 134" fill="none" stroke="#92400E" stroke-width="3" stroke-linecap="round"/>
    </g>
    <!-- Плутајућа анимирана слова З - з - з -->
    <text x="148" y="80" font-size="22" font-weight="900" fill="#3B82F6" class="anim-zzz-1">з</text>
    <text x="172" y="58" font-size="28" font-weight="900" fill="#2563EB" class="anim-zzz-2">З</text>
    <text x="200" y="38" font-size="34" font-weight="900" fill="#1D4ED8" class="anim-zzz-3">З</text>
  `),

  // =========================================================================
  // НИВО 2 (21 реченица од 4 речи)
  // =========================================================================

  // 22. ТАТА ВОЗИ ПЛАВИ АУТО.
  's2-1': wrapScene(`
    ${SKY_DAY}
    <rect x="0" y="138" width="340" height="52" fill="#64748B"/>
    <line x1="0" y1="164" x2="340" y2="164" stroke="#FDE047" stroke-width="5" stroke-dasharray="26 18"/>
    <g class="anim-run">
      <!-- Тата за воланом -->
      <circle cx="154" cy="96" r="15" fill="#FDE68A" stroke="#D97706" stroke-width="3"/>
      <circle cx="159" cy="94" r="2.5" fill="#1E293B"/>
      <!-- Плави ауто -->
      <path d="M84 114 L118 76 L216 76 L246 114 L276 120 L276 148 L64 148 L64 120 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4.5" stroke-linejoin="round"/>
      <polygon points="122,84 166,84 166,112 98,112" fill="#E0F2FE" stroke="#1D4ED8" stroke-width="3"/>
      <polygon points="174,84 210,84 234,112 174,112" fill="#E0F2FE" stroke="#1D4ED8" stroke-width="3"/>
      <!-- Тата у прозору -->
      <circle cx="192" cy="99" r="11" fill="#FDE68A" stroke="#B45309" stroke-width="2.5"/>
      <circle cx="196" cy="98" r="2" fill="#1E293B"/>
      <!-- Точкови -->
      <circle cx="114" cy="148" r="20" fill="#1E293B" stroke="#E2E8F0" stroke-width="4"/>
      <circle cx="114" cy="148" r="7" fill="#94A3B8"/>
      <circle cx="226" cy="148" r="20" fill="#1E293B" stroke="#E2E8F0" stroke-width="4"/>
      <circle cx="226" cy="148" r="7" fill="#94A3B8"/>
    </g>
  `),

  // 23. МАМА ПЕЧЕ УКУСАН КОЛАЧ.
  's2-2': wrapScene(`
    ${ROOM_BG}
    <!-- Мама са кецељом -->
    <circle cx="118" cy="64" r="24" fill="#FDE68A" stroke="#D97706" stroke-width="4"/>
    <path d="M92 64 C90 32 146 32 144 64 Z" fill="#92400E"/>
    <circle cx="110" cy="64" r="3" fill="#1E293B"/><circle cx="126" cy="64" r="3" fill="#1E293B"/>
    <path d="M110 74 Q118 81 126 74" fill="none" stroke="#BE123C" stroke-width="3" stroke-linecap="round"/>
    <path d="M90 92 L146 92 L156 164 L80 164 Z" fill="#F472B6" stroke="#DB2777" stroke-width="4"/>
    <rect x="102" y="102" width="32" height="52" rx="6" fill="#FFFFFF"/>
    <!-- Топао укусан колач са паром -->
    <g fill="none" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round" class="anim-steam">
      <path d="M210 74 Q202 58 212 44"/>
      <path d="M236 68 Q228 52 238 38"/>
      <path d="M262 74 Q254 58 264 44"/>
    </g>
    <rect x="190" y="102" width="92" height="52" rx="12" fill="#FDE68A" stroke="#D97706" stroke-width="4"/>
    <path d="M188 106 Q204 122 218 108 Q236 124 252 108 Q268 122 284 106 L284 96 L188 96 Z" fill="#FB7185" stroke="#E11D48" stroke-width="3.5"/>
    <circle cx="212" cy="90" r="8" fill="#EF4444"/><circle cx="236" cy="86" r="8" fill="#EF4444"/><circle cx="260" cy="90" r="8" fill="#EF4444"/>
    <rect x="176" y="154" width="120" height="10" rx="5" fill="#CBD5E1" stroke="#64748B" stroke-width="3"/>
  `),

  // 24. МАЛИ ЗЕЦ ЈЕДЕ ШАРГАРЕПУ.
  's2-3': wrapScene(`
    ${MEADOW_BG}
    <g class="anim-drink">
      <ellipse cx="122" cy="52" rx="9" ry="26" transform="rotate(-10 122 52)" fill="#FFFFFF" stroke="#64748B" stroke-width="4"/>
      <ellipse cx="146" cy="52" rx="9" ry="26" transform="rotate(10 146 52)" fill="#FFFFFF" stroke="#64748B" stroke-width="4"/>
      <ellipse cx="122" cy="52" rx="4" ry="16" transform="rotate(-10 122 52)" fill="#FDA4AF"/>
      <ellipse cx="146" cy="52" rx="4" ry="16" transform="rotate(10 146 52)" fill="#FDA4AF"/>
      <ellipse cx="126" cy="134" rx="34" ry="28" fill="#FFFFFF" stroke="#64748B" stroke-width="4"/>
      <circle cx="136" cy="92" r="26" fill="#FFFFFF" stroke="#64748B" stroke-width="4"/>
      <circle cx="146" cy="88" r="3.8" fill="#1E293B"/>
      <circle cx="158" cy="96" r="4" fill="#FB7185"/>
      <!-- Наранџаста шаргарепа -->
      <polygon points="164,104 244,126 164,132" fill="#F97316" stroke="#C2410C" stroke-width="4" stroke-linejoin="round"/>
      <path d="M242 126 L266 112 M242 126 L268 128 M242 126 L260 142" stroke="#22C55E" stroke-width="5" stroke-linecap="round"/>
    </g>
  `),

  // 25. ЦРВЕНА ЈАБУКА РАСТЕ ВИСОКО.
  's2-4': wrapScene(`
    ${MEADOW_BG}
    <!-- Високо дрво -->
    <rect x="150" y="96" width="36" height="72" rx="8" fill="#92400E" stroke="#451A03" stroke-width="4"/>
    <circle cx="168" cy="70" r="56" fill="#22C55E" stroke="#15803D" stroke-width="4.5"/>
    <circle cx="124" cy="82" r="34" fill="#22C55E"/>
    <circle cx="212" cy="82" r="34" fill="#22C55E"/>
    <!-- Велика црвена јабука високо на врху -->
    <g class="anim-sway" style="transform-origin: 170px 26px;">
      <circle cx="170" cy="46" r="18" fill="#EF4444" stroke="#991B1B" stroke-width="4"/>
      <path d="M170 28 Q174 16 184 22" fill="none" stroke="#451A03" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="182" cy="28" rx="8" ry="4" fill="#86EFAC"/>
    </g>
    <path d="M254 148 L254 52 M244 64 L254 52 L264 64" fill="none" stroke="#0284C7" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="anim-float"/>
  `),

  // 26. ВЕЛИКИ СЛОН ПИЈЕ ВОДУ.
  's2-5': wrapScene(`
    ${MEADOW_BG}
    <!-- Језеро -->
    <ellipse cx="254" cy="156" rx="68" ry="22" fill="#38BDF8" stroke="#0284C7" stroke-width="4"/>
    <g class="anim-bubble-1" fill="#BAE6FD">
      <circle cx="236" cy="134" r="5"/><circle cx="258" cy="126" r="4"/>
    </g>
    <!-- Велики слон пије сурлом из воде -->
    <g class="anim-drink">
      <ellipse cx="116" cy="112" rx="58" ry="44" fill="#94A3B8" stroke="#475569" stroke-width="4.5"/>
      <rect x="78" y="142" width="22" height="32" rx="6" fill="#94A3B8" stroke="#475569" stroke-width="4"/>
      <rect x="134" y="142" width="22" height="32" rx="6" fill="#94A3B8" stroke="#475569" stroke-width="4"/>
      <ellipse cx="152" cy="86" rx="26" ry="34" fill="#CBD5E1" stroke="#475569" stroke-width="4"/>
      <circle cx="176" cy="88" r="32" fill="#94A3B8" stroke="#475569" stroke-width="4"/>
      <circle cx="188" cy="80" r="4.5" fill="#1E293B"/>
      <path d="M202 98 C222 114 226 144 236 154" fill="none" stroke="#94A3B8" stroke-width="18" stroke-linecap="round"/>
      <path d="M202 98 C222 114 226 144 236 154" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
    </g>
  `),

  // 27. МАЛА РИБА ПЛИВА МОРЕМ.
  's2-6': wrapScene(`
    ${WATER_BG}
    <g class="anim-swim">
      <polygon points="146,122 122,106 124,138" fill="#FACC15" stroke="#CA8A04" stroke-width="3.5" stroke-linejoin="round"/>
      <ellipse cx="174" cy="122" rx="30" ry="18" fill="#FDE047" stroke="#CA8A04" stroke-width="4"/>
      <circle cx="188" cy="117" r="4" fill="#1E293B"/>
    </g>
    <circle cx="218" cy="108" r="5" fill="#FFFFFF" class="anim-bubble-1"/>
    <circle cx="230" cy="88" r="7" fill="#FFFFFF" class="anim-bubble-2"/>
    <path d="M0 156 Q40 144 80 156 T160 156 T240 156 T320 156 T360 156" fill="none" stroke="#7DD3FC" stroke-width="5" stroke-linecap="round"/>
  `),

  // 28. ШАРЕНИ БАЛОН ЛЕТИ НЕБОМ.
  's2-7': wrapScene(`
    ${SKY_DAY}
    <g class="anim-float-high">
      <path d="M170 130 Q162 150 176 168" fill="none" stroke="#64748B" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="170" cy="78" rx="40" ry="48" fill="#EF4444" stroke="#1E293B" stroke-width="4"/>
      <path d="M132 68 L208 68 L208 86 L132 86 Z" fill="#FACC15"/>
      <path d="M136 86 L204 86 L196 104 L144 104 Z" fill="#3B82F6"/>
      <path d="M144 50 L196 50 L206 68 L134 68 Z" fill="#22C55E"/>
      <ellipse cx="170" cy="78" rx="40" ry="48" fill="none" stroke="#334155" stroke-width="4.5"/>
    </g>
  `),

  // 29. ЖУТО СУНЦЕ ГРЕЈЕ ЗЕМЉУ.
  's2-8': wrapScene(`
    <rect width="340" height="190" fill="#1E3A8A"/>
    <!-- Жуто сунце лево -->
    <g class="anim-spin-slow" style="transform-origin: 86px 94px;">
      <g stroke="#FACC15" stroke-width="7" stroke-linecap="round">
        <line x1="86" y1="34" x2="86" y2="50"/><line x1="86" y1="138" x2="86" y2="154"/>
        <line x1="26" y1="94" x2="42" y2="94"/><line x1="130" y1="94" x2="146" y2="94"/>
        <line x1="44" y1="52" x2="56" y2="64"/><line x1="116" y1="124" x2="128" y2="136"/>
        <line x1="128" y1="52" x2="116" y2="64"/><line x1="56" y1="124" x2="44" y2="136"/>
      </g>
    </g>
    <circle cx="86" cy="94" r="34" fill="#FDE047" stroke="#F59E0B" stroke-width="4.5"/>
    <!-- Топли зраци ка Земљи -->
    <g stroke="#FDE047" stroke-width="4" stroke-dasharray="8 6" stroke-linecap="round" class="anim-twinkle">
      <line x1="134" y1="74" x2="196" y2="74"/>
      <line x1="138" y1="94" x2="192" y2="94"/>
      <line x1="134" y1="114" x2="196" y2="114"/>
    </g>
    <!-- Планета Земља десно -->
    <g class="anim-float">
      <circle cx="250" cy="94" r="46" fill="#38BDF8" stroke="#0284C7" stroke-width="4.5"/>
      <path d="M224 72 C238 62 254 68 256 84 C258 98 240 106 228 100 Z" fill="#22C55E"/>
      <path d="M262 94 C276 90 288 104 282 118 C274 128 256 124 256 110 Z" fill="#22C55E"/>
    </g>
  `),

  // 30. ДЕЧАК ШУТИРА ШАРЕНУ ЛОПТУ.
  's2-9': wrapScene(`
    ${MEADOW_BG}
    <!-- Дечак замахује ногом -->
    <circle cx="106" cy="64" r="20" fill="#FDE68A" stroke="#D97706" stroke-width="4"/>
    <path d="M86 58 C88 38 124 38 126 58 Z" fill="#78350F"/>
    <circle cx="112" cy="62" r="3" fill="#1E293B"/>
    <rect x="88" y="86" width="36" height="44" rx="10" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4"/>
    <line x1="98" y1="130" x2="94" y2="164" stroke="#1E293B" stroke-width="9" stroke-linecap="round"/>
    <line x1="116" y1="130" x2="152" y2="150" stroke="#1E293B" stroke-width="9" stroke-linecap="round"/>
    <!-- Шарена лопта лети -->
    <g class="anim-kick">
      <circle cx="228" cy="126" r="26" fill="#FDE047" stroke="#1E293B" stroke-width="4"/>
      <path d="M204 118 L252 118 L252 134 L204 134 Z" fill="#EF4444"/>
      <path d="M214 102 L242 102 L246 118 L210 118 Z" fill="#3B82F6"/>
      <circle cx="228" cy="126" r="26" fill="none" stroke="#1E293B" stroke-width="4"/>
    </g>
  `),

  // 31. ДЕВОЈЧИЦА ЦРТА ЦРВЕНИ ЦВЕТ.
  's2-10': wrapScene(`
    ${ROOM_BG}
    <!-- Девојчица -->
    <circle cx="102" cy="66" r="22" fill="#FDE68A" stroke="#D97706" stroke-width="4"/>
    <circle cx="78" cy="64" r="10" fill="#92400E"/><circle cx="126" cy="64" r="10" fill="#92400E"/>
    <path d="M80 62 C82 36 122 36 124 62 Z" fill="#92400E"/>
    <circle cx="96" cy="66" r="3" fill="#1E293B"/><circle cx="110" cy="66" r="3" fill="#1E293B"/>
    <path d="M78 92 L126 92 L134 162 L70 162 Z" fill="#EC4899" stroke="#BE185D" stroke-width="4"/>
    <!-- Штафелај са папиром -->
    <line x1="210" y1="138" x2="196" y2="176" stroke="#92400E" stroke-width="6" stroke-linecap="round"/>
    <line x1="264" y1="138" x2="278" y2="176" stroke="#92400E" stroke-width="6" stroke-linecap="round"/>
    <rect x="184" y="34" width="106" height="106" rx="10" fill="#FFFFFF" stroke="#B45309" stroke-width="5"/>
    <!-- Нацртан ЦРВЕНИ ЦВЕТ на папиру -->
    <line x1="237" y1="126" x2="237" y2="86" stroke="#16A34A" stroke-width="5" stroke-linecap="round"/>
    <circle cx="237" cy="62" r="12" fill="#EF4444"/><circle cx="255" cy="76" r="12" fill="#EF4444"/>
    <circle cx="219" cy="76" r="12" fill="#EF4444"/><circle cx="237" cy="88" r="12" fill="#EF4444"/>
    <circle cx="237" cy="75" r="10" fill="#FDE047"/>
    <!-- Оловка која црта -->
    <g class="anim-draw">
      <line x1="156" y1="108" x2="218" y2="84" stroke="#EF4444" stroke-width="9" stroke-linecap="round"/>
    </g>
  `),

  // 32. ПЧЕЛА СКУПЉА СЛАТКИ МЕД.
  's2-11': wrapScene(`
    ${MEADOW_BG}
    <!-- Цвет лево -->
    <line x1="78" y1="168" x2="78" y2="112" stroke="#15803D" stroke-width="6" stroke-linecap="round"/>
    <circle cx="78" cy="100" r="22" fill="#FB7185" stroke="#E11D48" stroke-width="4"/><circle cx="78" cy="100" r="9" fill="#FDE047"/>
    <!-- Тегла меда десно -->
    <rect x="226" y="96" width="60" height="64" rx="16" fill="#FACC15" stroke="#B45309" stroke-width="4.5"/>
    <rect x="234" y="84" width="44" height="14" rx="5" fill="#EF4444" stroke="#991B1B" stroke-width="3.5"/>
    <text x="256" y="136" text-anchor="middle" font-size="16" font-weight="900" fill="#78350F">МЕД</text>
    <!-- Пчела лети између цвета и меда -->
    <g class="anim-swim">
      <ellipse cx="158" cy="64" rx="12" ry="18" transform="rotate(-18 158 64)" fill="#E0F2FE" stroke="#38BDF8" stroke-width="3" class="anim-flap"/>
      <ellipse cx="176" cy="64" rx="12" ry="18" transform="rotate(18 176 64)" fill="#E0F2FE" stroke="#38BDF8" stroke-width="3" class="anim-flap"/>
      <ellipse cx="168" cy="86" rx="28" ry="19" fill="#FDE047" stroke="#1E293B" stroke-width="4"/>
      <line x1="158" y1="68" x2="158" y2="104" stroke="#1E293B" stroke-width="6"/>
      <line x1="174" y1="68" x2="174" y2="104" stroke="#1E293B" stroke-width="6"/>
      <circle cx="186" cy="82" r="3.5" fill="#1E293B"/>
    </g>
  `),

  // 33. ВИСОКА ЖИРАФА ЈЕДЕ ЛИШЋЕ.
  's2-12': wrapScene(`
    ${MEADOW_BG}
    <!-- Високо дрво десно -->
    <rect x="242" y="76" width="30" height="92" rx="6" fill="#92400E" stroke="#451A03" stroke-width="4"/>
    <circle cx="256" cy="58" r="46" fill="#22C55E" stroke="#15803D" stroke-width="4.5"/>
    <circle cx="216" cy="68" r="24" fill="#4ADE80"/>
    <!-- Висока жирафа -->
    <g class="anim-sway" style="transform-origin: 120px 168px;">
      <rect x="92" y="132" width="12" height="38" rx="5" fill="#FBBF24" stroke="#B45309" stroke-width="3"/>
      <rect x="130" y="132" width="12" height="38" rx="5" fill="#FBBF24" stroke="#B45309" stroke-width="3"/>
      <ellipse cx="118" cy="126" rx="34" ry="20" fill="#FBBF24" stroke="#B45309" stroke-width="4"/>
      <path d="M138 116 L176 52 L192 60 L154 124 Z" fill="#FBBF24" stroke="#B45309" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="152" cy="96" r="5" fill="#92400E"/><circle cx="164" cy="76" r="5" fill="#92400E"/><circle cx="114" cy="124" r="6" fill="#92400E"/>
      <ellipse cx="192" cy="56" rx="20" ry="13" fill="#FBBF24" stroke="#B45309" stroke-width="4"/>
      <circle cx="196" cy="52" r="3.5" fill="#1E293B"/>
      <ellipse cx="214" cy="62" rx="9" ry="5" fill="#16A34A"/>
    </g>
  `),

  // 34. БЕЛИ СНЕГ ПОКРИВА КРОВОВЕ.
  's2-13': wrapScene(`
    ${SNOW_BG}
    <!-- Куће са дебелим белим снегом на крововима -->
    <rect x="52" y="106" width="82" height="60" rx="6" fill="#FDBA74" stroke="#C2410C" stroke-width="4"/>
    <polygon points="40,108 93,62 146,108" fill="#EF4444" stroke="#991B1B" stroke-width="4"/>
    <path d="M40 108 L93 62 L146 108 Q132 118 116 108 Q96 120 76 108 Q58 118 40 108 Z" fill="#FFFFFF" stroke="#93C5FD" stroke-width="3.5"/>
    <rect x="78" y="128" width="24" height="24" rx="4" fill="#FEF08A" stroke="#C2410C" stroke-width="3"/>

    <rect x="192" y="96" width="96" height="70" rx="6" fill="#93C5FD" stroke="#1D4ED8" stroke-width="4"/>
    <polygon points="178,98 240,48 302,98" fill="#FB923C" stroke="#C2410C" stroke-width="4"/>
    <path d="M178 98 L240 48 L302 98 Q284 110 264 98 Q242 112 220 98 Q198 110 178 98 Z" fill="#FFFFFF" stroke="#93C5FD" stroke-width="3.5"/>
    <rect x="226" y="120" width="28" height="26" rx="4" fill="#FEF08A" stroke="#1D4ED8" stroke-width="3"/>
    ${FALLING_SNOW}
  `),

  // 35. БРЗИ ВОЗ ПУТУЈЕ ДАЛЕКО.
  's2-14': wrapScene(`
    ${SKY_DAY}
    <!-- Далеке планине -->
    <polygon points="20,148 96,62 172,148" fill="#94A3B8"/>
    <polygon points="130,148 224,48 318,148" fill="#64748B"/>
    <polygon points="200,74 224,48 248,74" fill="#FFFFFF"/>
    <path d="M0 144 L340 144 L340 190 L0 190 Z" fill="#4ADE80"/>
    <line x1="0" y1="164" x2="340" y2="164" stroke="#334155" stroke-width="6"/>
    <g class="anim-run">
      <rect x="74" y="114" width="184" height="36" rx="14" fill="#38BDF8" stroke="#0284C7" stroke-width="4"/>
      <path d="M236 114 L274 128 L274 150 L236 150 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="4" stroke-linejoin="round"/>
      <rect x="92" y="122" width="26" height="14" rx="4" fill="#FFFFFF"/>
      <rect x="130" y="122" width="26" height="14" rx="4" fill="#FFFFFF"/>
      <rect x="168" y="122" width="26" height="14" rx="4" fill="#FFFFFF"/>
      <rect x="206" y="122" width="26" height="14" rx="4" fill="#FFFFFF"/>
      <circle cx="104" cy="154" r="10" fill="#1E293B"/><circle cx="164" cy="154" r="10" fill="#1E293B"/><circle cx="234" cy="154" r="10" fill="#1E293B"/>
    </g>
  `),

  // 36. ТОПЛА КУЋА ИМА БАШТУ.
  's2-15': wrapScene(`
    ${MEADOW_BG}
    <!-- Дим из димњака -->
    <g fill="#FFFFFF" opacity="0.88" class="anim-steam">
      <circle cx="132" cy="40" r="9"/><circle cx="144" cy="26" r="12"/>
    </g>
    <rect x="122" y="48" width="18" height="30" fill="#9A3412"/>
    <rect x="64" y="92" width="104" height="72" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="4"/>
    <polygon points="50,94 116,44 182,94" fill="#EF4444" stroke="#991B1B" stroke-width="4" stroke-linejoin="round"/>
    <rect x="98" y="122" width="26" height="42" rx="4" fill="#B45309"/>
    <rect x="74" y="108" width="18" height="18" rx="3" fill="#FDE047" stroke="#D97706" stroke-width="2.5"/>
    <rect x="136" y="108" width="18" height="18" rx="3" fill="#FDE047" stroke="#D97706" stroke-width="2.5"/>
    <!-- Цветна башта са оградом десно -->
    <g class="anim-sway" style="transform-origin: 250px 168px;">
      <line x1="208" y1="168" x2="208" y2="124" stroke="#15803D" stroke-width="5"/>
      <circle cx="208" cy="116" r="14" fill="#F472B6" stroke="#DB2777" stroke-width="3"/><circle cx="208" cy="116" r="6" fill="#FDE047"/>
      <line x1="248" y1="168" x2="248" y2="116" stroke="#15803D" stroke-width="5"/>
      <circle cx="248" cy="108" r="16" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/><circle cx="248" cy="108" r="7" fill="#92400E"/>
      <line x1="288" y1="168" x2="288" y2="126" stroke="#15803D" stroke-width="5"/>
      <circle cx="288" cy="118" r="14" fill="#A855F7" stroke="#7E22CE" stroke-width="3"/><circle cx="288" cy="118" r="6" fill="#FDE047"/>
    </g>
  `),

  // 37. МАЛИ МИШ ТРАЖИ СИР.
  's2-16': wrapScene(`
    ${ROOM_BG}
    <path d="M132 146 Q180 124 226 140" fill="none" stroke="#94A3B8" stroke-width="3.5" stroke-dasharray="6 6"/>
    <!-- Миш са лупом тражи сир -->
    <g class="anim-peek">
      <ellipse cx="96" cy="140" rx="32" ry="20" fill="#CBD5E1" stroke="#475569" stroke-width="4"/>
      <circle cx="114" cy="114" r="14" fill="#CBD5E1" stroke="#475569" stroke-width="3.5"/>
      <circle cx="114" cy="114" r="7" fill="#FDA4AF"/>
      <circle cx="122" cy="134" r="3.5" fill="#1E293B"/>
      <circle cx="152" cy="122" r="15" fill="#E0F2FE" stroke="#0284C7" stroke-width="4" opacity="0.85"/>
      <line x1="142" y1="134" x2="132" y2="146" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>
    </g>
    <!-- Скривени жути сир у углу -->
    <polygon points="242,158 302,158 292,118 242,134" fill="#FDE047" stroke="#CA8A04" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="268" cy="144" r="6" fill="#F59E0B"/><circle cx="284" cy="140" r="5" fill="#F59E0B"/>
    <text x="172" y="92" font-size="30" font-weight="900" fill="#3B82F6" class="anim-float">?</text>
  `),

  // 38. ВЕСЕЛИ ПАС МАШЕ РЕПОМ.
  's2-17': wrapScene(`
    ${MEADOW_BG}
    <!-- Весели пас и покретни реп -->
    <g class="anim-wag" style="transform-origin: 122px 124px;">
      <path d="M122 124 Q84 96 92 70" fill="none" stroke="#B45309" stroke-width="11" stroke-linecap="round"/>
    </g>
    <path d="M68 84 Q74 66 86 60" fill="none" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round" class="anim-twinkle"/>
    <path d="M104 62 Q114 68 118 82" fill="none" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round" class="anim-twinkle-delay"/>
    <ellipse cx="164" cy="128" rx="46" ry="28" fill="#F59E0B" stroke="#78350F" stroke-width="4"/>
    <rect x="134" y="146" width="14" height="24" rx="6" fill="#F59E0B" stroke="#78350F" stroke-width="3.5"/>
    <rect x="184" y="146" width="14" height="24" rx="6" fill="#F59E0B" stroke="#78350F" stroke-width="3.5"/>
    <circle cx="206" cy="96" r="28" fill="#FBBF24" stroke="#78350F" stroke-width="4"/>
    <ellipse cx="186" cy="96" rx="10" ry="18" fill="#92400E" stroke="#78350F" stroke-width="3"/>
    <circle cx="216" cy="90" r="4" fill="#1E293B"/>
    <circle cx="232" cy="98" r="5" fill="#1E293B"/>
    <path d="M212 108 Q220 116 228 108" fill="none" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="222" cy="116" rx="5" ry="7" fill="#FB7185"/>
  `),

  // 39. ЗЕЛЕНА КРУШКА ЈЕ СЛАТКА.
  's2-18': wrapScene(`
    ${MEADOW_BG}
    <g class="anim-float">
      <path d="M170 42 C188 42 194 74 202 92 C214 114 206 154 170 154 C134 154 126 114 138 92 C146 74 152 42 170 42 Z" fill="#84CC16" stroke="#4D7C0F" stroke-width="5"/>
      <path d="M170 42 Q174 24 186 20" fill="none" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="192" cy="34" rx="14" ry="7" transform="rotate(-18 192 34)" fill="#22C55E" stroke="#15803D" stroke-width="3"/>
      <!-- Насмејано слатко лице на крушки -->
      <circle cx="158" cy="108" r="4" fill="#1E293B"/><circle cx="182" cy="108" r="4" fill="#1E293B"/>
      <path d="M160 122 Q170 132 180 122" fill="none" stroke="#365314" stroke-width="3.5" stroke-linecap="round"/>
    </g>
    <text x="102" y="88" font-size="26" fill="#F59E0B" class="anim-twinkle">★</text>
    <text x="224" y="82" font-size="28" fill="#EC4899" class="anim-twinkle-delay">✦</text>
    <text x="234" y="132" font-size="22" fill="#F59E0B" class="anim-twinkle">★</text>
  `),

  // 40. СЈАЈНА ЗВЕЗДА КРАСИ НЕБО.
  's2-19': wrapScene(`
    ${NIGHT_BG}
    <g class="anim-twinkle" style="transform-origin: 170px 94px;">
      <circle cx="170" cy="94" r="64" fill="#FDE047" opacity="0.2"/>
      <polygon points="170,26 188,72 238,76 200,108 212,156 170,128 128,156 140,108 102,76 152,72" fill="#FDE047" stroke="#F59E0B" stroke-width="5" stroke-linejoin="round"/>
    </g>
    <text x="64" y="72" font-size="26" fill="#FEF08A" class="anim-twinkle-delay">✦</text>
    <text x="256" y="142" font-size="28" fill="#FEF08A" class="anim-twinkle">✦</text>
  `),

  // 41. ДОБРА КЊИГА ЧУВА ПРИЧЕ.
  's2-20': wrapScene(`
    <rect width="340" height="190" fill="#EDE9FE"/>
    <!-- Чаробни призори прича излазе из отворене књиге -->
    <g class="anim-float">
      <path d="M114 90 Q170 42 226 90" fill="none" stroke="#F472B6" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
      <path d="M126 94 Q170 54 214 94" fill="none" stroke="#38BDF8" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
      <rect x="148" y="64" width="44" height="36" fill="#A78BFA" stroke="#6D28D9" stroke-width="3"/>
      <polygon points="146,64 158,44 170,64" fill="#F43F5E"/>
      <polygon points="170,64 182,44 194,64" fill="#F43F5E"/>
      <text x="104" y="62" font-size="24" fill="#F59E0B" class="anim-twinkle">★</text>
      <text x="220" y="62" font-size="24" fill="#F59E0B" class="anim-twinkle-delay">★</text>
    </g>
    <!-- Велика отворена књига -->
    <path d="M68 112 Q118 98 170 116 Q222 98 272 112 L264 166 Q216 154 170 170 Q124 154 76 166 Z" fill="#FFFFFF" stroke="#4F46E5" stroke-width="5" stroke-linejoin="round"/>
    <line x1="170" y1="116" x2="170" y2="170" stroke="#4F46E5" stroke-width="4"/>
  `),

  // 42. ПЛАВИ ДЕЛФИН СКАЧЕ ВЕСЕЛО.
  's2-21': wrapScene(`
    ${WATER_BG}
    <g class="anim-hop">
      <path d="M104 114 C122 56 206 54 234 98 C244 102 254 108 242 114 C224 114 202 104 178 106 C152 108 134 126 118 134 L94 142 L106 122 L88 112 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M158 72 L176 52 L182 74 Z" fill="#2563EB" stroke="#1D4ED8" stroke-width="3.5"/>
      <circle cx="216" cy="92" r="4" fill="#1E293B"/>
      <path d="M214 102 Q222 107 230 102" fill="none" stroke="#1E3A8A" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g fill="#FFFFFF" class="anim-bubble-1">
      <circle cx="110" cy="144" r="5"/><circle cx="236" cy="138" r="6"/><circle cx="250" cy="126" r="4"/>
    </g>
  `),

  // =========================================================================
  // НИВО 3 (20 реченица од 5+ речи)
  // =========================================================================

  // 43. МАЛА ПТИЦА ЛЕТИ ИЗНАД ЗЕЛЕНОГ ДРВЕТА.
  's3-1': wrapScene(`
    ${MEADOW_BG}
    <!-- Зелено дрво доле -->
    <rect x="154" y="122" width="32" height="52" rx="6" fill="#92400E" stroke="#451A03" stroke-width="4"/>
    <circle cx="170" cy="108" r="40" fill="#22C55E" stroke="#15803D" stroke-width="4"/>
    <circle cx="138" cy="116" r="24" fill="#22C55E"/>
    <circle cx="202" cy="116" r="24" fill="#22C55E"/>
    <!-- Мала птица лети високо изнад дрвета -->
    <g class="anim-swim">
      <ellipse cx="168" cy="40" rx="22" ry="14" fill="#38BDF8" stroke="#0284C7" stroke-width="3.5"/>
      <path d="M156 34 Q168 12 184 32" fill="#0EA5E9" stroke="#0284C7" stroke-width="3" class="anim-flap"/>
      <polygon points="188,36 202,41 188,46" fill="#F97316"/>
      <circle cx="182" cy="37" r="2.8" fill="#1E293B"/>
    </g>
  `),

  // 44. ВЕСЕЛА ДЕЦА ИДУ У ШКОЛУ СВАКОГ ЈУТРА.
  's3-2': wrapScene(`
    ${MEADOW_BG}
    <!-- Школа десно -->
    <rect x="184" y="76" width="128" height="84" rx="8" fill="#FDE68A" stroke="#D97706" stroke-width="4"/>
    <polygon points="174,78 248,38 322,78" fill="#EF4444" stroke="#991B1B" stroke-width="4" stroke-linejoin="round"/>
    <rect x="208" y="84" width="80" height="22" rx="6" fill="#FFFFFF" stroke="#D97706" stroke-width="2.5"/>
    <text x="248" y="100" text-anchor="middle" font-size="13" font-weight="900" fill="#1E293B">ШКОЛА</text>
    <rect x="234" y="120" width="28" height="40" rx="4" fill="#92400E"/>
    <!-- Весела деца са ранчевима иду ка школи -->
    <g class="anim-run">
      <rect x="44" y="114" width="16" height="24" rx="5" fill="#EF4444"/>
      <circle cx="68" cy="96" r="14" fill="#FDE68A" stroke="#D97706" stroke-width="3"/>
      <rect x="56" y="112" width="24" height="34" rx="8" fill="#3B82F6" stroke="#1D4ED8" stroke-width="3"/>
      <rect x="102" y="116" width="16" height="24" rx="5" fill="#FACC15"/>
      <circle cx="124" cy="98" r="14" fill="#FDE68A" stroke="#D97706" stroke-width="3"/>
      <path d="M112 114 L136 114 L142 148 L106 148 Z" fill="#EC4899" stroke="#BE185D" stroke-width="3"/>
    </g>
  `),

  // 45. ШАРЕНИ ЛЕПТИР СЛЕЋЕ НА ЦРВЕНИ ЦВЕТ.
  's3-3': wrapScene(`
    ${MEADOW_BG}
    <!-- Велики црвени цвет -->
    <line x1="170" y1="176" x2="170" y2="118" stroke="#15803D" stroke-width="7" stroke-linecap="round"/>
    <circle cx="170" cy="92" r="18" fill="#EF4444" stroke="#B91C1C" stroke-width="3.5"/>
    <circle cx="196" cy="108" r="18" fill="#EF4444" stroke="#B91C1C" stroke-width="3.5"/>
    <circle cx="144" cy="108" r="18" fill="#EF4444" stroke="#B91C1C" stroke-width="3.5"/>
    <circle cx="154" cy="132" r="18" fill="#EF4444" stroke="#B91C1C" stroke-width="3.5"/>
    <circle cx="186" cy="132" r="18" fill="#EF4444" stroke="#B91C1C" stroke-width="3.5"/>
    <circle cx="170" cy="112" r="14" fill="#FDE047" stroke="#CA8A04" stroke-width="3"/>
    <!-- Шарени лептир слеће на цвет -->
    <g class="anim-float">
      <ellipse cx="146" cy="54" rx="24" ry="18" fill="#A855F7" stroke="#6B21A8" stroke-width="3.5" class="anim-flap"/>
      <ellipse cx="194" cy="54" rx="24" ry="18" fill="#38BDF8" stroke="#0369A1" stroke-width="3.5" class="anim-flap"/>
      <circle cx="146" cy="54" r="7" fill="#FDE047"/>
      <circle cx="194" cy="54" r="7" fill="#FB7185"/>
      <ellipse cx="170" cy="60" rx="6" ry="20" fill="#1E293B"/>
    </g>
  `),

  // 46. ДОБРИ МЕДА СКУПЉА СЛАТКИ МЕД У ШУМИ.
  's3-4': wrapScene(`
    ${MEADOW_BG}
    <!-- Шума у позадини -->
    <polygon points="36,142 64,62 92,142" fill="#15803D"/>
    <polygon points="248,142 278,56 308,142" fill="#15803D"/>
    <!-- Меда са теглом меда -->
    <circle cx="112" cy="62" r="12" fill="#92400E" stroke="#451A03" stroke-width="3.5"/>
    <circle cx="154" cy="62" r="12" fill="#92400E" stroke="#451A03" stroke-width="3.5"/>
    <ellipse cx="134" cy="136" rx="36" ry="34" fill="#B45309" stroke="#451A03" stroke-width="4"/>
    <circle cx="134" cy="84" r="28" fill="#B45309" stroke="#451A03" stroke-width="4"/>
    <ellipse cx="134" cy="92" rx="12" ry="9" fill="#FDE68A"/>
    <circle cx="124" cy="78" r="3.5" fill="#1E293B"/><circle cx="144" cy="78" r="3.5" fill="#1E293B"/>
    <g class="anim-float">
      <rect x="184" y="96" width="54" height="58" rx="14" fill="#FACC15" stroke="#B45309" stroke-width="4"/>
      <text x="211" y="132" text-anchor="middle" font-size="16" font-weight="900" fill="#78350F">МЕД</text>
    </g>
  `),

  // 47. МАЛА МАЧКА СПАВА НА ТОПЛОМ ЈАСТУКУ.
  's3-5': wrapScene(`
    ${ROOM_BG}
    <!-- Топли мекани јастук -->
    <ellipse cx="170" cy="144" rx="88" ry="26" fill="#F472B6" stroke="#DB2777" stroke-width="4.5"/>
    <ellipse cx="170" cy="138" rx="72" ry="18" fill="#FBCFE8"/>
    <!-- Мала мачка склупчана спава -->
    <g class="anim-breathe" style="transform-origin: 170px 124px;">
      <ellipse cx="176" cy="126" rx="44" ry="22" fill="#FDBA74" stroke="#C2410C" stroke-width="4"/>
      <circle cx="140" cy="116" r="22" fill="#FDBA74" stroke="#C2410C" stroke-width="4"/>
      <polygon points="124,102 128,84 140,96" fill="#FDBA74" stroke="#C2410C" stroke-width="3.5"/>
      <polygon points="144,96 156,84 158,104" fill="#FDBA74" stroke="#C2410C" stroke-width="3.5"/>
      <path d="M128 116 Q133 121 138 116" fill="none" stroke="#451A03" stroke-width="3" stroke-linecap="round"/>
      <path d="M144 116 Q149 121 154 116" fill="none" stroke="#451A03" stroke-width="3" stroke-linecap="round"/>
    </g>
    <text x="184" y="88" font-size="20" font-weight="900" fill="#6366F1" class="anim-zzz-1">з</text>
    <text x="206" y="66" font-size="26" font-weight="900" fill="#4F46E5" class="anim-zzz-2">З</text>
    <text x="232" y="46" font-size="30" font-weight="900" fill="#4338CA" class="anim-zzz-3">З</text>
  `),

  // 48. ВЕСЕЛИ ПАС ТРЧИ ПО ЗЕЛЕНОЈ ТРАВИ.
  's3-6': wrapScene(`
    ${MEADOW_BG}
    <g stroke="#15803D" stroke-width="4" stroke-linecap="round">
      <line x1="60" y1="168" x2="54" y2="150"/><line x1="68" y1="168" x2="74" y2="152"/>
      <line x1="256" y1="168" x2="250" y2="150"/><line x1="264" y1="168" x2="270" y2="152"/>
    </g>
    <g class="anim-run">
      <ellipse cx="164" cy="120" rx="42" ry="24" fill="#F59E0B" stroke="#78350F" stroke-width="4"/>
      <path d="M126 112 Q108 94 118 84" fill="none" stroke="#B45309" stroke-width="8" stroke-linecap="round"/>
      <path d="M138 140 L122 164 M156 140 L166 164 M186 140 L204 162" stroke="#78350F" stroke-width="7" stroke-linecap="round"/>
      <circle cx="206" cy="96" r="24" fill="#FBBF24" stroke="#78350F" stroke-width="4"/>
      <ellipse cx="190" cy="94" rx="9" ry="16" transform="rotate(28 190 94)" fill="#92400E"/>
      <circle cx="216" cy="92" r="4" fill="#1E293B"/>
      <circle cx="230" cy="98" r="4.5" fill="#1E293B"/>
    </g>
  `),

  // 49. НАША МАМА ПРАВИ УКУСНУ ВОЋНУ ТОРТУ.
  's3-7': wrapScene(`
    ${ROOM_BG}
    <circle cx="102" cy="64" r="22" fill="#FDE68A" stroke="#D97706" stroke-width="4"/>
    <path d="M78 64 C76 34 128 34 126 64 Z" fill="#92400E"/>
    <circle cx="96" cy="64" r="3" fill="#1E293B"/><circle cx="110" cy="64" r="3" fill="#1E293B"/>
    <path d="M78 90 L126 90 L134 162 L70 162 Z" fill="#F472B6" stroke="#DB2777" stroke-width="4"/>
    <!-- Велика воћна торта на два спрата са јагодама -->
    <g class="anim-float">
      <rect x="174" y="114" width="114" height="44" rx="10" fill="#FDE68A" stroke="#D97706" stroke-width="4"/>
      <rect x="194" y="80" width="74" height="36" rx="10" fill="#FBCFE8" stroke="#DB2777" stroke-width="4"/>
      <circle cx="206" cy="74" r="9" fill="#EF4444"/><circle cx="231" cy="70" r="10" fill="#EF4444"/><circle cx="256" cy="74" r="9" fill="#EF4444"/>
      <circle cx="192" cy="112" r="7" fill="#3B82F6"/><circle cx="231" cy="112" r="7" fill="#22C55E"/><circle cx="270" cy="112" r="7" fill="#3B82F6"/>
    </g>
  `),

  // 50. ТАТА ПОПРАВЉА БИЦИКЛ У НАШЕМ ДВОРИШТУ.
  's3-8': wrapScene(`
    ${MEADOW_BG}
    <!-- Ограда дворишта -->
    <g fill="#FEF3C7" stroke="#D97706" stroke-width="3">
      <rect x="18" y="96" width="16" height="48"/><rect x="44" y="96" width="16" height="48"/>
      <rect x="280" y="96" width="16" height="48"/><rect x="306" y="96" width="16" height="48"/>
    </g>
    <!-- Тата са кључем -->
    <circle cx="106" cy="70" r="20" fill="#FDE68A" stroke="#D97706" stroke-width="4"/>
    <path d="M86 62 C88 42 124 42 126 62 Z" fill="#475569"/>
    <circle cx="112" cy="68" r="3" fill="#1E293B"/>
    <rect x="86" y="92" width="40" height="58" rx="12" fill="#22C55E" stroke="#15803D" stroke-width="4"/>
    <line x1="126" y1="116" x2="164" y2="128" stroke="#64748B" stroke-width="8" stroke-linecap="round" class="anim-draw"/>
    <!-- Бицикл -->
    <circle cx="182" cy="144" r="22" fill="#E0F2FE" stroke="#1E293B" stroke-width="5"/>
    <circle cx="256" cy="144" r="22" fill="#E0F2FE" stroke="#1E293B" stroke-width="5"/>
    <path d="M182 144 L212 108 L246 108 L256 144 M212 108 L220 144 L182 144" fill="none" stroke="#EF4444" stroke-width="5" stroke-linejoin="round"/>
  `),

  // 51. БРЗА РАКЕТА ПУТУЈЕ КА СЈАЈНИМ ЗВЕЗДАМА.
  's3-9': wrapScene(`
    ${NIGHT_BG}
    <polygon points="264,26 271,44 290,46 276,58 280,76 264,66 248,76 252,58 238,46 257,44" fill="#FDE047" class="anim-twinkle"/>
    <polygon points="298,86 303,98 316,100 306,108 309,120 298,113 287,120 290,108 280,100 293,98" fill="#FEF08A" class="anim-twinkle-delay"/>
    <g class="anim-float-high">
      <g transform="rotate(44 138 112)">
        <polygon points="126,144 150,144 138,182" fill="#F97316"/>
        <path d="M138 56 C160 76 162 110 156 144 L120 144 C114 110 116 76 138 56 Z" fill="#FFFFFF" stroke="#475569" stroke-width="4"/>
        <path d="M138 56 C148 66 154 78 156 88 L120 88 C122 78 128 66 138 56 Z" fill="#EF4444"/>
        <circle cx="138" cy="110" r="11" fill="#38BDF8" stroke="#0284C7" stroke-width="3.5"/>
      </g>
    </g>
  `),

  // 52. ДЕЦА ПРАВЕ ВЕЛИКОГ СНЕШКА НА СНЕГУ.
  's3-10': wrapScene(`
    ${SNOW_BG}
    <!-- Велики Снешко у средини -->
    <circle cx="170" cy="142" r="32" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4"/>
    <circle cx="170" cy="96" r="24" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4"/>
    <circle cx="170" cy="60" r="18" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4"/>
    <rect x="156" y="28" width="28" height="16" rx="4" fill="#1E293B"/>
    <rect x="148" y="42" width="44" height="6" rx="3" fill="#1E293B"/>
    <polygon points="170,60 190,64 170,68" fill="#F97316"/>
    <rect x="152" y="76" width="36" height="8" rx="4" fill="#EF4444"/>
    <!-- Двоје деце поред Снешка -->
    <circle cx="88" cy="108" r="16" fill="#FDE68A" stroke="#D97706" stroke-width="3.5"/>
    <path d="M72 104 C74 88 102 88 104 104 Z" fill="#3B82F6"/>
    <rect x="72" y="126" width="32" height="40" rx="10" fill="#3B82F6" stroke="#1D4ED8" stroke-width="3.5"/>
    <circle cx="252" cy="108" r="16" fill="#FDE68A" stroke="#D97706" stroke-width="3.5"/>
    <path d="M236 104 C238 88 266 88 268 104 Z" fill="#EC4899"/>
    <rect x="236" y="126" width="32" height="40" rx="10" fill="#EC4899" stroke="#BE185D" stroke-width="3.5"/>
    ${FALLING_SNOW}
  `),

  // 53. ДВА КОЊИЋА ТРЧЕ ПО ШИРОКОЈ ЛИВАДИ.
  's3-11': wrapScene(`
    ${MEADOW_BG}
    <g class="anim-run">
      <!-- Коњић 1 (смеђи) -->
      <ellipse cx="104" cy="126" rx="34" ry="19" fill="#B45309" stroke="#78350F" stroke-width="4"/>
      <path d="M84 142 L74 166 M102 142 L108 166 M122 142 L134 164" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>
      <path d="M124 114 L144 82 L158 90 L138 122 Z" fill="#B45309" stroke="#78350F" stroke-width="3.5"/>
      <circle cx="146" cy="86" r="3" fill="#1E293B"/>
      <!-- Коњић 2 (златни) -->
      <ellipse cx="222" cy="130" rx="34" ry="19" fill="#F59E0B" stroke="#92400E" stroke-width="4"/>
      <path d="M202 146 L192 168 M220 146 L226 168 M240 146 L252 166" stroke="#92400E" stroke-width="6" stroke-linecap="round"/>
      <path d="M242 118 L262 86 L276 94 L256 126 Z" fill="#F59E0B" stroke="#92400E" stroke-width="3.5"/>
      <circle cx="264" cy="90" r="3" fill="#1E293B"/>
    </g>
  `),

  // 54. МАЛИ ЗЕЦ ЧУВА СЛАТКУ НАРАНЏАСТУ ШАРГАРЕПУ.
  's3-12': wrapScene(`
    ${MEADOW_BG}
    <g class="anim-float">
      <ellipse cx="148" cy="44" rx="9" ry="26" transform="rotate(-10 148 44)" fill="#FFFFFF" stroke="#64748B" stroke-width="4"/>
      <ellipse cx="176" cy="44" rx="9" ry="26" transform="rotate(10 176 44)" fill="#FFFFFF" stroke="#64748B" stroke-width="4"/>
      <ellipse cx="148" cy="44" rx="4" ry="16" transform="rotate(-10 148 44)" fill="#FDA4AF"/>
      <ellipse cx="176" cy="44" rx="4" ry="16" transform="rotate(10 176 44)" fill="#FDA4AF"/>
      <ellipse cx="162" cy="134" rx="36" ry="32" fill="#FFFFFF" stroke="#64748B" stroke-width="4"/>
      <circle cx="162" cy="84" r="26" fill="#FFFFFF" stroke="#64748B" stroke-width="4"/>
      <circle cx="152" cy="80" r="3.5" fill="#1E293B"/><circle cx="172" cy="80" r="3.5" fill="#1E293B"/>
      <circle cx="162" cy="88" r="4" fill="#FB7185"/>
      <!-- Велика наранџаста шаргарепа у загрљају -->
      <polygon points="168,108 198,108 183,164" fill="#F97316" stroke="#C2410C" stroke-width="4" stroke-linejoin="round"/>
      <path d="M183 108 L174 92 M183 108 L184 90 M183 108 L194 94" stroke="#22C55E" stroke-width="4.5" stroke-linecap="round"/>
    </g>
  `),

  // 55. ВРЕДНА ПЧЕЛА ЛЕТИ ОД ЦВЕТА ДО ЦВЕТА.
  's3-13': wrapScene(`
    ${MEADOW_BG}
    <path d="M84 92 Q170 28 256 92" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-dasharray="7 7" opacity="0.9"/>
    <!-- Цвет 1 и Цвет 2 -->
    <line x1="84" y1="170" x2="84" y2="112" stroke="#15803D" stroke-width="6"/>
    <circle cx="84" cy="102" r="22" fill="#F472B6" stroke="#DB2777" stroke-width="4"/><circle cx="84" cy="102" r="9" fill="#FDE047"/>
    <line x1="256" y1="170" x2="256" y2="112" stroke="#15803D" stroke-width="6"/>
    <circle cx="256" cy="102" r="22" fill="#38BDF8" stroke="#0284C7" stroke-width="4"/><circle cx="256" cy="102" r="9" fill="#FDE047"/>
    <!-- Пчела лети -->
    <g class="anim-swim">
      <ellipse cx="162" cy="44" rx="10" ry="15" fill="#E0F2FE" stroke="#38BDF8" stroke-width="3" class="anim-flap"/>
      <ellipse cx="178" cy="44" rx="10" ry="15" fill="#E0F2FE" stroke="#38BDF8" stroke-width="3" class="anim-flap"/>
      <ellipse cx="170" cy="64" rx="24" ry="16" fill="#FDE047" stroke="#1E293B" stroke-width="4"/>
      <line x1="162" y1="50" x2="162" y2="78" stroke="#1E293B" stroke-width="5"/>
      <line x1="176" y1="50" x2="176" y2="78" stroke="#1E293B" stroke-width="5"/>
      <circle cx="186" cy="60" r="3" fill="#1E293B"/>
    </g>
  `),

  // 56. ЗЛАТНА РИБИЦА ПЛИВА У БИСТРОЈ ВОДИ.
  's3-14': wrapScene(`
    ${WATER_BG}
    <g class="anim-swim">
      <polygon points="134,114 96,86 102,142" fill="#FACC15" stroke="#B45309" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="180" cy="114" rx="46" ry="26" fill="#FDE047" stroke="#CA8A04" stroke-width="4.5"/>
      <path d="M168 88 Q182 68 198 88" fill="#FACC15" stroke="#CA8A04" stroke-width="3.5"/>
      <circle cx="204" cy="108" r="5" fill="#1E293B"/>
      <text x="164" y="122" font-size="18" fill="#FFFFFF" class="anim-twinkle">✦</text>
    </g>
    <circle cx="248" cy="96" r="6" fill="#FFFFFF" class="anim-bubble-1"/>
    <circle cx="264" cy="72" r="8" fill="#FFFFFF" class="anim-bubble-2"/>
  `),

  // 57. ВИСОКА ЖИРАФА ГЛЕДА ПРЕКО ЗЕЛЕНИХ ГРАНА.
  's3-15': wrapScene(`
    ${MEADOW_BG}
    <!-- Високе зелене гране у средини -->
    <rect x="206" y="88" width="28" height="84" rx="6" fill="#92400E"/>
    <circle cx="220" cy="78" r="44" fill="#22C55E" stroke="#15803D" stroke-width="4"/>
    <circle cx="180" cy="86" r="30" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>
    <!-- Висока жирафа вири главом ИЗНАД грана -->
    <g class="anim-peek">
      <path d="M126 168 L152 38 L172 44 L148 168 Z" fill="#FBBF24" stroke="#B45309" stroke-width="4"/>
      <circle cx="148" cy="116" r="6" fill="#92400E"/><circle cx="156" cy="84" r="5" fill="#92400E"/>
      <ellipse cx="176" cy="36" rx="22" ry="14" fill="#FBBF24" stroke="#B45309" stroke-width="4"/>
      <circle cx="184" cy="33" r="4" fill="#1E293B"/>
    </g>
  `),

  // 58. ЦРВЕНИ БАЛОН ПОЛАКО ЛЕТИ ИЗНАД КУЋЕ.
  's3-16': wrapScene(`
    ${MEADOW_BG}
    <!-- Кућа доле -->
    <rect x="118" y="114" width="104" height="58" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="4"/>
    <polygon points="104,116 170,78 236,116" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4" stroke-linejoin="round"/>
    <rect x="156" y="136" width="28" height="36" rx="4" fill="#92400E"/>
    <!-- Црвени балон изнад крова куће -->
    <g class="anim-float-high">
      <path d="M170 64 Q166 76 174 86" fill="none" stroke="#64748B" stroke-width="3"/>
      <ellipse cx="170" cy="36" rx="22" ry="27" fill="#EF4444" stroke="#991B1B" stroke-width="4"/>
      <ellipse cx="162" cy="26" rx="5" ry="9" fill="#FCA5A5" opacity="0.6"/>
    </g>
  `),

  // 59. СОВА БУДНО ГЛЕДА ШУМУ У ТИХОЈ НОЋИ.
  's3-17': wrapScene(`
    ${NIGHT_BG}
    <path d="M274 28 C258 34 256 60 274 68 C260 70 246 58 246 44 C246 30 260 22 274 28 Z" fill="#FDE047"/>
    <polygon points="24,186 58,108 92,186" fill="#065F46"/>
    <polygon points="256,186 292,102 328,186" fill="#065F46"/>
    <line x1="92" y1="146" x2="248" y2="146" stroke="#78350F" stroke-width="10" stroke-linecap="round"/>
    <!-- Сова са великим будним очима -->
    <g class="anim-peek">
      <ellipse cx="170" cy="108" rx="34" ry="38" fill="#B45309" stroke="#451A03" stroke-width="4"/>
      <ellipse cx="170" cy="118" rx="22" ry="22" fill="#FEF3C7"/>
      <circle cx="156" cy="92" r="14" fill="#FFFFFF" stroke="#451A03" stroke-width="3.5"/>
      <circle cx="184" cy="92" r="14" fill="#FFFFFF" stroke="#451A03" stroke-width="3.5"/>
      <circle cx="156" cy="92" r="6" fill="#1E293B"/>
      <circle cx="184" cy="92" r="6" fill="#1E293B"/>
      <polygon points="164,104 176,104 170,116" fill="#F59E0B"/>
    </g>
  `),

  // 60. БЕЛИ БРОД ПЛОВИ ПО МИРНОМ ПЛАВОМ МОРУ.
  's3-18': wrapScene(`
    ${WATER_BG}
    <g class="anim-swim">
      <!-- Бели брод са једром -->
      <line x1="170" y1="36" x2="170" y2="122" stroke="#475569" stroke-width="5"/>
      <polygon points="174,40 232,110 174,110" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="166,54 124,110 166,110" fill="#F8FAFC" stroke="#94A3B8" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M108 122 L232 122 L214 148 L126 148 Z" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="4.5" stroke-linejoin="round"/>
      <line x1="118" y1="134" x2="222" y2="134" stroke="#3B82F6" stroke-width="4"/>
    </g>
  `),

  // 61. ДЕЦА РАДО ЧИТАЈУ ЗАНИМЉИВЕ СЛИКОВНИЦЕ У ШКОЛИ.
  's3-19': wrapScene(`
    ${ROOM_BG}
    <!-- Табла ШКОЛА иза деце -->
    <rect x="64" y="18" width="144" height="58" rx="8" fill="#15803D" stroke="#92400E" stroke-width="5"/>
    <text x="136" y="54" text-anchor="middle" font-size="22" font-weight="800" fill="#FFFFFF">ШКОЛА</text>
    <!-- Двоје деце за клупом читају сликовнице -->
    <circle cx="114" cy="96" r="18" fill="#FDE68A" stroke="#D97706" stroke-width="3.5"/>
    <circle cx="222" cy="96" r="18" fill="#FDE68A" stroke="#D97706" stroke-width="3.5"/>
    <rect x="62" y="128" width="216" height="36" rx="8" fill="#D97706" stroke="#78350F" stroke-width="4"/>
    <g class="anim-float">
      <path d="M84 114 L114 122 L144 114 L142 140 L114 148 L86 140 Z" fill="#FFFFFF" stroke="#3B82F6" stroke-width="3.5"/>
      <path d="M192 114 L222 122 L252 114 L250 140 L222 148 L194 140 Z" fill="#FFFFFF" stroke="#EC4899" stroke-width="3.5"/>
    </g>
  `),

  // 62. ТОПЛО СУНЦЕ БУДИ ШАРЕНО ПРОЛЕЋНО ЦВЕЋЕ.
  's3-20': wrapScene(`
    ${MEADOW_BG}
    <!-- Топло сунце горе -->
    <g class="anim-spin-slow" style="transform-origin: 170px 44px;">
      <g stroke="#F59E0B" stroke-width="5" stroke-linecap="round">
        <line x1="170" y1="8" x2="170" y2="18"/><line x1="170" y1="70" x2="170" y2="80"/>
        <line x1="134" y1="44" x2="144" y2="44"/><line x1="196" y1="44" x2="206" y2="44"/>
      </g>
    </g>
    <circle cx="170" cy="44" r="24" fill="#FDE047" stroke="#F59E0B" stroke-width="4"/>
    <!-- Пролећно шарено цвеће које цвета и расте -->
    <g class="anim-grow" style="transform-origin: 170px 170px;">
      <line x1="86" y1="170" x2="86" y2="116" stroke="#15803D" stroke-width="6"/>
      <circle cx="86" cy="108" r="18" fill="#FB7185" stroke="#E11D48" stroke-width="3.5"/><circle cx="86" cy="108" r="7" fill="#FDE047"/>
      <line x1="142" y1="170" x2="142" y2="108" stroke="#15803D" stroke-width="6"/>
      <circle cx="142" cy="100" r="18" fill="#A855F7" stroke="#7E22CE" stroke-width="3.5"/><circle cx="142" cy="100" r="7" fill="#FDE047"/>
      <line x1="198" y1="170" x2="198" y2="108" stroke="#15803D" stroke-width="6"/>
      <circle cx="198" cy="100" r="18" fill="#38BDF8" stroke="#0284C7" stroke-width="3.5"/><circle cx="198" cy="100" r="7" fill="#FDE047"/>
      <line x1="254" y1="170" x2="254" y2="116" stroke="#15803D" stroke-width="6"/>
      <circle cx="254" cy="108" r="18" fill="#FACC15" stroke="#CA8A04" stroke-width="3.5"/><circle cx="254" cy="108" r="7" fill="#EA580C"/>
    </g>
  `)
};

export function renderSentenceSceneHtml(item, fallbackRenderer) {
  if (!item) return '';
  if (item.imageData) {
    return `<img src="${item.imageData}" alt="${item.sentence || 'Слика'}" class="picture-card-img" />`;
  }
  const animated = SENTENCE_ANIMATED_SCENES[item.id];
  if (animated) {
    return `<div class="sentence-scene-wrap" aria-hidden="true">${animated}</div>`;
  }
  return fallbackRenderer ? fallbackRenderer(item) : '';
}
