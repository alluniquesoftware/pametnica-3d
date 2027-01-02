/**
 * ИГРА 3: Математички квиз по разредима и областима
 * - 1. разред: Скупови, Сабирање, Одузимање, Упоређивање и бројеви, Облици и линије, Десетице и јединице
 * - 2. разред: До 100 (+ и −), Таблица множења, Дељење, Непознати број
 * - 3. разред: До 1000 (+ и −), Множење/дељење/редослед, Мере и сат, Логички низови
 */

import { appState } from '../core/state.js?v=27';
import { renderKidsIcon } from '../data/iconPack.js?v=27';
import {
  renderAdditionVisual,
  renderSubtractionVisual,
  renderSetVisual,
  renderCompareVisual,
  renderNumberLineVisual,
  renderGeometryVisual,
  renderPlaceValueVisual,
  renderMultiplicationGroupsVisual,
  renderClockVisual
} from '../data/mathVisuals.js?v=27';
import { soundEngine } from '../audio/soundEngine.js?v=27';
import { speechEngine } from '../audio/speechEngine.js?v=27';
import { confetti3d } from '../effects/confetti3d.js?v=27';
import { escapeHtml, showToast, spawnFloatingScore, shuffleArray } from '../core/ui.js?v=27';

export const MATH_GRADES = [
  {
    grade: 1,
    title: '1. разред',
    desc: 'Скупови, + и −, облици',
    topics: [
      { id: 'all', label: 'Све области', icon: '✨' },
      { id: 'sets', label: 'Скупови', icon: '⭕' },
      { id: 'add', label: 'Сабирање', icon: '➕' },
      { id: 'sub', label: 'Одузимање', icon: '➖' },
      { id: 'compare', label: 'Упоређивање', icon: '⚖️' },
      { id: 'shapes', label: 'Облици и линије', icon: '🔺' },
      { id: 'tens', label: 'Десетице и јединице', icon: '🧱' }
    ]
  },
  {
    grade: 2,
    title: '2. разред',
    desc: 'До 100, × и ÷',
    topics: [
      { id: 'all', label: 'Све области', icon: '✨' },
      { id: 'addsub100', label: 'До 100 (+ и −)', icon: '🔢' },
      { id: 'mul', label: 'Таблица множења', icon: '✖️' },
      { id: 'div', label: 'Дељење', icon: '➗' },
      { id: 'equations', label: 'Непознати број', icon: '❓' }
    ]
  },
  {
    grade: 3,
    title: '3. разред',
    desc: 'До 1000, мере и сат',
    topics: [
      { id: 'all', label: 'Све области', icon: '✨' },
      { id: 'addsub1000', label: 'До 1000 (+ и −)', icon: '💯' },
      { id: 'muldiv', label: 'Множење и редослед', icon: '🧮' },
      { id: 'measure', label: 'Мере и сат', icon: '🕒' },
      { id: 'logic', label: 'Логички низови', icon: '🧠' }
    ]
  }
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function makeNumericChoices(answer, minVal = 0, maxVal = 30, stepPool = [1, 2, 3, 4]) {
  const set = new Set([answer]);
  let guard = 0;
  while (set.size < 4 && guard < 80) {
    guard++;
    const step = pickRandom(stepPool);
    const candidate = answer + step * (Math.random() < 0.5 ? -1 : 1);
    if (candidate >= minVal && candidate <= maxVal && candidate !== answer) {
      set.add(candidate);
    }
  }
  let fallback = 1;
  while (set.size < 4) {
    if (answer + fallback <= maxVal && !set.has(answer + fallback)) {
      set.add(answer + fallback);
    } else if (answer - fallback >= minVal && !set.has(answer - fallback)) {
      set.add(answer - fallback);
    }
    fallback++;
  }
  return shuffleArray([...set]).map((n) => ({ value: String(n), label: String(n) }));
}

// =========================================================================
// 1. РАЗРЕД — ГЕНЕРАТОРИ ПО ОБЛАСТИМА
// =========================================================================

const SET_ICON_GROUPS = [
  {
    name: 'воће',
    items: [
      { icon: '🍎', label: 'Јабука', plural: 'јабука' },
      { icon: '🍌', label: 'Банана', plural: 'банана' },
      { icon: '🍐', label: 'Крушка', plural: 'крушака' },
      { icon: '🍓', label: 'Јагода', plural: 'јагода' },
      { icon: '🍇', label: 'Грожђе', plural: 'гроздова' }
    ]
  },
  {
    name: 'животиње',
    items: [
      { icon: '🐶', label: 'Пас', plural: 'паса' },
      { icon: '🐱', label: 'Мачка', plural: 'мачака' },
      { icon: '🐰', label: 'Зец', plural: 'зечева' },
      { icon: '🦆', label: 'Патка', plural: 'патака' },
      { icon: '🐟', label: 'Риба', plural: 'риба' }
    ]
  },
  {
    name: 'возила',
    items: [
      { icon: '🚗', label: 'Ауто', plural: 'аутомобила' },
      { icon: '🚂', label: 'Воз', plural: 'возова' },
      { icon: '✈️', label: 'Авион', plural: 'авиона' },
      { icon: '🚲', label: 'Бицикл', plural: 'бицикала' }
    ]
  },
  {
    name: 'природа',
    items: [
      { icon: '🌸', label: 'Цвет', plural: 'цветова' },
      { icon: '🦋', label: 'Лептир', plural: 'лептира' },
      { icon: '🐝', label: 'Пчела', plural: 'пчела' },
      { icon: '🌳', label: 'Дрво', plural: 'дрвећа' },
      { icon: '⭐', label: 'Звезда', plural: 'звезда' }
    ]
  }
];

function genGrade1Sets() {
  const mode = randInt(1, 5);

  if (mode === 1) {
    // Пребројавање елемената скупа
    const group = pickRandom(SET_ICON_GROUPS);
    const chosen = pickRandom(group.items);
    const count = randInt(3, 9);
    const setName = pickRandom(['А', 'Б', 'В', 'С']);
    return {
      key: `g1-set-count-${setName}-${chosen.icon}-${count}`,
      tag: '1. РАЗРЕД • СКУПОВИ',
      prompt: `Колико елемената има скуп ${setName}?`,
      expression: '',
      visualHtml: renderSetVisual({ kind: 'single', name: setName, items: Array(count).fill(chosen.icon) }),
      answer: String(count),
      choices: makeNumericChoices(count, 1, 12),
      spokenText: `Колико елемената има скуп ${setName}? Преброј сличице у кругу.`
    };
  }

  if (mode === 2) {
    // Поређење два скупа
    const group = pickRandom(SET_ICON_GROUPS);
    const [itemA, itemB] = shuffleArray(group.items);
    const a = randInt(2, 7);
    const b = randInt(2, 7);
    const askMore = Math.random() < 0.6;
    let ans = 'Једнако';
    if (a !== b) {
      ans = askMore ? (a > b ? 'Скуп А' : 'Скуп Б') : (a < b ? 'Скуп А' : 'Скуп Б');
    }
    const qText = askMore
      ? 'Који скуп има ВИШЕ елемената?'
      : 'Који скуп има МАЊЕ елемената?';
    return {
      key: `g1-set-cmp-${askMore ? 'more' : 'less'}-${a}-${b}-${itemA.icon}`,
      tag: '1. РАЗРЕД • СКУПОВИ',
      prompt: qText,
      expression: '',
      visualHtml: renderSetVisual({
        kind: 'compare',
        itemsA: Array(a).fill(itemA.icon),
        itemsB: Array(b).fill(itemB.icon)
      }),
      answer: ans,
      choices: [
        { value: 'Скуп А', label: 'Скуп А' },
        { value: 'Скуп Б', label: 'Скуп Б' },
        { value: 'Једнако', label: 'Имају једнако' }
      ],
      spokenText: `${qText} Упореди скуп А и скуп Б.`
    };
  }

  if (mode === 3) {
    // Унија / спајање два скупа
    const group = pickRandom(SET_ICON_GROUPS);
    const [itemA, itemB] = shuffleArray(group.items);
    const a = randInt(2, 5);
    const b = randInt(2, 5);
    const total = a + b;
    return {
      key: `g1-set-union-${a}-${b}-${itemA.icon}-${itemB.icon}`,
      tag: '1. РАЗРЕД • СПАЈАЊЕ СКУПОВА',
      prompt: 'Када спојимо скуп А и скуп Б, колико елемената има заједно?',
      expression: '',
      visualHtml: renderSetVisual({
        kind: 'union',
        itemsA: Array(a).fill(itemA.icon),
        itemsB: Array(b).fill(itemB.icon)
      }),
      answer: String(total),
      choices: makeNumericChoices(total, 2, 12),
      spokenText: 'Када спојимо скуп А и скуп Б, колико елемената има нови скуп заједно?'
    };
  }

  if (mode === 4) {
    // Пронађи уљеза (елемент који НЕ припада скупу)
    const [mainGroup, otherGroup] = shuffleArray(SET_ICON_GROUPS);
    const mainThree = shuffleArray(mainGroup.items).slice(0, 3);
    const intruder = pickRandom(otherGroup.items);
    const allFour = shuffleArray([...mainThree, intruder]);
    return {
      key: `g1-set-intruder-${mainGroup.name}-${intruder.label}`,
      tag: '1. РАЗРЕД • ПРИПАДНОСТ СКУПУ',
      prompt: 'Који елемент НЕ припада овом скупу?',
      expression: '',
      visualHtml: renderSetVisual({
        kind: 'intruder',
        title: `Скуп: ${mainGroup.name}?`,
        items: allFour
      }),
      answer: intruder.label,
      choices: allFour.map((it) => ({ value: it.label, label: it.label, icon: it.icon })),
      spokenText: 'Погледај скуп на слици. Који елемент не припада овом скупу?'
    };
  }

  // Подскуп / бројање по особини у мешовитом скупу
  const [g1, g2] = shuffleArray(SET_ICON_GROUPS);
  const targetItem = pickRandom(g1.items);
  const otherItem = pickRandom(g2.items);
  const targetCnt = randInt(2, 5);
  const otherCnt = randInt(2, 4);
  const mixed = shuffleArray([...Array(targetCnt).fill(targetItem.icon), ...Array(otherCnt).fill(otherItem.icon)]);
  return {
    key: `g1-set-sub-${targetItem.label}-${targetCnt}-${otherCnt}`,
    tag: '1. РАЗРЕД • СКУПОВИ',
    prompt: `Колико ${targetItem.plural} има у овом скупу?`,
    expression: '',
    visualHtml: renderSetVisual({ kind: 'single', name: 'А', items: mixed }),
    answer: String(targetCnt),
    choices: makeNumericChoices(targetCnt, 1, 10),
    spokenText: `Пажљиво погледај скуп. Колико ${targetItem.plural} има у овом скупу?`
  };
}

function genGrade1Addition() {
  const upTo20 = Math.random() < 0.35;
  let a;
  let b;
  if (!upTo20) {
    a = randInt(1, 8);
    b = randInt(1, 10 - a);
  } else {
    a = randInt(6, 12);
    b = randInt(2, Math.min(8, 20 - a));
  }
  const ans = a + b;
  const style = pickRandom(['dots', 'apple', 'star', 'flower']);
  return {
    key: `g1-add-${a}-${b}-${style}`,
    tag: upTo20 ? '1. РАЗРЕД • САБИРАЊЕ ДО 20' : '1. РАЗРЕД • САБИРАЊЕ ДО 10',
    prompt: 'Спој две групе и израчунај:',
    expression: `${a} + ${b} = ?`,
    visualHtml: renderAdditionVisual(a, b, style),
    answer: String(ans),
    choices: makeNumericChoices(ans, 1, Math.max(12, ans + 5)),
    spokenText: `Колико је ${a} плус ${b}?`
  };
}

function genGrade1Subtraction() {
  const upTo20 = Math.random() < 0.3;
  let a;
  let b;
  if (!upTo20) {
    a = randInt(3, 10);
    b = randInt(1, a - 1);
  } else {
    a = randInt(11, 15);
    b = randInt(2, Math.min(9, a - 2));
  }
  const ans = a - b;
  const style = pickRandom(['dots', 'apple', 'star', 'ladybug']);
  return {
    key: `g1-sub-${a}-${b}-${style}`,
    tag: upTo20 ? '1. РАЗРЕД • ОДУЗИМАЊЕ ДО 20' : '1. РАЗРЕД • ОДУЗИМАЊЕ ДО 10',
    prompt: 'Погледај шта се одузима и преброј колико остаје:',
    expression: `${a} − ${b} = ?`,
    visualHtml: renderSubtractionVisual(a, b, style),
    answer: String(ans),
    choices: makeNumericChoices(ans, 0, Math.max(10, a)),
    spokenText: `Колико је ${a} минус ${b}?`
  };
}

function genGrade1Compare() {
  const mode = randInt(1, 3);
  if (mode === 1) {
    // Упоређивање <, >, =
    const a = randInt(1, 10);
    let b = randInt(1, 10);
    if (Math.random() < 0.2) b = a;
    const ans = a < b ? '<' : a > b ? '>' : '=';
    const icon = pickRandom(['🍎', '⭐', '🌸', '🎈', '🍓']);
    return {
      key: `g1-cmp-${a}-${b}`,
      tag: '1. РАЗРЕД • УПОРЕЂИВАЊЕ',
      prompt: 'Који знак треба ставити између бројева?',
      expression: '',
      visualHtml: renderCompareVisual(a, b, icon, icon),
      answer: ans,
      choices: [
        { value: '<', label: '<  (мање)' },
        { value: '=', label: '=  (једнако)' },
        { value: '>', label: '>  (веће)' }
      ],
      spokenText: `Који знак треба ставити између бројева ${a} и ${b}? Мање, једнако или веће?`
    };
  }

  if (mode === 2) {
    // Претходник или следбеник на бројевној правој
    const askNext = Math.random() < 0.5;
    const start = randInt(1, 12);
    const count = 7;
    const refIdx = randInt(1, count - 2);
    const missingIdx = askNext ? refIdx + 1 : refIdx - 1;
    const refNum = start + refIdx;
    const ans = start + missingIdx;
    const word = askNext ? 'следбеник (број одмах иза)' : 'претходник (број одмах испред)';
    return {
      key: `g1-nline-${askNext ? 'next' : 'prev'}-${refNum}`,
      tag: '1. РАЗРЕД • БРОЈЕВНА ПРАВА',
      prompt: `Који број је ${word} броја ${refNum}?`,
      expression: '',
      visualHtml: renderNumberLineVisual(start, count, missingIdx, refIdx, askNext ? '+1' : '−1'),
      answer: String(ans),
      choices: makeNumericChoices(ans, 0, 22),
      spokenText: `Који број је ${askNext ? 'следбеник' : 'претходник'} броја ${refNum}?`
    };
  }

  // Број између на бројевној правој
  const start = randInt(2, 13);
  const count = 7;
  const missingIdx = randInt(1, count - 2);
  const ans = start + missingIdx;
  return {
    key: `g1-nline-mid-${start}-${ans}`,
    tag: '1. РАЗРЕД • БРОЈЕВНА ПРАВА',
    prompt: 'Који број недостаје на месту упитника?',
    expression: '',
    visualHtml: renderNumberLineVisual(start, count, missingIdx),
    answer: String(ans),
    choices: makeNumericChoices(ans, 1, 22),
    spokenText: `Погледај бројевну праву. Који број недостаје између ${ans - 1} и ${ans + 1}?`
  };
}

const GRADE1_GEOMETRY_BANK = [
  {
    key: 'geo-krug',
    tag: '1. РАЗРЕД • ОБЛИЦИ',
    prompt: 'Који је ово геометријски облик?',
    shapeId: 'krug',
    answer: 'Круг',
    choices: ['Круг', 'Квадрат', 'Троугао', 'Правоугаоник'],
    spoken: 'Који је ово геометријски облик?'
  },
  {
    key: 'geo-kvadrat',
    tag: '1. РАЗРЕД • ОБЛИЦИ',
    prompt: 'Који облик има 4 једнаке странице?',
    shapeId: 'kvadrat',
    answer: 'Квадрат',
    choices: ['Квадрат', 'Троугао', 'Круг', 'Правоугаоник'],
    spoken: 'Погледај слику. Који облик има четири једнаке странице?'
  },
  {
    key: 'geo-pravougaonik',
    tag: '1. РАЗРЕД • ОБЛИЦИ',
    prompt: 'Који је ово геометријски облик?',
    shapeId: 'pravougaonik',
    answer: 'Правоугаоник',
    choices: ['Правоугаоник', 'Квадрат', 'Троугао', 'Круг'],
    spoken: 'Који је ово геометријски облик на слици?'
  },
  {
    key: 'geo-trougao',
    tag: '1. РАЗРЕД • ОБЛИЦИ',
    prompt: 'Који је ово геометријски облик?',
    shapeId: 'trougao',
    answer: 'Троугао',
    choices: ['Троугао', 'Квадрат', 'Круг', 'Правоугаоник'],
    spoken: 'Који је ово геометријски облик?'
  },
  {
    key: 'geo-trougao-sides',
    tag: '1. РАЗРЕД • ОБЛИЦИ',
    prompt: 'Колико страница (и углова) има троугао?',
    shapeId: 'trougao',
    answer: '3',
    choices: ['3', '4', '5', '2'],
    spoken: 'Колико страница има троугао?'
  },
  {
    key: 'geo-kvadrat-sides',
    tag: '1. РАЗРЕД • ОБЛИЦИ',
    prompt: 'Колико темена (ћошкова) има квадрат?',
    shapeId: 'kvadrat',
    answer: '4',
    choices: ['4', '3', '5', '6'],
    spoken: 'Колико темена, односно ћошкова, има квадрат?'
  },
  {
    key: 'geo-kocka',
    tag: '1. РАЗРЕД • ГЕОМЕТРИЈСКА ТЕЛА',
    prompt: 'Које је ово геометријско тело?',
    shapeId: 'kocka',
    answer: 'Коцка',
    choices: ['Коцка', 'Лопта', 'Ваљак', 'Купа'],
    spoken: 'Које геометријско тело је приказано на слици?'
  },
  {
    key: 'geo-lopta',
    tag: '1. РАЗРЕД • ГЕОМЕТРИЈСКА ТЕЛА',
    prompt: 'Које је ово геометријско тело?',
    shapeId: 'lopta',
    answer: 'Лопта',
    choices: ['Лопта', 'Коцка', 'Ваљак', 'Купа'],
    spoken: 'Које геометријско тело је приказано на слици?'
  },
  {
    key: 'geo-valjak',
    tag: '1. РАЗРЕД • ГЕОМЕТРИЈСКА ТЕЛА',
    prompt: 'Које је ово геометријско тело?',
    shapeId: 'valjak',
    answer: 'Ваљак',
    choices: ['Ваљак', 'Коцка', 'Лопта', 'Купа'],
    spoken: 'Које геометријско тело је на слици?'
  },
  {
    key: 'geo-kupa',
    tag: '1. РАЗРЕД • ГЕОМЕТРИЈСКА ТЕЛА',
    prompt: 'Које је ово геометријско тело?',
    shapeId: 'kupa',
    answer: 'Купа',
    choices: ['Купа', 'Ваљак', 'Коцка', 'Лопта'],
    spoken: 'Које геометријско тело је на слици?'
  },
  {
    key: 'geo-prava',
    tag: '1. РАЗРЕД • ЛИНИЈЕ',
    prompt: 'Каква је ово линија на слици?',
    shapeId: 'prava_linija',
    answer: 'Права линија',
    choices: ['Права линија', 'Крива линија', 'Изломљена линија', 'Кружна линија'],
    spoken: 'Каква је ово линија на слици?'
  },
  {
    key: 'geo-kriva',
    tag: '1. РАЗРЕД • ЛИНИЈЕ',
    prompt: 'Каква је ово линија на слици?',
    shapeId: 'kriva_linija',
    answer: 'Крива линија',
    choices: ['Крива линија', 'Права линија', 'Изломљена линија', 'Квадратна линија'],
    spoken: 'Каква је ово линија на слици?'
  },
  {
    key: 'geo-izlomljena',
    tag: '1. РАЗРЕД • ЛИНИЈЕ',
    prompt: 'Каква је ово линија на слици?',
    shapeId: 'izlomljena_linija',
    answer: 'Изломљена линија',
    choices: ['Изломљена линија', 'Права линија', 'Крива линија', 'Кружна линија'],
    spoken: 'Каква је ово линија на слици?'
  },
  {
    key: 'geo-kucica-tri',
    tag: '1. РАЗРЕД • ПРЕБРОЈ ОБЛИКЕ',
    prompt: 'Колико ТРОУГЛОВА видиш на слици (кров и јелка)?',
    shapeId: 'scena_kucica',
    answer: '2',
    choices: ['2', '1', '3', '4'],
    spoken: 'Пажљиво погледај кућицу. Колико троуглова видиш на слици?'
  },
  {
    key: 'geo-vozic-krugovi',
    tag: '1. РАЗРЕД • ПРЕБРОЈ ОБЛИКЕ',
    prompt: 'Колико КРУГОВА (точкова) има возић на слици?',
    shapeId: 'scena_vozic',
    answer: '3',
    choices: ['3', '2', '4', '5'],
    spoken: 'Погледај возић. Колико кругова, односно точкова, има возић?'
  }
];

function genGrade1Shapes() {
  const item = pickRandom(GRADE1_GEOMETRY_BANK);
  return {
    key: item.key,
    tag: item.tag,
    prompt: item.prompt,
    expression: '',
    visualHtml: renderGeometryVisual(item.shapeId),
    answer: item.answer,
    choices: shuffleArray(item.choices).map((c) => ({ value: c, label: c })),
    spokenText: item.spoken
  };
}

function desetica(n) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return `${n} десетица`;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return `${n} десетице`;
  return `${n} десетица`;
}

function genGrade1Tens() {
  const mode = randInt(1, 3);
  if (mode === 1) {
    // Препознај број са штапића десетица и коцкица јединица
    const tens = randInt(1, 6);
    const ones = randInt(1, 9);
    const ans = tens * 10 + ones;
    return {
      key: `g1-pv-read-${ans}`,
      tag: '1. РАЗРЕД • ДЕСЕТИЦЕ И ЈЕДИНИЦЕ',
      prompt: 'Који број је приказан на слици?',
      expression: '',
      visualHtml: renderPlaceValueVisual(tens, ones),
      answer: String(ans),
      choices: makeNumericChoices(ans, 10, 99, [1, 2, 10]),
      spokenText: 'Преброј плаве штапиће по десет и наранџасте коцкице по један. Који је то број?'
    };
  }
  if (mode === 2) {
    // Сабирање пуних десетица до 100
    const t1 = randInt(1, 5);
    const t2 = randInt(1, 9 - t1);
    const a = t1 * 10;
    const b = t2 * 10;
    const ans = a + b;
    return {
      key: `g1-tens-add-${a}-${b}`,
      tag: '1. РАЗРЕД • ПУНЕ ДЕСЕТИЦЕ',
      prompt: 'Сабери десетице:',
      expression: `${a} + ${b} = ?`,
      visualHtml: renderPlaceValueVisual(t1, 0, `Плаве: ${desetica(t1)} (${a}) + зелене: ${desetica(t2)} (${b})`, { addTens: t2 }),
      answer: String(ans),
      choices: makeNumericChoices(ans, 10, 100, [10, 20]),
      spokenText: `Колико је ${a} плус ${b}?`
    };
  }
  // Одузимање пуних десетица
  const t1 = randInt(3, 9);
  const t2 = randInt(1, t1 - 1);
  const a = t1 * 10;
  const b = t2 * 10;
  const ans = a - b;
  return {
    key: `g1-tens-sub-${a}-${b}`,
    tag: '1. РАЗРЕД • ПУНЕ ДЕСЕТИЦЕ',
    prompt: 'Одузми десетице:',
    expression: `${a} − ${b} = ?`,
    visualHtml: renderPlaceValueVisual(t1, 0, `Од ${desetica(t1)} (${a}) прецртавамо ${desetica(t2)} (${b}) — колико остаје?`, { removeTens: t2 }),
    answer: String(ans),
    choices: makeNumericChoices(ans, 10, 90, [10, 20]),
    spokenText: `Колико је ${a} минус ${b}?`
  };
}

// =========================================================================
// 2. РАЗРЕД — ГЕНЕРАТОРИ ПО ОБЛАСТИМА
// =========================================================================

function genGrade2AddSub100() {
  const isAdd = Math.random() < 0.55;
  if (isAdd) {
    const a = randInt(15, 68);
    const b = randInt(7, 99 - a);
    const ans = a + b;
    return {
      key: `g2-add-${a}-${b}`,
      tag: '2. РАЗРЕД • САБИРАЊЕ ДО 100',
      prompt: 'Израчунај збир:',
      expression: `${a} + ${b} = ?`,
      visualHtml: '',
      answer: String(ans),
      choices: makeNumericChoices(ans, 10, 100, [1, 2, 10]),
      spokenText: `Колико је ${a} плус ${b}?`
    };
  }
  const a = randInt(32, 98);
  const b = randInt(8, a - 5);
  const ans = a - b;
  return {
    key: `g2-sub-${a}-${b}`,
    tag: '2. РАЗРЕД • ОДУЗИМАЊЕ ДО 100',
    prompt: 'Израчунај разлику:',
    expression: `${a} − ${b} = ?`,
    visualHtml: '',
    answer: String(ans),
    choices: makeNumericChoices(ans, 1, 95, [1, 2, 10]),
    spokenText: `Колико је ${a} минус ${b}?`
  };
}

function genGrade2Mul() {
  const a = randInt(2, 9);
  const b = randInt(2, 9);
  const ans = a * b;
  const showVisual = a <= 6 && b <= 6;
  return {
    key: `g2-mul-${a}-${b}`,
    tag: '2. РАЗРЕД • ТАБЛИЦА МНОЖЕЊА',
    prompt: showVisual ? 'Погледај једнаке групе и помножи:' : 'Израчунај производ:',
    expression: `${a} × ${b} = ?`,
    visualHtml: showVisual ? renderMultiplicationGroupsVisual(a, b) : '',
    answer: String(ans),
    choices: makeNumericChoices(ans, 4, 90, [1, 2, a, b]),
    spokenText: `Колико је ${a} пута ${b}?`
  };
}

function genGrade2Div() {
  const b = randInt(2, 9);
  const ans = randInt(2, 9);
  const a = b * ans;
  return {
    key: `g2-div-${a}-${b}`,
    tag: '2. РАЗРЕД • ДЕЉЕЊЕ',
    prompt: 'Израчунај количник:',
    expression: `${a} ÷ ${b} = ?`,
    visualHtml: '',
    answer: String(ans),
    choices: makeNumericChoices(ans, 1, 12, [1, 2, 3]),
    spokenText: `Колико је ${a} подељено са ${b}?`
  };
}

function genGrade2Equations() {
  const mode = randInt(1, 3);
  if (mode === 1) {
    const x = randInt(5, 35);
    const b = randInt(6, 30);
    const sum = x + b;
    return {
      key: `g2-eq-add-${x}-${b}`,
      tag: '2. РАЗРЕД • НЕПОЗНАТИ БРОЈ',
      prompt: 'Пронађи непознати сабирак:',
      expression: `? + ${b} = ${sum}`,
      visualHtml: '',
      answer: String(x),
      choices: makeNumericChoices(x, 1, 70, [1, 2, 5, 10]),
      spokenText: `Који број плус ${b} даје ${sum}?`
    };
  }
  if (mode === 2) {
    const x = randInt(4, 28);
    const a = randInt(x + 6, 75);
    const diff = a - x;
    return {
      key: `g2-eq-sub-${a}-${x}`,
      tag: '2. РАЗРЕД • НЕПОЗНАТИ БРОЈ',
      prompt: 'Пронађи непознати умањилац:',
      expression: `${a} − ? = ${diff}`,
      visualHtml: '',
      answer: String(x),
      choices: makeNumericChoices(x, 1, 60, [1, 2, 5, 10]),
      spokenText: `${a} минус који број даје ${diff}?`
    };
  }
  const a = randInt(2, 8);
  const x = randInt(2, 9);
  const prod = a * x;
  return {
    key: `g2-eq-mul-${a}-${x}`,
    tag: '2. РАЗРЕД • НЕПОЗНАТИ ЧИНИЛАЦ',
    prompt: 'Који број недостаје?',
    expression: `${a} × ? = ${prod}`,
    visualHtml: '',
    answer: String(x),
    choices: makeNumericChoices(x, 1, 12, [1, 2, 3]),
    spokenText: `${a} пута који број даје ${prod}?`
  };
}

// =========================================================================
// 3. РАЗРЕД — ГЕНЕРАТОРИ ПО ОБЛАСТИМА
// =========================================================================

function genGrade3AddSub1000() {
  const isAdd = Math.random() < 0.55;
  if (isAdd) {
    const a = randInt(12, 65) * 10 + randInt(0, 9);
    const b = randInt(10, 32) * 10 + randInt(0, 9);
    const ans = a + b;
    return {
      key: `g3-add-${a}-${b}`,
      tag: '3. РАЗРЕД • ДО 1000',
      prompt: 'Израчунај збир:',
      expression: `${a} + ${b} = ?`,
      visualHtml: '',
      answer: String(ans),
      choices: makeNumericChoices(ans, 100, 1000, [1, 10, 20, 100]),
      spokenText: `Колико је ${a} плус ${b}?`
    };
  }
  const a = randInt(40, 95) * 10 + randInt(0, 9);
  const b = randInt(12, 35) * 10 + randInt(0, 9);
  const ans = a - b;
  return {
    key: `g3-sub-${a}-${b}`,
    tag: '3. РАЗРЕД • ДО 1000',
    prompt: 'Израчунај разлику:',
    expression: `${a} − ${b} = ?`,
    visualHtml: '',
    answer: String(ans),
    choices: makeNumericChoices(ans, 10, 950, [1, 10, 20, 100]),
    spokenText: `Колико је ${a} минус ${b}?`
  };
}

function genGrade3MulDiv() {
  const mode = randInt(1, 3);
  if (mode === 1) {
    // Двоцифрени × једноцифрени
    const a = randInt(11, 28);
    const b = randInt(2, 5);
    const ans = a * b;
    return {
      key: `g3-mul-${a}-${b}`,
      tag: '3. РАЗРЕД • МНОЖЕЊЕ',
      prompt: 'Израчунај производ:',
      expression: `${a} × ${b} = ?`,
      visualHtml: '',
      answer: String(ans),
      choices: makeNumericChoices(ans, 20, 160, [2, 4, 10, b]),
      spokenText: `Колико је ${a} пута ${b}?`
    };
  }
  if (mode === 2) {
    // Редослед рачунских операција
    const a = randInt(5, 25);
    const b = randInt(2, 7);
    const c = randInt(2, 6);
    const ans = a + b * c;
    return {
      key: `g3-order-${a}-${b}-${c}`,
      tag: '3. РАЗРЕД • РЕДОСЛЕД ОПЕРАЦИЈА',
      prompt: 'Пази на редослед (прво множење!):',
      expression: `${a} + ${b} × ${c} = ?`,
      visualHtml: '',
      answer: String(ans),
      choices: makeNumericChoices(ans, 10, 120, [2, 5, (a + b) * c - ans || 10]),
      spokenText: `Пази на редослед рачунских операција. Колико је ${a} плус ${b} пута ${c}?`
    };
  }
  // Дељење двоцифреног броја
  const b = randInt(2, 6);
  const ans = randInt(11, 24);
  const a = b * ans;
  return {
    key: `g3-div-${a}-${b}`,
    tag: '3. РАЗРЕД • ДЕЉЕЊЕ',
    prompt: 'Израчунај количник:',
    expression: `${a} ÷ ${b} = ?`,
    visualHtml: '',
    answer: String(ans),
    choices: makeNumericChoices(ans, 5, 40, [1, 2, 4, 5]),
    spokenText: `Колико је ${a} подељено са ${b}?`
  };
}

function genGrade3Measure() {
  const mode = randInt(1, 2);
  if (mode === 1) {
    // Читање сата
    const hours = randInt(1, 12);
    const minutes = pickRandom([0, 15, 30, 45]);
    const fmt = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
    const ans = fmt(hours, minutes);
    const wrongSet = new Set([ans]);
    while (wrongSet.size < 4) {
      const wh = pickRandom([hours, ((hours % 12) + 1), (hours === 1 ? 12 : hours - 1)]);
      const wm = pickRandom([0, 15, 30, 45]);
      wrongSet.add(fmt(wh, wm));
    }
    return {
      key: `g3-clock-${hours}-${minutes}`,
      tag: '3. РАЗРЕД • МЕРЕЊЕ ВРЕМЕНА',
      prompt: 'Колико сати показује сат на слици?',
      expression: '',
      visualHtml: renderClockVisual(hours, minutes),
      answer: ans,
      choices: shuffleArray([...wrongSet]).map((v) => ({ value: v, label: v })),
      spokenText: 'Погледај малу и велику казаљку. Колико сати показује сат на слици?'
    };
  }

  const unitTasks = [
    { expr: '2 м = ? цм', ans: '200 цм', choices: ['200 цм', '20 цм', '2000 цм', '120 цм'], spoken: 'Колико центиметара има у два метра?' },
    { expr: '1 м 40 цм = ? цм', ans: '140 цм', choices: ['140 цм', '104 цм', '41 цм', '1400 цм'], spoken: 'Колико центиметара има један метар и четрдесет центиметара?' },
    { expr: '3 дм = ? цм', ans: '30 цм', choices: ['30 цм', '300 цм', '13 цм', '3 цм'], spoken: 'Колико центиметара има у три дециметра?' },
    { expr: '2 кг = ? г', ans: '2000 г', choices: ['2000 г', '200 г', '20 г', '1200 г'], spoken: 'Колико грама има у два килограма?' },
    { expr: '1 сат 15 мин = ? мин', ans: '75 мин', choices: ['75 мин', '65 мин', '115 мин', '85 мин'], spoken: 'Колико минута има један сат и петнаест минута?' },
    { expr: '2 сата = ? мин', ans: '120 мин', choices: ['120 мин', '60 мин', '100 мин', '180 мин'], spoken: 'Колико минута имају два сата?' }
  ];
  const pick = pickRandom(unitTasks);
  return {
    key: `g3-unit-${pick.expr}`,
    tag: '3. РАЗРЕД • ЈЕДИНИЦЕ МЕРЕ',
    prompt: 'Претвори мерну јединицу:',
    expression: pick.expr,
    visualHtml: '',
    answer: pick.ans,
    choices: shuffleArray(pick.choices).map((c) => ({ value: c, label: c })),
    spokenText: pick.spoken
  };
}

function genGrade3Logic() {
  const start = randInt(2, 15);
  const step = randInt(3, 9);
  const seq = [start, start + step, start + step * 2, start + step * 3];
  const ans = start + step * 4;
  return {
    key: `g3-seq-${start}-${step}`,
    tag: '3. РАЗРЕД • ЛОГИЧКИ НИЗ',
    prompt: 'Откриј правило и настави низ:',
    expression: `${seq.join(', ')}, ?`,
    visualHtml: '',
    answer: String(ans),
    choices: makeNumericChoices(ans, start, ans + 20, [1, 2, step, step + 1]),
    spokenText: `Који број долази следећи у низу: ${seq.join(', ')}?`
  };
}

function generateQuestion(grade, topicId) {
  if (grade === 1) {
    const t = topicId === 'all'
      ? pickRandom(['sets', 'add', 'sub', 'compare', 'shapes', 'tens'])
      : topicId;
    if (t === 'sets') return genGrade1Sets();
    if (t === 'add') return genGrade1Addition();
    if (t === 'sub') return genGrade1Subtraction();
    if (t === 'compare') return genGrade1Compare();
    if (t === 'shapes') return genGrade1Shapes();
    return genGrade1Tens();
  }

  if (grade === 2) {
    const t = topicId === 'all'
      ? pickRandom(['addsub100', 'mul', 'div', 'equations'])
      : topicId;
    if (t === 'addsub100') return genGrade2AddSub100();
    if (t === 'mul') return genGrade2Mul();
    if (t === 'div') return genGrade2Div();
    return genGrade2Equations();
  }

  const t = topicId === 'all'
    ? pickRandom(['addsub1000', 'muldiv', 'measure', 'logic'])
    : topicId;
  if (t === 'addsub1000') return genGrade3AddSub1000();
  if (t === 'muldiv') return genGrade3MulDiv();
  if (t === 'measure') return genGrade3Measure();
  return genGrade3Logic();
}

export function mountMathGame(container, { onBackHome } = {}) {
  let currentGrade = 1;
  let currentTopic = 'all';
  const seenByBucket = {};
  let lastKey = '';

  function generateUniqueQuestion(grade, topic) {
    const bucketKey = `${grade}:${topic}`;
    const seen = seenByBucket[bucketKey] || (seenByBucket[bucketKey] = new Set());
    let candidate = generateQuestion(grade, topic);
    for (let attempt = 0; attempt < 70; attempt++) {
      if (!seen.has(candidate.key) && candidate.key !== lastKey) break;
      candidate = generateQuestion(grade, topic);
    }
    if (seen.has(candidate.key)) {
      seen.clear();
      for (let attempt = 0; attempt < 25 && candidate.key === lastKey; attempt++) {
        candidate = generateQuestion(grade, topic);
      }
    }
    seen.add(candidate.key);
    lastKey = candidate.key;
    return candidate;
  }

  let question = generateUniqueQuestion(currentGrade, currentTopic);
  let streak = 0;
  let answered = false;
  let wrongChoices = new Set();
  let nextTimer = null;
  let destroyed = false;

  function clearTimer() {
    speechEngine.stop();
    if (nextTimer) {
      clearTimeout(nextTimer);
      nextTimer = null;
    }
  }

  function nextQuestion() {
    clearTimer();
    question = generateUniqueQuestion(currentGrade, currentTopic);
    answered = false;
    wrongChoices = new Set();
    render();
  }

  function handleAnswer(val, btnEl) {
    if (answered || destroyed) return;

    if (val === question.answer) {
      answered = true;
      streak += 1;
      const bonus = Math.min(20, (streak - 1) * 5);
      const totalPts = 10 + bonus;
      appState.addScore(totalPts);
      appState.addStars(streak >= 3 ? 2 : 1);

      btnEl.classList.add('correct-hit');

      if (bonus > 0) {
        soundEngine.bonus();
        spawnFloatingScore(`+${totalPts} 🔥`, btnEl, 'bonus');
        confetti3d.burst({ count: 55 });
      } else {
        soundEngine.correct();
        spawnFloatingScore('+10', btnEl, 'good');
        const rect = btnEl.getBoundingClientRect();
        confetti3d.sparkleAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
      }

      if (streak > 0 && streak % 5 === 0) {
        soundEngine.win();
        confetti3d.celebrationRain();
        showToast(`Невероватна серија од ${streak} тачних одговора!`, { type: 'success', icon: '🔥' });
      }

      appState.recordMathSolved(currentGrade);
      container.querySelectorAll('.math-answer-btn').forEach((b) => { b.disabled = true; });
      renderProgressAndPills();

      nextTimer = setTimeout(() => {
        if (!destroyed) nextQuestion();
      }, 1050);
    } else {
      streak = 0;
      wrongChoices.add(val);
      appState.addScore(-2);
      soundEngine.wrong();
      spawnFloatingScore('-2', btnEl, 'bad');
      btnEl.classList.add('wrong-flash');
      btnEl.disabled = true;
      renderStreakHeader();
    }
  }

  function renderStreakHeader() {
    const el = container.querySelector('#math-streak-badge');
    if (el) el.textContent = `🔥 Серија: ${streak}`;
  }

  function renderTopicPills() {
    const topicsRow = container.querySelector('#math-topic-pills');
    if (!topicsRow) return;
    const gradeMeta = MATH_GRADES.find((g) => g.grade === currentGrade) || MATH_GRADES[0];
    topicsRow.innerHTML = gradeMeta.topics.map((t) => {
      const isActive = t.id === currentTopic;
      return `
        <button
          type="button"
          class="math-topic-pill ${isActive ? 'active' : ''}"
          data-topic="${t.id}"
          aria-selected="${isActive}"
        >
          <span>${t.icon}</span>
          <span>${escapeHtml(t.label)}</span>
        </button>
      `;
    }).join('');

    topicsRow.querySelectorAll('.math-topic-pill[data-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTopic = btn.dataset.topic;
        if (nextTopic === currentTopic) return;
        soundEngine.click();
        currentTopic = nextTopic;
        nextQuestion();
      });
    });
  }

  function renderProgressAndPills() {
    const solvedCount = appState.data.progress.mathSolvedCountByLevel[currentGrade] || 0;
    const milestone = Math.max(10, Math.ceil((solvedCount + 1) / 10) * 10);
    const pct = Math.min(100, Math.round(((solvedCount % 10) / 10) * 100));
    const gradeMeta = MATH_GRADES.find((g) => g.grade === currentGrade) || MATH_GRADES[0];
    const topicMeta = gradeMeta.topics.find((t) => t.id === currentTopic) || gradeMeta.topics[0];

    container.querySelectorAll('.level-pill[data-grade]').forEach((pill) => {
      const g = Number(pill.dataset.grade);
      const isActive = g === currentGrade;
      pill.classList.toggle('active', isActive);
      pill.setAttribute('aria-selected', String(isActive));
    });

    container.querySelectorAll('.math-topic-pill[data-topic]').forEach((pill) => {
      const isActive = pill.dataset.topic === currentTopic;
      pill.classList.toggle('active', isActive);
      pill.setAttribute('aria-selected', String(isActive));
    });

    const lbl = container.querySelector('#math-progress-label');
    const fill = container.querySelector('#math-progress-fill');
    const streakEl = container.querySelector('#math-streak-badge');
    if (lbl) lbl.textContent = `${gradeMeta.title} • ${topicMeta.label} • Тачних у разреду: ${solvedCount}`;
    if (fill) fill.style.width = `${solvedCount > 0 && solvedCount % 10 === 0 ? 100 : pct}%`;
    if (streakEl) streakEl.textContent = `🔥 Серија: ${streak}`;
  }

  let shellMounted = false;

  function ensureShell() {
    if (shellMounted) return;
    shellMounted = true;

    container.innerHTML = `
      <section class="game-view game-view-enter">
        <div class="game-header-bar">
          <div class="game-header-top">
            <div class="game-title-group">
              <div class="game-title-icon" style="background:var(--sky-soft);box-shadow:0 4px 0 #9ED0FA;" aria-hidden="true">${renderKidsIcon('ui_math', 'title-svg-icon')}</div>
              <div>
                <h1>Математички квиз</h1>
                <p class="game-subtitle">Изабери разред и област • Сликовити задаци и серија бонус поена!</p>
              </div>
            </div>
            <button type="button" class="btn-game-menu" id="btn-game-back-menu">← Врати се на мени</button>
          </div>

          <div class="level-pills" role="tablist" aria-label="Разреди математике">
            ${MATH_GRADES.map((g) => {
              const isActive = g.grade === currentGrade;
              return `
                <button
                  type="button"
                  class="level-pill ${isActive ? 'active' : ''}"
                  data-grade="${g.grade}"
                  aria-selected="${isActive}"
                >
                  <span class="lvl-icon">🎓</span>
                  <span>${g.title} (${g.desc})</span>
                </button>
              `;
            }).join('')}
          </div>

          <div class="math-topic-pills" id="math-topic-pills" role="tablist" aria-label="Области за изабрани разред"></div>
        </div>

        <div class="progress-strip">
          <span class="progress-label" id="math-progress-label"></span>
          <div class="progress-track">
            <div class="progress-fill" id="math-progress-fill" style="width:0%"></div>
          </div>
          <span class="streak-badge" id="math-streak-badge">🔥 Серија: 0</span>
        </div>

        <div class="game-stage" id="math-game-stage"></div>
      </section>
    `;

    const backBtn = container.querySelector('#btn-game-back-menu');
    if (backBtn && onBackHome) backBtn.addEventListener('click', onBackHome);

    container.querySelectorAll('.level-pill[data-grade]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const g = Number(btn.dataset.grade);
        if (g === currentGrade) return;
        soundEngine.click();
        currentGrade = g;
        currentTopic = 'all';
        streak = 0;
        renderTopicPills();
        nextQuestion();
      });
    });

    renderTopicPills();
  }

  function render() {
    ensureShell();
    renderProgressAndPills();

    const stageEl = container.querySelector('#math-game-stage');
    if (!stageEl) return;

    const isThreeCols = question.choices.length === 3;
    const hasLongLabels = question.choices.some((c) => String(c.label).length > 5);

    stageEl.innerHTML = `
      <div class="math-card-3d math-card-rich">
        <div class="math-kind-tag">${escapeHtml(question.tag)}</div>
        ${question.prompt ? `<p class="math-prompt-text">${escapeHtml(question.prompt)}</p>` : ''}
        ${question.expression ? `<div class="math-expression">${escapeHtml(question.expression)}</div>` : ''}
        ${question.visualHtml || ''}
        <div class="audio-controls-bar" style="margin-top:14px;">
          <button type="button" class="btn-audio-3d" id="btn-math-read-task">🔊 Прочитај задатак</button>
        </div>
      </div>

      <div class="math-answers-grid ${isThreeCols ? 'math-answers-3' : ''}" aria-label="Понуђени одговори">
        ${question.choices.map((choice, idx) => {
          const isWrong = wrongChoices.has(choice.value);
          return `
            <button
              type="button"
              class="math-answer-btn cube-color-${idx % 4} ${hasLongLabels ? 'math-answer-text' : ''} ${isWrong ? 'wrong-flash' : ''}"
              data-choice="${escapeHtml(choice.value)}"
              ${isWrong || answered ? 'disabled' : ''}
            >
              ${choice.icon ? `<span class="math-choice-icon">${renderKidsIcon(choice.icon, 'math-choice-svg')}</span>` : ''}
              <span>${escapeHtml(choice.label)}</span>
            </button>
          `;
        }).join('')}
      </div>

      <div class="game-actions-row">
        <button type="button" class="btn-3d btn-3d-neutral" id="btn-math-skip">Нови задатак ↻</button>
      </div>
    `;

    stageEl.querySelectorAll('.math-answer-btn[data-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        handleAnswer(btn.dataset.choice, btn);
      });
    });

    const readBtn = stageEl.querySelector('#btn-math-read-task');
    if (readBtn) {
      readBtn.addEventListener('click', () => {
        if (readBtn.classList.contains('is-speaking')) {
          speechEngine.stop();
          return;
        }
        speechEngine.speakText(question.spokenText || question.prompt || question.expression, {
          onStateChange: (active) => {
            readBtn.classList.toggle('is-speaking', active);
            readBtn.textContent = active ? '⏹️ Заустави' : '🔊 Прочитај задатак';
          }
        });
      });
    }

    const skipBtn = stageEl.querySelector('#btn-math-skip');
    if (skipBtn) {
      skipBtn.addEventListener('click', () => {
        soundEngine.click();
        nextQuestion();
      });
    }
  }

  render();

  return {
    refresh() {
      if (!destroyed) nextQuestion();
    },
    destroy() {
      destroyed = true;
      clearTimer();
    }
  };
}
