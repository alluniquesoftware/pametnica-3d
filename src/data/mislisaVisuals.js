/**
 * 54 прилагођене векторске илустрације (помоћне слике) за Мислиша задатке (1. разред).
 * Педагошко правило: БЕЗ бројева, БЕЗ текста и БЕЗ решења — искључиво визуелни модел размишљања.
 * Свака слика има тачан број елемената према тексту задатка.
 */

function wrapSvg(body, w = 540, h = 220, bg = '#FFFFFF') {
  return `<svg viewBox="0 0 ${w} ${h}" class="mislisa-hint-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Помоћна слика за размишљање">
    <defs>
      <marker id="mh-arr-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M1 1 L9 5 L1 9 z" fill="#3B82F6"/>
      </marker>
      <marker id="mh-arr-green" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M1 1 L9 5 L1 9 z" fill="#10B981"/>
      </marker>
      <marker id="mh-arr-red" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M1 1 L9 5 L1 9 z" fill="#EF4444"/>
      </marker>
      <marker id="mh-arr-orange" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M1 1 L9 5 L1 9 z" fill="#F97316"/>
      </marker>
      <marker id="mh-arr-slate" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M1 1 L9 5 L1 9 z" fill="#64748B"/>
      </marker>
    </defs>
    <rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="18" fill="${bg}" stroke="#E2E8F0" stroke-width="2"/>
    ${body}
  </svg>`;
}

// ---------- Помоћни цртежи животиња и предмета (чисти, дечји, без текста) ----------

function drawCat(x, y, s = 1, bodyColor = '#F59E0B', stripe = '#D97706') {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M18,22 Q34,12 30,-2" fill="none" stroke="${stripe}" stroke-width="5" stroke-linecap="round"/>
    <rect x="-15" y="18" width="6" height="20" rx="3" fill="${bodyColor}" stroke="#78350F" stroke-width="1.5"/>
    <rect x="-6" y="20" width="6" height="19" rx="3" fill="${bodyColor}" stroke="#78350F" stroke-width="1.5"/>
    <rect x="4" y="20" width="6" height="19" rx="3" fill="${bodyColor}" stroke="#78350F" stroke-width="1.5"/>
    <rect x="13" y="18" width="6" height="20" rx="3" fill="${bodyColor}" stroke="#78350F" stroke-width="1.5"/>
    <ellipse cx="2" cy="14" rx="20" ry="15" fill="${bodyColor}" stroke="#78350F" stroke-width="1.8"/>
    <polygon points="-14,-10 -8,-28 -1,-13" fill="${bodyColor}" stroke="#78350F" stroke-width="1.6"/>
    <polygon points="18,-10 12,-28 5,-13" fill="${bodyColor}" stroke="#78350F" stroke-width="1.6"/>
    <polygon points="-11,-12 -8,-22 -4,-13" fill="#FDA4AF"/>
    <polygon points="15,-12 12,-22 8,-13" fill="#FDA4AF"/>
    <circle cx="2" cy="-5" r="15" fill="${bodyColor}" stroke="#78350F" stroke-width="1.8"/>
    <circle cx="-4" cy="-7" r="2.3" fill="#1E293B"/>
    <circle cx="8" cy="-7" r="2.3" fill="#1E293B"/>
    <polygon points="0,-2 4,-2 2,1" fill="#FB7185"/>
    <path d="M-2,2 Q2,6 6,2" fill="none" stroke="#78350F" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M-12,-2 L-19,-4 M-12,1 L-19,2 M16,-2 L23,-4 M16,1 L23,2" stroke="#78350F" stroke-width="1.2" stroke-linecap="round"/>
  </g>`;
}

function drawLion(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M18,20 Q35,14 33,2" fill="none" stroke="#D97706" stroke-width="4" stroke-linecap="round"/>
    <circle cx="33" cy="1" r="4.5" fill="#92400E"/>
    <rect x="-15" y="18" width="6.5" height="20" rx="3" fill="#FBBF24" stroke="#78350F" stroke-width="1.5"/>
    <rect x="-6" y="20" width="6.5" height="19" rx="3" fill="#FBBF24" stroke="#78350F" stroke-width="1.5"/>
    <rect x="4" y="20" width="6.5" height="19" rx="3" fill="#FBBF24" stroke="#78350F" stroke-width="1.5"/>
    <rect x="13" y="18" width="6.5" height="20" rx="3" fill="#FBBF24" stroke="#78350F" stroke-width="1.5"/>
    <ellipse cx="2" cy="14" rx="20" ry="15" fill="#FBBF24" stroke="#78350F" stroke-width="1.8"/>
    <circle cx="2" cy="-6" r="21" fill="#B45309" stroke="#78350F" stroke-width="1.6"/>
    <circle cx="-11" cy="-21" r="5.5" fill="#FBBF24" stroke="#78350F" stroke-width="1.6"/>
    <circle cx="15" cy="-21" r="5.5" fill="#FBBF24" stroke="#78350F" stroke-width="1.6"/>
    <circle cx="2" cy="-6" r="14" fill="#FDE68A" stroke="#78350F" stroke-width="1.5"/>
    <circle cx="-3.5" cy="-8" r="2.3" fill="#1E293B"/>
    <circle cx="7.5" cy="-8" r="2.3" fill="#1E293B"/>
    <polygon points="0,-3 4,-3 2,0" fill="#92400E"/>
    <path d="M-2,2 Q2,5 6,2" fill="none" stroke="#78350F" stroke-width="1.5" stroke-linecap="round"/>
  </g>`;
}

function drawPuppy(x, y, s = 1, color = '#D97706') {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M18,16 Q32,4 28,-8" fill="none" stroke="${color}" stroke-width="5.5" stroke-linecap="round"/>
    <rect x="-14" y="18" width="6" height="19" rx="3" fill="${color}" stroke="#451A03" stroke-width="1.5"/>
    <rect x="-5" y="19" width="6" height="18" rx="3" fill="${color}" stroke="#451A03" stroke-width="1.5"/>
    <rect x="6" y="19" width="6" height="18" rx="3" fill="${color}" stroke="#451A03" stroke-width="1.5"/>
    <rect x="14" y="18" width="6" height="19" rx="3" fill="${color}" stroke="#451A03" stroke-width="1.5"/>
    <ellipse cx="3" cy="14" rx="20" ry="13" fill="${color}" stroke="#451A03" stroke-width="1.7"/>
    <ellipse cx="-16" cy="-5" rx="6" ry="13" transform="rotate(18 -16 -5)" fill="#78350F" stroke="#451A03" stroke-width="1.5"/>
    <ellipse cx="14" cy="-5" rx="6" ry="13" transform="rotate(-18 14 -5)" fill="#78350F" stroke="#451A03" stroke-width="1.5"/>
    <circle cx="-1" cy="-7" r="14" fill="${color}" stroke="#451A03" stroke-width="1.7"/>
    <ellipse cx="-1" cy="-2" rx="7" ry="5" fill="#FEF3C7"/>
    <circle cx="-6" cy="-10" r="2.2" fill="#1E293B"/>
    <circle cx="4" cy="-10" r="2.2" fill="#1E293B"/>
    <ellipse cx="-1" cy="-4" rx="3" ry="2.2" fill="#1E293B"/>
    <path d="M-4,0 Q-1,3 2,0" fill="none" stroke="#451A03" stroke-width="1.4"/>
  </g>`;
}

function drawBunny(x, y, s = 1, scarfColor = null, fur = '#F8FAFC') {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <ellipse cx="-7" cy="-26" rx="5.5" ry="16" transform="rotate(-10 -7 -26)" fill="${fur}" stroke="#64748B" stroke-width="1.7"/>
    <ellipse cx="-7" cy="-26" rx="2.6" ry="11" transform="rotate(-10 -7 -26)" fill="#FBCFE8"/>
    <ellipse cx="7" cy="-26" rx="5.5" ry="16" transform="rotate(10 7 -26)" fill="${fur}" stroke="#64748B" stroke-width="1.7"/>
    <ellipse cx="7" cy="-26" rx="2.6" ry="11" transform="rotate(10 7 -26)" fill="#FBCFE8"/>
    <circle cx="15" cy="24" r="6" fill="${fur}" stroke="#64748B" stroke-width="1.5"/>
    <ellipse cx="0" cy="20" rx="15" ry="17" fill="${fur}" stroke="#64748B" stroke-width="1.8"/>
    <circle cx="0" cy="-2" r="14" fill="${fur}" stroke="#64748B" stroke-width="1.8"/>
    <circle cx="-5" cy="-4" r="2.2" fill="#1E293B"/>
    <circle cx="5" cy="-4" r="2.2" fill="#1E293B"/>
    <polygon points="-2,1 2,1 0,4" fill="#F472B6"/>
    ${scarfColor ? `<rect x="-12" y="9" width="24" height="7" rx="3.5" fill="${scarfColor}" stroke="#1E3A8A" stroke-width="1.3"/><path d="M5,14 L10,27 L3,26 L0,15 Z" fill="${scarfColor}" stroke="#1E3A8A" stroke-width="1.2"/>` : ''}
    <ellipse cx="-8" cy="36" rx="6" ry="3.5" fill="${fur}" stroke="#64748B" stroke-width="1.5"/>
    <ellipse cx="8" cy="36" rx="6" ry="3.5" fill="${fur}" stroke="#64748B" stroke-width="1.5"/>
  </g>`;
}

function drawBird(x, y, s = 1, color = '#38BDF8', wing = '#0284C7', flip = false, ghost = false) {
  const op = ghost ? 'opacity="0.35"' : '';
  const dash = ghost ? 'stroke-dasharray="4 3"' : '';
  return `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})" ${op}>
    <polygon points="-16,2 -25,-4 -24,6" fill="${wing}" stroke="#0F172A" stroke-width="1.3" ${dash}/>
    <ellipse cx="0" cy="2" rx="16" ry="11" fill="${color}" stroke="#0F172A" stroke-width="1.5" ${dash}/>
    <path d="M-6,0 Q2,-10 10,2 Q2,8 -6,0 Z" fill="${wing}" stroke="#0F172A" stroke-width="1.2" ${dash}/>
    <circle cx="11" cy="-6" r="8" fill="${color}" stroke="#0F172A" stroke-width="1.5" ${dash}/>
    <polygon points="18,-7 25,-4 18,-2" fill="#F59E0B" stroke="#92400E" stroke-width="1"/>
    <circle cx="13" cy="-8" r="1.8" fill="#0F172A"/>
    <path d="M-3,13 L-3,20 M4,13 L4,20" stroke="#92400E" stroke-width="1.8" stroke-linecap="round"/>
  </g>`;
}

function drawStar(cx, cy, r = 11, fill = '#FACC15', stroke = '#CA8A04') {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/>`;
}

function drawHeart(cx, cy, s = 1, fill = '#EF4444', stroke = '#991B1B', ghost = false) {
  return `<g transform="translate(${cx},${cy}) scale(${s})">
    <path d="M0,10 C-14,0 -16,-12 -6,-14 C-1,-15 0,-9 0,-9 C0,-9 1,-15 6,-14 C16,-12 14,0 0,10 Z"
      fill="${ghost ? 'none' : fill}" stroke="${ghost ? '#CBD5E1' : stroke}" stroke-width="${ghost ? 2 : 1.6}" ${ghost ? 'stroke-dasharray="3 3"' : ''}/>
  </g>`;
}

function drawPineTree(x, y, s = 1, colored = true) {
  const f1 = colored ? '#22C55E' : '#FFFFFF';
  const f2 = colored ? '#16A34A' : '#FFFFFF';
  const tr = colored ? '#92400E' : '#FFFFFF';
  const st = colored ? '#14532D' : '#334155';
  return `<g transform="translate(${x},${y}) scale(${s})">
    <rect x="-4" y="24" width="8" height="12" rx="1.5" fill="${tr}" stroke="${st}" stroke-width="1.6"/>
    <polygon points="0,-24 -16,0 16,0" fill="${f1}" stroke="${st}" stroke-width="1.8" stroke-linejoin="round"/>
    <polygon points="0,-10 -20,14 20,14" fill="${f2}" stroke="${st}" stroke-width="1.8" stroke-linejoin="round"/>
    <polygon points="0,2 -23,26 23,26" fill="${f1}" stroke="${st}" stroke-width="1.8" stroke-linejoin="round"/>
  </g>`;
}

function drawFlower(x, y, s = 1, colored = true) {
  const pet = colored ? '#FACC15' : '#FFFFFF';
  const cen = colored ? '#F97316' : '#FFFFFF';
  const st = colored ? '#A16207' : '#334155';
  let petals = '';
  for (let i = 0; i < 6; i++) {
    const a = (i * 60 * Math.PI) / 180;
    petals += `<circle cx="${(Math.cos(a) * 11).toFixed(1)}" cy="${(Math.sin(a) * 11).toFixed(1)}" r="7.2" fill="${pet}" stroke="${st}" stroke-width="1.6"/>`;
  }
  return `<g transform="translate(${x},${y}) scale(${s})">
    <line x1="0" y1="12" x2="0" y2="30" stroke="${colored ? '#16A34A' : '#475569'}" stroke-width="2.4" stroke-linecap="round"/>
    ${petals}
    <circle cx="0" cy="0" r="7.2" fill="${cen}" stroke="${st}" stroke-width="1.6"/>
  </g>`;
}

function drawApple(x, y, r = 14, color = '#EF4444') {
  const stroke = color === '#EF4444' ? '#991B1B' : '#166534';
  return `<g transform="translate(${x},${y})">
    <path d="M0,${-r} Q2,${-r - 7} 6,${-r - 6}" fill="none" stroke="#78350F" stroke-width="2.2" stroke-linecap="round"/>
    <ellipse cx="7" cy="${-r - 4}" rx="5" ry="2.8" transform="rotate(-25 7 ${-r - 4})" fill="#22C55E"/>
    <circle cx="0" cy="0" r="${r}" fill="${color}" stroke="${stroke}" stroke-width="1.8"/>
    <ellipse cx="${-r * 0.35}" cy="${-r * 0.3}" rx="${r * 0.22}" ry="${r * 0.35}" transform="rotate(-25 ${-r * 0.35} ${-r * 0.3})" fill="#FFFFFF" opacity="0.4"/>
  </g>`;
}

function drawStrawberry(x, y, s = 1, ghost = false) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M0,-12 C11,-12 14,-2 8,8 C4,14 -4,14 -8,8 C-14,-2 -11,-12 0,-12 Z"
      fill="${ghost ? 'none' : '#EF4444'}" stroke="${ghost ? '#CBD5E1' : '#991B1B'}" stroke-width="${ghost ? 2 : 1.7}" ${ghost ? 'stroke-dasharray="3 3"' : ''}/>
    ${ghost ? '' : `
      <path d="M-8,-12 Q0,-6 8,-12 Q3,-16 0,-18 Q-3,-16 -8,-12 Z" fill="#22C55E" stroke="#166534" stroke-width="1.2"/>
      <circle cx="-4" cy="-3" r="1.2" fill="#FEF08A"/><circle cx="4" cy="-3" r="1.2" fill="#FEF08A"/>
      <circle cx="0" cy="3" r="1.2" fill="#FEF08A"/><circle cx="-4" cy="6" r="1.1" fill="#FEF08A"/>
      <circle cx="4" cy="6" r="1.1" fill="#FEF08A"/>
    `}
  </g>`;
}

function drawBike(x, y, s = 1, color = '#3B82F6') {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <circle cx="-20" cy="18" r="15" fill="#F8FAFC" stroke="#1E293B" stroke-width="4"/>
    <circle cx="20" cy="18" r="15" fill="#F8FAFC" stroke="#1E293B" stroke-width="4"/>
    <circle cx="-20" cy="18" r="3" fill="#64748B"/>
    <circle cx="20" cy="18" r="3" fill="#64748B"/>
    <path d="M-20,18 L-2,18 L10,-2 L-10,-2 Z" fill="none" stroke="${color}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M10,-2 L20,18 M10,-2 L14,-11 L21,-11 M-10,-2 L-12,-10 M-18,-10 L-6,-10" fill="none" stroke="${color}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function drawTrike(x, y, s = 1, color = '#EF4444') {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <circle cx="-26" cy="18" r="12" fill="#F8FAFC" stroke="#1E293B" stroke-width="3.5"/>
    <circle cx="-11" cy="24" r="12" fill="#F8FAFC" stroke="#1E293B" stroke-width="3.5"/>
    <circle cx="20" cy="17" r="14" fill="#F8FAFC" stroke="#1E293B" stroke-width="3.8"/>
    <path d="M-26,18 L-11,24 M-18,21 L-4,4 L12,4 L20,17 M12,4 L14,-12 L22,-12 M-4,4 L-8,-6 M-15,-6 L-1,-6" fill="none" stroke="${color}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function drawKid(x, y, s = 1, shirt = '#3B82F6', hair = '#78350F', extra = '') {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <rect x="-8" y="22" width="6" height="16" rx="3" fill="#334155"/>
    <rect x="2" y="22" width="6" height="16" rx="3" fill="#334155"/>
    <rect x="-11" y="2" width="22" height="23" rx="8" fill="${shirt}" stroke="#1E293B" stroke-width="1.5"/>
    <circle cx="0" cy="-12" r="12" fill="#FED7AA" stroke="#78350F" stroke-width="1.5"/>
    <path d="M-12,-14 Q0,-28 12,-14 Z" fill="${hair}"/>
    <circle cx="-4" cy="-12" r="1.7" fill="#1E293B"/>
    <circle cx="4" cy="-12" r="1.7" fill="#1E293B"/>
    <path d="M-3,-6 Q0,-3 3,-6" fill="none" stroke="#78350F" stroke-width="1.4" stroke-linecap="round"/>
    ${extra}
  </g>`;
}

function drawBear(x, y, s = 1, chefHat = false) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <circle cx="-11" cy="-19" r="6" fill="#92400E" stroke="#451A03" stroke-width="1.5"/>
    <circle cx="11" cy="-19" r="6" fill="#92400E" stroke="#451A03" stroke-width="1.5"/>
    <circle cx="-11" cy="-19" r="2.8" fill="#FDE68A"/>
    <circle cx="11" cy="-19" r="2.8" fill="#FDE68A"/>
    <ellipse cx="0" cy="14" rx="17" ry="18" fill="#B45309" stroke="#451A03" stroke-width="1.7"/>
    <ellipse cx="0" cy="16" rx="10" ry="11" fill="#FDE68A"/>
    <ellipse cx="-18" cy="9" rx="7" ry="5" fill="#92400E" stroke="#451A03" stroke-width="1.5"/>
    <ellipse cx="18" cy="9" rx="7" ry="5" fill="#92400E" stroke="#451A03" stroke-width="1.5"/>
    <ellipse cx="-11" cy="31" rx="7" ry="5.5" fill="#92400E" stroke="#451A03" stroke-width="1.5"/>
    <ellipse cx="11" cy="31" rx="7" ry="5.5" fill="#92400E" stroke="#451A03" stroke-width="1.5"/>
    <circle cx="0" cy="-7" r="14" fill="#B45309" stroke="#451A03" stroke-width="1.7"/>
    <ellipse cx="0" cy="-2" rx="6.5" ry="5" fill="#FDE68A"/>
    <circle cx="-5" cy="-10" r="2" fill="#1E293B"/>
    <circle cx="5" cy="-10" r="2" fill="#1E293B"/>
    <ellipse cx="0" cy="-4" rx="2.8" ry="2" fill="#1E293B"/>
    ${chefHat ? `<path d="M-12,-20 L12,-20 L10,-28 C16,-32 12,-41 5,-38 C3,-44 -3,-44 -5,-38 C-12,-41 -16,-32 -10,-28 Z" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5"/>` : ''}
  </g>`;
}

function drawMarble(cx, cy, r = 9, color = '#3B82F6') {
  return `<g>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" stroke="#1E293B" stroke-width="1.4"/>
    <circle cx="${cx - r * 0.3}" cy="${cy - r * 0.3}" r="${r * 0.28}" fill="#FFFFFF" opacity="0.6"/>
  </g>`;
}

function drawCube(x, y, size = 18, fill = '#3B82F6', stroke = '#1D4ED8', ghost = false) {
  return `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="3.5"
    fill="${ghost ? 'none' : fill}" stroke="${ghost ? '#94A3B8' : stroke}" stroke-width="${ghost ? 1.8 : 1.7}" ${ghost ? 'stroke-dasharray="3 3"' : ''}/>`;
}

function drawMagnifier(x, y, r = 18) {
  return `<g transform="translate(${x},${y})">
    <line x1="${r * 0.7}" y1="${r * 0.7}" x2="${r * 1.65}" y2="${r * 1.65}" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="${r}" fill="#E0F2FE" fill-opacity="0.35" stroke="#0284C7" stroke-width="3.2"/>
    <path d="M${-r * 0.55},${-r * 0.3} A${r * 0.65},${r * 0.65} 0 0,1 ${-r * 0.1},${-r * 0.6}" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
  </g>`;
}

// =========================================================================
// 54 ВИЗУЕЛНЕ ПОМОЋНЕ СЛИКЕ (mislisa_01 .. mislisa_54)
// =========================================================================

export const MISLISA_VISUALS = {
  // 01: 3 мачке + 2 лава, тачкасти овал око ушију и шапа прве мачке
  mislisa_01: wrapSvg(`
    <line x1="25" y1="180" x2="515" y2="180" stroke="#A7F3D0" stroke-width="5" stroke-linecap="round"/>
    ${drawCat(78, 125, 1.08, '#F59E0B', '#D97706')}
    ${drawCat(175, 125, 1.08, '#94A3B8', '#475569')}
    ${drawCat(272, 125, 1.08, '#FB923C', '#C2410C')}
    ${drawLion(378, 125, 1.08)}
    ${drawLion(472, 125, 1.08)}
    <ellipse cx="80" cy="96" rx="26" ry="15" fill="none" stroke="#3B82F6" stroke-width="2.8" stroke-dasharray="5 4"/>
    <ellipse cx="80" cy="158" rx="30" ry="16" fill="none" stroke="#10B981" stroke-width="2.8" stroke-dasharray="5 4"/>
  `),

  // 02: 2 црвене, 3 плаве, 5 жутих коцкица улазе на послужавник, а 10 бледих излази у корпу
  mislisa_02: wrapSvg(`
    <!-- 2 црвене -->
    <rect x="20" y="20" width="90" height="48" rx="12" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="2"/>
    ${drawCube(42, 35, 19, '#EF4444', '#B91C1C')}${drawCube(68, 35, 19, '#EF4444', '#B91C1C')}
    <!-- 3 плаве -->
    <rect x="20" y="84" width="98" height="48" rx="12" fill="#EFF6FF" stroke="#93C5FD" stroke-width="2"/>
    ${drawCube(32, 99, 19, '#3B82F6', '#1D4ED8')}${drawCube(58, 99, 19, '#3B82F6', '#1D4ED8')}${drawCube(84, 99, 19, '#3B82F6', '#1D4ED8')}
    <!-- 5 жутих -->
    <rect x="20" y="148" width="136" height="52" rx="12" fill="#FEFCE8" stroke="#FDE047" stroke-width="2"/>
    ${[0,1,2,3,4].map((i) => drawCube(28 + i * 24, 164, 19, '#FACC15', '#CA8A04')).join('')}
    <!-- Стрелице ка дрвеном послужавнику -->
    <path d="M114,44 Q165,48 186,88" fill="none" stroke="#3B82F6" stroke-width="3" marker-end="url(#mh-arr-blue)"/>
    <path d="M122,108 L180,108" fill="none" stroke="#3B82F6" stroke-width="3" marker-end="url(#mh-arr-blue)"/>
    <path d="M160,172 Q178,164 190,132" fill="none" stroke="#3B82F6" stroke-width="3" marker-end="url(#mh-arr-blue)"/>
    <!-- Послужавник у средини -->
    <rect x="190" y="76" width="128" height="70" rx="16" fill="#FEF3C7" stroke="#B45309" stroke-width="4"/>
    <rect x="200" y="86" width="108" height="50" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5" stroke-dasharray="5 4"/>
    <!-- Тачкаста стрелица ка корпи са 10 обриса -->
    <path d="M324,111 L370,111" fill="none" stroke="#EF4444" stroke-width="3.2" stroke-dasharray="6 4" marker-end="url(#mh-arr-red)"/>
    <!-- Корпа са 10 празних обриса коцкица -->
    <path d="M380,62 L516,62 L506,174 L390,174 Z" fill="#F8FAFC" stroke="#64748B" stroke-width="3" stroke-linejoin="round"/>
    ${Array.from({ length: 10 }, (_, i) => drawCube(398 + (i % 5) * 21, 88 + Math.floor(i / 5) * 28, 16, '', '', true)).join('')}
  `),

  // 03: Стаза у парку са 10 клупа; 2 мајстора фарбају 2 клупе у црвено (све остају!)
  mislisa_03: wrapSvg(`
    <rect x="16" y="130" width="508" height="72" rx="14" fill="#DCFCE7"/>
    <path d="M16,158 Q270,144 524,158 L524,186 Q270,172 16,186 Z" fill="#FEF3C7"/>
    ${Array.from({ length: 10 }, (_, i) => {
      const bx = 30 + i * 48;
      const by = i % 2 === 0 ? 78 : 124;
      const isRed = i === 2 || i === 7;
      const col = isRed ? '#EF4444' : '#B45309';
      const st = isRed ? '#991B1B' : '#78350F';
      return `<g transform="translate(${bx},${by})">
        <rect x="0" y="0" width="38" height="9" rx="2.5" fill="${col}" stroke="${st}" stroke-width="1.5"/>
        <rect x="0" y="12" width="38" height="7" rx="2" fill="${col}" stroke="${st}" stroke-width="1.5"/>
        <line x1="6" y1="19" x2="6" y2="30" stroke="#334155" stroke-width="3"/>
        <line x1="32" y1="19" x2="32" y2="30" stroke="#334155" stroke-width="3"/>
      </g>`;
    }).join('')}
    <!-- Два мајстора са четком и кантицом црвене боје код 3. и 8. клупе -->
    ${[126, 366].map((mx, idx) => `
      <g transform="translate(${mx + 18},${idx === 0 ? 44 : 88})">
        <circle cx="0" cy="-10" r="9" fill="#FED7AA" stroke="#78350F" stroke-width="1.4"/>
        <path d="M-9,-14 L9,-14 L6,-21 L-6,-21 Z" fill="#3B82F6"/>
        <rect x="-8" y="-1" width="16" height="16" rx="5" fill="#60A5FA" stroke="#1D4ED8" stroke-width="1.4"/>
        <line x1="6" y1="6" x2="17" y2="17" stroke="#92400E" stroke-width="2.5"/>
        <rect x="14" y="15" width="7" height="8" rx="1.5" fill="#EF4444"/>
        <rect x="-22" y="10" width="12" height="13" rx="2" fill="#E2E8F0" stroke="#475569" stroke-width="1.4"/>
        <rect x="-22" y="10" width="12" height="4" fill="#EF4444"/>
      </g>
    `).join('')}
  `),

  // 04: Вага — лево 2 празне стаклене тегле, десно корпа са 6 кликера + тачкасте стрелице за дељење на пола
  mislisa_04: wrapSvg(`
    <!-- Основа ваге -->
    <polygon points="270,152 246,196 294,196" fill="#94A3B8" stroke="#475569" stroke-width="2.5"/>
    <line x1="115" y1="138" x2="425" y2="138" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
    <circle cx="270" cy="138" r="7" fill="#F59E0B" stroke="#92400E" stroke-width="2"/>
    <!-- Леви тас са 2 празне тегле -->
    <rect x="64" y="130" width="142" height="10" rx="5" fill="#CBD5E1" stroke="#475569" stroke-width="2"/>
    ${[92, 148].map((jx) => `
      <rect x="${jx}" y="68" width="40" height="60" rx="8" fill="#E0F2FE" fill-opacity="0.55" stroke="#0284C7" stroke-width="2.5"/>
      <rect x="${jx + 5}" y="60" width="30" height="8" rx="3" fill="#94A3B8" stroke="#475569" stroke-width="1.8"/>
    `).join('')}
    <!-- Десни тас са корпом и 6 кликера -->
    <rect x="334" y="130" width="142" height="10" rx="5" fill="#CBD5E1" stroke="#475569" stroke-width="2"/>
    <path d="M352,86 L458,86 L446,130 L364,130 Z" fill="#FDE68A" stroke="#B45309" stroke-width="2.5"/>
    ${['#EF4444','#3B82F6','#22C55E','#A855F7','#F97316','#EC4899'].map((c, i) =>
      drawMarble(376 + (i % 3) * 28, 102 + Math.floor(i / 3) * 18, 9, c)
    ).join('')}
    <!-- Тачкасте стрелице ка обе тегле -->
    <path d="M368,78 Q270,18 116,56" fill="none" stroke="#10B981" stroke-width="2.8" stroke-dasharray="6 4" marker-end="url(#mh-arr-green)"/>
    <path d="M376,82 Q285,36 172,56" fill="none" stroke="#3B82F6" stroke-width="2.8" stroke-dasharray="6 4" marker-end="url(#mh-arr-blue)"/>
  `),

  // 05: Коњ и мачак у профилу са јасно раздвојеним ногама + лупа код ногу
  mislisa_05: wrapSvg(`
    <line x1="30" y1="184" x2="510" y2="184" stroke="#4ADE80" stroke-width="6" stroke-linecap="round"/>
    <!-- Браон коњ у профилу (4 јасне ноге) -->
    <g transform="translate(155,112)">
      <path d="M-48,-6 Q-72,6 -66,30" fill="none" stroke="#451A03" stroke-width="7" stroke-linecap="round"/>
      <rect x="-42" y="20" width="9" height="48" rx="4" fill="#92400E" stroke="#451A03" stroke-width="1.8"/>
      <rect x="-24" y="22" width="9" height="46" rx="4" fill="#78350F" stroke="#451A03" stroke-width="1.8"/>
      <rect x="20" y="22" width="9" height="46" rx="4" fill="#92400E" stroke="#451A03" stroke-width="1.8"/>
      <rect x="38" y="20" width="9" height="48" rx="4" fill="#78350F" stroke="#451A03" stroke-width="1.8"/>
      <ellipse cx="0" cy="4" rx="54" ry="26" fill="#B45309" stroke="#451A03" stroke-width="2"/>
      <path d="M34,-12 L58,-52 L74,-44 L54,2 Z" fill="#B45309" stroke="#451A03" stroke-width="2"/>
      <ellipse cx="70" cy="-42" rx="22" ry="13" transform="rotate(20 70 -42)" fill="#B45309" stroke="#451A03" stroke-width="2"/>
      <polygon points="55,-56 61,-70 67,-54" fill="#92400E" stroke="#451A03" stroke-width="1.6"/>
      <circle cx="72" cy="-46" r="2.6" fill="#1E293B"/>
      <path d="M38,-22 Q46,-42 54,-54" fill="none" stroke="#451A03" stroke-width="6" stroke-linecap="round"/>
    </g>
    <!-- Наранџасти мачак у профилу (4 јасне ноге) -->
    <g transform="translate(385,134)">
      <path d="M26,-2 Q48,-18 42,-36" fill="none" stroke="#EA580C" stroke-width="6" stroke-linecap="round"/>
      <rect x="-24" y="14" width="7" height="34" rx="3.5" fill="#FB923C" stroke="#9A3412" stroke-width="1.6"/>
      <rect x="-11" y="15" width="7" height="33" rx="3.5" fill="#F97316" stroke="#9A3412" stroke-width="1.6"/>
      <rect x="8" y="15" width="7" height="33" rx="3.5" fill="#FB923C" stroke="#9A3412" stroke-width="1.6"/>
      <rect x="20" y="14" width="7" height="34" rx="3.5" fill="#F97316" stroke="#9A3412" stroke-width="1.6"/>
      <ellipse cx="2" cy="4" rx="30" ry="17" fill="#FB923C" stroke="#9A3412" stroke-width="1.8"/>
      <circle cx="-26" cy="-12" r="15" fill="#FB923C" stroke="#9A3412" stroke-width="1.8"/>
      <polygon points="-37,-22 -34,-36 -25,-24" fill="#FB923C" stroke="#9A3412" stroke-width="1.6"/>
      <polygon points="-24,-25 -17,-36 -14,-22" fill="#FB923C" stroke="#9A3412" stroke-width="1.6"/>
      <circle cx="-31" cy="-14" r="2.2" fill="#1E293B"/>
    </g>
    ${drawMagnifier(275, 160, 22)}
  `),

  // 06: 5 плавих птица на грани (3 бледе лете лево уз стрелице), 2 жуте долећу са десна
  mislisa_06: wrapSvg(`
    <!-- Грана -->
    <path d="M50,152 Q270,136 470,148" fill="none" stroke="#92400E" stroke-width="11" stroke-linecap="round"/>
    <!-- 3 бледа обриса на грани + стрелице нагоре ка лево -->
    ${[125, 185, 245].map((bx, i) => `
      ${drawBird(bx, 126, 0.85, '#38BDF8', '#0284C7', true, true)}
      <path d="M${bx - 4},104 Q${bx - 36},68 ${bx - 56},44" fill="none" stroke="#EF4444" stroke-width="2.5" stroke-dasharray="5 3" marker-end="url(#mh-arr-red)"/>
      ${drawBird(bx - 58, 36 + i * 8, 0.72, '#38BDF8', '#0284C7', true, false)}
    `).join('')}
    <!-- 2 плаве остају на грани -->
    ${drawBird(308, 126, 0.9, '#38BDF8', '#0284C7', false, false)}
    ${drawBird(364, 128, 0.9, '#38BDF8', '#0284C7', false, false)}
    <!-- 2 жуте долећу са десна -->
    ${drawBird(472, 48, 0.85, '#FACC15', '#EAB308', true, false)}
    ${drawBird(498, 92, 0.85, '#FACC15', '#EAB308', true, false)}
    <path d="M452,58 Q425,84 405,112" fill="none" stroke="#10B981" stroke-width="2.8" marker-end="url(#mh-arr-green)"/>
    <path d="M476,102 Q446,115 414,124" fill="none" stroke="#10B981" stroke-width="2.8" marker-end="url(#mh-arr-green)"/>
  `),

  // 07: Тегла пуна жирова у средини; лево кружна замена 6 жирова, десно кружна замена 8 жирова
  mislisa_07: wrapSvg(`
    <!-- Велика тегла у средини -->
    <rect x="215" y="56" width="110" height="136" rx="22" fill="#E0F2FE" fill-opacity="0.5" stroke="#0284C7" stroke-width="3.5"/>
    <rect x="232" y="40" width="76" height="18" rx="6" fill="#CBD5E1" stroke="#475569" stroke-width="2.5"/>
    ${Array.from({ length: 20 }, (_, i) => {
      const ax = 232 + (i % 5) * 19;
      const ay = 104 + Math.floor(i / 5) * 20;
      return `<g transform="translate(${ax},${ay})"><ellipse cx="0" cy="2" rx="6.5" ry="7.5" fill="#D97706" stroke="#78350F" stroke-width="1.2"/><path d="M-7,-2 Q0,-8 7,-2 Z" fill="#78350F"/></g>`;
    }).join('')}
    <!-- Лево: 6 жирова излази и 6 улази (кружне стрелице) -->
    <rect x="26" y="72" width="108" height="84" rx="16" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.2"/>
    ${Array.from({ length: 6 }, (_, i) => {
      const ax = 50 + (i % 3) * 30;
      const ay = 98 + Math.floor(i / 3) * 32;
      return `<g transform="translate(${ax},${ay})"><ellipse cx="0" cy="2" rx="7" ry="8" fill="#D97706" stroke="#78350F" stroke-width="1.3"/><path d="M-7.5,-2 Q0,-9 7.5,-2 Z" fill="#78350F"/></g>`;
    }).join('')}
    <path d="M210,82 Q174,56 138,82" fill="none" stroke="#EF4444" stroke-width="3" marker-end="url(#mh-arr-red)"/>
    <path d="M138,144 Q174,170 210,144" fill="none" stroke="#10B981" stroke-width="3" marker-end="url(#mh-arr-green)"/>
    <!-- Десно: 8 жирова улази и 8 излази -->
    <rect x="406" y="72" width="112" height="84" rx="16" fill="#ECFDF5" stroke="#10B981" stroke-width="2.2"/>
    ${Array.from({ length: 8 }, (_, i) => {
      const ax = 424 + (i % 4) * 25;
      const ay = 98 + Math.floor(i / 4) * 32;
      return `<g transform="translate(${ax},${ay})"><ellipse cx="0" cy="2" rx="6.5" ry="7.5" fill="#D97706" stroke="#78350F" stroke-width="1.2"/><path d="M-7,-2 Q0,-8 7,-2 Z" fill="#78350F"/></g>`;
    }).join('')}
    <path d="M330,82 Q368,56 402,82" fill="none" stroke="#10B981" stroke-width="3" marker-end="url(#mh-arr-green)"/>
    <path d="M402,144 Q368,170 330,144" fill="none" stroke="#EF4444" stroke-width="3" marker-end="url(#mh-arr-red)"/>
  `),

  // 08: Зека Ушко (са плавим шалом) + 3 другара, сви у једном тачкастом ласу + кругови око ушију
  mislisa_08: wrapSvg(`
    <ellipse cx="272" cy="118" rx="236" ry="86" fill="#F0FDF4" stroke="#22C55E" stroke-width="3" stroke-dasharray="8 6"/>
    ${drawBunny(110, 132, 1.05, '#3B82F6', '#FFFFFF')}
    <path d="M150,136 L186,136" fill="none" stroke="#3B82F6" stroke-width="3" stroke-dasharray="5 3" marker-end="url(#mh-arr-blue)"/>
    ${drawBunny(234, 132, 1.05, null, '#FEF3C7')}
    ${drawBunny(338, 132, 1.05, null, '#F1F5F9')}
    ${drawBunny(442, 132, 1.05, null, '#FDE68A')}
    ${[110, 234, 338, 442].map((bx) => `<ellipse cx="${bx}" cy="98" rx="24" ry="20" fill="none" stroke="#F97316" stroke-width="2.5" stroke-dasharray="4 3"/>`).join('')}
  `),

  // 09: Папир са 10 јелкица: прве 2 обојене зелено, 8 необојених обриса + зелена бојица
  mislisa_09: wrapSvg(`
    <rect x="24" y="20" width="492" height="176" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2.5"/>
    ${Array.from({ length: 10 }, (_, i) => {
      const col = i % 5;
      const row = Math.floor(i / 5);
      return drawPineTree(82 + col * 84, 64 + row * 82, 0.9, i < 2);
    }).join('')}
    <!-- Зелена бојица -->
    <g transform="translate(476,125) rotate(-25)">
      <rect x="-7" y="-34" width="14" height="54" rx="3" fill="#22C55E" stroke="#14532D" stroke-width="1.8"/>
      <polygon points="-7,20 7,20 0,36" fill="#FDE68A" stroke="#78350F" stroke-width="1.5"/>
      <polygon points="-2.5,30 2.5,30 0,36" fill="#16A34A"/>
    </g>
  `),

  // 10: Дрвени рачунаљка-штапић са 10 куглица + златна звезда изнад последње (10.)
  mislisa_10: wrapSvg(`
    <rect x="34" y="88" width="18" height="90" rx="6" fill="#B45309" stroke="#78350F" stroke-width="2"/>
    <rect x="488" y="88" width="18" height="90" rx="6" fill="#B45309" stroke="#78350F" stroke-width="2"/>
    <rect x="28" y="172" width="484" height="16" rx="7" fill="#92400E" stroke="#78350F" stroke-width="2"/>
    <line x1="52" y1="126" x2="488" y2="126" stroke="#64748B" stroke-width="5"/>
    ${Array.from({ length: 10 }, (_, i) => {
      const colors = ['#EF4444','#F97316','#FACC15','#22C55E','#06B6D4','#3B82F6','#6366F1','#A855F7','#EC4899','#F59E0B'];
      const cx = 82 + i * 36;
      const isLast = i === 9;
      return `<ellipse cx="${cx}" cy="126" rx="15" ry="22" fill="${colors[i]}" stroke="${isLast ? '#B45309' : '#1E293B'}" stroke-width="${isLast ? 3.2 : 1.8}"/>`;
    }).join('')}
    ${drawStar(406, 56, 22, '#FACC15', '#B45309')}
    <path d="M406,82 L406,98" fill="none" stroke="#F59E0B" stroke-width="3" marker-end="url(#mh-arr-orange)"/>
  `),

  // 11: Затворена поклон-кутија (замишљени број) на столу + додајемо 5 златних и 4 плаве звезде, а кутију односимо
  mislisa_11: wrapSvg(`
    <!-- Сто -->
    <rect x="36" y="166" width="468" height="16" rx="6" fill="#D97706" stroke="#78350F" stroke-width="2"/>
    <!-- Тајна кутија на столу (и иста кутија која се односи горе) -->
    <g transform="translate(82,110)">
      <rect x="0" y="0" width="56" height="54" rx="8" fill="#A855F7" stroke="#581C87" stroke-width="2.2" opacity="0.45" stroke-dasharray="5 3"/>
      <rect x="24" y="0" width="8" height="54" fill="#FDE047" opacity="0.5"/>
      <rect x="0" y="22" width="56" height="8" fill="#FDE047" opacity="0.5"/>
    </g>
    <path d="M110,104 L110,64" fill="none" stroke="#EF4444" stroke-width="3" stroke-dasharray="5 3" marker-end="url(#mh-arr-red)"/>
    <g transform="translate(86,16) scale(0.8)">
      <rect x="0" y="0" width="56" height="54" rx="8" fill="#A855F7" stroke="#581C87" stroke-width="2.2"/>
      <rect x="24" y="0" width="8" height="54" fill="#FDE047"/>
      <rect x="0" y="22" width="56" height="8" fill="#FDE047"/>
    </g>
    <!-- 5 златних звезда -->
    <rect x="190" y="90" width="144" height="68" rx="14" fill="#FEFCE8" stroke="#FACC15" stroke-width="2.2"/>
    ${[0,1,2,3,4].map((i) => drawStar(212 + (i % 3) * 44 + (i >= 3 ? 22 : 0), 112 + Math.floor(i / 3) * 28, 12, '#FACC15', '#B45309')).join('')}
    <path d="M262,48 L262,82" fill="none" stroke="#10B981" stroke-width="3" marker-end="url(#mh-arr-green)"/>
    <!-- 4 плаве звезде -->
    <rect x="356" y="90" width="132" height="68" rx="14" fill="#EFF6FF" stroke="#60A5FA" stroke-width="2.2"/>
    ${[0,1,2,3].map((i) => drawStar(392 + (i % 2) * 58, 112 + Math.floor(i / 2) * 28, 12, '#3B82F6', '#1D4ED8')).join('')}
    <path d="M422,48 L422,82" fill="none" stroke="#10B981" stroke-width="3" marker-end="url(#mh-arr-green)"/>
  `),

  // 12: Картон за 10 јаја: 9 пуних + 1 празно; поред 2 празне чинијице са стрелицама ка том 1 празном месту
  mislisa_12: wrapSvg(`
    <rect x="30" y="48" width="290" height="126" rx="18" fill="#FEF3C7" stroke="#D97706" stroke-width="3"/>
    ${Array.from({ length: 10 }, (_, i) => {
      const cx = 66 + (i % 5) * 54;
      const cy = 84 + Math.floor(i / 5) * 54;
      const empty = i === 9;
      return `
        <circle cx="${cx}" cy="${cy}" r="22" fill="${empty ? '#FFFFFF' : '#FDE68A'}" stroke="${empty ? '#EF4444' : '#B45309'}" stroke-width="${empty ? 2.8 : 1.8}" ${empty ? 'stroke-dasharray="5 3"' : ''}/>
        ${empty ? '' : `<ellipse cx="${cx}" cy="${cy}" rx="14" ry="17" fill="#D97706" stroke="#78350F" stroke-width="1.6"/>
          <ellipse cx="${cx - 4}" cy="${cy - 5}" rx="3.5" ry="5.5" fill="#FEF3C7" opacity="0.5"/>`}
      `;
    }).join('')}
    <!-- 2 чинијице са десне стране -->
    ${[68, 152].map((by, idx) => `
      <path d="M412,${by} Q456,${by + 38} 500,${by} Z" fill="${idx === 0 ? '#DBEAFE' : '#FCE7F3'}" stroke="${idx === 0 ? '#2563EB' : '#DB2777'}" stroke-width="2.5"/>
      <ellipse cx="456" cy="${by}" rx="44" ry="9" fill="#FFFFFF" stroke="${idx === 0 ? '#2563EB' : '#DB2777'}" stroke-width="2"/>
    `).join('')}
    <path d="M408,76 Q360,96 312,130" fill="none" stroke="#3B82F6" stroke-width="2.8" stroke-dasharray="5 3" marker-end="url(#mh-arr-blue)"/>
    <path d="M408,158 Q364,158 314,144" fill="none" stroke="#F97316" stroke-width="2.8" stroke-dasharray="5 3" marker-end="url(#mh-arr-orange)"/>
  `),

  // 13: Грана са 7 гнезда: 3 птице мирно седе (зелени тачкасти круг), 4 гнезда празна са вртлозима ветра
  mislisa_13: wrapSvg(`
    <path d="M24,154 Q270,138 516,154" fill="none" stroke="#92400E" stroke-width="12" stroke-linecap="round"/>
    <ellipse cx="136" cy="126" rx="108" ry="54" fill="#F0FDF4" fill-opacity="0.7" stroke="#10B981" stroke-width="3" stroke-dasharray="7 5"/>
    ${Array.from({ length: 7 }, (_, i) => {
      const nx = 64 + i * 68;
      const ny = 144;
      return `
        <path d="M${nx - 24},${ny} Q${nx},${ny + 22} ${nx + 24},${ny} Z" fill="#B45309" stroke="#78350F" stroke-width="1.8"/>
        <ellipse cx="${nx}" cy="${ny}" rx="24" ry="6" fill="#D97706" stroke="#78350F" stroke-width="1.5"/>
        ${i < 3
          ? drawBird(nx, ny - 14, 0.78, '#38BDF8', '#0284C7', false, false)
          : `<path d="M${nx},${ny - 14} Q${nx - 10},${ny - 42} ${nx + 8},${ny - 64} Q${nx + 18},${ny - 76} ${nx + 4},${ny - 84}" fill="none" stroke="#94A3B8" stroke-width="2.6" stroke-dasharray="5 4" stroke-linecap="round" marker-end="url(#mh-arr-slate)"/>`
        }
      `;
    }).join('')}
  `),

  // 14: 5 празних дрвених плочица у низу + зелена стрелица лево и плава стрелица десно
  mislisa_14: wrapSvg(`
    <rect x="26" y="136" width="488" height="22" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
    ${Array.from({ length: 5 }, (_, i) => `
      <rect x="${112 + i * 66}" y="76" width="54" height="58" rx="10" fill="#FFFBEB" stroke="#B45309" stroke-width="3"/>
      <rect x="${120 + i * 66}" y="84" width="38" height="42" rx="6" fill="none" stroke="#F59E0B" stroke-width="2" stroke-dasharray="4 3"/>
    `).join('')}
    <!-- Стрелица лево (зелена) -->
    <path d="M98,105 L44,105" fill="none" stroke="#10B981" stroke-width="6" stroke-linecap="round" marker-end="url(#mh-arr-green)"/>
    <!-- Стрелица десно (плава) -->
    <path d="M442,105 L496,105" fill="none" stroke="#3B82F6" stroke-width="6" stroke-linecap="round" marker-end="url(#mh-arr-blue)"/>
  `),

  // 15: Стаза камења преко потока: 9 малих сивих, па велики плави (10), још 4 камена, црвена заставица пре велике стене (15)
  mislisa_15: wrapSvg(`
    <path d="M12,130 Q140,86 270,130 T528,124 L528,186 Q390,154 270,186 T12,186 Z" fill="#BAE6FD"/>
    ${Array.from({ length: 9 }, (_, i) => `<ellipse cx="${34 + i * 26}" cy="${128 + (i % 2) * 8}" rx="10" ry="7.5" fill="#CBD5E1" stroke="#64748B" stroke-width="1.6"/>`).join('')}
    <!-- 10: велики плави камен -->
    <ellipse cx="282" cy="130" rx="17" ry="12" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2.5"/>
    <!-- 11, 12, 13, 14 -->
    ${[0,1,2,3].map((i) => `<ellipse cx="${322 + i * 32}" cy="${134 - (i % 2) * 8}" rx="13" ry="10" fill="#60A5FA" stroke="#1D4ED8" stroke-width="2"/>`).join('')}
    <!-- Црвена стоп заставица пре велике стене (15) -->
    <line x1="444" y1="68" x2="444" y2="128" stroke="#475569" stroke-width="3.5" stroke-linecap="round"/>
    <polygon points="444,68 474,80 444,92" fill="#EF4444" stroke="#991B1B" stroke-width="1.5"/>
    <!-- Велика стена -->
    <path d="M466,156 Q466,104 498,104 Q526,104 526,156 Z" fill="#64748B" stroke="#334155" stroke-width="2.5"/>
    <!-- Лук изнад двоцифрених мањих од 15 -->
    <path d="M268,94 Q348,54 432,94" fill="none" stroke="#10B981" stroke-width="3" stroke-dasharray="6 4"/>
  `),

  // 16: Две торте: розе са 4 свећице и плава са 7 свећица + тачкаста линија поравнања за прве 4 свећице
  mislisa_16: wrapSvg(`
    <!-- Мања розе торта (4 свећице) -->
    <rect x="74" y="128" width="144" height="58" rx="14" fill="#FBCFE8" stroke="#DB2777" stroke-width="2.5"/>
    <path d="M74,142 Q92,154 110,142 Q128,154 146,142 Q164,154 182,142 Q200,154 218,142 L218,128 L74,128 Z" fill="#F472B6"/>
    ${[0,1,2,3].map((i) => {
      const cx = 100 + i * 30;
      return `<rect x="${cx - 4}" y="86" width="8" height="42" rx="3" fill="#FEF08A" stroke="#CA8A04" stroke-width="1.5"/>
        <ellipse cx="${cx}" cy="76" rx="4.5" ry="8" fill="#F97316"/>`;
    }).join('')}
    <!-- Већа плава торта (7 свећица) -->
    <rect x="278" y="128" width="218" height="58" rx="14" fill="#BFDBFE" stroke="#2563EB" stroke-width="2.5"/>
    <path d="M278,142 Q296,154 314,142 Q332,154 350,142 Q368,154 386,142 Q404,154 422,142 Q440,154 458,142 Q476,154 496,142 L496,128 L278,128 Z" fill="#60A5FA"/>
    ${[0,1,2,3,4,5,6].map((i) => {
      const cx = 304 + i * 28;
      const extra = i >= 4;
      return `<rect x="${cx - 4}" y="86" width="8" height="42" rx="3" fill="${extra ? '#34D399' : '#FEF08A'}" stroke="${extra ? '#047857' : '#CA8A04'}" stroke-width="1.5"/>
        <ellipse cx="${cx}" cy="76" rx="4.5" ry="8" fill="#F97316"/>`;
    }).join('')}
    <!-- Преграда после 4. свећице + тачкасти оквир око вишка -->
    <line x1="402" y1="62" x2="402" y2="132" stroke="#10B981" stroke-width="2.5" stroke-dasharray="5 4"/>
    <rect x="406" y="64" width="84" height="66" rx="10" fill="none" stroke="#10B981" stroke-width="2.6" stroke-dasharray="5 4"/>
  `),

  // 17: Отворена корпа са 3 црвене и 4 зелене јабуке + зека са облачићем крушке и '?'
  mislisa_17: wrapSvg(`
    <!-- Отворена плетена корпа -->
    <ellipse cx="195" cy="118" rx="132" ry="44" fill="#FEF3C7" stroke="#B45309" stroke-width="3.5"/>
    ${[122, 165, 208].map((ax) => drawApple(ax, 108, 16, '#EF4444')).join('')}
    ${[138, 182, 226, 268].map((ax) => drawApple(ax, 128, 16, '#22C55E')).join('')}
    <path d="M64,122 Q195,168 326,122 L304,186 Q195,204 86,186 Z" fill="#D97706" stroke="#78350F" stroke-width="3"/>
    <path d="M88,150 Q195,180 302,150 M96,172 Q195,194 294,172" fill="none" stroke="#92400E" stroke-width="2.2"/>
    <!-- Радознали зека и облачић са крушком -->
    ${drawBunny(402, 146, 0.95, null, '#FFFFFF')}
    <ellipse cx="456" cy="58" rx="54" ry="36" fill="#F8FAFC" stroke="#64748B" stroke-width="2.4"/>
    <circle cx="418" cy="96" r="6" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/>
    <circle cx="410" cy="108" r="3.5" fill="#F8FAFC" stroke="#64748B" stroke-width="1.6"/>
    <!-- Крушка + ? -->
    <path d="M438,44 C446,44 452,58 452,66 C452,75 445,80 438,80 C431,80 424,75 424,66 C424,58 430,44 438,44 Z" fill="#A3E635" stroke="#4D7C0F" stroke-width="1.8"/>
    <path d="M438,44 L440,36" stroke="#78350F" stroke-width="2.2"/>
    <text x="476" y="72" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="900" font-size="30" fill="#EF4444">?</text>
  `),

  // 18: Плави послужавник са 1 везаним снопом од 10 оловака + жути са 9 слободних оловака
  mislisa_18: wrapSvg(`
    <!-- Леви плави послужавник (1 сноп од 10) -->
    <rect x="34" y="34" width="196" height="156" rx="18" fill="#EFF6FF" stroke="#3B82F6" stroke-width="3"/>
    ${Array.from({ length: 10 }, (_, i) => {
      const px = 82 + i * 10;
      return `<rect x="${px}" y="62" width="8" height="96" rx="2" fill="${i % 2 === 0 ? '#60A5FA' : '#3B82F6'}" stroke="#1D4ED8" stroke-width="1.2"/>
        <polygon points="${px},62 ${px + 8},62 ${px + 4},50" fill="#FDE68A" stroke="#92400E" stroke-width="1"/>`;
    }).join('')}
    <!-- Црвена машна око снопа -->
    <rect x="76" y="106" width="110" height="12" rx="5" fill="#EF4444" stroke="#991B1B" stroke-width="1.6"/>
    <!-- Десни жути послужавник (9 појединачних) -->
    <rect x="262" y="34" width="244" height="156" rx="18" fill="#FEFCE8" stroke="#EAB308" stroke-width="3"/>
    ${Array.from({ length: 9 }, (_, i) => {
      const px = 282 + i * 24;
      return `<rect x="${px}" y="66" width="9" height="92" rx="2" fill="#FB923C" stroke="#9A3412" stroke-width="1.2"/>
        <polygon points="${px},66 ${px + 9},66 ${px + 4.5},54" fill="#FDE68A" stroke="#92400E" stroke-width="1"/>`;
    }).join('')}
  `),

  // 19: Дрвени сто са 4 свеће: 2 горе, 2 угашене са димићем — све 4 и даље стоје на столу
  mislisa_19: wrapSvg(`
    <rect x="34" y="168" width="472" height="18" rx="7" fill="#B45309" stroke="#78350F" stroke-width="2.5"/>
    ${[
      { x: 112, col: '#F87171', lit: true },
      { x: 218, col: '#60A5FA', lit: true },
      { x: 324, col: '#34D399', lit: false },
      { x: 430, col: '#FBBF24', lit: false }
    ].map((c) => `
      <ellipse cx="${c.x}" cy="166" rx="28" ry="6" fill="#CBD5E1" stroke="#475569" stroke-width="2"/>
      <rect x="${c.x - 14}" y="94" width="28" height="70" rx="6" fill="${c.col}" stroke="#334155" stroke-width="2"/>
      <line x1="${c.x}" y1="94" x2="${c.x}" y2="82" stroke="#1E293B" stroke-width="2.5"/>
      ${c.lit
        ? `<ellipse cx="${c.x}" cy="64" rx="11" ry="18" fill="#F97316"/><ellipse cx="${c.x}" cy="68" rx="6" ry="10" fill="#FEF08A"/>`
        : `<path d="M${c.x},78 Q${c.x - 10},64 ${c.x + 6},50 Q${c.x + 14},38 ${c.x - 4},28" fill="none" stroke="#94A3B8" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 3"/>`
      }
    `).join('')}
  `),

  // 20: Колица за сладолед лево; ред од 3 детета + Милица (црвена машна, тачкасти круг) + 4 детета иза
  mislisa_20: wrapSvg(`
    <!-- Колица за сладолед -->
    <g transform="translate(24,62)">
      <path d="M6,20 L74,20 L80,38 L0,38 Z" fill="#F472B6" stroke="#BE185D" stroke-width="2"/>
      <rect x="8" y="38" width="64" height="58" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/>
      <circle cx="24" cy="104" r="11" fill="#475569"/><circle cx="56" cy="104" r="11" fill="#475569"/>
      <polygon points="32,36 48,36 40,56" fill="#F59E0B"/><circle cx="40" cy="30" r="9" fill="#EC4899"/>
    </g>
    <!-- 3 детета испред -->
    ${[142, 190, 238].map((kx, i) => drawKid(kx, 134, 0.92, ['#60A5FA','#34D399','#FBBF24'][i], '#78350F')).join('')}
    <!-- Милица у средини са црвеном машном у тачкастом кругу -->
    <ellipse cx="294" cy="130" rx="28" ry="48" fill="#FEF2F2" stroke="#EF4444" stroke-width="2.8" stroke-dasharray="6 4"/>
    ${drawKid(294, 134, 0.95, '#F472B6', '#92400E', '<polygon points="-10,-26 0,-21 -10,-16" fill="#EF4444"/><polygon points="10,-26 0,-21 10,-16" fill="#EF4444"/><circle cx="0" cy="-21" r="3" fill="#B91C1C"/>')}
    <!-- 4 детета иза -->
    ${[350, 398, 446, 494].map((kx, i) => drawKid(kx, 134, 0.92, ['#A78BFA','#FB923C','#38BDF8','#4ADE80'][i], '#451A03')).join('')}
  `),

  // 21: Отворена кутија за 12 колачића (2x6): 5 пуних лево, 7 празних корпица десно
  mislisa_21: wrapSvg(`
    <rect x="34" y="32" width="472" height="156" rx="18" fill="#FFF1F2" stroke="#FB7185" stroke-width="3.2"/>
    ${Array.from({ length: 12 }, (_, i) => {
      const col = i % 6;
      const row = Math.floor(i / 6);
      const cx = 82 + col * 74;
      const cy = 78 + row * 68;
      const filled = i < 5;
      return `
        <path d="M${cx - 20},${cy + 4} L${cx + 20},${cy + 4} L${cx + 15},${cy + 24} L${cx - 15},${cy + 24} Z"
          fill="${filled ? '#FDE68A' : '#FFFFFF'}" stroke="${filled ? '#B45309' : '#CBD5E1'}" stroke-width="2" ${filled ? '' : 'stroke-dasharray="4 3"'}/>
        ${filled
          ? `<path d="M${cx - 21},${cy + 5} Q${cx},${cy - 24} ${cx + 21},${cy + 5} Z" fill="#F472B6" stroke="#BE185D" stroke-width="1.8"/>
             <circle cx="${cx}" cy="${cy - 12}" r="4.5" fill="#EF4444"/>`
          : `<ellipse cx="${cx}" cy="${cy + 4}" rx="18" ry="5" fill="none" stroke="#CBD5E1" stroke-width="1.8" stroke-dasharray="3 3"/>`
        }
      `;
    }).join('')}
  `),

  // 22: Два дечака играју исту партију шаха заједно, зидни сат (без бројева) изнад
  mislisa_22: wrapSvg(`
    <!-- Зидни сат (без бројева) -->
    <circle cx="270" cy="48" r="30" fill="#FFFFFF" stroke="#3B82F6" stroke-width="4"/>
    ${Array.from({ length: 12 }, (_, i) => {
      const a = (i * 30 * Math.PI) / 180;
      return `<line x1="${(270 + Math.cos(a) * 22).toFixed(1)}" y1="${(48 + Math.sin(a) * 22).toFixed(1)}" x2="${(270 + Math.cos(a) * 26).toFixed(1)}" y2="${(48 + Math.sin(a) * 26).toFixed(1)}" stroke="#64748B" stroke-width="2"/>`;
    }).join('')}
    <line x1="270" y1="48" x2="270" y2="29" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
    <line x1="270" y1="48" x2="285" y2="48" stroke="#EF4444" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="270" cy="48" r="3.2" fill="#1E293B"/>
    <!-- Дечак лево и дечак десно -->
    ${drawKid(130, 140, 1.15, '#3B82F6', '#78350F')}
    ${drawKid(410, 140, 1.15, '#10B981', '#1E293B')}
    <!-- Сто и шаховска табла -->
    <rect x="172" y="148" width="196" height="16" rx="6" fill="#B45309" stroke="#78350F" stroke-width="2"/>
    <rect x="188" y="164" width="14" height="36" fill="#92400E"/>
    <rect x="338" y="164" width="14" height="36" fill="#92400E"/>
    <rect x="206" y="128" width="128" height="20" rx="3" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
    ${Array.from({ length: 8 }, (_, i) => `<rect x="${206 + i * 16}" y="128" width="16" height="10" fill="${i % 2 === 0 ? '#1E293B' : '#FFFFFF'}"/><rect x="${206 + i * 16}" y="138" width="16" height="10" fill="${i % 2 === 1 ? '#1E293B' : '#FFFFFF'}"/>`).join('')}
    <!-- Пар фигура -->
    <circle cx="228" cy="122" r="5" fill="#F8FAFC" stroke="#1E293B" stroke-width="1.5"/>
    <circle cx="310" cy="122" r="5" fill="#334155" stroke="#0F172A" stroke-width="1.5"/>
  `),

  // 23: Две кокошке (по 2 ноге) и једно прасе (4 ноге) на линији тла
  mislisa_23: wrapSvg(`
    <line x1="36" y1="184" x2="504" y2="184" stroke="#4ADE80" stroke-width="6" stroke-linecap="round"/>
    ${[124, 250].map((hx) => `
      <g transform="translate(${hx},126)">
        <line x1="-6" y1="22" x2="-6" y2="54" stroke="#D97706" stroke-width="4" stroke-linecap="round"/>
        <line x1="10" y1="22" x2="10" y2="54" stroke="#D97706" stroke-width="4" stroke-linecap="round"/>
        <path d="M-12,54 L-1,54 M4,54 L16,54" stroke="#D97706" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse cx="0" cy="8" rx="26" ry="20" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/>
        <path d="M-24,2 L-38,-14 L-32,8 Z" fill="#FDE68A" stroke="#B45309" stroke-width="1.6"/>
        <circle cx="20" cy="-12" r="13" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/>
        <path d="M13,-24 Q18,-34 22,-25 Q26,-33 28,-22" fill="#EF4444" stroke="#991B1B" stroke-width="1.4"/>
        <polygon points="31,-14 41,-10 31,-6" fill="#F59E0B"/>
        <circle cx="23" cy="-14" r="2.2" fill="#1E293B"/>
      </g>
    `).join('')}
    <!-- Розе прасе (4 јасне ноге) -->
    <g transform="translate(402,126)">
      <path d="M36,-2 Q50,-8 44,4 Q38,10 48,10" fill="none" stroke="#EC4899" stroke-width="3" stroke-linecap="round"/>
      <rect x="-26" y="20" width="8" height="35" rx="4" fill="#F472B6" stroke="#BE185D" stroke-width="1.6"/>
      <rect x="-12" y="21" width="8" height="34" rx="4" fill="#EC4899" stroke="#BE185D" stroke-width="1.6"/>
      <rect x="10" y="21" width="8" height="34" rx="4" fill="#F472B6" stroke="#BE185D" stroke-width="1.6"/>
      <rect x="24" y="20" width="8" height="35" rx="4" fill="#EC4899" stroke="#BE185D" stroke-width="1.6"/>
      <ellipse cx="4" cy="6" rx="36" ry="23" fill="#FBCFE8" stroke="#DB2777" stroke-width="2.2"/>
      <circle cx="-30" cy="-4" r="18" fill="#FBCFE8" stroke="#DB2777" stroke-width="2.2"/>
      <polygon points="-40,-18 -34,-30 -26,-18" fill="#F472B6" stroke="#BE185D" stroke-width="1.5"/>
      <ellipse cx="-44" cy="0" rx="8" ry="6" fill="#F472B6" stroke="#BE185D" stroke-width="1.6"/>
      <circle cx="-34" cy="-9" r="2.3" fill="#1E293B"/>
    </g>
  `),

  // 24: Поравнати редови кликера: горе 10, доле 4 + тачкаста стрелица изједначавања
  mislisa_24: wrapSvg(`
    ${drawKid(54, 68, 0.72, '#3B82F6', '#78350F')}
    ${drawKid(54, 152, 0.72, '#10B981', '#1E293B')}
    <!-- Горњи ред: 10 кликера -->
    ${Array.from({ length: 10 }, (_, i) => drawMarble(116 + i * 39, 68, 12, i < 4 ? '#3B82F6' : '#F59E0B')).join('')}
    <!-- Доњи ред: 4 кликера -->
    ${Array.from({ length: 4 }, (_, i) => drawMarble(116 + i * 39, 154, 12, '#10B981')).join('')}
    <!-- Вертикална линија где су исти -->
    <line x1="252" y1="36" x2="252" y2="184" stroke="#94A3B8" stroke-width="2.2" stroke-dasharray="5 4"/>
    <!-- Оквир око вишка од 6 кликера + стрелица дељења на пола ка доле -->
    <rect x="258" y="44" width="234" height="48" rx="14" fill="none" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="6 4"/>
    <path d="M432,96 Q418,144 334,152" fill="none" stroke="#10B981" stroke-width="3.2" stroke-dasharray="6 4" marker-end="url(#mh-arr-green)"/>
    <!-- 3 празна места доле да покажу изједначавање -->
    ${[0,1,2].map((i) => `<circle cx="${272 + i * 39}" cy="154" r="12" fill="none" stroke="#CBD5E1" stroke-width="2.2" stroke-dasharray="4 3"/>`).join('')}
  `),

  // 25: 5 бицикала у низу (јасна 2 точка на сваком)
  mislisa_25: wrapSvg(`
    <line x1="20" y1="168" x2="520" y2="168" stroke="#CBD5E1" stroke-width="6" stroke-linecap="round"/>
    ${['#EF4444','#3B82F6','#10B981','#F59E0B','#A855F7'].map((c, i) => drawBike(72 + i * 98, 134, 1.0, c)).join('')}
  `),

  // 26: Два панела (сада и касније): брат и сестра расту заједно, разлика висине остаје иста
  mislisa_26: wrapSvg(`
    <!-- Леви панел -->
    <rect x="22" y="24" width="206" height="172" rx="16" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2.2"/>
    ${drawKid(88, 146, 0.92, '#3B82F6', '#78350F')}
    ${drawKid(162, 122, 1.08, '#EC4899', '#92400E')}
    <line x1="88" y1="120" x2="128" y2="120" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 3"/>
    <line x1="126" y1="96" x2="162" y2="96" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 3"/>
    <rect x="120" y="96" width="10" height="24" rx="4" fill="#F97316"/>
    <!-- Стрелица времена -->
    <path d="M242,110 L294,110" fill="none" stroke="#3B82F6" stroke-width="5" stroke-linecap="round" marker-end="url(#mh-arr-blue)"/>
    <!-- Десни панел (обоје виши за исто) -->
    <rect x="312" y="24" width="206" height="172" rx="16" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2.2"/>
    ${drawKid(378, 122, 1.15, '#3B82F6', '#78350F')}
    ${drawKid(452, 98, 1.32, '#EC4899', '#92400E')}
    <line x1="378" y1="92" x2="418" y2="92" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 3"/>
    <line x1="416" y1="68" x2="452" y2="68" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 3"/>
    <rect x="410" y="68" width="10" height="24" rx="4" fill="#F97316"/>
  `),

  // 27: 4 куце и 1 маца у реду (уши и репови јасно видљиви)
  mislisa_27: wrapSvg(`
    <line x1="25" y1="180" x2="515" y2="180" stroke="#A7F3D0" stroke-width="5" stroke-linecap="round"/>
    ${drawPuppy(76, 126, 1.05, '#D97706')}
    ${drawPuppy(174, 126, 1.05, '#B45309')}
    ${drawPuppy(272, 126, 1.05, '#F59E0B')}
    ${drawPuppy(370, 126, 1.05, '#92400E')}
    ${drawCat(468, 126, 1.05, '#94A3B8', '#475569')}
  `),

  // 28: 4 црвена и 6 плавих балона у корпу, 10 одлети у облак, 7 жутих долази
  mislisa_28: wrapSvg(`
    <!-- 4 црвена балона -->
    ${[0,1,2,3].map((i) => `<ellipse cx="${38 + i * 20}" cy="${48 + (i % 2) * 14}" rx="10" ry="13" fill="#EF4444" stroke="#991B1B" stroke-width="1.5"/>`).join('')}
    <!-- 6 плавих балона -->
    ${[0,1,2,3,4,5].map((i) => `<ellipse cx="${34 + (i % 3) * 22}" cy="${128 + Math.floor(i / 3) * 26}" rx="10" ry="13" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1.5"/>`).join('')}
    <path d="M114,64 L164,104" fill="none" stroke="#3B82F6" stroke-width="2.8" marker-end="url(#mh-arr-blue)"/>
    <path d="M112,144 L164,128" fill="none" stroke="#3B82F6" stroke-width="2.8" marker-end="url(#mh-arr-blue)"/>
    <!-- Корпа у средини -->
    <path d="M174,116 L274,116 L262,174 L186,174 Z" fill="#FDE68A" stroke="#B45309" stroke-width="3"/>
    <!-- 10 бледих балона одлети у облак горе -->
    <path d="M224,108 L224,68" fill="none" stroke="#EF4444" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#mh-arr-red)"/>
    <ellipse cx="224" cy="38" rx="68" ry="22" fill="#F1F5F9" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5 3"/>
    ${Array.from({ length: 10 }, (_, i) => `<circle cx="${176 + i * 10.5}" cy="${38 + (i % 2) * 5 - 2}" r="4.5" fill="#CBD5E1" stroke="#64748B" stroke-width="1"/>`).join('')}
    <!-- 7 жутих балона са десне стране улазе ка корпи -->
    <path d="M352,134 L286,140" fill="none" stroke="#10B981" stroke-width="3" marker-end="url(#mh-arr-green)"/>
    ${Array.from({ length: 7 }, (_, i) => `<ellipse cx="${382 + (i % 4) * 32 + (i >= 4 ? 14 : 0)}" cy="${96 + Math.floor(i / 4) * 44}" rx="12" ry="15" fill="#FACC15" stroke="#CA8A04" stroke-width="1.6"/>`).join('')}
  `),

  // 29: Грана са 6 љубичастих и 3 жуте шљиве (све висе на грани), ветрић, празна зелена трава испод
  mislisa_29: wrapSvg(`
    <!-- Облачић ветра -->
    <path d="M52,50 Q62,32 82,36 Q96,24 114,38 Q128,40 122,56 Q106,62 58,60 Q46,58 52,50 Z" fill="#E0F2FE" stroke="#38BDF8" stroke-width="2"/>
    <path d="M128,46 Q152,40 172,48 M132,58 Q158,54 178,62" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Грана -->
    <path d="M40,94 Q270,74 504,96" fill="none" stroke="#78350F" stroke-width="11" stroke-linecap="round"/>
    <!-- 6 љубичастих + 3 жуте шљиве -->
    ${Array.from({ length: 9 }, (_, i) => {
      const px = 82 + i * 48;
      const py = 122 + (i % 2) * 10;
      const yellow = i === 2 || i === 5 || i === 7;
      return `
        <line x1="${px}" y1="88" x2="${px}" y2="${py - 14}" stroke="#78350F" stroke-width="2.2"/>
        <ellipse cx="${px}" cy="${py}" rx="13" ry="16" fill="${yellow ? '#FACC15' : '#9333EA'}" stroke="${yellow ? '#CA8A04' : '#581C87'}" stroke-width="2"/>
        <ellipse cx="${px - 4}" cy="${py - 5}" rx="3" ry="5" fill="#FFFFFF" opacity="0.35"/>
      `;
    }).join('')}
    <!-- Празна трава доле -->
    <rect x="20" y="178" width="500" height="26" rx="10" fill="#BBF7D0" stroke="#4ADE80" stroke-width="2"/>
  `),

  // 30: Тањир са 4 колачића + куца са 4 колачића и тачкаста стрелица враћања на тањир
  mislisa_30: wrapSvg(`
    <!-- Тањир лево са 4 кекса -->
    <ellipse cx="145" cy="144" rx="100" ry="38" fill="#F8FAFC" stroke="#94A3B8" stroke-width="3"/>
    <ellipse cx="145" cy="144" rx="76" ry="26" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.8"/>
    ${[[106,136],[142,130],[178,136],[142,152]].map(([cx,cy]) => `
      <circle cx="${cx}" cy="${cy}" r="13" fill="#D97706" stroke="#78350F" stroke-width="1.6"/>
      <circle cx="${cx - 4}" cy="${cy - 3}" r="2" fill="#451A03"/><circle cx="${cx + 4}" cy="${cy + 2}" r="2" fill="#451A03"/><circle cx="${cx + 2}" cy="${cy - 5}" r="1.8" fill="#451A03"/>
    `).join('')}
    <!-- Тачкаста стрелица враћања -->
    <path d="M352,82 Q265,34 176,94" fill="none" stroke="#10B981" stroke-width="3.5" stroke-dasharray="6 4" marker-end="url(#mh-arr-green)"/>
    <!-- Куца десно са 4 кекса -->
    ${drawPuppy(448, 126, 1.05, '#D97706')}
    <ellipse cx="364" cy="144" rx="46" ry="26" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2" stroke-dasharray="5 3"/>
    ${[[344,136],[376,136],[348,154],[380,154]].map(([cx,cy]) => `
      <circle cx="${cx}" cy="${cy}" r="11" fill="#D97706" stroke="#78350F" stroke-width="1.5"/>
      <circle cx="${cx - 3}" cy="${cy - 2}" r="1.8" fill="#451A03"/><circle cx="${cx + 3}" cy="${cy + 2}" r="1.8" fill="#451A03"/>
    `).join('')}
  `),

  // 31: 3 врапца и 2 лептира одозго са раширеним крилима (симетрично лево-десно)
  mislisa_31: wrapSvg(`
    ${[78, 178, 278].map((bx) => `
      <g transform="translate(${bx},112)">
        <ellipse cx="-24" cy="0" rx="20" ry="12" transform="rotate(-14 -24 0)" fill="#B45309" stroke="#451A03" stroke-width="1.8"/>
        <ellipse cx="24" cy="0" rx="20" ry="12" transform="rotate(14 24 0)" fill="#B45309" stroke="#451A03" stroke-width="1.8"/>
        <ellipse cx="0" cy="2" rx="11" ry="20" fill="#D97706" stroke="#451A03" stroke-width="1.8"/>
        <circle cx="0" cy="-18" r="9" fill="#92400E" stroke="#451A03" stroke-width="1.6"/>
        <polygon points="-3,-26 3,-26 0,-34" fill="#F59E0B"/>
        <polygon points="-7,20 7,20 0,32" fill="#78350F"/>
      </g>
    `).join('')}
    ${[{ x: 378, c: '#EC4899' }, { x: 468, c: '#38BDF8' }].map((b) => `
      <g transform="translate(${b.x},112)">
        <ellipse cx="-20" cy="-10" rx="18" ry="14" fill="${b.c}" stroke="#1E293B" stroke-width="1.8"/>
        <ellipse cx="20" cy="-10" rx="18" ry="14" fill="${b.c}" stroke="#1E293B" stroke-width="1.8"/>
        <ellipse cx="-16" cy="12" rx="14" ry="11" fill="#FDE047" stroke="#1E293B" stroke-width="1.6"/>
        <ellipse cx="16" cy="12" rx="14" ry="11" fill="#FDE047" stroke="#1E293B" stroke-width="1.6"/>
        <rect x="-4" y="-20" width="8" height="42" rx="4" fill="#1E293B"/>
        <path d="M-2,-20 Q-10,-32 -14,-28 M2,-20 Q10,-32 14,-28" fill="none" stroke="#1E293B" stroke-width="1.8"/>
      </g>
    `).join('')}
  `),

  // 32: 9 појединачних коцкица лево -> сјајан лук ка првом торњу од 10 коцкица десно
  mislisa_32: wrapSvg(`
    ${Array.from({ length: 9 }, (_, i) => drawCube(32 + i * 32, 148, 22, '#FB923C', '#C2410C')).join('')}
    <path d="M332,146 Q372,72 414,96" fill="none" stroke="#F59E0B" stroke-width="4" stroke-dasharray="6 4" marker-end="url(#mh-arr-orange)"/>
    <!-- Торањ од 10 плавих коцкица -->
    <rect x="424" y="24" width="60" height="172" rx="14" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2.5"/>
    ${Array.from({ length: 10 }, (_, i) => `<rect x="441" y="${174 - i * 15}" width="26" height="13" rx="2.5" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1.4"/>`).join('')}
    ${drawStar(454, 16, 12, '#FACC15', '#B45309')}
  `),

  // 33: Блок за цртање са 12 цветића (2x6): 5 обојено жуто, 7 обриса + жута бојица
  mislisa_33: wrapSvg(`
    <rect x="24" y="18" width="492" height="184" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2.5"/>
    ${Array.from({ length: 12 }, (_, i) => {
      const col = i % 6;
      const row = Math.floor(i / 6);
      return drawFlower(74 + col * 72, 62 + row * 84, 0.95, i < 5);
    }).join('')}
    <g transform="translate(486,128) rotate(-20)">
      <rect x="-7" y="-34" width="14" height="54" rx="3" fill="#FACC15" stroke="#A16207" stroke-width="1.8"/>
      <polygon points="-7,20 7,20 0,36" fill="#FEF3C7" stroke="#78350F" stroke-width="1.5"/>
      <polygon points="-2.5,30 2.5,30 0,36" fill="#EAB308"/>
    </g>
  `),

  // 34: Послужавник са 15 јагода: 9 у кружној петљи (извади-врати), 5 се помера на тањирић
  mislisa_34: wrapSvg(`
    <rect x="28" y="34" width="248" height="152" rx="18" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="3"/>
    ${Array.from({ length: 15 }, (_, i) => drawStrawberry(62 + (i % 5) * 44, 66 + Math.floor(i / 5) * 44, 0.88, false)).join('')}
    <!-- 9 јагода петља поништавања (горе десно) -->
    <rect x="336" y="24" width="174" height="72" rx="14" fill="#ECFDF5" stroke="#10B981" stroke-width="2" stroke-dasharray="5 4"/>
    ${Array.from({ length: 9 }, (_, i) => drawStrawberry(354 + i * 17, 60 + (i % 2) * 8 - 4, 0.55, false)).join('')}
    <path d="M282,50 Q308,28 332,48" fill="none" stroke="#EF4444" stroke-width="2.6" marker-end="url(#mh-arr-red)"/>
    <path d="M332,76 Q308,96 282,76" fill="none" stroke="#10B981" stroke-width="2.6" marker-end="url(#mh-arr-green)"/>
    <!-- 5 јагода на тањирић (доле десно) -->
    <path d="M282,146 L340,146" fill="none" stroke="#EF4444" stroke-width="3" marker-end="url(#mh-arr-red)"/>
    <ellipse cx="430" cy="150" rx="82" ry="38" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2.8"/>
    ${Array.from({ length: 5 }, (_, i) => drawStrawberry(380 + i * 25, 146 + (i % 2) * 10 - 4, 0.72, false)).join('')}
  `),

  // 35: Отворена кутија са 3 плаве, 4 жуте и 2 црвене коцке; маца мисли на лоптицу са '?'
  mislisa_35: wrapSvg(`
    <!-- Отворена кутија -->
    <rect x="52" y="96" width="234" height="94" rx="12" fill="#FEF3C7" stroke="#B45309" stroke-width="3.2"/>
    <path d="M52,96 L28,68 L142,68 L164,96" fill="#FDE68A" stroke="#B45309" stroke-width="2.5"/>
    <path d="M286,96 L310,68 L196,68 L174,96" fill="#FDE68A" stroke="#B45309" stroke-width="2.5"/>
    <!-- 3 плаве, 4 жуте, 2 црвене коцке -->
    ${[0,1,2].map((i) => drawCube(74 + i * 28, 114, 22, '#3B82F6', '#1D4ED8')).join('')}
    ${[0,1,2,3].map((i) => drawCube(74 + i * 28, 146, 22, '#FACC15', '#CA8A04')).join('')}
    ${[0,1].map((i) => drawCube(200 + i * 28, 128, 22, '#EF4444', '#B91C1C')).join('')}
    <!-- Маца и облачић са лоптицом и ? -->
    ${drawCat(392, 148, 0.96, '#FB923C', '#C2410C')}
    <ellipse cx="456" cy="56" rx="56" ry="34" fill="#F8FAFC" stroke="#64748B" stroke-width="2.4"/>
    <circle cx="416" cy="96" r="6" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/>
    <circle cx="436" cy="56" r="16" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
    <path d="M424,48 Q436,56 448,48 M424,64 Q436,56 448,64" fill="none" stroke="#FFFFFF" stroke-width="2"/>
    <text x="476" y="68" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="900" font-size="30" fill="#EF4444">?</text>
  `),

  // 36: Два послужавника: лево 2 везана снопа по 10 сламчица, десно потпуно празан послужавник
  mislisa_36: wrapSvg(`
    <!-- Леви послужавник (2 снопа по 10) -->
    <rect x="28" y="34" width="234" height="156" rx="18" fill="#EFF6FF" stroke="#3B82F6" stroke-width="3"/>
    ${[56, 160].map((sx) => `
      ${Array.from({ length: 10 }, (_, i) => `<rect x="${sx + i * 7.5}" y="58" width="6" height="104" rx="2" fill="${i % 2 === 0 ? '#60A5FA' : '#2563EB'}" stroke="#1E40AF" stroke-width="1"/>`).join('')}
      <rect x="${sx - 4}" y="104" width="82" height="12" rx="5" fill="#F59E0B" stroke="#B45309" stroke-width="1.6"/>
    `).join('')}
    <!-- Десни послужавник (потпуно празан) -->
    <rect x="286" y="34" width="226" height="156" rx="18" fill="#FEFCE8" stroke="#EAB308" stroke-width="3"/>
    <rect x="306" y="54" width="186" height="116" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2.2" stroke-dasharray="6 5"/>
  `),

  // 37: Меда Брундо (куварска капа) + 4 другара око ћебенцета у кругу + истакнуте 4 шапе једног меде
  mislisa_37: wrapSvg(`
    <ellipse cx="270" cy="116" rx="242" ry="88" fill="#FEFCE8" stroke="#F59E0B" stroke-width="3" stroke-dasharray="8 6"/>
    <ellipse cx="270" cy="166" rx="170" ry="22" fill="#FECACA" stroke="#F87171" stroke-width="2"/>
    ${drawBear(86, 118, 0.92, true)}
    ${drawBear(178, 118, 0.92, false)}
    ${drawBear(270, 118, 0.92, false)}
    ${drawBear(362, 118, 0.92, false)}
    ${drawBear(454, 118, 0.92, false)}
    <!-- 4 круга око шапа првог меде -->
    <circle cx="69" cy="126" r="10" fill="none" stroke="#3B82F6" stroke-width="2.4" stroke-dasharray="3 2"/>
    <circle cx="103" cy="126" r="10" fill="none" stroke="#3B82F6" stroke-width="2.4" stroke-dasharray="3 2"/>
    <circle cx="76" cy="147" r="10" fill="none" stroke="#3B82F6" stroke-width="2.4" stroke-dasharray="3 2"/>
    <circle cx="96" cy="147" r="10" fill="none" stroke="#3B82F6" stroke-width="2.4" stroke-dasharray="3 2"/>
  `),

  // 38: Воз на станици са 8 путника унутра; 3 излазе (црвена стрелица), 3 улазе (зелена стрелица)
  mislisa_38: wrapSvg(`
    <line x1="20" y1="142" x2="520" y2="142" stroke="#64748B" stroke-width="5"/>
    <!-- Локомотива + 2 вагона са 8 прозора/путника -->
    <rect x="34" y="64" width="66" height="62" rx="10" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/>
    <rect x="46" y="42" width="18" height="22" rx="3" fill="#334155"/>
    <circle cx="52" cy="130" r="12" fill="#334155"/><circle cx="84" cy="130" r="12" fill="#334155"/>
    ${[112, 314].map((vx, vi) => `
      <rect x="${vx}" y="58" width="190" height="68" rx="12" fill="${vi === 0 ? '#3B82F6' : '#10B981'}" stroke="#1E293B" stroke-width="2.5"/>
      <circle cx="${vx + 40}" cy="130" r="12" fill="#334155"/><circle cx="${vx + 150}" cy="130" r="12" fill="#334155"/>
      ${[0,1,2,3].map((p) => `
        <rect x="${vx + 14 + p * 43}" y="72" width="32" height="32" rx="6" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.6"/>
        <circle cx="${vx + 30 + p * 43}" cy="86" r="7" fill="#FED7AA" stroke="#78350F" stroke-width="1.2"/>
        <path d="M${vx + 22 + p * 43},102 Q${vx + 30 + p * 43},92 ${vx + 38 + p * 43},102 Z" fill="#F59E0B"/>
      `).join('')}
    `).join('')}
    <!-- 3 излазе (доле лево) и 3 улазе (доле десно) -->
    <path d="M180,148 L142,174" fill="none" stroke="#EF4444" stroke-width="3" marker-end="url(#mh-arr-red)"/>
    ${[122, 152, 182].map((px) => `<circle cx="${px}" cy="186" r="8" fill="#FCA5A5" stroke="#B91C1C" stroke-width="1.6"/>`).join('')}
    <path d="M380,176 L342,148" fill="none" stroke="#10B981" stroke-width="3" marker-end="url(#mh-arr-green)"/>
    ${[366, 396, 426].map((px) => `<circle cx="${px}" cy="186" r="8" fill="#86EFAC" stroke="#15803D" stroke-width="1.6"/>`).join('')}
  `),

  // 39: Библиотечки пулт лево; 4 особе испред + Јана са жутим ранцем (у кругу) + 2 особе иза
  mislisa_39: wrapSvg(`
    <!-- Пулт библиотеке -->
    <rect x="20" y="102" width="66" height="72" rx="8" fill="#B45309" stroke="#78350F" stroke-width="2.5"/>
    <rect x="30" y="84" width="16" height="18" rx="2" fill="#EF4444"/>
    <rect x="48" y="80" width="16" height="22" rx="2" fill="#3B82F6"/>
    <!-- 4 особе испред -->
    ${[132, 184, 236, 288].map((kx, i) => drawKid(kx, 134, 0.94, ['#60A5FA','#34D399','#A78BFA','#FB923C'][i], '#451A03')).join('')}
    <!-- Јана са жутим ранцем у тачкастом кругу -->
    <ellipse cx="348" cy="130" rx="30" ry="50" fill="#FEFCE8" stroke="#EAB308" stroke-width="3" stroke-dasharray="6 4"/>
    <rect x="357" y="132" width="12" height="22" rx="4" fill="#FACC15" stroke="#A16207" stroke-width="1.6"/>
    ${drawKid(348, 134, 0.96, '#EC4899', '#78350F')}
    <!-- 2 особе иза -->
    ${[414, 468].map((kx, i) => drawKid(kx, 134, 0.94, ['#38BDF8','#4ADE80'][i], '#1E293B')).join('')}
  `),

  // 40: Тањир са 10 места (2x5): 2 црвене јагоде (зелени круг), 8 бледих обриса поједених
  mislisa_40: wrapSvg(`
    <rect x="44" y="28" width="452" height="164" rx="82" fill="#F8FAFC" stroke="#94A3B8" stroke-width="3.5"/>
    <rect x="64" y="44" width="412" height="132" rx="66" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
    <rect x="92" y="54" width="68" height="112" rx="22" fill="#F0FDF4" stroke="#10B981" stroke-width="2.8" stroke-dasharray="6 4"/>
    ${Array.from({ length: 10 }, (_, i) => {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const kept = col === 0;
      return drawStrawberry(126 + col * 72, 82 + row * 56, 1.05, !kept);
    }).join('')}
  `),

  // 41: Послужавник са 14 кружних места (2x7): 6 црвених срца лево, 8 празних обриса десно
  mislisa_41: wrapSvg(`
    <rect x="28" y="34" width="484" height="152" rx="20" fill="#FFF1F2" stroke="#FB7185" stroke-width="3"/>
    ${Array.from({ length: 14 }, (_, i) => {
      const col = i % 7;
      const row = Math.floor(i / 7);
      const cx = 72 + col * 66;
      const cy = 80 + row * 60;
      const filled = i < 6;
      return `
        <circle cx="${cx}" cy="${cy}" r="23" fill="#FFFFFF" stroke="${filled ? '#FDA4AF' : '#CBD5E1'}" stroke-width="2"/>
        ${drawHeart(cx, cy + 2, 1.1, '#EF4444', '#991B1B', !filled)}
      `;
    }).join('')}
  `),

  // 42: Дрвена кутија са 9 кликера; стрелица доноси 3 и одмах иста 3 враћа назад
  mislisa_42: wrapSvg(`
    <rect x="50" y="56" width="212" height="122" rx="16" fill="#FEF3C7" stroke="#B45309" stroke-width="3.5"/>
    ${['#EF4444','#3B82F6','#22C55E','#F59E0B','#A855F7','#EC4899','#06B6D4','#F97316','#6366F1'].map((c, i) =>
      drawMarble(86 + (i % 5) * 36 + (i >= 5 ? 18 : 0), 96 + Math.floor(i / 5) * 44, 13, c)
    ).join('')}
    <!-- 3 додатна кликера у петљи улаз/излаз -->
    <rect x="376" y="78" width="126" height="72" rx="18" fill="#F0FDF4" stroke="#10B981" stroke-width="2.5" stroke-dasharray="5 4"/>
    ${[0,1,2].map((i) => drawMarble(404 + i * 35, 114, 12, '#34D399')).join('')}
    <path d="M372,94 Q320,56 268,94" fill="none" stroke="#10B981" stroke-width="3.2" marker-end="url(#mh-arr-green)"/>
    <path d="M268,142 Q320,178 372,142" fill="none" stroke="#EF4444" stroke-width="3.2" marker-end="url(#mh-arr-red)"/>
  `),

  // 43: 3 трицикла (по 3 точка) + 1 бицикл (2 точка) у реду
  mislisa_43: wrapSvg(`
    <line x1="20" y1="170" x2="520" y2="170" stroke="#CBD5E1" stroke-width="6" stroke-linecap="round"/>
    ${drawTrike(82, 132, 1.02, '#EF4444')}
    ${drawTrike(204, 132, 1.02, '#F59E0B')}
    ${drawTrike(326, 132, 1.02, '#10B981')}
    ${drawBike(456, 136, 1.08, '#3B82F6')}
  `),

  // 44: Плех са 8 мафина (2x4): 7 чоколадних + 1 празно; поред 2 поклон-кутијице са стрелицама ка 1 празном месту
  mislisa_44: wrapSvg(`
    <rect x="30" y="42" width="276" height="136" rx="18" fill="#E2E8F0" stroke="#64748B" stroke-width="3"/>
    ${Array.from({ length: 8 }, (_, i) => {
      const cx = 74 + (i % 4) * 62;
      const cy = 82 + Math.floor(i / 4) * 58;
      const empty = i === 7;
      return `
        <circle cx="${cx}" cy="${cy}" r="23" fill="${empty ? '#FFFFFF' : '#CBD5E1'}" stroke="${empty ? '#EF4444' : '#475569'}" stroke-width="${empty ? 2.8 : 1.8}" ${empty ? 'stroke-dasharray="5 3"' : ''}/>
        ${empty ? '' : `<circle cx="${cx}" cy="${cy}" r="18" fill="#78350F" stroke="#451A03" stroke-width="1.6"/>
          <circle cx="${cx - 5}" cy="${cy - 4}" r="2.2" fill="#FDE68A"/><circle cx="${cx + 5}" cy="${cy - 2}" r="2.2" fill="#FDE68A"/><circle cx="${cx}" cy="${cy + 5}" r="2.2" fill="#FDE68A"/>`}
      `;
    }).join('')}
    ${[64, 148].map((by, idx) => `
      <rect x="416" y="${by - 20}" width="58" height="44" rx="8" fill="${idx === 0 ? '#DBEAFE' : '#FCE7F3'}" stroke="${idx === 0 ? '#2563EB' : '#DB2777'}" stroke-width="2.4"/>
      <line x1="445" y1="${by - 20}" x2="445" y2="${by + 24}" stroke="${idx === 0 ? '#3B82F6' : '#EC4899'}" stroke-width="5"/>
    `).join('')}
    <path d="M412,68 Q356,96 290,132" fill="none" stroke="#3B82F6" stroke-width="2.8" stroke-dasharray="5 3" marker-end="url(#mh-arr-blue)"/>
    <path d="M412,152 Q356,154 292,144" fill="none" stroke="#F97316" stroke-width="2.8" stroke-dasharray="5 3" marker-end="url(#mh-arr-orange)"/>
  `),

  // 45: Акваријум са 5 златних и 4 плаве рибице; збуњена краба споља показује на глатке стомачиће
  mislisa_45: wrapSvg(`
    <!-- Акваријум -->
    <circle cx="220" cy="116" r="88" fill="#E0F2FE" stroke="#0284C7" stroke-width="3.5"/>
    <path d="M138,144 Q220,134 302,144 A88,88 0 0,1 138,144 Z" fill="#FDE68A"/>
    <!-- 5 златних рибица -->
    ${[[176,78],[228,68],[268,92],[166,116],[220,112]].map(([fx,fy]) => `
      <g transform="translate(${fx},${fy})">
        <polygon points="-14,0 -22,-7 -22,7" fill="#F97316"/>
        <ellipse cx="0" cy="0" rx="14" ry="8" fill="#FB923C" stroke="#C2410C" stroke-width="1.4"/>
        <circle cx="7" cy="-2" r="1.8" fill="#1E293B"/>
      </g>
    `).join('')}
    <!-- 4 плаве рибице -->
    ${[[266,130],[194,142],[242,148],[156,144]].map(([fx,fy]) => `
      <g transform="translate(${fx},${fy})">
        <polygon points="12,0 20,-6 20,6" fill="#2563EB"/>
        <ellipse cx="0" cy="0" rx="12" ry="7" fill="#38BDF8" stroke="#0369A1" stroke-width="1.4"/>
        <circle cx="-6" cy="-1.5" r="1.6" fill="#1E293B"/>
      </g>
    `).join('')}
    <!-- Збуњена краба споља -->
    <g transform="translate(420,148)">
      <path d="M-24,8 L-38,18 M-20,14 L-32,26 M24,8 L38,18 M20,14 L32,26" stroke="#EF4444" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="0" cy="4" rx="26" ry="17" fill="#EF4444" stroke="#991B1B" stroke-width="2"/>
      <circle cx="-10" cy="-16" r="5" fill="#FFFFFF" stroke="#991B1B" stroke-width="1.6"/><circle cx="-10" cy="-16" r="2.2" fill="#1E293B"/>
      <circle cx="10" cy="-16" r="5" fill="#FFFFFF" stroke="#991B1B" stroke-width="1.6"/><circle cx="10" cy="-16" r="2.2" fill="#1E293B"/>
      <path d="M-24,-4 Q-44,-22 -36,-34" fill="none" stroke="#EF4444" stroke-width="5" stroke-linecap="round"/>
    </g>
    <path d="M380,118 L314,116" fill="none" stroke="#F97316" stroke-width="3" stroke-dasharray="5 3" marker-end="url(#mh-arr-orange)"/>
  `),

  // 46: 7 празних квадрата дана у недељи: 3. квадрат има плаву звезду, 3 скока стрелицама до шатора (викенд)
  mislisa_46: wrapSvg(`
    ${Array.from({ length: 7 }, (_, i) => {
      const x = 32 + i * 68;
      const isWed = i === 2;
      const isSat = i === 5;
      return `<rect x="${x}" y="102" width="56" height="62" rx="12" fill="${isWed ? '#DBEAFE' : (isSat ? '#FEF3C7' : '#F8FAFC')}" stroke="${isWed ? '#2563EB' : (isSat ? '#D97706' : '#CBD5E1')}" stroke-width="${isWed || isSat ? 3 : 2.2}"/>`;
    }).join('')}
    <!-- Плава звезда на 3. квадрату -->
    ${drawStar(196, 133, 15, '#3B82F6', '#1D4ED8')}
    <!-- 3 скока унапред -->
    <path d="M196,96 Q230,52 264,96" fill="none" stroke="#10B981" stroke-width="3.2" marker-end="url(#mh-arr-green)"/>
    <path d="M264,96 Q298,52 332,96" fill="none" stroke="#10B981" stroke-width="3.2" marker-end="url(#mh-arr-green)"/>
    <path d="M332,96 Q366,52 400,96" fill="none" stroke="#10B981" stroke-width="3.2" marker-end="url(#mh-arr-green)"/>
    <!-- Мали шатор викенда на 6. квадрату -->
    <polygon points="400,114 380,150 420,150" fill="#F97316" stroke="#9A3412" stroke-width="2"/>
    <polygon points="400,132 392,150 408,150" fill="#FEF3C7"/>
  `),

  // 47: Средишња плочица истакнута + по 2 слота лево и десно + стрелице лево и десно
  mislisa_47: wrapSvg(`
    ${Array.from({ length: 5 }, (_, i) => {
      const center = i === 2;
      return `<rect x="${108 + i * 68}" y="76" width="56" height="62" rx="12" fill="${center ? '#FEF3C7' : '#F8FAFC'}" stroke="${center ? '#D97706' : '#94A3B8'}" stroke-width="${center ? 3.5 : 2.5}" ${center ? '' : 'stroke-dasharray="5 3"'}/>`;
    }).join('')}
    <path d="M236,56 Q190,32 146,58" fill="none" stroke="#10B981" stroke-width="3.5" marker-end="url(#mh-arr-green)"/>
    <path d="M304,56 Q350,32 394,58" fill="none" stroke="#3B82F6" stroke-width="3.5" marker-end="url(#mh-arr-blue)"/>
    <path d="M96,107 L44,107" fill="none" stroke="#10B981" stroke-width="5.5" stroke-linecap="round" marker-end="url(#mh-arr-green)"/>
    <path d="M444,107 L496,107" fill="none" stroke="#3B82F6" stroke-width="5.5" stroke-linecap="round" marker-end="url(#mh-arr-blue)"/>
  `),

  // 48: Два поравната реда звездица: горе 12, доле 6 + тачкаста стрелица дељења вишка на пола
  mislisa_48: wrapSvg(`
    ${drawKid(46, 68, 0.72, '#EC4899', '#78350F')}
    ${drawKid(46, 152, 0.72, '#A855F7', '#451A03')}
    ${Array.from({ length: 12 }, (_, i) => drawStar(102 + i * 35, 68, 12, i < 6 ? '#FACC15' : '#FB923C', '#B45309')).join('')}
    ${Array.from({ length: 6 }, (_, i) => drawStar(102 + i * 35, 152, 12, '#FACC15', '#B45309')).join('')}
    <line x1="296" y1="36" x2="296" y2="184" stroke="#94A3B8" stroke-width="2.2" stroke-dasharray="5 4"/>
    <rect x="302" y="46" width="212" height="44" rx="12" fill="none" stroke="#FB923C" stroke-width="2.4" stroke-dasharray="6 4"/>
    <path d="M462,94 Q444,142 362,150" fill="none" stroke="#10B981" stroke-width="3.2" stroke-dasharray="6 4" marker-end="url(#mh-arr-green)"/>
    ${[0,1,2].map((i) => drawStar(312 + i * 35, 152, 11, 'none', '#CBD5E1')).join('')}
  `),

  // 49: Стабло дрвета подељено на 5 једнаких делова; пуж доле, сунце-стрелица 3 горе, месец-стрелица 2 доле
  mislisa_49: wrapSvg(`
    <!-- Крошња на врху -->
    <circle cx="270" cy="40" r="24" fill="#4ADE80" stroke="#16A34A" stroke-width="2.2"/>
    <circle cx="242" cy="46" r="20" fill="#22C55E" stroke="#16A34A" stroke-width="2"/>
    <circle cx="298" cy="46" r="20" fill="#22C55E" stroke="#16A34A" stroke-width="2"/>
    <!-- Стабло подељено на 5 једнаких поља (по 26px) -->
    ${Array.from({ length: 5 }, (_, i) => `<rect x="242" y="${164 - i * 26}" width="56" height="26" fill="${i % 2 === 0 ? '#B45309' : '#92400E'}" stroke="#451A03" stroke-width="2"/>`).join('')}
    <line x1="60" y1="192" x2="480" y2="192" stroke="#4ADE80" stroke-width="6" stroke-linecap="round"/>
    <!-- Пуж на дну -->
    <g transform="translate(216,184)">
      <ellipse cx="0" cy="4" rx="18" ry="6" fill="#FDE68A" stroke="#92400E" stroke-width="1.6"/>
      <circle cx="-4" cy="-5" r="11" fill="#F97316" stroke="#9A3412" stroke-width="1.8"/>
      <path d="M-4,-5 m-5,0 a5,5 0 1,0 10,0 a3,3 0 1,0 -6,0" fill="none" stroke="#FEF3C7" stroke-width="1.8"/>
      <line x1="12" y1="-2" x2="17" y2="-10" stroke="#92400E" stroke-width="1.6"/>
      <line x1="15" y1="-1" x2="21" y2="-8" stroke="#92400E" stroke-width="1.6"/>
    </g>
    <!-- Лево: сунце и стрелица нагоре кроз 3 дела -->
    <circle cx="136" cy="122" r="18" fill="#FACC15" stroke="#D97706" stroke-width="2.2"/>
    <path d="M180,190 L180,118" fill="none" stroke="#F59E0B" stroke-width="4.5" marker-end="url(#mh-arr-orange)"/>
    <!-- Десно: пун полумесец и стрелица надоле кроз 2 дела -->
    <path d="M408,102 A18,18 0 1,0 408,138 Q396,120 408,102 Z" fill="#60A5FA" stroke="#1D4ED8" stroke-width="2" stroke-linejoin="round"/>
    <path d="M358,112 L358,158" fill="none" stroke="#3B82F6" stroke-width="4.5" marker-end="url(#mh-arr-blue)"/>
  `),

  // 50: 3 брата лево, 3 тачкасте линије од сваког воде ка ИСТОЈ 1 сестри десно
  mislisa_50: wrapSvg(`
    ${drawKid(76, 128, 1.05, '#3B82F6', '#78350F')}
    ${drawKid(156, 128, 1.05, '#10B981', '#451A03')}
    ${drawKid(236, 128, 1.05, '#F59E0B', '#1E293B')}
    <!-- 3 тачкасте линије ка истој 1 сестри -->
    <path d="M90,94 Q244,24 416,92" fill="none" stroke="#EC4899" stroke-width="2.8" stroke-dasharray="6 4" marker-end="url(#mh-arr-red)"/>
    <path d="M170,94 Q282,44 414,98" fill="none" stroke="#EC4899" stroke-width="2.8" stroke-dasharray="6 4" marker-end="url(#mh-arr-red)"/>
    <path d="M250,104 Q326,76 410,106" fill="none" stroke="#EC4899" stroke-width="2.8" stroke-dasharray="6 4" marker-end="url(#mh-arr-red)"/>
    <!-- Једна сестра десно у ружичастом кругу -->
    <circle cx="446" cy="126" r="56" fill="#FDF2F8" stroke="#EC4899" stroke-width="3" stroke-dasharray="6 4"/>
    ${drawKid(446, 128, 1.1, '#EC4899', '#92400E', '<polygon points="-10,-26 0,-21 -10,-16" fill="#F43F5E"/><polygon points="10,-26 0,-21 10,-16" fill="#F43F5E"/>')}
  `),

  // 51: Плех са 15 места за кифлице (3x5): првих 12 има мрвице (поједено), последња 3 под лупом
  mislisa_51: wrapSvg(`
    <rect x="34" y="24" width="472" height="172" rx="18" fill="#F1F5F9" stroke="#64748B" stroke-width="3"/>
    ${Array.from({ length: 15 }, (_, i) => {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const cx = 88 + col * 86;
      const cy = 62 + row * 48;
      const eaten = i < 12;
      return eaten
        ? `<ellipse cx="${cx}" cy="${cy}" rx="28" ry="15" fill="none" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="4 3"/>
           <circle cx="${cx - 8}" cy="${cy}" r="2.2" fill="#D97706"/><circle cx="${cx + 6}" cy="${cy + 3}" r="1.8" fill="#D97706"/><circle cx="${cx + 2}" cy="${cy - 4}" r="2" fill="#B45309"/>`
        : `<path d="M${cx - 24},${cy + 4} Q${cx},${cy - 18} ${cx + 24},${cy + 4} Q${cx},${cy + 14} ${cx - 24},${cy + 4} Z" fill="#F59E0B" stroke="#92400E" stroke-width="2"/>`;
    }).join('')}
    <!-- Оквир и лупа око последња 3 места -->
    <rect x="218" y="132" width="262" height="52" rx="14" fill="none" stroke="#0284C7" stroke-width="2.8" stroke-dasharray="6 4"/>
    ${drawMagnifier(476, 152, 20)}
  `),

  // 52: 12 празних плочица: 1., 10., 11., 12. истакнуте жуто; две мале лупе изнад 11. плочице
  mislisa_52: wrapSvg(`
    ${Array.from({ length: 12 }, (_, i) => {
      const x = 24 + i * 41.5;
      const hl = i === 0 || i >= 9;
      return `<rect x="${x}" y="102" width="35" height="56" rx="8" fill="${hl ? '#FEF08A' : '#F8FAFC'}" stroke="${hl ? '#CA8A04' : '#94A3B8'}" stroke-width="${hl ? 3 : 2}"/>`;
    }).join('')}
    <!-- Две мале лупе изнад 11. плочице -->
    ${drawMagnifier(446, 62, 13)}
    ${drawMagnifier(476, 62, 13)}
    <circle cx="41.5" cy="76" r="7" fill="#FACC15" stroke="#B45309" stroke-width="1.8"/>
  `),

  // 53: Жица са 10 ласта: лево 1 долеће, десно тачкасти круг око 6 које полећу
  mislisa_53: wrapSvg(`
    <line x1="20" y1="142" x2="520" y2="142" stroke="#475569" stroke-width="4"/>
    <!-- 1 ласта долеће са лева -->
    ${drawBird(46, 52, 0.72, '#334155', '#1E293B', false, false)}
    <path d="M62,72 Q72,102 82,116" fill="none" stroke="#10B981" stroke-width="2.8" marker-end="url(#mh-arr-green)"/>
    <!-- 10 ласта на жици -->
    ${Array.from({ length: 10 }, (_, i) => drawBird(98 + i * 42, 126, 0.65, '#334155', '#0F172A', false, false)).join('')}
    <!-- Тачкасти ласо око 6 ласта са десна + стрелица нагоре -->
    <rect x="242" y="96" width="262" height="58" rx="26" fill="none" stroke="#EF4444" stroke-width="2.8" stroke-dasharray="6 4"/>
    <path d="M372,92 L372,40" fill="none" stroke="#EF4444" stroke-width="3.8" marker-end="url(#mh-arr-red)"/>
  `),

  // 54: Две клацкалице: лево вук (доле/тежи) и лисица (горе/лакша); десно лисица (доле/тежа) и зец (горе/лакши)
  mislisa_54: wrapSvg(`
    <!-- Лева клацкалица (вук доле, лисица горе) -->
    <polygon points="140,148 122,188 158,188" fill="#94A3B8" stroke="#475569" stroke-width="2.5"/>
    <g transform="translate(140,146) rotate(-18)">
      <rect x="-108" y="-5" width="216" height="10" rx="5" fill="#B45309" stroke="#78350F" stroke-width="2"/>
      <!-- Сиви вук лево (доле) -->
      <g transform="translate(-76,-26)">
        <ellipse cx="0" cy="4" rx="20" ry="15" fill="#64748B" stroke="#1E293B" stroke-width="1.8"/>
        <polygon points="-14,-10 -8,-24 0,-12" fill="#64748B" stroke="#1E293B" stroke-width="1.5"/>
        <polygon points="14,-10 8,-24 0,-12" fill="#64748B" stroke="#1E293B" stroke-width="1.5"/>
        <circle cx="0" cy="-6" r="12" fill="#94A3B8" stroke="#1E293B" stroke-width="1.6"/>
        <circle cx="-4" cy="-8" r="2" fill="#1E293B"/><circle cx="4" cy="-8" r="2" fill="#1E293B"/>
      </g>
      <!-- Наранџаста лисица десно (горе) -->
      <g transform="translate(76,-22)">
        <ellipse cx="0" cy="4" rx="16" ry="12" fill="#F97316" stroke="#9A3412" stroke-width="1.7"/>
        <polygon points="-12,-8 -7,-22 0,-10" fill="#F97316" stroke="#9A3412" stroke-width="1.5"/>
        <polygon points="12,-8 7,-22 0,-10" fill="#F97316" stroke="#9A3412" stroke-width="1.5"/>
        <circle cx="0" cy="-5" r="10" fill="#FB923C" stroke="#9A3412" stroke-width="1.6"/>
        <circle cx="-3.5" cy="-7" r="1.8" fill="#1E293B"/><circle cx="3.5" cy="-7" r="1.8" fill="#1E293B"/>
      </g>
    </g>
    <!-- Десна клацкалица (лисица доле, бели зец горе) -->
    <polygon points="400,148 382,188 418,188" fill="#94A3B8" stroke="#475569" stroke-width="2.5"/>
    <g transform="translate(400,146) rotate(-18)">
      <rect x="-108" y="-5" width="216" height="10" rx="5" fill="#B45309" stroke="#78350F" stroke-width="2"/>
      <!-- Лисица лево (доле) -->
      <g transform="translate(-76,-22)">
        <ellipse cx="0" cy="4" rx="16" ry="12" fill="#F97316" stroke="#9A3412" stroke-width="1.7"/>
        <polygon points="-12,-8 -7,-22 0,-10" fill="#F97316" stroke="#9A3412" stroke-width="1.5"/>
        <polygon points="12,-8 7,-22 0,-10" fill="#F97316" stroke="#9A3412" stroke-width="1.5"/>
        <circle cx="0" cy="-5" r="10" fill="#FB923C" stroke="#9A3412" stroke-width="1.6"/>
        <circle cx="-3.5" cy="-7" r="1.8" fill="#1E293B"/><circle cx="3.5" cy="-7" r="1.8" fill="#1E293B"/>
      </g>
      <!-- Мали бели зец десно (горе) -->
      <g transform="translate(76,-22) scale(0.68)">
        ${drawBunny(0, 0, 1, null, '#FFFFFF')}
      </g>
    </g>
  `)
};

export function getMislisaVisual(svgKey) {
  return (svgKey && MISLISA_VISUALS[svgKey]) || null;
}
