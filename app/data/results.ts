import type { GeoQuestion, MovieQuestion, Question, Riddle } from './quiz'

export const RIDDLES: Riddle[] = [
  {
    id: 1,
    questionLines: ['Старик у ворот', 'Тепло уволок,', 'Сам не бежит', 'И стоять не велит.'],
    answer: 'мороз',
  },
  {
    id: 2,
    questionLines: ['Летит — молчит,', 'Лежит — молчит,', 'Когда зацветёт,', 'Тогда заревёт.'],
    answer: 'снег',
  },
  {
    id: 3,
    questionLines: [
      'Двенадцать братьев',
      'Лишь строем ходят,',
      'Друг друга они',
      'Никогда не обходят.',
    ],
    answer: 'месяцы',
  },
  {
    id: 4,
    questionLines: [
      'Растёт она вниз головою,',
      'Не летом растёт, а зимою.',
      'Но солнце её припечёт —',
      'Заплачет, да как упадёт!',
    ],
    answer: 'сосулька',
  },
  {
    id: 5,
    questionLines: [
      'Что за мастер на стекле',
      'Начертил узор тебе:',
      'Лес, поляны, реки, горы?',
      'Не его ль зовём мы хором?',
    ],
    answer: 'мороз',
  },
  {
    id: 6,
    questionLines: ['Всё лето стояли,', 'Зимы ожидали.', 'Дождались поры —', 'С ветерком с горы.'],
    answer: 'санки',
  },
  {
    id: 7,
    questionLines: [
      'Говорят зимой и летом',
      'Эта дева одним цветом.',
      'Это у её сестрицы',
      'Такой малый гардероб —',
      'Есть во что принарядиться',
      'Этой деве, пусть раз в год!',
    ],
    answer: 'ёлка',
  },
  {
    id: 8,
    questionLines: [
      'Белый — не платье,',
      'Синий — не море,',
      'Со снегом — братья,',
      'А с теплом — в ссоре.',
    ],
    answer: 'иней',
  },
  {
    id: 9,
    questionLines: [
      'С неба падают крупинки',
      'И танцуют на ветру —',
      'Это белые ***',
      'Собираются в пургу.',
    ],
    answer: 'снежинки',
  },
  {
    id: 10,
    questionLines: [
      'Родом он издалека,',
      'Хоть огонь, ни языка,',
      'Не хрусталь, зато искрится,',
      'Чудо сотворить грозится',
    ],
    answer: 'бенгальский',
  },
  {
    id: 11,
    questionLines: [
      '— Бьют, шумят, а все им рады,',
      'Не сзывают караул!',
      '— Это же в Москве …!',
      'Каждый год их боя ждут!',
    ],
    answer: 'куранты',
  },
  {
    id: 12,
    questionLines: [
      'Не письмо, но отправляют;',
      'Не медаль, но всем вручают;',
      'Не открытка, слов тут нет,',
      'Но заботой ты согрет.',
    ],
    answer: 'подарок',
  },
  {
    id: 13,
    questionLines: [
      'Что за сладость в Новый год',
      'Бережёт фигуру?',
      'Самым лучшим будет тот,',
      'Кто очистит шкуру.',
    ],
    answer: 'мандарин',
  },
  {
    id: 14,
    questionLines: [
      'Почему у нас всех с вами',
      'Будет белой полоса?',
      'Потому что у Самары',
      'На гербе стоит ****',
    ],
    answer: 'коза',
  },
  {
    id: 15,
    questionLines: [
      'Он у нас за иностранца,',
      'За границей русский он,',
      'Много всяких вариаций,',
      'Но украсит каждый стол.',
    ],
    answer: 'оливье',
  },
]

export const QUESTIONS_FIRST: Question[] = [
  {
    id: 1,
    question:
      'Этот русский поэт родился в 1895 году, тоже году Козы. Его называли «певцом русской души», самородком из Рязанской глубинки, а многие его стихи стали популярными песнями. Кто это?',
    answers: [
      { text: 'Сергей Есенин', isCorrect: true },
      { text: 'Александр Сергеевич Пушкин', isCorrect: false },
      { text: 'Александр Блок', isCorrect: false },
      { text: 'Владимир Маяковский', isCorrect: false },
    ],
  },
  {
    id: 2,
    question:
      'Среди знаменитостей, родившихся в год Козы (1967), есть актриса, получившая «Оскар» за роль в фильме «Эрин Брокович». Она известна своей широкой улыбкой, а один фильм с ней в главной роли стал одним из самых любимых фильмов всех женщин и культовым шедевром 90х. Назовите её.',
    answers: [
      { text: 'Анджелина Джоли', isCorrect: false },
      { text: 'Джулия Робертс', isCorrect: true },
      { text: 'Холли Берри', isCorrect: false },
      { text: 'Энн Хэтэуэй', isCorrect: false },
    ],
  },
  {
    id: 3,
    question:
      'Этот человек родился в 1955 году, в год Деревянной Козы. Он основал компанию, без которой сегодня трудно представить персональные компьютеры. Назовите его.',
    answers: [
      { text: 'Стив Джобс', isCorrect: false },
      { text: 'Павел Дуров', isCorrect: false },
      { text: 'Билл Гейтс', isCorrect: true },
      { text: 'Линус Торвальдс', isCorrect: false },
    ],
  },
  {
    id: 4,
    question:
      'Этот поэт, родившийся в 1799 году (год Козы), является, пожалуй, самым известным русским поэтом в мире. Назовите его.',
    answers: [
      { text: 'Александр Пушкин', isCorrect: true },
      { text: 'Иосиф Бродский', isCorrect: false },
      { text: 'Михаил Лермонтов', isCorrect: false },
      { text: 'Иван Крылов', isCorrect: false },
    ],
  },
]

export const QUESTIONS_SECOND: Question[] = [
  {
    id: 5,
    question:
      'В Шотландии Новый год называется Хогманай. Каким должен быть «первый гость», чтобы принести дому удачу, и какие традиционные ирландские дары он должен принести?',
    answers: [
      { text: 'Рыжим мужчиной, который приносит хлеб, вино или виски', isCorrect: false },
      { text: 'Темноволосым мужчиной, который приносит хлеб, уголь или виски', isCorrect: true },
      { text: 'Бородатым мужчиной, который приносит хлеб, уголь или дрова', isCorrect: false },
      {
        text: 'Темноволосым мужчиной, который приносит хлеб, сладости или виски',
        isCorrect: false,
      },
    ],
  },
  {
    id: 6,
    question:
      'В Китае на Новый год дети получают «хунбао». У нас “хунбао” на праздники получают в основном взрослые. Что это?',
    answers: [
      { text: 'Белые конверты с деньгами', isCorrect: false },
      { text: 'Полезные сладости', isCorrect: false },
      { text: 'Золотые украшения', isCorrect: false },
      { text: 'Красные конверты с деньгами', isCorrect: true },
    ],
  },
  {
    id: 7,
    question:
      'В Таиланде Новый год называется Сонгкран. Какой ритуал помогает тайцам очиститься от всего плохого перед началом нового года?',
    answers: [
      { text: 'Бросание риса из окна', isCorrect: false },
      { text: 'Обливание водой', isCorrect: true },
      { text: 'Сжигание бананов', isCorrect: false },
      { text: 'Выпить на брудершафт воды из кокоса', isCorrect: false },
    ],
  },
  {
    id: 8,
    question:
      'Что в Италии принято выбрасывать на Новый год в знак очищения от негатива, избавления от прошлого?',
    answers: [
      { text: 'Мебель и бытовые предметы', isCorrect: true },
      { text: 'Старую одежду', isCorrect: false },
      { text: 'Продукты', isCorrect: false },
      { text: 'Старую обувь', isCorrect: false },
    ],
  },
  {
    id: 9,
    question:
      'В какой стране на Новый год принято надевать красное бельё, чтобы привлечь любовь и успех?',
    answers: [
      { text: 'Франция', isCorrect: false },
      { text: 'Италия', isCorrect: true },
      { text: 'Великобритания', isCorrect: false },
      { text: 'Голландия', isCorrect: false },
    ],
  },
]

export const QUESTIONS_THIRD: Question[] = [
  {
    id: 10,
    question:
      'В Германии одним из символов Нового года считается фигурка свиньи. Что она символизирует?',
    answers: [
      { text: 'Богатство', isCorrect: true },
      { text: 'Полный холодильник', isCorrect: false },
      { text: 'Год Свиньи', isCorrect: false },
      { text: 'Защиту от злых духов', isCorrect: false },
    ],
  },
  {
    id: 11,
    question:
      'В Великобритании одним из новогодних символов считается фигурка русалки. Какую функцию ей приписывают?',
    answers: [
      { text: 'Приносить удачу в любви девушкам', isCorrect: false },
      { text: 'Защищать моряков от стихии', isCorrect: false },
      { text: 'Приносить богатый улов', isCorrect: false },
      { text: 'Приносить удачу и защищать от злых духов', isCorrect: true },
    ],
  },
  {
    id: 12,
    question:
      'Во Вьетнаме Новый год называется Тет. Цветок какого фрукта является особо важным символом этого праздника?',
    answers: [
      { text: 'Персик', isCorrect: true },
      { text: 'Яблоко', isCorrect: false },
      { text: 'Огурец', isCorrect: false },
      { text: 'Вишня', isCorrect: false },
    ],
  },
  {
    id: 13,
    question:
      'В Японии на Новый год вешают на священные деревья деревянные подковы «эма». Что на них пишут?',
    answers: [
      { text: 'Поздравления для близких', isCorrect: false },
      { text: 'Хорошие поступки, чтобы привлечь удачу', isCorrect: false },
      { text: 'Желания', isCorrect: true },
      { text: 'Плохие поступки, чтобы очиститься', isCorrect: false },
    ],
  },
  {
    id: 14,
    question:
      'Какой зимний персонаж в русской традиции изначально воспринимался как природная стихия, которую нужно было «умилостивить» кутьёй или блинами, чтобы он не заморозил посевы летом?',
    answers: [
      { text: 'Мороз', isCorrect: true },
      { text: 'Пурга', isCorrect: false },
      { text: 'Буран', isCorrect: false },
      { text: 'Метель', isCorrect: false },
    ],
  },
  {
    id: 15,
    question:
      'Из-за разницы чтения иероглифов в этой азиатской стране 2027 будет годом Овцы, а не Козы. Что это за страна?',
    answers: [
      { text: 'Япония', isCorrect: true },
      { text: 'Корея', isCorrect: false },
      { text: 'Таиланд', isCorrect: false },
      { text: 'Гонгконг', isCorrect: false },
    ],
  },
  {
    id: 16,
    question:
      'В канун Нового года, 31 декабря 1879 года, благодаря этому изобретателю “родились” новогодние гирлянды, ведь была продемонстрирована первая лампочка в Менло-Парке, штат Нью-Джерси. Кто был этот изобретатель?',
    answers: [
      { text: 'Джеймс Ватт', isCorrect: false },
      { text: 'Владимир Ильич Ленин', isCorrect: false },
      { text: 'Томас Эдисон', isCorrect: true },
      { text: 'Павел Николаевич Яблочков', isCorrect: false },
    ],
  },
  {
    id: 17,
    question:
      'Начиная с 1907 года, в новогоднюю ночь на Таймс-сквер в Нью-Йорке проводится знаменитая традиция «падения шара». Огромный светящийся шар спускается на землю с высоты небоскрёба по крепёжному шесту. Начала эту традицию редакция The New York Times как акцию для привлечения внимания. Однако журналисты вдохновились у представителей другой профессии, которые ежегодно “сбрасывают шар” для сверки часов по всему миру. Назовите эту профессию.',
    answers: [
      { text: 'Пилоты', isCorrect: false },
      { text: 'Моряки', isCorrect: true },
      { text: 'Футболисты', isCorrect: false },
      { text: 'Часовщики', isCorrect: false },
    ],
  },
]

const EMBED_BASE = 'https://www.360cities.net/embed_iframe'

export const GEO_QUESTIONS: GeoQuestion[] = [
  {
    id: 1,
    location: 'Прага, Чехия',
    embedUrl: `${EMBED_BASE}/christmas-in-prague-old-town-square`,
    answers: [
      { text: 'Великобритания', isCorrect: false },
      { text: 'Прага', isCorrect: true },
      { text: 'Таиланд', isCorrect: false },
      { text: 'Россия', isCorrect: false },
    ],
  },
  {
    id: 2,
    location: 'Клуж-Напока, Румыния',
    embedUrl: `${EMBED_BASE}/cluj-napoca-bulevardul-eroilor-winter-decorations-y2015w50`,
    answers: [
      { text: 'Испания', isCorrect: false },
      { text: 'Китай', isCorrect: false },
      { text: 'Сербия', isCorrect: false },
      { text: 'Румыния', isCorrect: true },
    ],
  },
  {
    id: 3,
    location: 'Рига, Латвия',
    embedUrl: `${EMBED_BASE}/christmas-tree-riga`,
    answers: [
      { text: 'Рига', isCorrect: true },
      { text: 'Великобритания', isCorrect: false },
      { text: 'Россия', isCorrect: false },
      { text: 'Казахстан', isCorrect: false },
    ],
  },
  {
    id: 4,
    location: 'Кобург, Германия',
    embedUrl: `${EMBED_BASE}/coburg-germany-christmas-market-2022-1`,
    answers: [
      { text: 'Франция', isCorrect: false },
      { text: 'Австралия', isCorrect: false },
      { text: 'Германия', isCorrect: true },
      { text: 'Швейцария', isCorrect: false },
    ],
  },
]

export const MOVIE_QUESTIONS: MovieQuestion[] = [
  {
    id: 1,
    image: 'гринч.jpg',
    answers: [
      { text: 'Один дома', isCorrect: false },
      { text: 'Гринч', isCorrect: true },
      { text: 'Чародеи', isCorrect: false },
      { text: 'Эльф', isCorrect: false },
    ],
  },
  {
    id: 2,
    image: 'елки.png',
    answers: [
      { text: 'Ирония судьбы 2', isCorrect: false },
      { text: 'Операция «С Новым годом»', isCorrect: false },
      { text: 'Тариф «Новогодний»', isCorrect: false },
      { text: 'Ёлки', isCorrect: true },
    ],
  },
  {
    id: 3,
    image: 'ирония_судьбы.png',
    answers: [
      { text: 'Зигзаг удачи', isCorrect: false },
      { text: 'Служебный роман', isCorrect: false },
      { text: 'Ирония судьбы, или С лёгким паром!', isCorrect: true },
      { text: 'Гроссмейстер', isCorrect: false },
    ],
  },
  {
    id: 4,
    image: 'карнавальная_ночь.png',
    answers: [
      { text: 'Карнавальная ночь', isCorrect: true },
      { text: 'Чародеи', isCorrect: false },
      { text: 'Три орешка для Золушки', isCorrect: false },
      { text: 'Новогодние приключения Маши и Вити', isCorrect: false },
    ],
  },
  {
    id: 5,
    image: 'морозко.png',
    answers: [
      { text: 'Руслан и Людмила', isCorrect: false },
      { text: 'Снежная королева', isCorrect: false },
      { text: 'Морозко', isCorrect: true },
      { text: 'Вечера на хуторе близ Диканьки', isCorrect: false },
    ],
  },
  {
    id: 6,
    image: 'один_дома.png',
    answers: [
      { text: 'Я и моя тень', isCorrect: false },
      { text: 'Гринч', isCorrect: false },
      { text: 'Эльф', isCorrect: false },
      { text: 'Один дома', isCorrect: true },
    ],
  },
  {
    id: 7,
    image: 'операция_с_новым_годом.png',
    answers: [
      { text: 'Операция «С Новым годом»', isCorrect: true },
      { text: 'Ёлки', isCorrect: false },
      { text: 'Ирония судьбы 2', isCorrect: false },
      { text: 'Глухарь', isCorrect: false },
    ],
  },
  {
    id: 8,
    image: 'отпуск_по_обмену.png',
    answers: [
      { text: 'Замерзшая в Майами', isCorrect: false },
      { text: 'Отпуск по обмену', isCorrect: true },
      { text: 'Рождественские каникулы', isCorrect: false },
      { text: 'Пережить Рождество', isCorrect: false },
    ],
  },
  {
    id: 9,
    image: 'чародеи.png',
    answers: [
      { text: 'Чародеи', isCorrect: true },
      { text: 'Карнавальная ночь', isCorrect: false },
      { text: 'Три орешка для Золушки', isCorrect: false },
      { text: 'Бриллиантовая рука', isCorrect: false },
    ],
  },
  {
    id: 10,
    image: 'эльф.png',
    answers: [
      { text: 'Эльф', isCorrect: true },
      { text: 'Один дома', isCorrect: false },
      { text: 'Чарли и шоколадная фабрика', isCorrect: false },
      { text: 'Кудряшка Сью', isCorrect: false },
    ],
  },
]
