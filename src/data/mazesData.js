/**
 * 10 прича-лавирината за децу од 7–8 година (српска штампана ћирилица).
 * Сваки лавиринт има:
 * - Причу изнад табле
 * - Иконицу на улазу и иконицу на излазу
 * - Детерминистички генерисану, 100% решиву мрежу пролаза (проверену BFS алгоритмом)
 */

// Битови зидова за сваку ћелију: 1 = горе, 2 = десно, 4 = доле, 8 = лево
export const WALL_TOP = 1;
export const WALL_RIGHT = 2;
export const WALL_BOTTOM = 4;
export const WALL_LEFT = 8;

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

/**
 * Генерише чист, 100% повезан лавиринт (Recursive Backtracker) са фиксним семеном.
 * Улаз је (0, 0), а излаз (cols - 1, rows - 1).
 */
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

  // За лакше лавиринте можемо отворити 1–2 додатна пролаза да пут буде пријатан за 7–8 год.
  let opened = 0;
  let guard = 0;
  while (opened < extraOpenings && guard < 100) {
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

/**
 * Проналази најкраћи пут (BFS) од (sx, sy) до (gx, gy) — користи се за проверу и помоћ (путоказ).
 */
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
  {
    id: 'mz-1',
    number: 1,
    title: 'Миш и сир',
    story: 'Мали миш жели да дође до сира јер је веома гладан. Помози му да нађе прави пут!',
    startIcon: '🐭',
    endIcon: '🧀',
    startLabel: 'Миш',
    endLabel: 'Сир',
    cols: 6,
    rows: 6,
    seed: 101,
    extraOpenings: 1,
    theme: { wall: '#D98A32', wallShadow: '#A66118', bg: '#FFFDF5', trail: '#FFB930' }
  },
  {
    id: 'mz-2',
    number: 2,
    title: 'Зека и шаргарепа',
    story: 'Весели зека скакуће по башти и тражи своју хрскаву шаргарепу. Проведи га сигурним путем!',
    startIcon: '🐰',
    endIcon: '🥕',
    startLabel: 'Зека',
    endLabel: 'Шаргарепа',
    cols: 6,
    rows: 6,
    seed: 207,
    extraOpenings: 1,
    theme: { wall: '#28A979', wallShadow: '#167B55', bg: '#F4FFF9', trail: '#FF8A3D' }
  },
  {
    id: 'mz-3',
    number: 3,
    title: 'Меда и мед',
    story: 'Добри меда је кренуо кроз шуму у потрагу за теглом слатког меда. Помози меди да стигне до ручка!',
    startIcon: '🐻',
    endIcon: '🍯',
    startLabel: 'Меда',
    endLabel: 'Мед',
    cols: 7,
    rows: 6,
    seed: 314,
    extraOpenings: 1,
    theme: { wall: '#8F5B34', wallShadow: '#613A1D', bg: '#FFFBF2', trail: '#F5B400' }
  },
  {
    id: 'mz-4',
    number: 4,
    title: 'Маца и млеко',
    story: 'Разиграна маца се уморила и баш је жедна. Покажи јој најлепши пут до чиније свежег млека!',
    startIcon: '🐱',
    endIcon: '🥛',
    startLabel: 'Маца',
    endLabel: 'Млеко',
    cols: 7,
    rows: 6,
    seed: 422,
    extraOpenings: 1,
    theme: { wall: '#E56B9A', wallShadow: '#B5416E', bg: '#FFF6FA', trail: '#3B9EFF' }
  },
  {
    id: 'mz-5',
    number: 5,
    title: 'Пчелица и сунцокрет',
    story: 'Вредна пчелица жури да скупи слатки нектар са великог сунцокрета. Помози јој да пролети кроз башту!',
    startIcon: '🐝',
    endIcon: '🌻',
    startLabel: 'Пчелица',
    endLabel: 'Сунцокрет',
    cols: 7,
    rows: 7,
    seed: 519,
    extraOpenings: 1,
    theme: { wall: '#2E9E6E', wallShadow: '#1B734D', bg: '#F7FFF9', trail: '#FFB930' }
  },
  {
    id: 'mz-6',
    number: 6,
    title: 'Куца и коска',
    story: 'Весели пас је сакрио своју омиљену коску у парку и не може да је нађе. Води га право до коске!',
    startIcon: '🐶',
    endIcon: '🦴',
    startLabel: 'Куца',
    endLabel: 'Коска',
    cols: 7,
    rows: 7,
    seed: 633,
    extraOpenings: 1,
    theme: { wall: '#E86E58', wallShadow: '#BA4530', bg: '#FFF8F6', trail: '#3B9EFF' }
  },
  {
    id: 'mz-7',
    number: 7,
    title: 'Веверица и жир',
    story: 'Мала веверица скупља храну за зиму. Помози јој да кроз шумске стазице стигне до великог жира!',
    startIcon: '🐿️',
    endIcon: '🌰',
    startLabel: 'Веверица',
    endLabel: 'Жир',
    cols: 8,
    rows: 7,
    seed: 745,
    extraOpenings: 1,
    theme: { wall: '#A66A38', wallShadow: '#73451E', bg: '#FFFBF4', trail: '#24C48E' }
  },
  {
    id: 'mz-8',
    number: 8,
    title: 'Брод и скривено благо',
    story: 'Храбри морнар има мапу острва са круном и драгуљима. Проведи брод кроз морски лавиринт до блага!',
    startIcon: '⛵',
    endIcon: '💎',
    startLabel: 'Брод',
    endLabel: 'Благо',
    cols: 8,
    rows: 7,
    seed: 858,
    extraOpenings: 1,
    theme: { wall: '#2B83DB', wallShadow: '#185EA8', bg: '#F2F9FF', trail: '#FFB930' }
  },
  {
    id: 'mz-9',
    number: 9,
    title: 'Ракета и планета',
    story: 'Свемирска ракета креће на путовање кроз галаксију. Помози астронауту да стигне до далеке планете!',
    startIcon: '🚀',
    endIcon: '🪐',
    startLabel: 'Ракета',
    endLabel: 'Планета',
    cols: 8,
    rows: 8,
    seed: 961,
    extraOpenings: 1,
    theme: { wall: '#4B63B8', wallShadow: '#2E418A', bg: '#F5F7FF', trail: '#FF6B57' }
  },
  {
    id: 'mz-10',
    number: 10,
    title: 'Птичица и топла кућица',
    story: 'Уморна птичица се враћа кући пред вече. Покажи јој прави пут кроз крошње дрвећа до њене кућице!',
    startIcon: '🐦',
    endIcon: '🏡',
    startLabel: 'Птичица',
    endLabel: 'Кућица',
    cols: 9,
    rows: 8,
    seed: 1077,
    extraOpenings: 2,
    theme: { wall: '#22A67A', wallShadow: '#137856', bg: '#F2FFF9', trail: '#FF6B57' }
  }
];
