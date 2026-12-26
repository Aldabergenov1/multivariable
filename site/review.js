// Mixed problems for a section: #review is the list of sections, #review/<id of its first lesson> is a set of problems. No DOM in makeProblem and
// makeSet: tests check hundreds of sets with the same functions.
//
// course/review.js: export const REVIEW = [{ lesson: 'chain', make(r) }], r is dice() of random.js. make returns one of
//   { q, answer, variable?, wrong: [[value, why]], verify, solution }   a typed answer, the same fields as in the block "input" of a lesson:
//       verify computes the answer in another way, for the tests
//   { q, options: [[text, why], …], right: number, solution? }          a choice
// Texts are pairs [Russian, English] with formulas in $…$.
import { dice } from './random.js';

const MOST = 8;    // problems with random numbers in a set
const CHOICES = 2; // questions taken from the lessons

const escape = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** Text with formulas in $…$ -> html where the formulas wait for typeset(). A comma after a formula stays on its line. */
export const inline = (text) => text.split(/\$([^$]+)\$([.,;:!?)]*)/).map((piece, k, all) => {
  if (k % 3 === 0) return escape(piece);
  if (k % 3 === 2) return ''; // the marks have gone with the formula before them
  const formula = `<span class="tex">${escape(piece)}</span>`, marks = all[k + 1];
  return marks && piece.length < 43 ? `<span class="joined">${formula}${marks}</span>` : formula + marks;
}).join('');

/** The problem of a generator for this seed in the language number l: { spec } or { options }, and texts as html. */
export function makeProblem({ make }, seed, l) {
  const { q, answer, variable, wrong = [], verify, solution, options, right } = make(dice(seed)), say = (pair) => inline(pair[l]);
  const common = { title: say(q), solution: solution ? say(solution) : '' };
  if (options) return { ...common, options: options.map(([text, why], k) => ({ right: k === right, text: say(text), why: say(why) })) };
  return { ...common, verify, spec: { answer: String(answer), variable, wrong: wrong.map(([value, why]) => ({ value: String(value), say: say(why) })) } };
}

/** What a set consists of: [{ maker: number in bank, seed }] in a random order. */
export function makeSet(bank, stageOf, stage, seed) {
  const r = dice(seed), mine = bank.map((b, maker) => ({ maker, stage: stageOf(b.lesson) })).filter((b) => b.stage === stage);
  return r.shuffle(mine).slice(0, MOST).map(({ maker }) => ({ maker, seed: r.int(1, 1e9) }));
}

/**
 * page: the element to fill; el, typeset, button: helpers of site.js; setup: { input(node, win), quiz(node, win) }, the same as in lessons;
 * bank: REVIEW of the course; lessons(), t(), source(id): in the current language; store; progress.
 * Returns show(id of a section or '').
 */
export function createReview({ page, el, typeset, button, setup, bank, lessons, t, source, language, store, progress }) {
  const seeds = {}; // the open set of a section stays until a new one is asked for
  const html = (tag, text, className = '') => el(tag, { innerHTML: text, className });
  const sections = () => [...new Set(lessons().map((l) => l.stage))].map((stage) => { const mine = lessons().filter((l) => l.stage === stage); return { stage, id: mine[0].id, lessons: mine }; });
  const best = () => { const all = store.json('review', {}); return all && typeof all === 'object' ? all : {}; };
  const parse = (id) => new DOMParser().parseFromString(source(id), 'text/html').body;

  /** Problems solved with the solution open and problems of started lessons that are still not solved. */
  function debts() {
    return lessons().flatMap((lesson, k) => {
      const helped = progress.helpedIn(lesson.id), solved = progress.solvedIn(lesson.id);
      if (!solved.size || (!helped.size && solved.size === lesson.tasks)) return [];
      const root = parse(lesson.id);
      return [...root.children].flatMap((node, block) => {
        const n = +node.dataset.task;
        return node.dataset.task === undefined || (solved.has(n) && !helped.has(n)) ? [] : [{ lesson, number: k + 1, n, block, helped: helped.has(n) }];
      });
    });
  }

  function showList() {
    const done = best(), rest = debts();
    page.replaceChildren(
      el('h1', { textContent: t().review }), el('p', { textContent: t().reviewWhy }),
      el('div', { className: 'stages' }, el('ol', {}, ...sections().map(({ stage, id, lessons: mine }, k) => el('li', {}, el('a', { href: `#review/${id}` },
        el('span', { className: 'n', textContent: k + 1 }),
        el('span', {}, el('b', { textContent: stage }), done[id] ? el('span', { className: 'part', textContent: t().best(...done[id]) }) : '', el('small', { textContent: t().lessonsFrom(lessons().indexOf(mine[0]) + 1, lessons().indexOf(mine.at(-1)) + 1) }))))))),
      ...(rest.length ? [el('h2', { textContent: t().debts }), el('ul', { className: 'debts' }, ...rest.map((d) => el('li', {},
        el('a', { href: `#lesson/${d.lesson.id}/${d.block}`, textContent: `${t().lesson(d.number)}. ${d.lesson.title}, ${t().task(d.n + 1).toLowerCase()}` }), el('span', { textContent: d.helped ? ` ${t().withHelp}` : ` ${t().unsolved}` }))))] : []));
  }

  /** Questions of the lessons of a section: { lesson, node }. Those not solved yet go first. */
  function choices(mine, r) {
    const all = mine.flatMap((lesson) => [...parse(lesson.id).querySelectorAll('.quiz')].map((node) => ({ lesson, node, fresh: !progress.solvedIn(lesson.id).has(+node.dataset.task) })));
    return r.shuffle(all).sort((a, b) => b.fresh - a.fresh).slice(0, CHOICES);
  }

  function showSet({ stage, id, lessons: mine }) {
    seeds[id] ??= Math.floor(Math.random() * 1e9);
    const l = language() === 'en' ? 1 : 0, stageOf = (lesson) => lessons().find((x) => x.id === lesson)?.stage, set = makeSet(bank, stageOf, stage, seeds[id]);
    const total = el('p', { className: 'count' }), result = el('div', { hidden: true, className: 'result' }), marks = [];
    result.setAttribute('role', 'status');
    const typed = set.map(({ maker, seed }) => ({ lesson: lessons().find((x) => x.id === bank[maker].lesson), problem: makeProblem(bank[maker], seed, l) }));
    const all = [...typed, ...choices(mine, dice(seeds[id] + 1))];
    const mixed = dice(seeds[id] + 2).shuffle(all);

    function note() {
      const answered = marks.filter((m) => m !== undefined).length, clean = marks.filter(Boolean).length;
      total.textContent = t().progressOf(answered, mixed.length);
      if (answered < mixed.length) return;
      const had = best()[id];
      if (!had || clean / mixed.length >= had[0] / had[1]) store.set('review', JSON.stringify({ ...best(), [id]: [clean, mixed.length] }));
      const weak = [...new Set(mixed.filter((_, k) => !marks[k]).map((m) => m.lesson))];
      result.hidden = false;
      result.replaceChildren(el('p', {}, el('b', { textContent: t().result(clean, mixed.length) })),
        ...(weak.length ? [el('p', { textContent: t().weak }), el('ul', {}, ...weak.map((x) => el('li', {}, link(x))))] : []));
    }
    const link = (lesson) => el('a', { href: `#lesson/${lesson.id}`, textContent: `${t().lesson(lessons().indexOf(lesson) + 1)}. ${lesson.title}` });

    const nodes = mixed.map(({ lesson, problem, node }, k) => {
      let task = node;
      if (problem?.spec) {
        task = el('section', { className: 'task input' }, html('h3', problem.title), html('div', `<p>${problem.solution}</p>`, 'solution'));
        task.dataset.spec = JSON.stringify(problem.spec);
        task.querySelector('.solution').hidden = true;
      } else if (problem) {
        task = el('section', { className: 'task quiz' }, html('h3', problem.title), ...problem.options.flatMap((o) => {
          const option = html('button', o.text, 'option'), why = html('div', `<p>${o.why}</p>`, 'why');
          option.type = 'button'; option.dataset.right = o.right; why.hidden = true;
          return [option, why];
        }));
      }
      typeset(task);
      task.prepend(el('p', { className: 'label' }, t().task(k + 1), el('span', { className: 'badge', textContent: t().solved })));
      setup[task.classList.contains('quiz') ? 'quiz' : 'input'](task, ({ helped, tries }) => {
        if (marks[k] !== undefined) return;
        marks[k] = !helped && tries === 1;
        task.classList.add('solved', ...(marks[k] ? [] : ['helped']));
        if (!marks[k]) task.querySelector('.badge').textContent = helped ? t().helped : t().notAtOnce;
        task.append(el('p', { className: 'from' }, link(lesson)));
        note();
      });
      return task;
    });
    page.replaceChildren(
      el('p', { className: 'where' }, el('a', { href: '#review', textContent: t().review })), el('h1', { textContent: stage }), el('p', { textContent: t().setWhy }),
      ...nodes, result, el('div', { className: 'end' }, total, button(t().newSet, 'main', () => { delete seeds[id]; showSet({ stage, id, lessons: mine }); window.scrollTo({ top: 0, behavior: 'instant' }); }), el('a', { href: '#review', textContent: t().allSections })));
    note();
  }

  return (id) => {
    const section = sections().find((s) => s.id === id);
    if (section) showSet(section); else showList();
  };
}
