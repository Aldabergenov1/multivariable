// Who made the courses, how to write to the author, and what else there is. Shown under the roadmap and at the end of a lesson.
const PAGES = 'https://aldabergenov1.github.io/';

export const AUTHOR = {
  name: { ru: 'Махамбет Алдабергенов', en: 'Makhambet Aldabergenov' },
  github: 'https://github.com/Aldabergenov1',
  contact: '', // a link to a messenger; while it is empty, one writes on GitHub, to the issues of the course
};

/** folder: name of the repository and of the page; names: how lessons call the course, a word in quotation marks becomes a link. */
export const COURSES = [
  { folder: 'calculus', ru: ['Предел', 'производная, интеграл, ряды'], en: ['Limit', 'derivatives, integrals, series'], names: /^(Предел[а-я]*|Limit)$/ },
  { folder: 'linear-algebra', ru: ['Базис', 'линейная алгебра'], en: ['Basis', 'linear algebra'], names: /^(Базис[а-я]*|Basis)$/ },
  { folder: 'multivariable', ru: ['Поле', 'функции нескольких переменных'], en: ['Field', 'functions of several variables'], names: /^(Пол[еяю]|Field)$/ },
  { folder: 'complex-desmos', ru: ['Контур', 'комплексный анализ'], en: ['Contour', 'complex analysis'], names: /^(Контур[а-я]*|Contour)$/ },
  { folder: 'calculator', ru: ['Чертёж', 'калькулятор отдельно'], en: ['Sketch', 'the calculator alone'], names: /^(Чертеж|Чертёж|Sketch)$/ },
];
export const urlOf = (folder) => `${PAGES}${folder}/`;
/** Where to write about a course. */
export const contactOf = (folder) => AUTHOR.contact || `${AUTHOR.github}/${folder}/issues/new`;
