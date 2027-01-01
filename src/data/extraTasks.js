/**
 * Проширена база садржаја: +50 речи (Нивои 1–4), +50 реченица (Нивои 1–3)
 * и +50 Мислиша такмичарских задатака (Предшколско, 1–3. разред).
 * Искључиво српска штампана ћирилица.
 */

export const EXTRA_WORDS = [
  // === Ниво 1: +13 речи од тачно 3 слова (укупно 21) ===
  { id: 'w1-9', level: 1, word: 'СИР', svgKey: null, icon: '🧀', imageData: null },
  { id: 'w1-10', level: 1, word: 'СОК', svgKey: null, icon: '🧃', imageData: null },
  { id: 'w1-11', level: 1, word: 'ВОЗ', svgKey: null, icon: '🚂', imageData: null },
  { id: 'w1-12', level: 1, word: 'ЛАВ', svgKey: null, icon: '🦁', imageData: null },
  { id: 'w1-13', level: 1, word: 'КИТ', svgKey: null, icon: '🐋', imageData: null },
  { id: 'w1-14', level: 1, word: 'ВУК', svgKey: null, icon: '🐺', imageData: null },
  { id: 'w1-15', level: 1, word: 'ЈЕЖ', svgKey: null, icon: '🦔', imageData: null },
  { id: 'w1-16', level: 1, word: 'РАК', svgKey: null, icon: '🦀', imageData: null },
  { id: 'w1-17', level: 1, word: 'КОЊ', svgKey: null, icon: '🐴', imageData: null },
  { id: 'w1-18', level: 1, word: 'ЗУБ', svgKey: null, icon: '🦷', imageData: null },
  { id: 'w1-19', level: 1, word: 'УВО', svgKey: null, icon: '👂', imageData: null },
  { id: 'w1-20', level: 1, word: 'ЛЕД', svgKey: null, icon: '🧊', imageData: null },
  { id: 'w1-21', level: 1, word: 'БОР', svgKey: null, icon: '🌲', imageData: null },

  // === Ниво 2: +13 речи од тачно 4 слова (укупно 21) ===
  { id: 'w2-9', level: 2, word: 'ЖАБА', svgKey: null, icon: '🐸', imageData: null },
  { id: 'w2-10', level: 2, word: 'ПИЛЕ', svgKey: null, icon: '🐥', imageData: null },
  { id: 'w2-11', level: 2, word: 'СОВА', svgKey: null, icon: '🦉', imageData: null },
  { id: 'w2-12', level: 2, word: 'МЕДА', svgKey: 'bear', icon: '🐻', imageData: null },
  { id: 'w2-13', level: 2, word: 'КОЗА', svgKey: null, icon: '🐐', imageData: null },
  { id: 'w2-14', level: 2, word: 'ОВЦА', svgKey: null, icon: '🐑', imageData: null },
  { id: 'w2-15', level: 2, word: 'ДРВО', svgKey: null, icon: '🌳', imageData: null },
  { id: 'w2-16', level: 2, word: 'ЛИСТ', svgKey: null, icon: '🍃', imageData: null },
  { id: 'w2-17', level: 2, word: 'ЦВЕТ', svgKey: null, icon: '🌺', imageData: null },
  { id: 'w2-18', level: 2, word: 'МОРЕ', svgKey: null, icon: '🌊', imageData: null },
  { id: 'w2-19', level: 2, word: 'БРОД', svgKey: null, icon: '⛵', imageData: null },
  { id: 'w2-20', level: 2, word: 'РУКА', svgKey: null, icon: '✋', imageData: null },
  { id: 'w2-21', level: 2, word: 'ХЛЕБ', svgKey: null, icon: '🍞', imageData: null },

  // === Ниво 3: +12 речи од тачно 5 слова (укупно 20) ===
  { id: 'w3-9', level: 3, word: 'ЗЕБРА', svgKey: null, icon: '🦓', imageData: null },
  { id: 'w3-10', level: 3, word: 'ТИГАР', svgKey: null, icon: '🐯', imageData: null },
  { id: 'w3-11', level: 3, word: 'ПАНДА', svgKey: null, icon: '🐼', imageData: null },
  { id: 'w3-12', level: 3, word: 'ПЧЕЛА', svgKey: null, icon: '🐝', imageData: null },
  { id: 'w3-13', level: 3, word: 'КРАВА', svgKey: null, icon: '🐄', imageData: null },
  { id: 'w3-14', level: 3, word: 'ПАТКА', svgKey: null, icon: '🦆', imageData: null },
  { id: 'w3-15', level: 3, word: 'АВИОН', svgKey: null, icon: '✈️', imageData: null },
  { id: 'w3-16', level: 3, word: 'ТОРТА', svgKey: null, icon: '🎂', imageData: null },
  { id: 'w3-17', level: 3, word: 'ОБЛАК', svgKey: null, icon: '☁️', imageData: null },
  { id: 'w3-18', level: 3, word: 'МЕСЕЦ', svgKey: null, icon: '🌙', imageData: null },
  { id: 'w3-19', level: 3, word: 'КРУНА', svgKey: null, icon: '👑', imageData: null },
  { id: 'w3-20', level: 3, word: 'ЧАМАЦ', svgKey: null, icon: '🚣', imageData: null },

  // === Ниво 4: +12 речи од тачно 6 слова (укупно 20) ===
  { id: 'w4-9', level: 4, word: 'БАНАНА', svgKey: null, icon: '🍌', imageData: null },
  { id: 'w4-10', level: 4, word: 'ЈАГОДА', svgKey: null, icon: '🍓', imageData: null },
  { id: 'w4-11', level: 4, word: 'МАЛИНА', svgKey: null, icon: '🫐', imageData: null },
  { id: 'w4-12', level: 4, word: 'ЛИСИЦА', svgKey: null, icon: '🦊', imageData: null },
  { id: 'w4-13', level: 4, word: 'КАМИОН', svgKey: null, icon: '🚚', imageData: null },
  { id: 'w4-14', level: 4, word: 'ОЛОВКА', svgKey: null, icon: '✏️', imageData: null },
  { id: 'w4-15', level: 4, word: 'МАКАЗЕ', svgKey: null, icon: '✂️', imageData: null },
  { id: 'w4-16', level: 4, word: 'МЕДАЉА', svgKey: null, icon: '🏅', imageData: null },
  { id: 'w4-17', level: 4, word: 'ПОКЛОН', svgKey: null, icon: '🎁', imageData: null },
  { id: 'w4-18', level: 4, word: 'ДВОРАЦ', svgKey: null, icon: '🏰', imageData: null },
  { id: 'w4-19', level: 4, word: 'ДЕЛФИН', svgKey: null, icon: '🐬', imageData: null },
  { id: 'w4-20', level: 4, word: 'ШКОЛКА', svgKey: null, icon: '🐚', imageData: null }
];

export const EXTRA_SENTENCES = [
  // === Ниво 1: +17 реченица од тачно 3 речи (укупно 21) ===
  { id: 's1-5', level: 1, sentence: 'ДЕТЕ ЧИТА КЊИГУ.', distractors: ['ЛОПТА', 'СНЕГ'], svgKey: 'book', icon: '📚', imageData: null },
  { id: 's1-6', level: 1, sentence: 'РИБА ПЛИВА БРЗО.', distractors: ['КУЋА', 'САТ'], svgKey: 'fish', icon: '🐟', imageData: null },
  { id: 's1-7', level: 1, sentence: 'ЗЕЦ СКАЧЕ ВИСОКО.', distractors: ['АУТО', 'КЉУЧ'], svgKey: 'rabbit', icon: '🐰', imageData: null },
  { id: 's1-8', level: 1, sentence: 'СНЕГ ПАДА ТИХО.', distractors: ['СУНЦЕ', 'БАНАНА'], svgKey: 'snow', icon: '❄️', imageData: null },
  { id: 's1-9', level: 1, sentence: 'МЕДА ВОЛИ МЕД.', distractors: ['РАКЕТА', 'СТО'], svgKey: 'scene_bear_honey', icon: '🐻', imageData: null },
  { id: 's1-10', level: 1, sentence: 'БАЛОН ЛЕТИ ВИСОКО.', distractors: ['РИБА', 'ХЛЕБ'], svgKey: 'balloon', icon: '🎈', imageData: null },
  { id: 's1-11', level: 1, sentence: 'РАКЕТА ЛЕТИ ДАЛЕКО.', distractors: ['ЛУК', 'СОВА'], svgKey: 'rocket', icon: '🚀', imageData: null },
  { id: 's1-12', level: 1, sentence: 'МАМА ВОЛИ ДЕЦУ.', distractors: ['ВОЗ', 'КАМЕН'], svgKey: 'mama', icon: '👩', imageData: null },
  { id: 's1-13', level: 1, sentence: 'ТАТА ЧИТА ПРИЧУ.', distractors: ['ЖАБА', 'МОРЕ'], svgKey: 'tata', icon: '👨', imageData: null },
  { id: 's1-14', level: 1, sentence: 'СЛОН ИМА СУРЛУ.', distractors: ['ТОРТА', 'САТ'], svgKey: 'elephant', icon: '🐘', imageData: null },
  { id: 's1-15', level: 1, sentence: 'МИШ ЈЕДЕ СИР.', distractors: ['ОБЛАК', 'БРОД'], svgKey: 'mouse', icon: '🐭', imageData: null },
  { id: 's1-16', level: 1, sentence: 'САТ КУЦА ГЛАСНО.', distractors: ['ЈАБУКА', 'ЦВЕТ'], svgKey: 'clock', icon: '⏰', imageData: null },
  { id: 's1-17', level: 1, sentence: 'ЗВЕЗДА СИЈА НОЋУ.', distractors: ['АУТО', 'КРУШКА'], svgKey: 'star', icon: '⭐', imageData: null },
  { id: 's1-18', level: 1, sentence: 'ЦВЕЋЕ ЛЕПО МИРИШЕ.', distractors: ['КАМИОН', 'ЛЕД'], svgKey: 'flowers', icon: '🌸', imageData: null },
  { id: 's1-19', level: 1, sentence: 'ВОЗ ИДЕ БРЗО.', distractors: ['ЈАГОДА', 'МЕД'], svgKey: null, icon: '🚂', imageData: null },
  { id: 's1-20', level: 1, sentence: 'ЖАБА СКАЧЕ ВЕСЕЛО.', distractors: ['ОЛОВКА', 'ШЕШИР'], svgKey: null, icon: '🐸', imageData: null },
  { id: 's1-21', level: 1, sentence: 'ЛАВ СПАВА МИРНО.', distractors: ['КЊИГА', 'ЧАША'], svgKey: null, icon: '🦁', imageData: null },

  // === Ниво 2: +17 реченица од тачно 4 речи (укупно 21) ===
  { id: 's2-5', level: 2, sentence: 'ВЕЛИКИ СЛОН ПИЈЕ ВОДУ.', distractors: ['КЊИГА', 'РАКЕТА'], svgKey: 'elephant', icon: '🐘', imageData: null },
  { id: 's2-6', level: 2, sentence: 'МАЛА РИБА ПЛИВА МОРЕМ.', distractors: ['АУТО', 'ШЕШИР'], svgKey: 'fish', icon: '🐟', imageData: null },
  { id: 's2-7', level: 2, sentence: 'ШАРЕНИ БАЛОН ЛЕТИ НЕБОМ.', distractors: ['СИР', 'МИШ'], svgKey: 'balloon', icon: '🎈', imageData: null },
  { id: 's2-8', level: 2, sentence: 'ЖУТО СУНЦЕ ГРЕЈЕ ЗЕМЉУ.', distractors: ['СНЕГ', 'КЉУЧ'], svgKey: 'sun', icon: '☀️', imageData: null },
  { id: 's2-9', level: 2, sentence: 'ДЕЧАК ШУТИРА ШАРЕНУ ЛОПТУ.', distractors: ['СОВА', 'МЕД'], svgKey: 'ball', icon: '⚽', imageData: null },
  { id: 's2-10', level: 2, sentence: 'ДЕВОЈЧИЦА ЦРТА ЦРВЕНИ ЦВЕТ.', distractors: ['ВОЗ', 'ЛАВ'], svgKey: 'flowers', icon: '🌸', imageData: null },
  { id: 's2-11', level: 2, sentence: 'ПЧЕЛА СКУПЉА СЛАТКИ МЕД.', distractors: ['АВИОН', 'ЛЕД'], svgKey: 'honey', icon: '🐝', imageData: null },
  { id: 's2-12', level: 2, sentence: 'ВИСОКА ЖИРАФА ЈЕДЕ ЛИШЋЕ.', distractors: ['БРОД', 'САТ'], svgKey: 'giraffe', icon: '🦒', imageData: null },
  { id: 's2-13', level: 2, sentence: 'БЕЛИ СНЕГ ПОКРИВА КРОВОВЕ.', distractors: ['ЈАГОДА', 'ТИГАР'], svgKey: 'snow', icon: '❄️', imageData: null },
  { id: 's2-14', level: 2, sentence: 'БРЗИ ВОЗ ПУТУЈЕ ДАЛЕКО.', distractors: ['ЈАБУКА', 'ОКО'], svgKey: null, icon: '🚂', imageData: null },
  { id: 's2-15', level: 2, sentence: 'ТОПЛА КУЋА ИМА БАШТУ.', distractors: ['ДЕЛФИН', 'ЛУК'], svgKey: 'house', icon: '🏠', imageData: null },
  { id: 's2-16', level: 2, sentence: 'МАЛИ МИШ ТРАЖИ СИР.', distractors: ['ЗВЕЗДА', 'ШКОЛА'], svgKey: 'mouse', icon: '🐭', imageData: null },
  { id: 's2-17', level: 2, sentence: 'ВЕСЕЛИ ПАС МАШЕ РЕПОМ.', distractors: ['КРУШКА', 'КЊИГА'], svgKey: 'dog', icon: '🐶', imageData: null },
  { id: 's2-18', level: 2, sentence: 'ЗЕЛЕНА КРУШКА ЈЕ СЛАТКА.', distractors: ['РАКЕТА', 'ВУК'], svgKey: 'pear', icon: '🍐', imageData: null },
  { id: 's2-19', level: 2, sentence: 'СЈАЈНА ЗВЕЗДА КРАСИ НЕБО.', distractors: ['КАМИОН', 'ХЛЕБ'], svgKey: 'star', icon: '⭐', imageData: null },
  { id: 's2-20', level: 2, sentence: 'ДОБРА КЊИГА ЧУВА ПРИЧЕ.', distractors: ['СЛОН', 'ЖАБА'], svgKey: 'book', icon: '📚', imageData: null },
  { id: 's2-21', level: 2, sentence: 'ПЛАВИ ДЕЛФИН СКАЧЕ ВЕСЕЛО.', distractors: ['ОЛОВКА', 'ТОРТА'], svgKey: null, icon: '🐬', imageData: null },

  // === Ниво 3: +16 реченица од 5+ речи (укупно 20) ===
  { id: 's3-5', level: 3, sentence: 'МАЛА МАЧКА СПАВА НА ТОПЛОМ ЈАСТУКУ.', distractors: ['РАКЕТА', 'ВОЗ', 'СИР'], svgKey: 'cat', icon: '🐱', imageData: null },
  { id: 's3-6', level: 3, sentence: 'ВЕСЕЛИ ПАС ТРЧИ ПО ЗЕЛЕНОЈ ТРАВИ.', distractors: ['КЊИГА', 'СНЕГ', 'САТ'], svgKey: 'scene_dog_ball', icon: '🐶', imageData: null },
  { id: 's3-7', level: 3, sentence: 'НАША МАМА ПРАВИ УКУСНУ ВОЋНУ ТОРТУ.', distractors: ['СЛОН', 'БРОД', 'КЉУЧ'], svgKey: 'scene_mom_cake', icon: '🎂', imageData: null },
  { id: 's3-8', level: 3, sentence: 'ТАТА ПОПРАВЉА БИЦИКЛ У НАШЕМ ДВОРИШТУ.', distractors: ['РИБА', 'ОБЛАК', 'МЕД'], svgKey: 'tata', icon: '🚲', imageData: null },
  { id: 's3-9', level: 3, sentence: 'БРЗА РАКЕТА ПУТУЈЕ КА СЈАЈНИМ ЗВЕЗДАМА.', distractors: ['ЖАБА', 'ХЛЕБ', 'ЛУК'], svgKey: 'rocket', icon: '🚀', imageData: null },
  { id: 's3-10', level: 3, sentence: 'ДЕЦА ПРАВЕ ВЕЛИКОГ СНЕШКА НА СНЕГУ.', distractors: ['БАНАНА', 'ЛАВ', 'АУТО'], svgKey: 'snow', icon: '⛄', imageData: null },
  { id: 's3-11', level: 3, sentence: 'ДВА КОЊИЋА ТРЧЕ ПО ШИРОКОЈ ЛИВАДИ.', distractors: ['КЊИГА', 'САТ', 'КИТ'], svgKey: 'horses', icon: '🐴', imageData: null },
  { id: 's3-12', level: 3, sentence: 'МАЛИ ЗЕЦ ЧУВА СЛАТКУ НАРАНЏАСТУ ШАРГАРЕПУ.', distractors: ['АВИОН', 'МОРЕ', 'КЛУПА'], svgKey: 'scene_rabbit_carrot', icon: '🐰', imageData: null },
  { id: 's3-13', level: 3, sentence: 'ВРЕДНА ПЧЕЛА ЛЕТИ ОД ЦВЕТА ДО ЦВЕТА.', distractors: ['КАМИОН', 'СНЕГ', 'СИР'], svgKey: 'flowers', icon: '🐝', imageData: null },
  { id: 's3-14', level: 3, sentence: 'ЗЛАТНА РИБИЦА ПЛИВА У БИСТРОЈ ВОДИ.', distractors: ['ШКОЛА', 'ШЕШИР', 'ВУК'], svgKey: 'fish', icon: '🐟', imageData: null },
  { id: 's3-15', level: 3, sentence: 'ВИСОКА ЖИРАФА ГЛЕДА ПРЕКО ЗЕЛЕНИХ ГРАНА.', distractors: ['ЛОПТА', 'ТОРТА', 'МИШ'], svgKey: 'giraffe', icon: '🦒', imageData: null },
  { id: 's3-16', level: 3, sentence: 'ЦРВЕНИ БАЛОН ПОЛАКО ЛЕТИ ИЗНАД КУЋЕ.', distractors: ['КРУШКА', 'ОЛОВКА', 'РАК'], svgKey: 'balloon', icon: '🎈', imageData: null },
  { id: 's3-17', level: 3, sentence: 'СОВА БУДНО ГЛЕДА ШУМУ У ТИХОЈ НОЋИ.', distractors: ['СУНЦЕ', 'АУТО', 'СОК'], svgKey: null, icon: '🦉', imageData: null },
  { id: 's3-18', level: 3, sentence: 'БЕЛИ БРОД ПЛОВИ ПО МИРНОМ ПЛАВОМ МОРУ.', distractors: ['ЈАБУКА', 'МАЧКА', 'ЗУБ'], svgKey: null, icon: '⛵', imageData: null },
  { id: 's3-19', level: 3, sentence: 'ДЕЦА РАДО ЧИТАЈУ ЗАНИМЉИВЕ СЛИКОВНИЦЕ У ШКОЛИ.', distractors: ['СЛОН', 'ЛЕД', 'БОР'], svgKey: 'scene_kids_school', icon: '📚', imageData: null },
  { id: 's3-20', level: 3, sentence: 'ТОПЛО СУНЦЕ БУДИ ШАРЕНО ПРОЛЕЋНО ЦВЕЋЕ.', distractors: ['КАМИОН', 'СИР', 'КИТ'], svgKey: 'sun', icon: '☀️', imageData: null }
];

export const EXTRA_MISLISA = [
  // =========================================================
  // ПРЕДШКОЛСКО (+13 задатака)
  // =========================================================
  {
    id: 'm-6', grade: 'predskolsko',
    question: 'На грани седе 3 птице. Долетеле су још 2 птице. Колико птица сада седи на грани?',
    svgKey: null, imageData: null,
    options: ['3', '4', '5', '6', '7'], correctIndex: 2,
    explanation: 'На грани су биле 3 птице, а када долете још 2, укупно има 3 + 2 = 5 птица.'
  },
  {
    id: 'm-7', grade: 'predskolsko',
    question: 'Јована има 6 балона. Два балона су одлетела у небо. Колико балона је остало Јовани?',
    svgKey: null, imageData: null,
    options: ['2', '3', '4', '5', '8'], correctIndex: 2,
    explanation: 'Од 6 балона одузмемо 2 која су одлетела: 6 − 2 = 4 балона.'
  },
  {
    id: 'm-8', grade: 'predskolsko',
    question: 'Колико укупно ногу имају два пса заједно?',
    svgKey: null, imageData: null,
    options: ['4', '6', '7', '8', '10'], correctIndex: 3,
    explanation: 'Један пас има 4 ноге, па два пса имају 4 + 4 = 8 ногу.'
  },
  {
    id: 'm-9', grade: 'predskolsko',
    question: 'Који број се налази тачно између бројева 6 и 8?',
    svgKey: null, imageData: null,
    options: ['5', '6', '7', '8', '9'], correctIndex: 2,
    explanation: 'Када бројимо редом: 5, 6, 7, 8, 9 — тачно између 6 и 8 је број 7.'
  },
  {
    id: 'm-10', grade: 'predskolsko',
    question: 'У кутији су 2 црвене, 2 плаве и 2 жуте коцкице. Колико коцкица има укупно у кутији?',
    svgKey: null, imageData: null,
    options: ['4', '5', '6', '7', '8'], correctIndex: 2,
    explanation: 'Саберемо све коцкице: 2 + 2 + 2 = 6 коцкица.'
  },
  {
    id: 'm-11', grade: 'predskolsko',
    question: 'Који од ових облика НЕМА ниједан угао (ћошак)?',
    svgKey: null, imageData: null,
    options: ['Квадрат', 'Троугао', 'Правоугаоник', 'Круг', 'Петоугао'], correctIndex: 3,
    explanation: 'Круг је потпуно округао и нема ниједан угао, док сви остали облици имају углове.'
  },
  {
    id: 'm-12', grade: 'predskolsko',
    question: 'Мама је исекла торту на 8 парчића. Лука је појео 1 парче, а Мила 2 парчета. Колико парчића је остало?',
    svgKey: null, imageData: null,
    options: ['3', '4', '5', '6', '7'], correctIndex: 2,
    explanation: 'Заједно су појели 1 + 2 = 3 парчета. Од 8 парчића остало је 8 − 3 = 5 парчића.'
  },
  {
    id: 'm-13', grade: 'predskolsko',
    question: 'Колико ушију имају три зеца заједно?',
    svgKey: null, imageData: null,
    options: ['3', '4', '5', '6', '8'], correctIndex: 3,
    explanation: 'Сваки зец има 2 уха. Три зеца имају 2 + 2 + 2 = 6 ушију.'
  },
  {
    id: 'm-14', grade: 'predskolsko',
    question: 'У низу бројева: 1, 2, 3, 4, ___, 6 — који број недостаје?',
    svgKey: null, imageData: null,
    options: ['2', '3', '4', '5', '7'], correctIndex: 3,
    explanation: 'После броја 4, а пре броја 6, долази број 5.'
  },
  {
    id: 'm-15', grade: 'predskolsko',
    question: 'Иван има 4 сличице, а његов друг му је поклонио још 4 сличице. Колико сличица сада има Иван?',
    svgKey: null, imageData: null,
    options: ['5', '6', '7', '8', '9'], correctIndex: 3,
    explanation: 'Када на 4 сличице додамо још 4, добијамо 4 + 4 = 8 сличица.'
  },
  {
    id: 'm-16', grade: 'predskolsko',
    question: 'Колико точкова имају два бицикла заједно?',
    svgKey: null, imageData: null,
    options: ['2', '3', '4', '5', '6'], correctIndex: 2,
    explanation: 'Један бицикл има 2 точка, па два бицикла имају 2 + 2 = 4 точка.'
  },
  {
    id: 'm-17', grade: 'predskolsko',
    question: 'У чинији је било 5 крушака. Мама је ставила још 4 крушке. Колико крушака сада има у чинији?',
    svgKey: null, imageData: null,
    options: ['7', '8', '9', '10', '6'], correctIndex: 2,
    explanation: 'Пет крушака плус још четири јесте 5 + 4 = 9 крушака.'
  },
  {
    id: 'm-18', grade: 'predskolsko',
    question: 'Који је највећи број међу овим бројевима: 4, 9, 2, 7, 5?',
    svgKey: null, imageData: null,
    options: ['4', '5', '7', '9', '2'], correctIndex: 3,
    explanation: 'Од понуђених бројева (2, 4, 5, 7, 9), највећи је број 9.'
  },

  // =========================================================
  // 1. РАЗРЕД (+13 задатака)
  // =========================================================
  {
    id: 'm-19', grade: 'razred1',
    question: 'У реду за сладолед стоји 7 деце. Ана је трећа од почетка. Колико деце стоји ИЗА Ане?',
    svgKey: null, imageData: null,
    options: ['2', '3', '4', '5', '6'], correctIndex: 2,
    explanation: 'Ана је 3. у реду, што значи да су пре ње и са њом укупно 3 детета. Иза ње стоји 7 − 3 = 4 деце.'
  },
  {
    id: 'm-20', grade: 'razred1',
    question: 'Који број треба ставити уместо звездице да једнакост буде тачна: 6 + ★ = 13?',
    svgKey: null, imageData: null,
    options: ['5', '6', '7', '8', '9'], correctIndex: 2,
    explanation: 'Да бисмо од 6 дошли до 13, треба додати 7, јер је 6 + 7 = 13.'
  },
  {
    id: 'm-21', grade: 'razred1',
    question: 'Мачка има 4 мачета. Колико укупно мачака (мама мачка и мачићи) има заједно?',
    svgKey: null, imageData: null,
    options: ['3', '4', '5', '6', '8'], correctIndex: 2,
    explanation: 'Не смемо заборавити маму мачку! 1 мама мачка + 4 мачета = 5 мачака укупно.'
  },
  {
    id: 'm-22', grade: 'razred1',
    question: 'Настави низ бројева: 2, 4, 6, 8, 10, ___?',
    svgKey: null, imageData: null,
    options: ['11', '12', '13', '14', '15'], correctIndex: 1,
    explanation: 'Сваки следећи број је већи за 2 (парни бројеви). После 10 долази 10 + 2 = 12.'
  },
  {
    id: 'm-23', grade: 'razred1',
    question: 'Петар има 12 кликера, а Марко има 5 кликера мање од Петра. Колико кликера има Марко?',
    svgKey: null, imageData: null,
    options: ['5', '6', '7', '8', '17'], correctIndex: 2,
    explanation: 'Пет кликера мање од 12 јесте 12 − 5 = 7 кликера.'
  },
  {
    id: 'm-24', grade: 'razred1',
    question: 'Данас је среда. Који ће дан бити ПРЕКОСУТРА?',
    svgKey: null, imageData: null,
    options: ['Уторак', 'Четвртак', 'Петак', 'Субота', 'Недеља'], correctIndex: 2,
    explanation: 'Ако је данас среда, сутра је четвртак, а прекосутра је петак!'
  },
  {
    id: 'm-25', grade: 'razred1',
    question: 'У акваријуму плива 15 рибица. Шест рибица је златне боје, а остале су плаве. Колико има плавих рибица?',
    svgKey: null, imageData: null,
    options: ['7', '8', '9', '10', '11'], correctIndex: 2,
    explanation: 'Од укупно 15 рибица одузмемо 6 златних: 15 − 6 = 9 плавих рибица.'
  },
  {
    id: 'm-26', grade: 'razred1',
    question: 'Колико има троуглова ако нацрташ 2 квадрата и 3 троугла?',
    svgKey: null, imageData: null,
    options: ['2', '3', '4', '5', '6'], correctIndex: 1,
    explanation: 'Пажљиво читај питање! Пита се само колико има троуглова — нацртано је тачно 3 троугла.'
  },
  {
    id: 'm-27', grade: 'razred1',
    question: 'Сара је прочитала 8 страна књиге пре подне и 7 страна после подне. Колико је укупно страна прочитала?',
    svgKey: null, imageData: null,
    options: ['13', '14', '15', '16', '17'], correctIndex: 2,
    explanation: 'Сабирамо стране: 8 + 7 = 15 страна.'
  },
  {
    id: 'm-28', grade: 'razred1',
    question: 'У једној корпи има 9 јабука, а у другој 5 јабука. Колико јабука треба пребацити из прве у другу корпу да би у обе било једнако?',
    svgKey: null, imageData: null,
    options: ['1', '2', '3', '4', '5'], correctIndex: 1,
    explanation: 'Ако пребацимо 2 јабуке из прве (9 − 2 = 7) у другу (5 + 2 = 7), у обе корпе ће бити по 7 јабука!'
  },
  {
    id: 'm-29', grade: 'razred1',
    question: 'Колико укупно точкова имају један аутомобил и један трицикл?',
    svgKey: null, imageData: null,
    options: ['5', '6', '7', '8', '9'], correctIndex: 2,
    explanation: 'Аутомобил има 4 точка, а трицикл има 3 точка. Заједно имају 4 + 3 = 7 точкова.'
  },
  {
    id: 'm-30', grade: 'razred1',
    question: 'Збир два иста броја је 16. Који је то број?',
    svgKey: null, imageData: null,
    options: ['6', '7', '8', '9', '10'], correctIndex: 2,
    explanation: 'Само 8 + 8 даје 16, па је тражени број 8.'
  },
  {
    id: 'm-31', grade: 'razred1',
    question: 'Вук је поређао играчке у ред: аутић, лопта, меда, аутић, лопта, меда, аутић... Која је играчка СЛЕДЕЋА?',
    svgKey: null, imageData: null,
    options: ['Аутић', 'Лопта', 'Меда', 'Воз', 'Коцка'], correctIndex: 1,
    explanation: 'Редослед се понавља: аутић → лопта → меда. После аутића увек долази лопта!'
  },

  // =========================================================
  // 2. РАЗРЕД (+12 задатака)
  // =========================================================
  {
    id: 'm-32', grade: 'razred2',
    question: 'У аутобусу је било 18 путника. На првој станици је изашло 6 путника, а ушло 9. Колико путника сада има у аутобусу?',
    svgKey: null, imageData: null,
    options: ['15', '19', '20', '21', '24'], correctIndex: 3,
    explanation: 'Прво одузмемо 6 путника: 18 − 6 = 12. Затим додамо 9 нових: 12 + 9 = 21 путник.'
  },
  {
    id: 'm-33', grade: 'razred2',
    question: 'На полици има 4 кутије, а у свакој кутији је по 6 бојица. Колико укупно бојица има на полици?',
    svgKey: null, imageData: null,
    options: ['10', '18', '20', '24', '28'], correctIndex: 3,
    explanation: 'Четири кутије по 6 бојица јесте 4 × 6 = 24 бојице.'
  },
  {
    id: 'm-34', grade: 'razred2',
    question: 'Мина има 8 година, а њен брат Урош има 5 година. Колико ће година имати Урош када Мина буде имала 12 година?',
    svgKey: null, imageData: null,
    options: ['7', '8', '9', '10', '11'], correctIndex: 2,
    explanation: 'Мина је старија од Уроша за 8 − 5 = 3 године. Када Мина има 12 година, Урош ће имати 12 − 3 = 9 година.'
  },
  {
    id: 'm-35', grade: 'razred2',
    question: 'Колико двоцифрених бројева можеш написати користећи цифре 2 и 5, ако се цифре НЕ смеју понављати?',
    svgKey: null, imageData: null,
    options: ['1', '2', '3', '4', '5'], correctIndex: 1,
    explanation: 'Без понављања цифара можемо написати само два двоцифрена броја: 25 и 52.'
  },
  {
    id: 'm-36', grade: 'razred2',
    question: 'Колико укупно дана имају 3 недеље?',
    svgKey: null, imageData: null,
    options: ['14', '18', '20', '21', '24'], correctIndex: 3,
    explanation: 'Једна недеља има 7 дана, па 3 недеље имају 3 × 7 = 21 дан.'
  },
  {
    id: 'm-37', grade: 'razred2',
    question: 'Мама је купила 20 бомбона и поделила их једнако између четворо деце. Колико је бомбона добило свако дете?',
    svgKey: null, imageData: null,
    options: ['3', '4', '5', '6', '8'], correctIndex: 2,
    explanation: 'Делимо 20 бомбона на 4 једнака дела: 20 ÷ 4 = 5 бомбона.'
  },
  {
    id: 'm-38', grade: 'razred2',
    question: 'У низу: 3, 6, 9, 12, 15, ___ — који број долази следећи?',
    svgKey: null, imageData: null,
    options: ['16', '17', '18', '19', '21'], correctIndex: 2,
    explanation: 'Сваки следећи број је већи за 3. После 15 долази 15 + 3 = 18.'
  },
  {
    id: 'm-39', grade: 'razred2',
    question: 'Петар стоји у реду: испред њега је 5 деце, а иза њега 4 детета. Колико укупно деце стоји у том реду?',
    svgKey: null, imageData: null,
    options: ['8', '9', '10', '11', '12'], correctIndex: 2,
    explanation: 'Испред је 5, иза је 4, и не заборави самог Петра (+1): 5 + 4 + 1 = 10 деце!'
  },
  {
    id: 'm-40', grade: 'razred2',
    question: 'Једна свеска кошта 35 динара. Колико коштају две такве свеске заједно?',
    svgKey: null, imageData: null,
    options: ['60 дин.', '65 дин.', '70 дин.', '75 дин.', '80 дин.'], correctIndex: 2,
    explanation: 'Две свеске коштају 35 + 35 = 70 динара.'
  },
  {
    id: 'm-41', grade: 'razred2',
    question: 'На столу гори 7 свећа. Ветар је угасио 3 свеће. Колико је свећа ОСТАЛО на столу?',
    svgKey: null, imageData: null,
    options: ['3', '4', '5', '6', '7'], correctIndex: 4,
    explanation: 'Мала замка! Угашене свеће нису нестале — и даље стоје на столу! Остало је свих 7 свећа.'
  },
  {
    id: 'm-42', grade: 'razred2',
    question: 'Ако је ★ + ★ + ★ = 15, колико износи ★ + 4?',
    svgKey: null, imageData: null,
    options: ['7', '8', '9', '10', '11'], correctIndex: 2,
    explanation: 'Пошто је 5 + 5 + 5 = 15, звездица вреди 5. Онда је 5 + 4 = 9.'
  },
  {
    id: 'm-43', grade: 'razred2',
    question: 'Филм почиње у 16 часова и траје тачно 2 сата. У колико часова се филм завршава?',
    svgKey: null, imageData: null,
    options: ['17 часова', '18 часова', '19 часова', '20 часова', '14 часова'], correctIndex: 1,
    explanation: 'Када на 16 часова додамо 2 сата, добијамо 16 + 2 = 18 часова.'
  },

  // =========================================================
  // 3. РАЗРЕД (+12 задатака)
  // =========================================================
  {
    id: 'm-44', grade: 'razred3',
    question: 'Страница квадрата дугачка је 7 cm. Колики је обим тог квадрата?',
    svgKey: null, imageData: null,
    options: ['14 cm', '21 cm', '24 cm', '28 cm', '49 cm'], correctIndex: 3,
    explanation: 'Квадрат има 4 једнаке странице. Обим је 4 × 7 cm = 28 cm.'
  },
  {
    id: 'm-45', grade: 'razred3',
    question: 'Олга је замислила један број, помножила га са 4 и добила 36. Који број је замислила Олга?',
    svgKey: null, imageData: null,
    options: ['6', '7', '8', '9', '12'], correctIndex: 3,
    explanation: 'Идемо уназад: 36 ÷ 4 = 9. Провера: 9 × 4 = 36.'
  },
  {
    id: 'm-46', grade: 'razred3',
    question: 'На дворишту су кокошке и зечеви. Има укупно 5 глава и 14 ногу. Колико има ЗЕЧЕВА?',
    svgKey: null, imageData: null,
    options: ['1', '2', '3', '4', '5'], correctIndex: 1,
    explanation: 'Кад би све 5 животиња биле кокошке, имале би 5 × 2 = 10 ногу. Вишак од 14 − 10 = 4 ноге припада зечевима (по 2 додатне ноге), па има 4 ÷ 2 = 2 зеца (и 3 кокошке: 2×4 + 3×2 = 14).'
  },
  {
    id: 'm-47', grade: 'razred3',
    question: 'У једној корпи има 3 пута више јабука него у другој. Заједно имају 24 јабуке. Колико јабука има у МАЊОЈ корпи?',
    svgKey: null, imageData: null,
    options: ['4', '6', '8', '9', '12'], correctIndex: 1,
    explanation: 'Мања корпа је 1 део, већа су 3 дела — укупно 4 једнака дела. 24 ÷ 4 = 6 јабука у мањој корпи (а 18 у већој).'
  },
  {
    id: 'm-48', grade: 'razred3',
    question: 'Сада је 10:45. Колико ће бити сати за тачно 35 минута?',
    svgKey: null, imageData: null,
    options: ['11:10', '11:15', '11:20', '11:25', '11:30'], correctIndex: 2,
    explanation: 'Од 10:45 до 11:00 има 15 минута. Остаје још 35 − 15 = 20 минута, па ће бити 11:20.'
  },
  {
    id: 'm-49', grade: 'razred3',
    question: 'Никола сече дрвену летву на 5 једнаких делова. За свако сечење му треба 2 минута. За колико минута ће завршити?',
    svgKey: null, imageData: null,
    options: ['6 минута', '8 минута', '10 минута', '12 минута', '5 минута'], correctIndex: 1,
    explanation: 'Да бисмо летву пресекли на 5 делова, потребно је само 4 реза! За 4 реза по 2 минута треба 4 × 2 = 8 минута.'
  },
  {
    id: 'm-50', grade: 'razred3',
    question: 'Колики је збир свих бројева од 1 до 10 (1 + 2 + 3 + ... + 10)?',
    svgKey: null, imageData: null,
    options: ['45', '50', '54', '55', '60'], correctIndex: 3,
    explanation: 'Упаримо бројеве: (1+10) + (2+9) + (3+8) + (4+7) + (5+6) = 5 × 11 = 55!'
  },
  {
    id: 'm-51', grade: 'razred3',
    question: 'Правоугаоник има дужину 9 cm и ширину 4 cm. Колики је његов обим?',
    svgKey: null, imageData: null,
    options: ['13 cm', '22 cm', '26 cm', '32 cm', '36 cm'], correctIndex: 2,
    explanation: 'Обим правоугаоника је 2 × (9 + 4) = 2 × 13 = 26 cm.'
  },
  {
    id: 'm-52', grade: 'razred3',
    question: 'У књизи су стране нумерисане од 1 до 30. Колико пута се појављује цифра 2 у бројевима свих тих страна?',
    svgKey: null, imageData: null,
    options: ['3', '10', '12', '13', '14'], correctIndex: 3,
    explanation: 'Цифра 2 се јавља у: 2, 12, 20, 21, 22 (два пута!), 23, 24, 25, 26, 27, 28, 29. То је укупно 13 пута!'
  },
  {
    id: 'm-53', grade: 'razred3',
    question: 'Три друга су скупила по 25 динара да купе лопту која кошта 90 динара. Колико им још динара недостаје?',
    svgKey: null, imageData: null,
    options: ['10 дин.', '15 дин.', '20 дин.', '25 дин.', '30 дин.'], correctIndex: 1,
    explanation: 'Скупили су 3 × 25 = 75 динара. До 90 динара недостаје им 90 − 75 = 15 динара.'
  },
  {
    id: 'm-54', grade: 'razred3',
    question: 'Који број долази следећи у низу: 1, 2, 4, 8, 16, ___?',
    svgKey: null, imageData: null,
    options: ['20', '24', '28', '30', '32'], correctIndex: 4,
    explanation: 'Сваки следећи број је дупло већи од претходног (× 2). После 16 долази 16 × 2 = 32.'
  },
  {
    id: 'm-55', grade: 'razred3',
    question: 'Пуж се пење уз дрво високо 5 метара. Дању се попне 2 метра, а ноћу склизне 1 метар. Ког дана ће стићи на врх?',
    svgKey: null, imageData: null,
    options: ['3. дана', '4. дана', '5. дана', '6. дана', '7. дана'], correctIndex: 1,
    explanation: 'После 1. дана и ноћи је на 1 m, после 2. на 2 m, после 3. на 3 m. Четвртог дана дању се попне 2 m (3 + 2 = 5 m) и стиже на врх!'
  }
];
