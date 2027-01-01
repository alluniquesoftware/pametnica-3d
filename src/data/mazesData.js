/**
 * 20 прича-лавирината распоређених у 4 нивоа тежине (по 5 лавирината у сваком нивоу):
 * - Ниво 1 (Лако): 5 лавирината (6×6 – 7×6)
 * - Ниво 2 (Средње): 5 лавирината (7×7 – 8×7)
 * - Ниво 3 (Теже): 5 лавирината (9×8 – 10×9)
 * - Ниво 4 (Мајстор): 5 лавирината (11×9 – 12×10)
 * Искључиво српска штампана ћирилица. Сваки лавиринт је 100% решив (проверено BFS-ом).
 */

export const WALL_TOP = 1;
export const WALL_RIGHT = 2;
export const WALL_BOTTOM = 4;
export const WALL_LEFT = 8;

export const MAZE_LEVELS = [
  { level: 1, title: 'Ниво 1', desc: 'Лако' },
  { level: 2, title: 'Ниво 2', desc: 'Средње' },
  { level: 3, title: 'Ниво 3', desc: 'Теже' },
  { level: 4, title: 'Ниво 4', desc: 'Мајстор' }
];

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildMazeGrid(cols, rows, seed, extraOpenings = 0) {
  const rand = mulberry32(seed);
  const walls = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => WALL_TOP | WALL_RIGHT | WALL_BOTTOM | WALL_LEFT)
  );
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));

  const dirs = [
    { dx: 0, dy: -1, bit: WALL_TOP, opp: WALL_BOTTOM },
    { dx: 1, dy: 0, bit: WALL_RIGHT, opp: WALL_LEFT },
    { dx: 0, dy: 1, bit: WALL_BOTTOM, opp: WALL_TOP },
    { dx: -1, dy: 0, bit: WALL_LEFT, opp: WALL_RIGHT }
  ];

  const stack = [{ x: 0, y: 0 }];
  visited[0][0] = true;

  while (stack.length > 0) {
    const cur = stack[stack.length - 1];
    const neighbors = [];
    for (const d of dirs) {
      const nx = cur.x + d.dx;
      const ny = cur.y + d.dy;
      if (nx >= 0 && nx < cols && ny >= 0 && ny < rows && !visited[ny][nx]) {
        neighbors.push({ nx, ny, d });
      }
    }
    if (neighbors.length === 0) {
      stack.pop();
    } else {
      const pick = neighbors[Math.floor(rand() * neighbors.length)];
      walls[cur.y][cur.x] &= ~pick.d.bit;
      walls[pick.ny][pick.nx] &= ~pick.d.opp;
      visited[pick.ny][pick.nx] = true;
      stack.push({ x: pick.nx, y: pick.ny });
    }
  }

  let opened = 0;
  let guard = 0;
  while (opened < extraOpenings && guard < 120) {
    guard++;
    const x = Math.floor(rand() * (cols - 1));
    const y = Math.floor(rand() * (rows - 1));
    const d = rand() < 0.5 ? dirs[1] : dirs[2];
    if (walls[y][x] & d.bit) {
      walls[y][x] &= ~d.bit;
      walls[y + d.dy][x + d.dx] &= ~d.opp;
      opened++;
    }
  }

  return walls;
}

export function findShortestPath(walls, sx, sy, gx, gy) {
  const rows = walls.length;
  const cols = walls[0].length;
  const queue = [{ x: sx, y: sy }];
  const parent = new Map();
  const key = (x, y) => `${x},${y}`;
  parent.set(key(sx, sy), null);

  const dirs = [
    { dx: 0, dy: -1, bit: WALL_TOP },
    { dx: 1, dy: 0, bit: WALL_RIGHT },
    { dx: 0, dy: 1, bit: WALL_BOTTOM },
    { dx: -1, dy: 0, bit: WALL_LEFT }
  ];

  while (queue.length > 0) {
    const cur = queue.shift();
    if (cur.x === gx && cur.y === gy) {
      const path = [];
      let node = cur;
      while (node) {
        path.push(node);
        node = parent.get(key(node.x, node.y));
      }
      return path.reverse();
    }

    for (const d of dirs) {
      if ((walls[cur.y][cur.x] & d.bit) !== 0) continue;
      const nx = cur.x + d.dx;
      const ny = cur.y + d.dy;
      if (nx < 0 || nx >= cols || ny < 0 || ny >= rows) continue;
      const k = key(nx, ny);
      if (!parent.has(k)) {
        parent.set(k, cur);
        queue.push({ x: nx, y: ny });
      }
    }
  }
  return [];
}

export const MAZE_STORIES = [
  // =========================================================
  // НИВО 1 — ЛАКО (5 лавирината: 6×6 – 7×6)
  // =========================================================
  {
    id: 'mz-1', level: 1, number: 1,
    title: 'Миш и сир',
    story: 'Мали миш жели да дође до сира јер је веома гладан. Помози му да нађе прави пут!',
    startIcon: '🐭', endIcon: '🧀', startLabel: 'Миш', endLabel: 'Сир',
    cols: 6, rows: 6, seed: 101, extraOpenings: 1,
    theme: { wall: '#D98A32', wallShadow: '#A66118', bg: '#FFFDF5', trail: '#FFB930' }
  },
  {
    id: 'mz-2', level: 1, number: 2,
    title: 'Зека и шаргарепа',
    story: 'Весели зека скакуће по башти и тражи своју хрскаву шаргарепу. Проведи га сигурним путем!',
    startIcon: '🐰', endIcon: '🥕', startLabel: 'Зека', endLabel: 'Шаргарепа',
    cols: 6, rows: 6, seed: 207, extraOpenings: 1,
    theme: { wall: '#28A979', wallShadow: '#167B55', bg: '#F4FFF9', trail: '#FF8A3D' }
  },
  {
    id: 'mz-3', level: 1, number: 3,
    title: 'Меда и мед',
    story: 'Добри меда је кренуо кроз шуму у потрагу за теглом слатког меда. Помози меди да стигне до ручка!',
    startIcon: '🐻', endIcon: '🍯', startLabel: 'Меда', endLabel: 'Мед',
    cols: 7, rows: 6, seed: 314, extraOpenings: 2,
    theme: { wall: '#8F5B34', wallShadow: '#613A1D', bg: '#FFFBF2', trail: '#F5B400' }
  },
  {
    id: 'mz-4', level: 1, number: 4,
    title: 'Маца и млеко',
    story: 'Разиграна маца се уморила и баш је жедна. Покажи јој најлепши пут до чиније свежег млека!',
    startIcon: '🐱', endIcon: '🥛', startLabel: 'Маца', endLabel: 'Млеко',
    cols: 7, rows: 6, seed: 422, extraOpenings: 1,
    theme: { wall: '#E56B9A', wallShadow: '#B5416E', bg: '#FFF6FA', trail: '#3B9EFF' }
  },
  {
    id: 'mz-5', level: 1, number: 5,
    title: 'Пчелица и сунцокрет',
    story: 'Вредна пчелица жури да скупи слатки нектар са великог сунцокрета. Помози јој да пролети кроз башту!',
    startIcon: '🐝', endIcon: '🌻', startLabel: 'Пчелица', endLabel: 'Сунцокрет',
    cols: 7, rows: 6, seed: 519, extraOpenings: 1,
    theme: { wall: '#2E9E6E', wallShadow: '#1B734D', bg: '#F7FFF9', trail: '#FFB930' }
  },

  // =========================================================
  // НИВО 2 — СРЕДЊЕ (5 лавирината: 7×7 – 8×7)
  // =========================================================
  {
    id: 'mz-6', level: 2, number: 1,
    title: 'Куца и коска',
    story: 'Весели пас је сакрио своју омиљену коску у парку и не може да је нађе. Води га право до коске!',
    startIcon: '🐶', endIcon: '🦴', startLabel: 'Куца', endLabel: 'Коска',
    cols: 7, rows: 7, seed: 633, extraOpenings: 1,
    theme: { wall: '#E86E58', wallShadow: '#BA4530', bg: '#FFF8F6', trail: '#3B9EFF' }
  },
  {
    id: 'mz-7', level: 2, number: 2,
    title: 'Веверица и жир',
    story: 'Мала веверица скупља храну за зиму. Помози јој да кроз шумске стазице стигне до великог жира!',
    startIcon: '🐿️', endIcon: '🌰', startLabel: 'Веверица', endLabel: 'Жир',
    cols: 8, rows: 7, seed: 745, extraOpenings: 1,
    theme: { wall: '#A66A38', wallShadow: '#73451E', bg: '#FFFBF4', trail: '#24C48E' }
  },
  {
    id: 'mz-8', level: 2, number: 3,
    title: 'Брод и скривено благо',
    story: 'Храбри морнар има мапу острва са драгуљима. Проведи брод кроз морски лавиринт до блага!',
    startIcon: '⛵', endIcon: '💎', startLabel: 'Брод', endLabel: 'Благо',
    cols: 8, rows: 7, seed: 858, extraOpenings: 1,
    theme: { wall: '#2B83DB', wallShadow: '#185EA8', bg: '#F2F9FF', trail: '#FFB930' }
  },
  {
    id: 'mz-9', level: 2, number: 4,
    title: 'Ракета и планета',
    story: 'Свемирска ракета креће на путовање кроз галаксију. Помози астронауту да стигне до далеке планете!',
    startIcon: '🚀', endIcon: '🪐', startLabel: 'Ракета', endLabel: 'Планета',
    cols: 8, rows: 8, seed: 961, extraOpenings: 1,
    theme: { wall: '#4B63B8', wallShadow: '#2E418A', bg: '#F5F7FF', trail: '#FF6B57' }
  },
  {
    id: 'mz-10', level: 2, number: 5,
    title: 'Птичица и топла кућица',
    story: 'Уморна птичица се враћа кући пред вече. Покажи јој прави пут кроз крошње дрвећа до њене кућице!',
    startIcon: '🐦', endIcon: '🏡', startLabel: 'Птичица', endLabel: 'Кућица',
    cols: 8, rows: 8, seed: 1077, extraOpenings: 1,
    theme: { wall: '#22A67A', wallShadow: '#137856', bg: '#F2FFF9', trail: '#FF6B57' }
  },

  // =========================================================
  // НИВО 3 — ТЕЖЕ (5 нових лавирината: 9×8 – 10×9)
  // =========================================================
  {
    id: 'mz-11', level: 3, number: 1,
    title: 'Лисица и грожђе',
    story: 'Лукава лисица је чула да иза винограда расте слатко грожђе. Пронађи прави пут кроз густи лавиринт!',
    startIcon: '🦊', endIcon: '🍇', startLabel: 'Лисица', endLabel: 'Грожђе',
    cols: 9, rows: 8, seed: 1123, extraOpenings: 1,
    theme: { wall: '#D96B27', wallShadow: '#A34812', bg: '#FFF9F2', trail: '#24C48E' }
  },
  {
    id: 'mz-12', level: 3, number: 2,
    title: 'Делфин и бисерна шкољка',
    story: 'Весели делфин рони кроз морски гребен у потрази за бисерном шкољком. Води га сигурним пролазима!',
    startIcon: '🐬', endIcon: '🐚', startLabel: 'Делфин', endLabel: 'Шкољка',
    cols: 9, rows: 8, seed: 1249, extraOpenings: 0,
    theme: { wall: '#1F8AC0', wallShadow: '#11608A', bg: '#F0FAFF', trail: '#FF8A3D' }
  },
  {
    id: 'mz-13', level: 3, number: 3,
    title: 'Лав и златна круна',
    story: 'Мали лав је изгубио своју златну круну у савани. Помози му да прође све стазе и нађе круну!',
    startIcon: '🦁', endIcon: '👑', startLabel: 'Лав', endLabel: 'Круна',
    cols: 10, rows: 8, seed: 1381, extraOpenings: 0,
    theme: { wall: '#C98A1A', wallShadow: '#915E09', bg: '#FFFDF2', trail: '#FF6B57' }
  },
  {
    id: 'mz-14', level: 3, number: 4,
    title: 'Панда и бамбус',
    story: 'Гладна панда лута шумом тражећи свеж зелени бамбус. Покажи јој тачан пут кроз густе гране!',
    startIcon: '🐼', endIcon: '🎋', startLabel: 'Панда', endLabel: 'Бамбус',
    cols: 10, rows: 9, seed: 1493, extraOpenings: 0,
    theme: { wall: '#249464', wallShadow: '#146642', bg: '#F2FFF7', trail: '#3B9EFF' }
  },
  {
    id: 'mz-15', level: 3, number: 5,
    title: 'Воз и главна станица',
    story: 'Брзи воз мора на време да стигне на станицу. Проведи га безбедно кроз све пруге и скретнице!',
    startIcon: '🚂', endIcon: '🚉', startLabel: 'Воз', endLabel: 'Станица',
    cols: 10, rows: 9, seed: 1579, extraOpenings: 0,
    theme: { wall: '#5A6D8C', wallShadow: '#384761', bg: '#F5F8FC', trail: '#FF6B57' }
  },

  // =========================================================
  // НИВО 4 — МАЈСТОР (5 нових најтежих лавирината: 11×9 – 12×10)
  // =========================================================
  {
    id: 'mz-16', level: 4, number: 1,
    title: 'Сова и чаробна књига',
    story: 'Мудра сова тражи чаробну књигу прича скривену дубоко у ноћној шуми. Води је кроз тајне стазе!',
    startIcon: '🦉', endIcon: '📚', startLabel: 'Сова', endLabel: 'Књига',
    cols: 11, rows: 9, seed: 1663, extraOpenings: 0,
    theme: { wall: '#5C54A4', wallShadow: '#3C3578', bg: '#F7F6FF', trail: '#FFB930' }
  },
  {
    id: 'mz-17', level: 4, number: 2,
    title: 'Диносаурус и гнездо',
    story: 'Мали диносаурус тражи пут назад до свог гнезда са јајетом. Буди пажљив, пут има много скретања!',
    startIcon: '🦖', endIcon: '🥚', startLabel: 'Диносаурус', endLabel: 'Јаје',
    cols: 11, rows: 9, seed: 1789, extraOpenings: 0,
    theme: { wall: '#32965D', wallShadow: '#1D6B3E', bg: '#F3FFF6', trail: '#FF7A45' }
  },
  {
    id: 'mz-18', level: 4, number: 3,
    title: 'Ватрогасац у акцији',
    story: 'Ватрогасно возило жури кроз градске улице да угаси пламен. Пронађи прави пролаз кроз цео град!',
    startIcon: '🚒', endIcon: '🔥', startLabel: 'Ватрогасац', endLabel: 'Ватра',
    cols: 11, rows: 10, seed: 1877, extraOpenings: 0,
    theme: { wall: '#D64545', wallShadow: '#A12626', bg: '#FFF6F6', trail: '#3B9EFF' }
  },
  {
    id: 'mz-19', level: 4, number: 4,
    title: 'Чаробњак и звезда жеља',
    story: 'Мали чаробњак пролази кроз велики замак до сјајне звезде жеља. Само прави мајстор пролази ове ходнике!',
    startIcon: '🧙', endIcon: '⭐', startLabel: 'Чаробњак', endLabel: 'Звезда',
    cols: 12, rows: 10, seed: 1993, extraOpenings: 0,
    theme: { wall: '#3A66B8', wallShadow: '#234382', bg: '#F4F8FF', trail: '#F5B400' }
  },
  {
    id: 'mz-20', level: 4, number: 5,
    title: 'Добри змај и дворац',
    story: 'Добри змај се враћа кући у велики дворац на врху планине. Помози му да савлада последњи, најтежи лавиринт!',
    startIcon: '🐉', endIcon: '🏰', startLabel: 'Змај', endLabel: 'Дворац',
    cols: 12, rows: 10, seed: 2089, extraOpenings: 0,
    theme: { wall: '#B84A7A', wallShadow: '#852B53', bg: '#FFF5FA', trail: '#24C48E' }
  }
];
