// Everything the shell in site/ needs to know about this course. The map is in map.js and map.css.
export const COURSE = {
  folder: 'multivariable', // name of the repository, the last part of the address
  id: 'multivariable',     // prefix of the keys in the browser storage: courses on one domain share it
  mode: 'surfaces', // the mode of the calculator in which the scenes of the lessons live, see calculator/subjects/
  icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><g fill='none' stroke='%230369a1' stroke-width='3'><ellipse cx='14' cy='19' rx='12' ry='10'/><ellipse cx='14' cy='19' rx='5' ry='4'/></g><path d='M20 13 L29 4 M21 3.5 H29.5 V12' fill='none' stroke='%23c2410c' stroke-width='3.5'/></svg>`,
  ru: {
    brand: 'Поле', site: 'Склоны и потоки: функции многих переменных',
    heading: 'Склоны и потоки: функции многих переменных',
    about: 'функции нескольких переменных', // next to the name of the course in the preview of a link
    intro: 'Функция двух переменных — это местность: у неё есть вершины, склоны и карта с линиями уровня. Рядом с текстом открыт калькулятор: точку можно тащить по карте, а поверхность поворачивать. Нужны производная и интеграл из курса «Предел» и немного матриц из «Базиса».',
    mapLabel: 'Уроки на тропе, карта с линиями уровня', heightHere: (h) => `Высота ${h} м, стрелка показывает самый крутой подъём`, searchFor: 'например, градиент',
    placeholder: 'например 1/2 или (3, −1)', placeholderF: (v) => `формула от ${v}`, // hints in the fields for answers
    book: (s) => `Подробнее у Пискунова: ${s}`, // under lessons with a "book:" line
  },
  en: {
    brand: 'Field', site: 'Slopes and flows: functions of several variables',
    heading: 'Slopes and flows: functions of several variables',
    about: 'functions of several variables',
    intro: 'A function of two variables is a piece of land: it has peaks, slopes and a map with level lines. A calculator is open next to the text: a point can be dragged on the map, and the surface can be turned. You need the derivative and the integral from the course “Limit” and a little about matrices from “Basis”.',
    mapLabel: 'Lessons on a trail, a map with level lines', heightHere: (h) => `Height ${h} m, the arrow shows the steepest way up`, searchFor: 'for example, gradient',
    placeholder: 'for example 1/2 or (3, −1)', placeholderF: (v) => `a formula in ${v}`, // hints in the fields for answers
    book: (s) => `More in Piskunov’s textbook: ${s}`, // under lessons with a "book:" line
  },
};
