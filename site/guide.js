// The page #index: search over the lessons, an alphabetical index of terms and a cheat sheet.
// Nothing here is written by hand: the cheat sheet is made of the "::: def" blocks, the index of their titles
// and of the "terms:" lines in the headers of the lessons.
import { find, placeOf } from './search.js';

const FORMULA = '\uE000'; // stands in the text of a part instead of a formula

/** Pieces of a lesson that can be found: { n: number of the block in the lesson, kind, title, text, tex: [formulas], node }. */
function partsOf(source) {
  const root = new DOMParser().parseFromString(source, 'text/html').body, parts = [];
  let heading = '';
  const read = (node, title, kind, n) => {
    const copy = node.cloneNode(true), tex = [];
    for (const secret of copy.querySelectorAll('.solution, .hint, .why, .reply, .option, h3, summary')) secret.remove(); // answers are not given away
    for (const f of copy.querySelectorAll('.tex')) { tex.push(f.textContent); f.replaceWith(FORMULA); }
    return { n, kind, title, tex, node, text: copy.textContent.replace(/\s+/g, ' ').trim() };
  };
  [...root.children].forEach((node, n) => {
    if (node.tagName === 'H2') { heading = plain(node); parts.push({ ...read(node, heading, 'heading', n), html: node.innerHTML, text: '' }); return; }
    const own = node.querySelector(':scope > h3, :scope > summary');
    parts.push({ ...read(node, own ? plain(own) : heading, own ? node.classList[0] || 'more' : 'text', n), html: own?.innerHTML });
  });
  return parts;
}
/** Title without TeX commands: formulas in titles are short, letters and digits are enough. */
const plain = (node) => node.textContent.replace(/\\[a-zA-Z]+|[{}$\\]/g, '').replace(/\s+/g, ' ').trim();

/**
 * page: the element to fill; el(tag, props, ...children) builds elements; typeset(root) renders formulas;
 * lessons: [{ id, title, stage, terms }]; source(id): html of a lesson; t: texts.
 * Returns show(), called on every visit: the query typed before stays.
 */
export function createGuide({ page, el, typeset, lessons, source, t }) {
  const parts = lessons.flatMap((lesson, k) => [
    { kind: 'lesson', title: lesson.title, text: lesson.short, tex: [], also: [...lesson.terms, ...lesson.also].join(' '), lesson, number: k + 1 },
    ...partsOf(source(lesson.id)).map((p) => ({ ...p, lesson, number: k + 1 })),
  ]);
  const link = (part) => (part.kind === 'lesson' ? `#lesson/${part.lesson.id}` : `#lesson/${part.lesson.id}/${part.n}`);
  const field = el('input', { type: 'search', autocomplete: 'off', spellcheck: false, placeholder: t.searchFor });
  field.setAttribute('aria-label', t.search);
  const results = el('div', { className: 'found' });
  results.setAttribute('aria-live', 'polite');
  const rest = el('div', {}, el('h2', { textContent: t.sheet }), ...cheatSheet(), el('h2', { textContent: t.terms }), termList());
  page.replaceChildren(el('h1', { textContent: t.guide }), field, results, rest);

  /** Words around the match, with formulas in their places. */
  function snippet(part, query) {
    const place = placeOf(query, part.text), from = part.text.lastIndexOf(' ', Math.max(0, place - 70)) + 1;
    const end = part.text.indexOf(' ', Math.max(place, 0) + 150), cut = part.text.slice(from, end < 0 ? undefined : end);
    let k = part.text.slice(0, from).split(FORMULA).length - 1;
    const box = el('small', {}, from > 0 ? '… ' : '');
    cut.split(FORMULA).forEach((words, i) => {
      if (i) box.append(el('span', { className: 'tex', textContent: part.tex[k++] }));
      box.append(words);
    });
    if (end >= 0) box.append(' …');
    return typeset(box);
  }

  function search() {
    const query = field.value.trim(), found = query ? find(query, parts) : [];
    rest.hidden = Boolean(query);
    results.replaceChildren(...found.slice(0, 30).map((part) => el('a', { href: link(part) },
      el('span', { className: 'where', textContent: part.kind === 'lesson' ? t.lesson(part.number) : `${t.lesson(part.number)}. ${part.lesson.title}` }),
      part.html ? typeset(el('b', { innerHTML: part.html })) : el('b', { textContent: part.title || part.lesson.title }),
      part.text ? snippet(part, query) : '')));
    if (query && !found.length) results.append(el('p', { textContent: t.nothing }));
    if (found.length > 30) results.append(el('p', { textContent: t.more(found.length - 30) }));
  }
  let timer = 0;
  field.oninput = () => { clearTimeout(timer); timer = setTimeout(search, 120); };

  function cheatSheet() {
    return [...new Set(lessons.map((l) => l.stage))].map((stage) => {
      const box = el('details', {}, el('summary', { textContent: stage }));
      box.ontoggle = () => { // formulas are rendered when the section is opened for the first time
        if (box.childElementCount > 1) return;
        box.append(typeset(el('div', { className: 'cards' }, ...parts.filter((p) => p.kind === 'def' && p.lesson.stage === stage).map((p) => {
          const card = el('section', { className: 'def', innerHTML: p.node.innerHTML });
          card.append(el('a', { href: link(p), textContent: `${t.lesson(p.number)}. ${p.lesson.title}` }));
          return card;
        }))));
      };
      return box;
    });
  }

  function termList() {
    const entries = parts.filter((p) => p.kind === 'def').map((p) => [p.title, p]);
    for (const lesson of lessons) for (const term of lesson.terms) {
      const target = find(term, parts.filter((p) => p.lesson === lesson && !['heading', 'lesson'].includes(p.kind)))[0];
      if (target) entries.push([term, target]);
    }
    const name = ([term]) => term[0].toUpperCase() + term.slice(1);
    entries.sort((a, b) => name(a).localeCompare(name(b), t.locale));
    const list = el('ul', { className: 'terms' });
    let letter = '';
    for (const entry of entries) {
      if (name(entry)[0] !== letter) { letter = name(entry)[0]; list.append(el('li', { className: 'letter', textContent: letter })); }
      list.append(el('li', {}, el('a', { href: link(entry[1]), textContent: name(entry) }), el('span', { textContent: ` ${entry[1].number}` })));
    }
    return list;
  }

  return () => {
    search();
    const start = matchMedia('(pointer: fine)').matches ? field : page.querySelector('h1'); // on a phone a focused field would open the keyboard
    if (start !== field) start.tabIndex = -1;
    start.focus({ preventScroll: true });
  };
}
