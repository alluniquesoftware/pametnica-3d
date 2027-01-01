/**
 * Подразумевани подаци апликације (искључиво српска штампана ћирилица)
 * Свака реч има тачно онолико ћириличних слова колико захтева њен ниво.
 */

import { EXTRA_WORDS, EXTRA_SENTENCES, EXTRA_MISLISA } from './extraTasks.js';

export const SERBIAN_CYRILLIC_ALPHABET = [
  'А', 'Б', 'В', 'Г', 'Д', 'Ђ', 'Е', 'Ж', 'З', 'И',
  'Ј', 'К', 'Л', 'Љ', 'М', 'Н', 'Њ', 'О', 'П', 'Р',
  'С', 'Т', 'Ћ', 'У', 'Ф', 'Х', 'Ц', 'Ч', 'Џ', 'Ш'
];

// Примери речи за свако слово српске ћирилице (помоћ детету након пар промашаја)
export const CYRILLIC_LETTER_HINTS = {
  'А': 'АВИОН', 'Б': 'БАЛОН', 'В': 'ВОЗ', 'Г': 'ГРОЖЂЕ', 'Д': 'ДРВО',
  'Ђ': 'ЂАК', 'Е': 'ЕКРАН', 'Ж': 'ЖАБА', 'З': 'ЗВЕЗДА', 'И': 'ИГРАЧКА',
  'Ј': 'ЈАБУКА', 'К': 'КЊИГА', 'Л': 'ЛОПТА', 'Љ': 'ЉУЉАШКА', 'М': 'МАМА',
  'Н': 'НОС', 'Њ': 'ЊУШКА', 'О': 'ОБЛАК', 'П': 'ПЧЕЛА', 'Р': 'РИБА',
  'С': 'СУНЦЕ', 'Т': 'ТОРТА', 'Ћ': 'ЋУП', 'У': 'УВО', 'Ф': 'ФЛАША',
  'Х': 'ХЛЕБ', 'Ц': 'ЦВЕТ', 'Ч': 'ЧАМАЦ', 'Џ': 'ЏЕМ', 'Ш': 'ШУМА'
};

export const MISLISA_GRADES = [
  { id: 'predskolsko', label: 'Предшколско' },
  { id: 'razred1', label: '1. разред' },
  { id: 'razred2', label: '2. разред' },
  { id: 'razred3', label: '3. разред' }
];

export const MISLISA_LETTERS = ['А', 'Б', 'В', 'Г', 'Д'];

export function createDefaultData() {
  return {
    version: 1,
    seedVersion: 2,
    settings: {
      adminPin: '1234',
      soundEnabled: true,
      speechMode: 'auto',
      speechVoiceUri: ''
    },
    customLetterAudio: {},
    progress: {
      score: 0,
      stars: 0,
      wordUnlockedLevel: 1,
      wordSolvedIds: [],
      sentenceUnlockedLevel: 1,
      sentenceSolvedIds: [],
      mathUnlockedLevel: 1,
      mathSolvedCountByLevel: { 1: 0, 2: 0, 3: 0 },
      mislisaSolvedIds: [],
      mazeSolvedIds: [],
      memorySolvedLevels: [],
      memoryBestMoves: {},
      funQuizSolvedIds: []
    },
    words: [
      // === Ниво 1: 3 слова ===
      { id: 'w1-1', level: 1, word: 'ПАС', svgKey: 'dog', icon: '🐶', imageData: null },
      { id: 'w1-2', level: 1, word: 'САТ', svgKey: 'clock', icon: '⏰', imageData: null },
      { id: 'w1-3', level: 1, word: 'ЛУК', svgKey: 'onion', icon: '🧅', imageData: null },
      { id: 'w1-4', level: 1, word: 'ОКО', svgKey: 'eye', icon: '👁️', imageData: null },
      { id: 'w1-5', level: 1, word: 'НОС', svgKey: 'nose', icon: '👃', imageData: null },
      { id: 'w1-6', level: 1, word: 'МЕД', svgKey: 'honey', icon: '🍯', imageData: null },
      { id: 'w1-7', level: 1, word: 'МИШ', svgKey: 'mouse', icon: '🐭', imageData: null },
      { id: 'w1-8', level: 1, word: 'ЗЕЦ', svgKey: 'rabbit', icon: '🐰', imageData: null },

      // === Ниво 2: 4 слова ===
      { id: 'w2-1', level: 2, word: 'МАМА', svgKey: 'mama', icon: '👩', imageData: null },
      { id: 'w2-2', level: 2, word: 'ТАТА', svgKey: 'tata', icon: '👨', imageData: null },
      { id: 'w2-3', level: 2, word: 'КУЋА', svgKey: 'house', icon: '🏠', imageData: null },
      { id: 'w2-4', level: 2, word: 'ВОДА', svgKey: 'water', icon: '💧', imageData: null },
      { id: 'w2-5', level: 2, word: 'АУТО', svgKey: 'car', icon: '🚗', imageData: null },
      { id: 'w2-6', level: 2, word: 'СЛОН', svgKey: 'elephant', icon: '🐘', imageData: null },
      { id: 'w2-7', level: 2, word: 'РИБА', svgKey: 'fish', icon: '🐟', imageData: null },
      { id: 'w2-8', level: 2, word: 'СНЕГ', svgKey: 'snow', icon: '❄️', imageData: null },

      // === Ниво 3: 5 слова ===
      { id: 'w3-1', level: 3, word: 'МАЧКА', svgKey: 'cat', icon: '🐱', imageData: null },
      { id: 'w3-2', level: 3, word: 'ЛОПТА', svgKey: 'ball', icon: '⚽', imageData: null },
      { id: 'w3-3', level: 3, word: 'ПТИЦА', svgKey: 'bird', icon: '🐦', imageData: null },
      { id: 'w3-4', level: 3, word: 'СУНЦЕ', svgKey: 'sun', icon: '☀️', imageData: null },
      { id: 'w3-5', level: 3, word: 'ШКОЛА', svgKey: 'school', icon: '🏫', imageData: null },
      { id: 'w3-6', level: 3, word: 'ЦВЕЋЕ', svgKey: 'flowers', icon: '🌸', imageData: null },
      { id: 'w3-7', level: 3, word: 'КЊИГА', svgKey: 'book', icon: '📚', imageData: null },
      { id: 'w3-8', level: 3, word: 'БАЛОН', svgKey: 'balloon', icon: '🎈', imageData: null },

      // === Ниво 4: 6 слова ===
      { id: 'w4-1', level: 4, word: 'ЈАБУКА', svgKey: 'apple', icon: '🍎', imageData: null },
      { id: 'w4-2', level: 4, word: 'КОЊИЋИ', svgKey: 'horses', icon: '🐴', imageData: null },
      { id: 'w4-3', level: 4, word: 'ЗВЕЗДА', svgKey: 'star', icon: '⭐', imageData: null },
      { id: 'w4-4', level: 4, word: 'РАКЕТА', svgKey: 'rocket', icon: '🚀', imageData: null },
      { id: 'w4-5', level: 4, word: 'ЛЕПТИР', svgKey: 'butterfly', icon: '🦋', imageData: null },
      { id: 'w4-6', level: 4, word: 'МЕДВЕД', svgKey: 'bear', icon: '🐻', imageData: null },
      { id: 'w4-7', level: 4, word: 'ЖИРАФА', svgKey: 'giraffe', icon: '🦒', imageData: null },
      { id: 'w4-8', level: 4, word: 'КРУШКА', svgKey: 'pear', icon: '🍐', imageData: null },
      ...EXTRA_WORDS
    ],
    sentences: [
      // === Ниво 1: 3 речи ===
      {
        id: 's1-1',
        level: 1,
        sentence: 'МАЧКА ПИЈЕ ВОДУ.',
        distractors: ['АУТО', 'КЊИГА'],
        svgKey: 'scene_cat_water',
        icon: '🐱',
        imageData: null
      },
      {
        id: 's1-2',
        level: 1,
        sentence: 'ПАС ЈУРИ ЛОПТУ.',
        distractors: ['СУНЦЕ', 'СНЕГ'],
        svgKey: 'scene_dog_ball',
        icon: '🐶',
        imageData: null
      },
      {
        id: 's1-3',
        level: 1,
        sentence: 'СУНЦЕ ЛЕПО СИЈА.',
        distractors: ['РИБА', 'СТО'],
        svgKey: 'sun',
        icon: '☀️',
        imageData: null
      },
      {
        id: 's1-4',
        level: 1,
        sentence: 'ПТИЦА ПЕВА ПЕСМУ.',
        distractors: ['МЕД', 'КУЋА'],
        svgKey: 'scene_bird_sing',
        icon: '🐦',
        imageData: null
      },

      // === Ниво 2: 4 речи ===
      {
        id: 's2-1',
        level: 2,
        sentence: 'ТАТА ВОЗИ ПЛАВИ АУТО.',
        distractors: ['МАЧКА', 'ЦВЕТ', 'БАЛОН'],
        svgKey: 'scene_dad_car',
        icon: '🚗',
        imageData: null
      },
      {
        id: 's2-2',
        level: 2,
        sentence: 'МАМА ПЕЧЕ УКУСАН КОЛАЧ.',
        distractors: ['РАКЕТА', 'СЛОН'],
        svgKey: 'scene_mom_cake',
        icon: '🎂',
        imageData: null
      },
      {
        id: 's2-3',
        level: 2,
        sentence: 'МАЛИ ЗЕЦ ЈЕДЕ ШАРГАРЕПУ.',
        distractors: ['АВИОН', 'КЛУПА', 'САТ'],
        svgKey: 'scene_rabbit_carrot',
        icon: '🐰',
        imageData: null
      },
      {
        id: 's2-4',
        level: 2,
        sentence: 'ЦРВЕНА ЈАБУКА РАСТЕ ВИСОКО.',
        distractors: ['РИБА', 'МОРЕ'],
        svgKey: 'scene_apple_tree',
        icon: '🍎',
        imageData: null
      },

      // === Ниво 3: 5+ речи ===
      {
        id: 's3-1',
        level: 3,
        sentence: 'МАЛА ПТИЦА ЛЕТИ ИЗНАД ЗЕЛЕНОГ ДРВЕТА.',
        distractors: ['АУТО', 'КРЕВЕТ', 'СИР'],
        svgKey: 'scene_bird_tree',
        icon: '🌳',
        imageData: null
      },
      {
        id: 's3-2',
        level: 3,
        sentence: 'ВЕСЕЛА ДЕЦА ИДУ У ШКОЛУ СВАКОГ ЈУТРА.',
        distractors: ['КИТ', 'СНЕГ', 'ЛОПТА'],
        svgKey: 'scene_kids_school',
        icon: '🏫',
        imageData: null
      },
      {
        id: 's3-3',
        level: 3,
        sentence: 'ШАРЕНИ ЛЕПТИР СЛЕЋЕ НА ЦРВЕНИ ЦВЕТ.',
        distractors: ['РАКЕТА', 'КАМИОН', 'ЛУК'],
        svgKey: 'scene_butterfly_flower',
        icon: '🦋',
        imageData: null
      },
      {
        id: 's3-4',
        level: 3,
        sentence: 'ДОБРИ МЕДА СКУПЉА СЛАТКИ МЕД У ШУМИ.',
        distractors: ['САТ', 'ОЛОВКА'],
        svgKey: 'scene_bear_honey',
        icon: '🐻',
        imageData: null
      },
      ...EXTRA_SENTENCES
    ],
    mislisa: [
      {
        id: 'm-1',
        grade: 'predskolsko',
        question: 'Погледај слику две корпе са јабукама. Колико укупно ЦРВЕНИХ јабука има у обе корпе заједно?',
        svgKey: 'mislisa_apples',
        imageData: null,
        options: ['2', '3', '4', '5', '7'],
        correctIndex: 2,
        explanation: 'У првој корпи има 3 црвене јабуке, а у другој корпи 1 црвена јабука. Заједно имају 3 + 1 = 4 црвене јабуке!'
      },
      {
        id: 'm-2',
        grade: 'razred1',
        question: 'Погледај низ облика на слици. Који облик треба да стоји на месту знака питања (?) да би се правило наставило?',
        svgKey: 'mislisa_pattern',
        imageData: null,
        options: ['Црвени круг', 'Плави квадрат', 'Зелени троугао', 'Жута звезда', 'Црвени квадрат'],
        correctIndex: 2,
        explanation: 'Низ се понавља у групама од по три облика: црвени круг, плави квадрат, зелени троугао. После црвеног круга и плавог квадрата долази зелени троугао!'
      },
      {
        id: 'm-3',
        grade: 'razred2',
        question: 'Марко је сложио кулу од коцкица као на слици. Колико је укупно коцкица употребио за целу кулу?',
        svgKey: 'mislisa_cubes',
        imageData: null,
        options: ['6', '7', '8', '9', '10'],
        correctIndex: 2,
        explanation: 'У доњем реду има 4 плаве коцкице, у средњем реду 3 зелене коцкице, а на врху 1 црвена коцкица. Укупно: 4 + 3 + 1 = 8 коцкица.'
      },
      {
        id: 'm-4',
        grade: 'razred3',
        question: 'Вага на слици је у равнотежи. На десном тасу су три куглице и свака има тежину 3. На левом тасу је жута кутија (?) и једна куглица тежине 2. Колика је тежина жуте кутије?',
        svgKey: 'mislisa_scale',
        imageData: null,
        options: ['5', '6', '7', '8', '9'],
        correctIndex: 2,
        explanation: 'На десном тасу је укупно 3 + 3 + 3 = 9. Пошто је вага у равнотежи, и на левом тасу мора бити 9. Када од 9 одузмемо 2, добијамо 9 − 2 = 7!'
      },
      {
        id: 'm-5',
        grade: 'razred2',
        question: 'Мила има 5 оловака, а њен брат Петар има 3 оловке више од ње. Колико оловака имају Мила и Петар заједно?',
        svgKey: null,
        imageData: null,
        options: ['8', '11', '12', '13', '15'],
        correctIndex: 3,
        explanation: 'Петар има 5 + 3 = 8 оловака. Када саберемо Милине и Петрове оловке: 5 + 8 = 13 оловака заједно.'
      },
      ...EXTRA_MISLISA
    ]
  };
}
