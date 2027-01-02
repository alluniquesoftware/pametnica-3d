/**
 * МИСЛИША — 1. разред (комплетна збирка од 54 задатка на српској штампаној ћирилици)
 * Задаци 01–26: Такмичење „Мислиша“
 * Задаци 27–54: Додатни задаци по узору на Мислишу
 * Сваки задатак има своју помоћну слику (mislisa_01 .. mislisa_54) која се приказује на клик.
 */

export const MISLISA_1_TASKS = [
  {
    "id": "m1-01",
    "num": 1,
    "grade": "razred1",
    "points": 3,
    "source": "takmicenje",
    "question": "Колико ушију, а колико ногу имају три мачке и два лава?",
    "svgKey": "mislisa_01",
    "imageData": null,
    "options": [
      "6 ушију, 6 ногу",
      "6 ушију, 10 ногу",
      "10 ушију, 8 ногу",
      "10 ушију, 10 ногу",
      "10 ушију, 20 ногу"
    ],
    "correctIndex": 4,
    "explanation": "Укупно има 3 + 2 = 5 животиња. Свака има по 2 уха (10) и по 4 ноге (20)."
  },
  {
    "id": "m1-02",
    "num": 2,
    "grade": "razred1",
    "points": 3,
    "source": "takmicenje",
    "question": "Колико је 2 + 3 + 5 − 10?",
    "svgKey": "mislisa_02",
    "imageData": null,
    "options": [
      "3",
      "2",
      "1",
      "0",
      "немогуће је израчунати"
    ],
    "correctIndex": 3,
    "explanation": "Сабирамо редом: 2 + 3 = 5, затим 5 + 5 = 10, и на крају 10 − 10 = 0.",
    "imageUrl": "./assets/mislisa/m1-02.jpg"
  },
  {
    "id": "m1-03",
    "num": 3,
    "grade": "razred1",
    "points": 3,
    "source": "takmicenje",
    "question": "У парку је било 10 клупа. Дошли су мајстори и обојили 2 клупе црвеном бојом. Колико је остало клупа у парку?",
    "svgKey": "mislisa_03",
    "imageData": null,
    "options": [
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    "correctIndex": 2,
    "explanation": "Клупе су само офарбане у црвено, ниједна није однета из парка, па их је и даље 10.",
    "imageUrl": "./assets/mislisa/m1-03.jpg"
  },
  {
    "id": "m1-04",
    "num": 4,
    "grade": "razred1",
    "points": 3,
    "source": "takmicenje",
    "question": "Замислио сам један број. Када сам му додао још толико добио сам 6. Који сам број замислио?",
    "svgKey": "mislisa_04",
    "imageData": null,
    "options": [
      "0",
      "1",
      "2",
      "3",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "Број сабран сам са собом даје 6, а то је број 3 (3 + 3 = 6).",
    "imageUrl": "./assets/mislisa/m1-04.jpg"
  },
  {
    "id": "m1-05",
    "num": 5,
    "grade": "razred1",
    "points": 3,
    "source": "takmicenje",
    "question": "Један коњ и један мачак, колико је ту укупно ногу?",
    "svgKey": "mislisa_05",
    "imageData": null,
    "options": [
      "4",
      "5",
      "6",
      "7",
      "8"
    ],
    "correctIndex": 4,
    "explanation": "Коњ има 4 ноге и мачак има 4 ноге. Укупно: 4 + 4 = 8 ногу.",
    "imageUrl": "./assets/mislisa/m1-05.jpg"
  },
  {
    "id": "m1-06",
    "num": 6,
    "grade": "razred1",
    "points": 3,
    "source": "takmicenje",
    "question": "Колико је 5 − 3 + 2?",
    "svgKey": "mislisa_06",
    "imageData": null,
    "options": [
      "0",
      "2",
      "4",
      "6",
      "немогуће је израчунати"
    ],
    "correctIndex": 2,
    "explanation": "Рачунамо с лева на десно: 5 − 3 = 2, а затим 2 + 2 = 4.",
    "imageUrl": "./assets/mislisa/m1-06.jpg"
  },
  {
    "id": "m1-07",
    "num": 7,
    "grade": "razred1",
    "points": 4,
    "source": "takmicenje",
    "question": "Израчунај: 20 − 6 + 6 + 8 − 8.",
    "svgKey": "mislisa_07",
    "imageData": null,
    "options": [
      "20",
      "18",
      "16",
      "14",
      "12"
    ],
    "correctIndex": 0,
    "explanation": "Одузимање и додавање истог броја се поништава (−6 + 6 = 0 и +8 − 8 = 0), па остаје 20.",
    "imageUrl": "./assets/mislisa/m1-07.jpg"
  },
  {
    "id": "m1-08",
    "num": 8,
    "grade": "razred1",
    "points": 4,
    "source": "takmicenje",
    "question": "Зека Ушко срео је три своја другара. Колико је у том „друштву“ било укупно ушију?",
    "svgKey": "mislisa_08",
    "imageData": null,
    "options": [
      "2",
      "4",
      "6",
      "8",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "Поред зеке Ушка ту су још 3 зеке, што значи да их је укупно 4. Сваки зека има 2 уха: 8 ушију."
  },
  {
    "id": "m1-09",
    "num": 9,
    "grade": "razred1",
    "points": 4,
    "source": "takmicenje",
    "question": "Наташа је нацртала 10 јелкица. Већ је обојила 2 јелкице. Колико још јелкица треба да обоји?",
    "svgKey": "mislisa_09",
    "imageData": null,
    "options": [
      "10",
      "9",
      "8",
      "7",
      "6"
    ],
    "correctIndex": 2,
    "explanation": "Од укупно 10 нацртаних јелкица одузмемо 2 обојене: 10 − 2 = 8 јелкица остаје за бојење."
  },
  {
    "id": "m1-10",
    "num": 10,
    "grade": "razred1",
    "points": 3,
    "source": "takmicenje",
    "question": "Највећи број прве десетице је:",
    "svgKey": "mislisa_10",
    "imageData": null,
    "options": [
      "9",
      "10",
      "11",
      "20",
      "не знам"
    ],
    "correctIndex": 1,
    "explanation": "Прву десетицу чине природни бројеви од 1 до 10, па је њен највећи број 10."
  },
  {
    "id": "m1-11",
    "num": 11,
    "grade": "razred1",
    "points": 4,
    "source": "takmicenje",
    "question": "Замисли један једноцифрен број мањи од 9. Додај му 5, а затим том збиру додај 4. Од добијеног збира одузми број који си замислио. Који је твој резултат?",
    "svgKey": "mislisa_11",
    "imageData": null,
    "options": [
      "5",
      "4",
      "9",
      "10",
      "зависи од замишљеног броја"
    ],
    "correctIndex": 2,
    "explanation": "Замишљени број на крају одузмеш, па остаје само оно што си додао: 5 + 4 = 9."
  },
  {
    "id": "m1-12",
    "num": 12,
    "grade": "razred1",
    "points": 4,
    "source": "takmicenje",
    "question": "Пера је броју 9 додао два различита броја и добио збир 10. Које бројеве је Пера додао броју 9?",
    "svgKey": "mislisa_12",
    "imageData": null,
    "options": [
      "1 и 1",
      "0 и 1",
      "0 и 2",
      "1 и 2",
      "немогуће је"
    ],
    "correctIndex": 1,
    "explanation": "Од 9 до 10 фали 1. Једини начин да 1 добијемо као збир два различита броја јесте 0 + 1."
  },
  {
    "id": "m1-13",
    "num": 13,
    "grade": "razred1",
    "points": 5,
    "source": "takmicenje",
    "question": "На грани је седело 7 птица. Све осим три су одлетеле. Колико птица је одлетело са гране?",
    "svgKey": "mislisa_13",
    "imageData": null,
    "options": [
      "3",
      "4",
      "5",
      "7",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "Ако су 'све осим три' одлетеле, остале су 3 птице на грани. Одлетело је 7 − 3 = 4 птице."
  },
  {
    "id": "m1-14",
    "num": 14,
    "grade": "razred1",
    "points": 5,
    "source": "takmicenje",
    "question": "Напиши слово К десно од Ш, слово О лево од Л, а десно од К и слово А десно од Л. Која реч је настала?",
    "svgKey": "mislisa_14",
    "imageData": null,
    "options": [
      "КОШЛА",
      "ШОЛАК",
      "ЛАКОШ",
      "ШКОЛА",
      "КОЛАШ"
    ],
    "correctIndex": 3,
    "explanation": "Ређамо слова с лева на десно према упутству: Ш, К, О, Л, А → ШКОЛА."
  },
  {
    "id": "m1-15",
    "num": 15,
    "grade": "razred1",
    "points": 3,
    "source": "takmicenje",
    "question": "Колико има двоцифрених бројева мањих од 15?",
    "svgKey": "mislisa_15",
    "imageData": null,
    "options": [
      "4",
      "5",
      "6",
      "14",
      "15"
    ],
    "correctIndex": 1,
    "explanation": "Двоцифрени бројеви мањи од 15 су: 10, 11, 12, 13 и 14 (укупно 5)."
  },
  {
    "id": "m1-16",
    "num": 16,
    "grade": "razred1",
    "points": 3,
    "source": "takmicenje",
    "question": "Маја има 4 године, а њен брат Лука 7 година. За колико година је Лука старији од Маје?",
    "svgKey": "mislisa_16",
    "imageData": null,
    "options": [
      "2",
      "3",
      "4",
      "11",
      "зависи од године"
    ],
    "correctIndex": 1,
    "explanation": "Разлика у годинама је 7 − 4 = 3 године."
  },
  {
    "id": "m1-17",
    "num": 17,
    "grade": "razred1",
    "points": 3,
    "source": "takmicenje",
    "question": "У корпи се налазе 3 црвене и 4 зелене јабуке. Колико укупно крушака има у тој корпи?",
    "svgKey": "mislisa_17",
    "imageData": null,
    "options": [
      "7",
      "4",
      "3",
      "1",
      "0"
    ],
    "correctIndex": 4,
    "explanation": "Трик задатак: у корпи су само јабуке, нема ниједне крушке (0)."
  },
  {
    "id": "m1-18",
    "num": 18,
    "grade": "razred1",
    "points": 3,
    "source": "takmicenje",
    "question": "Која је цифра десетица у броју 19?",
    "svgKey": "mislisa_18",
    "imageData": null,
    "options": [
      "9",
      "10",
      "1",
      "19",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "Број 19 састоји се од 1 десетице и 9 јединица, па је цифра десетица 1."
  },
  {
    "id": "m1-19",
    "num": 19,
    "grade": "razred1",
    "points": 4,
    "source": "takmicenje",
    "question": "На столу су гореле 4 свеће. Две свеће су угашене. Колико је свећа остало на столу?",
    "svgKey": "mislisa_19",
    "imageData": null,
    "options": [
      "2",
      "4",
      "6",
      "0",
      "1"
    ],
    "correctIndex": 1,
    "explanation": "Две свеће су угашене, али су и даље остале на столу, тако да су укупно 4 свеће на столу."
  },
  {
    "id": "m1-20",
    "num": 20,
    "grade": "razred1",
    "points": 4,
    "source": "takmicenje",
    "question": "Милица је стала у ред за сладолед. Испред ње стоји 3 деце, а иза ње 4 детета. Колико укупно деце стоји у реду?",
    "svgKey": "mislisa_20",
    "imageData": null,
    "options": [
      "7",
      "8",
      "9",
      "6",
      "5"
    ],
    "correctIndex": 1,
    "explanation": "3 деце испред + Милица (1) + 4 детета иза = 8 деце."
  },
  {
    "id": "m1-21",
    "num": 21,
    "grade": "razred1",
    "points": 4,
    "source": "takmicenje",
    "question": "Који број треба уписати уместо звездице да би једнакост била тачна: 12 − * = 5?",
    "svgKey": "mislisa_21",
    "imageData": null,
    "options": [
      "5",
      "6",
      "7",
      "8",
      "17"
    ],
    "correctIndex": 2,
    "explanation": "Од 12 треба одузети 7 да бисмо добили 5 (12 − 7 = 5)."
  },
  {
    "id": "m1-22",
    "num": 22,
    "grade": "razred1",
    "points": 4,
    "source": "takmicenje",
    "question": "Два дечака играла су шах 2 сата. Колико сати је играо сваки дечак?",
    "svgKey": "mislisa_22",
    "imageData": null,
    "options": [
      "1 сат",
      "2 сата",
      "4 сата",
      "3 сата",
      "0 сати"
    ],
    "correctIndex": 1,
    "explanation": "Пошто су играли један против другог у исто време, сваки од њих је играо по 2 сата."
  },
  {
    "id": "m1-23",
    "num": 23,
    "grade": "razred1",
    "points": 4,
    "source": "takmicenje",
    "question": "Колико укупно ногу имају две кокошке и једно прасе?",
    "svgKey": "mislisa_23",
    "imageData": null,
    "options": [
      "6",
      "8",
      "10",
      "12",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "Две кокошке имају 2 + 2 = 4 ноге, а једно прасе има 4 ноге. Укупно: 8 ногу."
  },
  {
    "id": "m1-24",
    "num": 24,
    "grade": "razred1",
    "points": 5,
    "source": "takmicenje",
    "question": "Марко има 10 кликера, а Стефан 4 кликера. Колико кликера Марко треба да да Стефану да би обојица имала једнак број кликера?",
    "svgKey": "mislisa_24",
    "imageData": null,
    "options": [
      "6",
      "4",
      "3",
      "2",
      "5"
    ],
    "correctIndex": 2,
    "explanation": "Марко даје 3 кликера Стефану па обојица имају по 7."
  },
  {
    "id": "m1-25",
    "num": 25,
    "grade": "razred1",
    "points": 5,
    "source": "takmicenje",
    "question": "Испред куће је паркирано 5 бицикала. Колико укупно точкова имају ти бицикли?",
    "svgKey": "mislisa_25",
    "imageData": null,
    "options": [
      "5",
      "8",
      "10",
      "12",
      "15"
    ],
    "correctIndex": 2,
    "explanation": "Сваки бицикл има 2 точка. Пет бицикала има 10 точкова."
  },
  {
    "id": "m1-26",
    "num": 26,
    "grade": "razred1",
    "points": 5,
    "source": "takmicenje",
    "question": "Сестра има 3 године више од брата. Колико ће година више имати сестра од брата за 5 година?",
    "svgKey": "mislisa_26",
    "imageData": null,
    "options": [
      "8",
      "5",
      "3",
      "2",
      "15"
    ],
    "correctIndex": 2,
    "explanation": "Разлика у годинама између две особе остаје увек иста — и даље 3 године."
  },
  {
    "id": "m1-27",
    "num": 27,
    "grade": "razred1",
    "points": 3,
    "source": "vezba",
    "question": "Колико ушију и колико репова имају четири куце и једна маца?",
    "svgKey": "mislisa_27",
    "imageData": null,
    "options": [
      "8 ушију, 5 репова",
      "10 ушију, 5 репова",
      "10 ушију, 4 репа",
      "8 ушију, 4 репа",
      "5 ушију, 10 репова"
    ],
    "correctIndex": 1,
    "explanation": "Укупно има 5 животиња. Свака има 2 уха (10) и 1 реп (5)."
  },
  {
    "id": "m1-28",
    "num": 28,
    "grade": "razred1",
    "points": 3,
    "source": "vezba",
    "question": "Израчунај: 4 + 6 − 10 + 7.",
    "svgKey": "mislisa_28",
    "imageData": null,
    "options": [
      "0",
      "3",
      "7",
      "10",
      "17"
    ],
    "correctIndex": 2,
    "explanation": "4 + 6 = 10, затим 10 − 10 = 0, и на крају 0 + 7 = 7."
  },
  {
    "id": "m1-29",
    "num": 29,
    "grade": "razred1",
    "points": 3,
    "source": "vezba",
    "question": "На грани је висило 9 шљива. Дунуо је ветар и 3 шљиве су пожутеле, али ниједна није пала. Колико је шљива остало на грани?",
    "svgKey": "mislisa_29",
    "imageData": null,
    "options": [
      "6",
      "3",
      "9",
      "12",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "Шљиве су само промениле боју, ниједна није пала са гране, па их је и даље 9."
  },
  {
    "id": "m1-30",
    "num": 30,
    "grade": "razred1",
    "points": 3,
    "source": "vezba",
    "question": "Замислио сам број. Када сам од њега одузео 4, добио сам 4. Који број сам замислио?",
    "svgKey": "mislisa_30",
    "imageData": null,
    "options": [
      "0",
      "4",
      "6",
      "8",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "Број од ког кад одузмемо 4 добијемо 4 јесте 4 + 4 = 8."
  },
  {
    "id": "m1-31",
    "num": 31,
    "grade": "razred1",
    "points": 3,
    "source": "vezba",
    "question": "Колико укупно крила имају три врапца и два лептира?",
    "svgKey": "mislisa_31",
    "imageData": null,
    "options": [
      "5",
      "8",
      "10",
      "12",
      "6"
    ],
    "correctIndex": 2,
    "explanation": "Посматрамо 5 крилатих бића са по 2 крила = 10 крила."
  },
  {
    "id": "m1-32",
    "num": 32,
    "grade": "razred1",
    "points": 3,
    "source": "vezba",
    "question": "Најмањи двоцифрени број је:",
    "svgKey": "mislisa_32",
    "imageData": null,
    "options": [
      "1",
      "9",
      "10",
      "11",
      "20"
    ],
    "correctIndex": 2,
    "explanation": "Бројеви од 1 до 9 су једноцифрени, а први и најмањи двоцифрени број је 10."
  },
  {
    "id": "m1-33",
    "num": 33,
    "grade": "razred1",
    "points": 3,
    "source": "vezba",
    "question": "Ема је нацртала 12 цветића. Обојила је 5 цветића у жуто. Колико цветића још није обојено?",
    "svgKey": "mislisa_33",
    "imageData": null,
    "options": [
      "5",
      "6",
      "7",
      "8",
      "17"
    ],
    "correctIndex": 2,
    "explanation": "Од 12 цветића одузмемо 5 обојених: 12 − 5 = 7 необојених цветића."
  },
  {
    "id": "m1-34",
    "num": 34,
    "grade": "razred1",
    "points": 3,
    "source": "vezba",
    "question": "Израчунај брзо: 15 − 9 + 9 − 5.",
    "svgKey": "mislisa_34",
    "imageData": null,
    "options": [
      "15",
      "10",
      "9",
      "5",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "Бројеви −9 и +9 се поништавају, па остаје 15 − 5 = 10."
  },
  {
    "id": "m1-35",
    "num": 35,
    "grade": "razred1",
    "points": 3,
    "source": "vezba",
    "question": "У кутији су биле 3 плаве, 4 жуте и 2 црвене коцке. Колико је укупно лоптица било у тој кутији?",
    "svgKey": "mislisa_35",
    "imageData": null,
    "options": [
      "9",
      "7",
      "5",
      "2",
      "0"
    ],
    "correctIndex": 4,
    "explanation": "Трик задатак: у кутији су биле само коцке, а ниједна лоптица (0)."
  },
  {
    "id": "m1-36",
    "num": 36,
    "grade": "razred1",
    "points": 3,
    "source": "vezba",
    "question": "Која је цифра јединица у броју 20?",
    "svgKey": "mislisa_36",
    "imageData": null,
    "options": [
      "2",
      "20",
      "0",
      "1",
      "10"
    ],
    "correctIndex": 2,
    "explanation": "Број 20 има 2 десетице и 0 јединица."
  },
  {
    "id": "m1-37",
    "num": 37,
    "grade": "razred1",
    "points": 4,
    "source": "vezba",
    "question": "Меда Брундо је позвао 4 другара на медењаке. Колико је укупно шапа било за столом ако сваки меда има 4 шапе?",
    "svgKey": "mislisa_37",
    "imageData": null,
    "options": [
      "16",
      "20",
      "12",
      "8",
      "5"
    ],
    "correctIndex": 1,
    "explanation": "Брундо + 4 другара = 5 медведа × 4 шапе = 20 шапа."
  },
  {
    "id": "m1-38",
    "num": 38,
    "grade": "razred1",
    "points": 4,
    "source": "vezba",
    "question": "У возу се вози 8 путника. На првој станици су изашла 3 путника, а ушла 3 нова путника. Колико путника сада има у возу?",
    "svgKey": "mislisa_38",
    "imageData": null,
    "options": [
      "5",
      "11",
      "8",
      "6",
      "14"
    ],
    "correctIndex": 2,
    "explanation": "Изашло је исто онолико путника колико је и ушло (3), па је број путника остао 8."
  },
  {
    "id": "m1-39",
    "num": 39,
    "grade": "razred1",
    "points": 4,
    "source": "vezba",
    "question": "Јана је стала у ред у библиотеци. Испред ње су 4 особе, а иза ње 2 особе. Колико је укупно људи у том реду?",
    "svgKey": "mislisa_39",
    "imageData": null,
    "options": [
      "6",
      "7",
      "8",
      "5",
      "9"
    ],
    "correctIndex": 1,
    "explanation": "4 особе испред + Јана (1) + 2 особе иза = 7 људи у реду."
  },
  {
    "id": "m1-40",
    "num": 40,
    "grade": "razred1",
    "points": 4,
    "source": "vezba",
    "question": "На тањиру је било 10 јагода. Све осим две је појео Петар. Колико је јагода појео Петар?",
    "svgKey": "mislisa_40",
    "imageData": null,
    "options": [
      "2",
      "10",
      "8",
      "12",
      "6"
    ],
    "correctIndex": 2,
    "explanation": "Ако су остале 2 јагоде, Петар је појео 10 − 2 = 8 јагода."
  },
  {
    "id": "m1-41",
    "num": 41,
    "grade": "razred1",
    "points": 4,
    "source": "vezba",
    "question": "Који број треба уписати уместо срца да би важило: 6 + ♥ = 14?",
    "svgKey": "mislisa_41",
    "imageData": null,
    "options": [
      "6",
      "7",
      "8",
      "9",
      "20"
    ],
    "correctIndex": 2,
    "explanation": "Броју 6 треба додати 8 да бисмо добили 14 (6 + 8 = 14)."
  },
  {
    "id": "m1-42",
    "num": 42,
    "grade": "razred1",
    "points": 4,
    "source": "vezba",
    "question": "Замисли један број. Додај му 3, па одузми 3. Добио си број 9. Који број си замислио?",
    "svgKey": "mislisa_42",
    "imageData": null,
    "options": [
      "3",
      "6",
      "9",
      "12",
      "15"
    ],
    "correctIndex": 2,
    "explanation": "Када неком броју додаш 3 па одузмеш 3, враћаш се на исти број — 9."
  },
  {
    "id": "m1-43",
    "num": 43,
    "grade": "razred1",
    "points": 4,
    "source": "vezba",
    "question": "Колико укупно точкова имају три трицикла и један бицикл?",
    "svgKey": "mislisa_43",
    "imageData": null,
    "options": [
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    "correctIndex": 3,
    "explanation": "Три трицикла имају 9 точкова, а бицикл има 2 точка. Укупно: 9 + 2 = 11 точкова."
  },
  {
    "id": "m1-44",
    "num": 44,
    "grade": "razred1",
    "points": 4,
    "source": "vezba",
    "question": "Сара је броју 7 додала два различита броја и добила збир 8. Која два броја је додала Сара?",
    "svgKey": "mislisa_44",
    "imageData": null,
    "options": [
      "1 и 1",
      "0 и 1",
      "0 и 2",
      "1 и 2",
      "немогуће је"
    ],
    "correctIndex": 1,
    "explanation": "Од 7 до 8 фали 1. Једина два различита броја чији је збир 1 су 0 и 1."
  },
  {
    "id": "m1-45",
    "num": 45,
    "grade": "razred1",
    "points": 4,
    "source": "vezba",
    "question": "У акваријуму плива 5 златних рибица и 4 плаве рибице. Колико укупно ногу имају све рибице у акваријуму?",
    "svgKey": "mislisa_45",
    "imageData": null,
    "options": [
      "9",
      "18",
      "10",
      "8",
      "0"
    ],
    "correctIndex": 4,
    "explanation": "Трик задатак: рибице немају ноге, па је укупан број ногу 0."
  },
  {
    "id": "m1-46",
    "num": 46,
    "grade": "razred1",
    "points": 4,
    "source": "vezba",
    "question": "Данас је среда. Који дан у недељи ће бити за 3 дана?",
    "svgKey": "mislisa_46",
    "imageData": null,
    "options": [
      "четвртак",
      "петак",
      "субота",
      "недеља",
      "понедељак"
    ],
    "correctIndex": 2,
    "explanation": "Бројимо 3 дана унапред од среде: четвртак (1), петак (2), субота (3)."
  },
  {
    "id": "m1-47",
    "num": 47,
    "grade": "razred1",
    "points": 5,
    "source": "vezba",
    "question": "Напиши слово Т лево од О, слово Р десно од О, слово А десно од Р и слово Л лево од Т. Која реч је настала?",
    "svgKey": "mislisa_47",
    "imageData": null,
    "options": [
      "ТОРАЛ",
      "ЛТОРА",
      "ЛОПТА",
      "АЛТРО",
      "ТРАЛО"
    ],
    "correctIndex": 1,
    "explanation": "Крећемо од О: лево је Т, десно је Р, десно од Р је А, и лево од Т је Л → ЛТОРА."
  },
  {
    "id": "m1-48",
    "num": 48,
    "grade": "razred1",
    "points": 5,
    "source": "vezba",
    "question": "Нина има 12 сличица, а Тара 6 сличица. Колико сличица Нина треба да поклони Тари да би обе имале исти број сличица?",
    "svgKey": "mislisa_48",
    "imageData": null,
    "options": [
      "6",
      "4",
      "3",
      "2",
      "5"
    ],
    "correctIndex": 2,
    "explanation": "Укупно имају 18 сличица, па свака треба да има по 9. Нина даје 12 − 9 = 3 сличице Тари."
  },
  {
    "id": "m1-49",
    "num": 49,
    "grade": "razred1",
    "points": 5,
    "source": "vezba",
    "question": "Један пуж се пење уз дрво високо 5 метара. Дању се попне 3 метра, а ноћу склизне 2 метра надоле. За колико дана ће пуж стићи до врха дрвета?",
    "svgKey": "mislisa_49",
    "imageData": null,
    "options": [
      "5 дана",
      "4 дана",
      "3 дана",
      "2 дана",
      "6 дана"
    ],
    "correctIndex": 2,
    "explanation": "1. дан: 3м горе, 2м доле = 1м. 2. дан: 4м горе, 2м доле = 2м. 3. дан: са 2м се попне још 3м и стиже на врх (5м)!"
  },
  {
    "id": "m1-50",
    "num": 50,
    "grade": "razred1",
    "points": 5,
    "source": "vezba",
    "question": "У једној породици тата и мама имају 3 сина, а сваки син има по једну сестру. Колико укупно деце има у тој породици?",
    "svgKey": "mislisa_50",
    "imageData": null,
    "options": [
      "6",
      "4",
      "3",
      "5",
      "7"
    ],
    "correctIndex": 1,
    "explanation": "Сва три сина имају исту једну сестру! Дакле, у породици има 3 сина и 1 ћерка = 4 детета."
  },
  {
    "id": "m1-51",
    "num": 51,
    "grade": "razred1",
    "points": 5,
    "source": "vezba",
    "question": "Бака је испекла 15 кифлица. Унуци су појели више од 12, а мање од 15 кифлица. Колико је кифлица остало на тањиру ако је поједен непаран број кифлица?",
    "svgKey": "mislisa_51",
    "imageData": null,
    "options": [
      "3",
      "2",
      "1",
      "0",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "Између 12 и 15 непаран број је 13, па су унуци појели 13 кифлица, а остале су 2 кифлице."
  },
  {
    "id": "m1-52",
    "num": 52,
    "grade": "razred1",
    "points": 5,
    "source": "vezba",
    "question": "Колико пута се цифра 1 појављује када напишемо све бројеве од 1 до 12?",
    "svgKey": "mislisa_52",
    "imageData": null,
    "options": [
      "2 пута",
      "3 пута",
      "4 пута",
      "5 пута",
      "6 пута"
    ],
    "correctIndex": 3,
    "explanation": "Цифра 1 се јавља у бројевима: 1, 10, 11 (два пута) и 12. Укупно 5 пута."
  },
  {
    "id": "m1-53",
    "num": 53,
    "grade": "razred1",
    "points": 5,
    "source": "vezba",
    "question": "На жици је седело 10 ласта. Долетела је још једна ласта, а затим је 6 ласта одлетело. Колико је ласта остало на жици?",
    "svgKey": "mislisa_53",
    "imageData": null,
    "options": [
      "4",
      "5",
      "6",
      "3",
      "11"
    ],
    "correctIndex": 1,
    "explanation": "Било је 10, долетела 1 (11), затим одлетело 6 (11 − 6 = 5 ласта)."
  },
  {
    "id": "m1-54",
    "num": 54,
    "grade": "razred1",
    "points": 5,
    "source": "vezba",
    "question": "Вук је тежи од лисице, а зец је лакши од лисице. Ко је најлакши од њих троје?",
    "svgKey": "mislisa_54",
    "imageData": null,
    "options": [
      "вук",
      "лисица",
      "зец",
      "сви су једнако тешки",
      "не може се одредити"
    ],
    "correctIndex": 2,
    "explanation": "Од најтежег ка најлакшем иду: вук → лисица → зец. Дакле, зец је најлакши."
  }
];
