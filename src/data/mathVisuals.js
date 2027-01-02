/**
 * Визуелне SVG илустрације и математички дијаграми за Математички квиз
 * - Смислено сабирање: две јасно уоквирене групе које се спајају стрелицама у „Све заједно = ?“
 * - Смислено одузимање: цела почетна група + испрекидани црвени оквир, прецртавање (✕) и стрелица напоље (− b)
 * - Скупови (1. разред): бројање у скупу, поређење два скупа, спајање (унија), уљез у скупу, подскуп
 * - Геометрија (1. разред): 2Д облици, 3Д тела, линије и слагалице од облика
 * - Десетице и јединице, бројевна права, једнаке групе (множење), корпе (дељење) и сат
 */

import { renderKidsIcon } from './iconPack.js?v=18';

export const COUNTER_THEMES = [
  { id: 'dots', labelA: 'кружића', labelB: 'кружића', kind: 'dot' },
  { id: 'apple', labelA: 'јабука', labelB: 'јабука', iconA: '🍎', iconB: '🍏', kind: 'icon' },
  { id: 'star', labelA: 'звездица', labelB: 'звездица', iconA: '⭐', iconB: '🌟', kind: 'icon' },
  { id: 'flower', labelA: 'цветова', labelB: 'цветова', iconA: '🌸', iconB: '🌻', kind: 'icon' },
  { id: 'balloon', labelA: 'балона', labelB: 'балона', iconA: '🎈', iconB: '🫧', kind: 'icon' },
  { id: 'bug', labelA: 'бубамара', labelB: 'бубамара', iconA: '🐞', iconB: '🐝', kind: 'icon' },
  { id: 'berry', labelA: 'јагода', labelB: 'јагода', iconA: '🍓', iconB: '🍒', kind: 'icon' }
];

function renderSingleCounterSvg(cx, cy, r, styleType, colorMain, colorLight, colorDark) {
  if (styleType === 'apple_red' || styleType === 'apple_green') {
    const fill = styleType === 'apple_red' ? '#EF4444' : '#22C55E';
    const hi = styleType === 'apple_red' ? '#FCA5A5' : '#86EFAC';
    const stroke = styleType === 'apple_red' ? '#B91C1C' : '#15803D';
    return `
      <g transform="translate(${cx},${cy})">
        <path d="M0,${-r * 0.55} C${r * 0.65},${-r * 1.05} ${r * 1.15},${-r * 0.15} ${r * 0.72},${r * 0.72} C${r * 0.35},${r * 1.08} ${r * 0.1},${r * 0.85} 0,${r * 0.76} C${-r * 0.1},${r * 0.85} ${-r * 0.35},${r * 1.08} ${-r * 0.72},${r * 0.72} C${-r * 1.15},${-r * 0.15} ${-r * 0.65},${-r * 1.05} 0,${-r * 0.55}Z" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>
        <ellipse cx="${-r * 0.32}" cy="${-r * 0.18}" rx="${r * 0.18}" ry="${r * 0.3}" fill="${hi}" opacity="0.65" transform="rotate(-18 ${-r * 0.32} ${-r * 0.18})"/>
        <path d="M0,${-r * 0.55} Q${r * 0.08},${-r * 1.02} ${r * 0.22},${-r * 1.12}" stroke="#78350F" stroke-width="2" fill="none" stroke-linecap="round"/>
        <ellipse cx="${r * 0.34}" cy="${-r * 0.88}" rx="${r * 0.28}" ry="${r * 0.14}" fill="#4ADE80" stroke="#15803D" stroke-width="1" transform="rotate(-24 ${r * 0.34} ${-r * 0.88})"/>
      </g>
    `;
  }
  if (styleType === 'star_gold' || styleType === 'star_blue') {
    const fill = styleType === 'star_gold' ? '#FBBF24' : '#38BDF8';
    const stroke = styleType === 'star_gold' ? '#B45309' : '#0369A1';
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? r * 1.06 : r * 0.48;
      pts.push(`${(cx + Math.cos(ang) * rad).toFixed(1)},${(cy + Math.sin(ang) * rad).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/>`;
  }
  if (styleType === 'flower_pink' || styleType === 'flower_sun') {
    const petal = styleType === 'flower_pink' ? '#F472B6' : '#FACC15';
    const center = styleType === 'flower_pink' ? '#FDE047' : '#EA580C';
    const stroke = styleType === 'flower_pink' ? '#BE185D' : '#A16207';
    let petals = '';
    for (let i = 0; i < 5; i++) {
      const ang = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      const px = cx + Math.cos(ang) * r * 0.56;
      const py = cy + Math.sin(ang) * r * 0.56;
      petals += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(r * 0.46).toFixed(1)}" fill="${petal}" stroke="${stroke}" stroke-width="1.2"/>`;
    }
    return `<g>${petals}<circle cx="${cx}" cy="${cy}" r="${(r * 0.36).toFixed(1)}" fill="${center}" stroke="${stroke}" stroke-width="1.2"/></g>`;
  }
  if (styleType === 'ladybug') {
    return `
      <g transform="translate(${cx},${cy})">
        <circle cx="0" cy="${r * 0.08}" r="${r * 0.85}" fill="#EF4444" stroke="#991B1B" stroke-width="1.5"/>
        <path d="M${-r * 0.55},${-r * 0.42} A${r * 0.6},${r * 0.6} 0 0 1 ${r * 0.55},${-r * 0.42} Z" fill="#1F2937"/>
        <line x1="0" y1="${-r * 0.42}" x2="0" y2="${r * 0.92}" stroke="#1F2937" stroke-width="1.6"/>
        <circle cx="${-r * 0.36}" cy="${r * 0.05}" r="${r * 0.14}" fill="#1F2937"/>
        <circle cx="${r * 0.36}" cy="${r * 0.05}" r="${r * 0.14}" fill="#1F2937"/>
        <circle cx="${-r * 0.28}" cy="${r * 0.48}" r="${r * 0.13}" fill="#1F2937"/>
        <circle cx="${r * 0.28}" cy="${r * 0.48}" r="${r * 0.13}" fill="#1F2937"/>
      </g>
    `;
  }
  // Default: glossy 3D counter circle (кружић)
  return `
    <g>
      <circle cx="${cx}" cy="${cy + 2}" r="${r}" fill="${colorDark}" opacity="0.28"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${colorMain}" stroke="${colorDark}" stroke-width="1.8"/>
      <ellipse cx="${cx - r * 0.28}" cy="${cy - r * 0.3}" rx="${r * 0.34}" ry="${r * 0.22}" fill="${colorLight}" opacity="0.72" transform="rotate(-24 ${cx - r * 0.28} ${cy - r * 0.3})"/>
    </g>
  `;
}

/**
 * Помоћна функција за распоред до 10–15 елемената у прегледне редове по 5 (ten-frame логика)
 */
function layoutGridPositions(count, boxX, boxY, boxW, boxH, perRow = 5) {
  if (count <= 0) return [];
  const cols = Math.min(perRow, count);
  const rows = Math.ceil(count / perRow);
  const cellW = boxW / Math.max(cols, 1);
  const cellH = boxH / Math.max(rows, 1);
  const pts = [];
  for (let i = 0; i < count; i++) {
    const r = Math.floor(i / perRow);
    const itemsInThisRow = r === rows - 1 ? count - r * perRow : perRow;
    const c = i % perRow;
    const rowWidth = itemsInThisRow * cellW;
    const startX = boxX + (boxW - rowWidth) / 2 + cellW / 2;
    const y = boxY + r * cellH + cellH / 2;
    pts.push({ x: startX + c * cellW, y });
  }
  return pts;
}

/**
 * 1. СМИСЛЕНО САБИРАЊЕ: две јасне групе (са бројевима) + стрелице које их спајају у „Све заједно = ?“
 */
export function renderAdditionVisual(a, b, style = 'dots') {
  const maxPerBox = Math.max(a, b);
  const perRow = maxPerBox > 10 ? 5 : (maxPerBox <= 4 ? maxPerBox : 5);
  const rowsA = Math.ceil(a / perRow);
  const rowsB = Math.ceil(b / perRow);
  const maxRows = Math.max(rowsA, rowsB, 1);

  const boxW = 196;
  const boxH = Math.max(82, maxRows * 38 + 20);
  const topY = 34;
  const svgW = 480;
  const svgH = topY + boxH + 62;

  const leftBoxX = 18;
  const rightBoxX = svgW - 18 - boxW;
  const radius = maxRows >= 3 ? 11.5 : 13.5;

  const styleMap = {
    dots: { a: 'dot', b: 'dot', colA: ['#FF8A3D', '#FFE0C2', '#C2410C'], colB: ['#3B9EFF', '#D6ECFF', '#1D4ED8'] },
    apple: { a: 'apple_red', b: 'apple_green', colA: ['#EF4444', '#FCA5A5', '#B91C1C'], colB: ['#22C55E', '#86EFAC', '#15803D'] },
    star: { a: 'star_gold', b: 'star_blue', colA: ['#FBBF24', '#FEF08A', '#B45309'], colB: ['#38BDF8', '#BAE6FD', '#0369A1'] },
    flower: { a: 'flower_pink', b: 'flower_sun', colA: ['#F472B6', '#FBCFE8', '#BE185D'], colB: ['#FACC15', '#FEF08A', '#A16207'] }
  };
  const cfg = styleMap[style] || styleMap.dots;

  const ptsA = layoutGridPositions(a, leftBoxX + 12, topY + 12, boxW - 24, boxH - 24, perRow);
  const ptsB = layoutGridPositions(b, rightBoxX + 12, topY + 12, boxW - 24, boxH - 24, perRow);

  const itemsA = ptsA.map((p) => renderSingleCounterSvg(p.x, p.y, radius, cfg.a, cfg.colA[0], cfg.colA[1], cfg.colA[2])).join('');
  const itemsB = ptsB.map((p) => renderSingleCounterSvg(p.x, p.y, radius, cfg.b, cfg.colB[0], cfg.colB[1], cfg.colB[2])).join('');

  const midX = svgW / 2;
  const midY = topY + boxH / 2;
  const bottomY = topY + boxH;

  return `
    <div class="math-svg-stage" aria-hidden="true">
      <svg viewBox="0 0 ${svgW} ${svgH}" class="math-diagram-svg" role="img">
        <!-- Лева група -->
        <rect x="${leftBoxX}" y="${topY}" width="${boxW}" height="${boxH}" rx="20" fill="#FFF7ED" stroke="#FB923C" stroke-width="3"/>
        <rect x="${leftBoxX + boxW / 2 - 28}" y="8" width="56" height="24" rx="12" fill="#FB923C"/>
        <text x="${leftBoxX + boxW / 2}" y="25" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="800" font-size="14" fill="#FFFFFF">${a}</text>
        ${itemsA}

        <!-- Знак ПЛУС у средини -->
        <circle cx="${midX}" cy="${midY}" r="20" fill="#EEF7FF" stroke="#3B9EFF" stroke-width="3"/>
        <text x="${midX}" y="${midY + 8}" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="900" font-size="26" fill="#1D4ED8">+</text>

        <!-- Десна група -->
        <rect x="${rightBoxX}" y="${topY}" width="${boxW}" height="${boxH}" rx="20" fill="#EFF6FF" stroke="#3B9EFF" stroke-width="3"/>
        <rect x="${rightBoxX + boxW / 2 - 28}" y="8" width="56" height="24" rx="12" fill="#3B9EFF"/>
        <text x="${rightBoxX + boxW / 2}" y="25" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="800" font-size="14" fill="#FFFFFF">${b}</text>
        ${itemsB}

        <!-- Стрелице спајања ка укупном збиру -->
        <path d="M${leftBoxX + boxW / 2},${bottomY + 4} Q${leftBoxX + boxW / 2},${bottomY + 34} ${midX - 76},${bottomY + 34}" fill="none" stroke="#FB923C" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 4"/>
        <path d="M${rightBoxX + boxW / 2},${bottomY + 4} Q${rightBoxX + boxW / 2},${bottomY + 34} ${midX + 76},${bottomY + 34}" fill="none" stroke="#3B9EFF" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 4"/>
        <polygon points="${midX - 80},${bottomY + 29} ${midX - 70},${bottomY + 34} ${midX - 80},${bottomY + 39}" fill="#FB923C"/>
        <polygon points="${midX + 80},${bottomY + 29} ${midX + 70},${bottomY + 34} ${midX + 80},${bottomY + 39}" fill="#3B9EFF"/>

        <rect x="${midX - 70}" y="${bottomY + 18}" width="140" height="32" rx="16" fill="#ECFDF5" stroke="#10B981" stroke-width="2.5"/>
        <text x="${midX}" y="${bottomY + 39}" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="800" font-size="14" fill="#047857">Све заједно = ?</text>
      </svg>
    </div>
  `;
}

/**
 * 2. СМИСЛЕНО ОДУЗИМАЊЕ: цела почетна група (a истих елемената) + јасно одвојених b прецртаних са ✕ и црвеном стрелицом напоље
 */
export function renderSubtractionVisual(a, b, style = 'dots') {
  const perRow = a <= 5 ? a : 5;
  const rows = Math.ceil(a / perRow);
  const svgW = 480;
  const boxX = 28;
  const boxW = 316;
  const topY = 36;
  const boxH = Math.max(92, rows * 44 + 24);
  const svgH = topY + boxH + 40;
  const radius = rows >= 3 ? 12 : 14;

  const styleMap = {
    dots: { kind: 'dot', col: ['#10B981', '#A7F3D0', '#047857'] },
    apple: { kind: 'apple_red', col: ['#EF4444', '#FCA5A5', '#B91C1C'] },
    star: { kind: 'star_gold', col: ['#FBBF24', '#FEF08A', '#B45309'] },
    ladybug: { kind: 'ladybug', col: ['#EF4444', '#FCA5A5', '#991B1B'] }
  };
  const cfg = styleMap[style] || styleMap.dots;

  // Распореди свих `a` елемената у прегледну мрежу (по 5 у реду),
  // а последњих `b` означи као одузете (прецртане са ✕ и црвеним прстеном)
  const pts = layoutGridPositions(a, boxX + 14, topY + 14, boxW - 28, boxH - 28, perRow);
  const keepCount = a - b;

  const itemsSvg = pts.map((p, idx) => {
    const isRemoved = idx >= keepCount;
    const item = renderSingleCounterSvg(p.x, p.y, radius, cfg.kind, cfg.col[0], cfg.col[1], cfg.col[2]);
    if (!isRemoved) {
      return item;
    }
    return `
      <g opacity="0.45">${item}</g>
      <circle cx="${p.x}" cy="${p.y}" r="${radius + 3}" fill="none" stroke="#EF4444" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="${p.x - radius * 0.78}" y1="${p.y - radius * 0.78}" x2="${p.x + radius * 0.78}" y2="${p.y + radius * 0.78}" stroke="#DC2626" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="${p.x + radius * 0.78}" y1="${p.y - radius * 0.78}" x2="${p.x - radius * 0.78}" y2="${p.y + radius * 0.78}" stroke="#DC2626" stroke-width="3.2" stroke-linecap="round"/>
    `;
  }).join('');

  const arrowStartX = boxX + boxW + 6;
  const midY = topY + boxH / 2;

  return `
    <div class="math-svg-stage" aria-hidden="true">
      <svg viewBox="0 0 ${svgW} ${svgH}" class="math-diagram-svg" role="img">
        <!-- Почетни оквир са свих a елемената -->
        <rect x="${boxX}" y="${topY}" width="${boxW}" height="${boxH}" rx="22" fill="#F0FDF4" stroke="#34D399" stroke-width="3"/>
        <rect x="${boxX + 18}" y="8" width="132" height="24" rx="12" fill="#10B981"/>
        <text x="${boxX + 84}" y="25" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="800" font-size="13" fill="#FFFFFF">Било је: ${a}</text>

        ${itemsSvg}

        <!-- Стрелица која показује да се b елемената одузима / склања -->
        <path d="M${arrowStartX},${midY} L${arrowStartX + 26},${midY}" stroke="#EF4444" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="${arrowStartX + 24},${midY - 7} ${arrowStartX + 36},${midY} ${arrowStartX + 24},${midY + 7}" fill="#EF4444"/>

        <!-- Десна ознака колико се одузима -->
        <rect x="${arrowStartX + 40}" y="${midY - 36}" width="84" height="72" rx="18" fill="#FEF2F2" stroke="#F87171" stroke-width="2.5" stroke-dasharray="6 4"/>
        <text x="${arrowStartX + 82}" y="${midY - 4}" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="900" font-size="24" fill="#DC2626">− ${b}</text>
        <text x="${arrowStartX + 82}" y="${midY + 20}" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="800" font-size="12" fill="#B91C1C">Одузима се</text>

        <!-- Питање испод оквира -->
        <text x="${boxX + boxW / 2}" y="${topY + boxH + 25}" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="800" font-size="14" fill="#047857">Колико непрецртаних је остало?</text>
      </svg>
    </div>
  `;
}

/**
 * 3. СКУПОВИ (1. РАЗРЕД): Венови овали са илустрованим елементима из iconPack.js
 */
export function renderSetVisual(spec) {
  if (spec.kind === 'single') {
    return `
      <div class="math-set-stage">
        <div class="math-set-oval math-set-coral">
          <span class="math-set-label">Скуп ${spec.name || 'А'}</span>
          <div class="math-set-items">
            ${spec.items.map((icon) => `<span class="math-set-item">${renderKidsIcon(icon, 'math-set-svg')}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  if (spec.kind === 'compare') {
    return `
      <div class="math-set-stage math-set-pair">
        <div class="math-set-oval math-set-coral">
          <span class="math-set-label">Скуп А</span>
          <div class="math-set-items">
            ${spec.itemsA.map((icon) => `<span class="math-set-item">${renderKidsIcon(icon, 'math-set-svg')}</span>`).join('')}
          </div>
        </div>
        <div class="math-set-vs-badge">?</div>
        <div class="math-set-oval math-set-sky">
          <span class="math-set-label">Скуп Б</span>
          <div class="math-set-items">
            ${spec.itemsB.map((icon) => `<span class="math-set-item">${renderKidsIcon(icon, 'math-set-svg')}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  if (spec.kind === 'union') {
    return `
      <div class="math-set-stage">
        <div class="math-set-union-wrap">
          <span class="math-set-union-badge">Спајање скупова (А и Б заједно)</span>
          <div class="math-set-pair">
            <div class="math-set-oval math-set-coral math-set-compact">
              <span class="math-set-label">Скуп А</span>
              <div class="math-set-items">
                ${spec.itemsA.map((icon) => `<span class="math-set-item">${renderKidsIcon(icon, 'math-set-svg')}</span>`).join('')}
              </div>
            </div>
            <div class="math-set-join-plus">+</div>
            <div class="math-set-oval math-set-sky math-set-compact">
              <span class="math-set-label">Скуп Б</span>
              <div class="math-set-items">
                ${spec.itemsB.map((icon) => `<span class="math-set-item">${renderKidsIcon(icon, 'math-set-svg')}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Intruder set
  return `
    <div class="math-set-stage">
      <div class="math-set-oval math-set-sun">
        <span class="math-set-label">${spec.title || 'Пронађи уљеза'}</span>
        <div class="math-set-items math-set-items-lg">
          ${spec.items.map((it) => `
            <div class="math-set-labeled-item">
              ${renderKidsIcon(it.icon, 'math-set-svg-lg')}
              <span>${it.label}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

/**
 * 4. УПОРЕЂИВАЊЕ (<, >, =) и БРОЈЕВНА ПРАВА (1. РАЗРЕД)
 */
export function renderCompareVisual(a, b, iconA = '🍎', iconB = '🍎') {
  const showIcons = a <= 10 && b <= 10;
  return `
    <div class="math-compare-stage">
      <div class="math-compare-box math-compare-left">
        <div class="math-compare-num">${a}</div>
        ${showIcons ? `<div class="math-compare-icons">${Array.from({ length: a }, () => renderKidsIcon(iconA, 'math-mini-svg')).join('')}</div>` : ''}
      </div>
      <div class="math-compare-slot">?</div>
      <div class="math-compare-box math-compare-right">
        <div class="math-compare-num">${b}</div>
        ${showIcons ? `<div class="math-compare-icons">${Array.from({ length: b }, () => renderKidsIcon(iconB, 'math-mini-svg')).join('')}</div>` : ''}
      </div>
    </div>
  `;
}

export function renderNumberLineVisual(start, count, missingIdx, hopFromIdx = null, hopLabel = '') {
  const svgW = 460;
  const svgH = 112;
  const padX = 36;
  const step = (svgW - padX * 2) / Math.max(count - 1, 1);
  const lineY = 66;

  let ticks = '';
  for (let i = 0; i < count; i++) {
    const val = start + i;
    const x = padX + i * step;
    const isMissing = i === missingIdx;
    ticks += `
      <line x1="${x}" y1="${lineY - 8}" x2="${x}" y2="${lineY + 8}" stroke="#64748B" stroke-width="2.5" stroke-linecap="round"/>
      ${isMissing
        ? `<circle cx="${x}" cy="${lineY}" r="18" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3"/>
           <text x="${x}" y="${lineY + 7}" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="900" font-size="20" fill="#B45309">?</text>`
        : `<circle cx="${x}" cy="${lineY}" r="6" fill="#3B9EFF"/>
           <text x="${x}" y="${lineY + 30}" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="800" font-size="16" fill="#1E293B">${val}</text>`
      }
    `;
  }

  let hopArc = '';
  if (hopFromIdx !== null && hopFromIdx !== missingIdx) {
    const x1 = padX + hopFromIdx * step;
    const x2 = padX + missingIdx * step;
    const mid = (x1 + x2) / 2;
    const dir = x2 > x1 ? 1 : -1;
    hopArc = `
      <path d="M${x1},${lineY - 12} Q${mid},${lineY - 52} ${x2 - dir * 8},${lineY - 22}" fill="none" stroke="#FF6B57" stroke-width="3" stroke-linecap="round"/>
      <polygon points="${x2 - dir * 13},${lineY - 26} ${x2 - dir * 3},${lineY - 18} ${x2 - dir * 12},${lineY - 15}" fill="#FF6B57"/>
      ${hopLabel ? `<rect x="${mid - 20}" y="8" width="40" height="22" rx="11" fill="#FF6B57"/><text x="${mid}" y="23" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="800" font-size="13" fill="#FFFFFF">${hopLabel}</text>` : ''}
    `;
  }

  return `
    <div class="math-svg-stage" aria-hidden="true">
      <svg viewBox="0 0 ${svgW} ${svgH}" class="math-diagram-svg" role="img">
        <line x1="16" y1="${lineY}" x2="${svgW - 16}" y2="${lineY}" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
        <polygon points="${svgW - 18},${lineY - 7} ${svgW - 6},${lineY} ${svgW - 18},${lineY + 7}" fill="#94A3B8"/>
        ${ticks}
        ${hopArc}
      </svg>
    </div>
  `;
}

/**
 * 5. ГЕОМЕТРИЈСКИ ОБЛИЦИ, ТЕЛА И ЛИНИЈЕ (1. РАЗРЕД)
 */
export function renderGeometryVisual(shapeId) {
  const shapes = {
    krug: `
      <circle cx="140" cy="86" r="56" fill="#FF8A5B" stroke="#C2410C" stroke-width="4"/>
      <ellipse cx="120" cy="64" rx="16" ry="10" fill="#FED7AA" opacity="0.7" transform="rotate(-24 120 64)"/>
    `,
    kvadrat: `
      <rect x="86" y="32" width="108" height="108" rx="6" fill="#3B9EFF" stroke="#1D4ED8" stroke-width="4"/>
      <circle cx="86" cy="32" r="5" fill="#FDE047" stroke="#1D4ED8" stroke-width="2"/>
      <circle cx="194" cy="32" r="5" fill="#FDE047" stroke="#1D4ED8" stroke-width="2"/>
      <circle cx="86" cy="140" r="5" fill="#FDE047" stroke="#1D4ED8" stroke-width="2"/>
      <circle cx="194" cy="140" r="5" fill="#FDE047" stroke="#1D4ED8" stroke-width="2"/>
    `,
    pravougaonik: `
      <rect x="52" y="44" width="176" height="86" rx="6" fill="#34D399" stroke="#047857" stroke-width="4"/>
      <circle cx="52" cy="44" r="5" fill="#FDE047" stroke="#047857" stroke-width="2"/>
      <circle cx="228" cy="44" r="5" fill="#FDE047" stroke="#047857" stroke-width="2"/>
      <circle cx="52" cy="130" r="5" fill="#FDE047" stroke="#047857" stroke-width="2"/>
      <circle cx="228" cy="130" r="5" fill="#FDE047" stroke="#047857" stroke-width="2"/>
    `,
    trougao: `
      <polygon points="140,26 212,140 68,140" fill="#FBBF24" stroke="#B45309" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="140" cy="26" r="5.5" fill="#FFFFFF" stroke="#B45309" stroke-width="2"/>
      <circle cx="212" cy="140" r="5.5" fill="#FFFFFF" stroke="#B45309" stroke-width="2"/>
      <circle cx="68" cy="140" r="5.5" fill="#FFFFFF" stroke="#B45309" stroke-width="2"/>
    `,
    kocka: `
      <g>
        <polygon points="90,56 168,56 198,32 120,32" fill="#93C5FD" stroke="#1D4ED8" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="168,56 198,32 198,110 168,134" fill="#2563EB" stroke="#1D4ED8" stroke-width="3" stroke-linejoin="round"/>
        <rect x="90" y="56" width="78" height="78" fill="#60A5FA" stroke="#1D4ED8" stroke-width="3"/>
      </g>
    `,
    lopta: `
      <defs>
        <radialGradient id="mathBallGrad" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stop-color="#FDE68A"/>
          <stop offset="48%" stop-color="#F97316"/>
          <stop offset="100%" stop-color="#B45309"/>
        </radialGradient>
      </defs>
      <ellipse cx="140" cy="146" rx="44" ry="8" fill="#CBD5E1" opacity="0.65"/>
      <circle cx="140" cy="84" r="56" fill="url(#mathBallGrad)" stroke="#9A3412" stroke-width="3"/>
      <path d="M88,84 Q140,106 192,84" fill="none" stroke="#FFF7ED" stroke-width="2.5" stroke-dasharray="5 4" opacity="0.8"/>
    `,
    valjak: `
      <ellipse cx="140" cy="134" rx="48" ry="16" fill="#059669" stroke="#065F46" stroke-width="3"/>
      <rect x="92" y="44" width="96" height="90" fill="#34D399"/>
      <line x1="92" y1="44" x2="92" y2="134" stroke="#065F46" stroke-width="3"/>
      <line x1="188" y1="44" x2="188" y2="134" stroke="#065F46" stroke-width="3"/>
      <path d="M92,134 A48,16 0 0 0 188,134" fill="#34D399" stroke="#065F46" stroke-width="3"/>
      <ellipse cx="140" cy="44" rx="48" ry="16" fill="#A7F3D0" stroke="#065F46" stroke-width="3"/>
    `,
    kupa: `
      <ellipse cx="140" cy="136" rx="52" ry="15" fill="#A855F7" stroke="#6B21A8" stroke-width="3"/>
      <polygon points="140,24 88,136 192,136" fill="#C084FC"/>
      <path d="M88,136 A52,15 0 0 0 192,136" fill="#C084FC" stroke="#6B21A8" stroke-width="3"/>
      <line x1="140" y1="24" x2="88" y2="136" stroke="#6B21A8" stroke-width="3" stroke-linecap="round"/>
      <line x1="140" y1="24" x2="192" y2="136" stroke="#6B21A8" stroke-width="3" stroke-linecap="round"/>
    `,
    prava_linija: `
      <line x1="36" y1="86" x2="244" y2="86" stroke="#2563EB" stroke-width="7" stroke-linecap="round"/>
      <polygon points="36,78 20,86 36,94" fill="#2563EB"/>
      <polygon points="244,78 260,86 244,94" fill="#2563EB"/>
    `,
    kriva_linija: `
      <path d="M32,114 Q86,28 140,86 T248,66" fill="none" stroke="#EC4899" stroke-width="7" stroke-linecap="round"/>
    `,
    izlomljena_linija: `
      <polyline points="32,122 86,44 142,116 194,42 248,118" fill="none" stroke="#F59E0B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="86" cy="44" r="5" fill="#B45309"/>
      <circle cx="142" cy="116" r="5" fill="#B45309"/>
      <circle cx="194" cy="42" r="5" fill="#B45309"/>
    `,
    scena_kucica: `
      <!-- Кућица од облика: 2 троугла (кров + јелка), 2 квадрата (зид + прозор), 1 правоугаоник (врата), 1 круг (сунце) -->
      <circle cx="46" cy="36" r="18" fill="#FBBF24" stroke="#B45309" stroke-width="2.5"/>
      <polygon points="140,22 206,74 74,74" fill="#EF4444" stroke="#991B1B" stroke-width="3" stroke-linejoin="round"/>
      <rect x="86" y="74" width="108" height="78" fill="#93C5FD" stroke="#1D4ED8" stroke-width="3"/>
      <rect x="98" y="88" width="28" height="28" fill="#FEF08A" stroke="#1D4ED8" stroke-width="2.5"/>
      <rect x="142" y="102" width="32" height="50" fill="#A16207" stroke="#713F12" stroke-width="2.5"/>
      <polygon points="240,72 266,144 214,144" fill="#22C55E" stroke="#15803D" stroke-width="2.5" stroke-linejoin="round"/>
    `,
    scena_vozic: `
      <!-- Возић од облика: 3 круга (точкови), 2 правоугаоника (вагон + тело), 1 квадрат (кабина), 1 троугао (браник) -->
      <rect x="44" y="56" width="54" height="54" fill="#3B9EFF" stroke="#1D4ED8" stroke-width="3"/>
      <rect x="98" y="74" width="76" height="36" fill="#F97316" stroke="#C2410C" stroke-width="3"/>
      <rect x="186" y="74" width="56" height="36" fill="#22C55E" stroke="#15803D" stroke-width="3"/>
      <polygon points="174,110 186,110 174,90" fill="#FBBF24" stroke="#B45309" stroke-width="2.5"/>
      <circle cx="72" cy="126" r="16" fill="#475569" stroke="#1E293B" stroke-width="3"/>
      <circle cx="136" cy="126" r="16" fill="#475569" stroke="#1E293B" stroke-width="3"/>
      <circle cx="214" cy="126" r="16" fill="#475569" stroke="#1E293B" stroke-width="3"/>
    `
  };

  return `
    <div class="math-svg-stage" aria-hidden="true">
      <svg viewBox="0 0 280 166" class="math-diagram-svg math-geo-svg" role="img">
        <rect x="6" y="6" width="268" height="154" rx="22" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2.5"/>
        ${shapes[shapeId] || shapes.krug}
      </svg>
    </div>
  `;
}

/**
 * 6. ДЕСЕТИЦЕ И ЈЕДИНИЦЕ (1. И 2. РАЗРЕД): штапићи по 10 + коцкице по 1
 */
export function renderPlaceValueVisual(tens, ones, labelBottom = '', opts = {}) {
  const addTens = opts.addTens || 0;
  const removeTens = opts.removeTens || 0;
  const svgW = 460;
  const svgH = 192;
  const rodW = 20;
  const cellH = 10;
  const rodH = 10 * cellH;
  const startY = 26;

  // Цртај десетице лево
  const plusGap = addTens > 0 ? 40 : 0;
  const tensGroupW = Math.max((tens + addTens) * 28, 28) + plusGap;
  const onesCols = Math.min(5, Math.max(ones, 1));
  const onesGroupW = ones > 0 ? onesCols * 24 : 0;
  const gap = ones > 0 && tens > 0 ? 42 : 0;
  const totalW = tensGroupW + gap + onesGroupW;
  const startX = (svgW - totalW) / 2;

  let rodsSvg = '';
  const totalRods = tens + addTens;
  for (let t = 0; t < totalRods; t++) {
    const isAdded = t >= tens;
    const isRemoved = !isAdded && t >= tens - removeTens;
    const x = startX + t * 28 + (isAdded ? plusGap : 0);
    const fill = isAdded ? '#34D399' : '#3B9EFF';
    const stroke = isAdded ? '#047857' : '#1D4ED8';
    let cells = '';
    for (let k = 0; k < 10; k++) {
      cells += `<rect x="${x}" y="${startY + k * cellH}" width="${rodW}" height="${cellH}" fill="${fill}" stroke="${stroke}" stroke-width="1.3"/>`;
    }
    const cross = isRemoved
      ? `<line x1="${x - 4}" y1="${startY - 2}" x2="${x + rodW + 4}" y2="${startY + rodH + 2}" stroke="#EF4444" stroke-width="3.5" stroke-linecap="round"/>
         <line x1="${x + rodW + 4}" y1="${startY - 2}" x2="${x - 4}" y2="${startY + rodH + 2}" stroke="#EF4444" stroke-width="3.5" stroke-linecap="round"/>`
      : '';
    rodsSvg += `
      <g>
        <g opacity="${isRemoved ? 0.35 : 1}">${cells}</g>
        ${cross}
        <text x="${x + rodW / 2}" y="${startY + rodH + 17}" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="800" font-size="12" fill="${isRemoved ? '#EF4444' : stroke}">10</text>
      </g>
    `;
  }
  if (addTens > 0) {
    const px = startX + tens * 28 + plusGap / 2 - 4;
    rodsSvg += `<circle cx="${px}" cy="${startY + rodH / 2}" r="14" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
      <text x="${px}" y="${startY + rodH / 2 + 7}" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="900" font-size="20" fill="#92400E">+</text>`;
  }

  let onesSvg = '';
  const onesStartX = startX + tensGroupW + gap;
  for (let o = 0; o < ones; o++) {
    const row = Math.floor(o / 5);
    const col = o % 5;
    const x = onesStartX + col * 24;
    const y = startY + rodH - 22 - row * 24;
    onesSvg += `<rect x="${x}" y="${y}" width="18" height="18" rx="4" fill="#FF8A3D" stroke="#C2410C" stroke-width="1.8"/>`;
  }

  return `
    <div class="math-svg-stage" aria-hidden="true">
      <svg viewBox="0 0 ${svgW} ${svgH}" class="math-diagram-svg" role="img">
        <rect x="10" y="8" width="${svgW - 20}" height="${svgH - 16}" rx="20" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2.5"/>
        ${rodsSvg}
        ${onesSvg}
        <text x="${svgW / 2}" y="${svgH - 24}" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="800" font-size="12.5" fill="#475569">
          ${labelBottom || 'Плави штапић = 10 • Наранџаста коцкица = 1'}
        </text>
      </svg>
    </div>
  `;
}

/**
 * 7. МНОЖЕЊЕ (2. РАЗРЕД): једнаке групе (нпр. 3 групе по 4 звездице)
 */
export function renderMultiplicationGroupsVisual(groups, perGroup) {
  const svgW = 460;
  const cols = Math.min(groups, 4);
  const rows = Math.ceil(groups / cols);
  const boxW = Math.min(100, Math.floor((svgW - 36 - (cols - 1) * 12) / cols));
  const boxH = perGroup > 6 ? 78 : 66;
  const svgH = rows * (boxH + 12) + 34;

  let html = '';
  for (let g = 0; g < groups; g++) {
    const r = Math.floor(g / cols);
    const itemsInRow = r === rows - 1 ? groups - r * cols : cols;
    const c = g % cols;
    const rowW = itemsInRow * boxW + (itemsInRow - 1) * 12;
    const gx = (svgW - rowW) / 2 + c * (boxW + 12);
    const gy = 14 + r * (boxH + 12);

    const pts = layoutGridPositions(perGroup, gx + 8, gy + 8, boxW - 16, boxH - 16, perGroup <= 4 ? perGroup : 3);
    const dots = pts.map((p) => renderSingleCounterSvg(p.x, p.y, 7.5, 'star_gold', '#FBBF24', '#FEF08A', '#B45309')).join('');
    html += `
      <rect x="${gx}" y="${gy}" width="${boxW}" height="${boxH}" rx="14" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2.5"/>
      ${dots}
    `;
  }

  return `
    <div class="math-svg-stage" aria-hidden="true">
      <svg viewBox="0 0 ${svgW} ${svgH}" class="math-diagram-svg" role="img">
        ${html}
        <text x="${svgW / 2}" y="${svgH - 8}" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="800" font-size="13" fill="#B45309">${groups} једнаке групе по ${perGroup}</text>
      </svg>
    </div>
  `;
}

/**
 * 8. АНАЛОГНИ САТ (3. РАЗРЕД — Мере и време)
 */
export function renderClockVisual(hours, minutes) {
  const cx = 90;
  const cy = 90;
  const r = 72;
  let marks = '';
  for (let i = 1; i <= 12; i++) {
    const ang = ((i * 30 - 90) * Math.PI) / 180;
    const tx = cx + Math.cos(ang) * (r - 17);
    const ty = cy + Math.sin(ang) * (r - 17) + 5;
    const x1 = cx + Math.cos(ang) * (r - 6);
    const y1 = cy + Math.sin(ang) * (r - 6);
    const x2 = cx + Math.cos(ang) * (r - 1);
    const y2 = cy + Math.sin(ang) * (r - 1);
    marks += `
      <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#64748B" stroke-width="2.2"/>
      <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-family="Noto Sans, sans-serif" font-weight="800" font-size="13" fill="#1E293B">${i}</text>
    `;
  }
  const hourAngle = (((hours % 12) + minutes / 60) * 30 - 90) * (Math.PI / 180);
  const minAngle = (minutes * 6 - 90) * (Math.PI / 180);
  const hx = cx + Math.cos(hourAngle) * 36;
  const hy = cy + Math.sin(hourAngle) * 36;
  const mx = cx + Math.cos(minAngle) * 52;
  const my = cy + Math.sin(minAngle) * 52;

  return `
    <div class="math-svg-stage" aria-hidden="true">
      <svg viewBox="0 0 180 180" class="math-diagram-svg math-clock-svg" role="img">
        <circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="#E0F2FE" stroke="#38BDF8" stroke-width="4"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF" stroke="#0284C7" stroke-width="3"/>
        ${marks}
        <line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="${cx}" y1="${cy}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#EF4444" stroke-width="3.6" stroke-linecap="round"/>
        <circle cx="${cx}" cy="${cy}" r="5.5" fill="#EF4444"/>
      </svg>
    </div>
  `;
}
