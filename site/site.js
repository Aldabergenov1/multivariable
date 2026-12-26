// Pages: #  roadmap,  #lesson/<id>  or  #lesson/<id>/<block>  lesson,  #calc  or  #calc/<scene>  calculator,  #index  search and cheat sheet,
// #review  or  #review/<id of the first lesson of a section>  mixed problems,  #progress/<code>  marks from another device.
// The build puts next to this script: LESSONS: { ru: [{ id, title, stage, short, tasks, terms }], en: […] }, the lesson texts
// in <script type="text/html">, and katex.

import { TEXT } from './text.js';
import { createSheet } from './sheet.js';
import { createGuide } from './guide.js';
import { createProgress } from './progress.js';
import { createReview } from './review.js';
import { REVIEW } from '../course/review.js';
import { AUTHOR, COURSES, contactOf, urlOf } from './author.js';
import { COURSE } from '../course/config.js';
import * as map from '../course/map.js';

const $ = (id) => document.getElementById(id);
const store = {
  get(key, fallback) { try { return localStorage.getItem(`${COURSE.id}-${key}`) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(`${COURSE.id}-${key}`, value); } catch { /* storage is blocked */ } },
  json(key, fallback) { try { return JSON.parse(this.get(key, '')) ?? fallback; } catch { return fallback; } },
};
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

let lang = store.get('lang', 'ru') === 'en' ? 'en' : 'ru';
let theme = store.get('theme', null) || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
const TEXTS = { ru: { ...TEXT.ru, ...COURSE.ru }, en: { ...TEXT.en, ...COURSE.en } };
const t = () => TEXTS[lang];
const lessons = () => LESSONS[lang];

const progress = createProgress(store, LESSONS.ru);

// ---------- calculator: one for the whole site, only its scene and place change ----------
// It is a page of its own in a frame and gives window.engine:
//   lesson(scene)        open a scene of a lesson, in the compact layout and without saving it
//   calculator(code)     open as an ordinary calculator, with the scene from the code or the last one
//   sleep(on)            the reader does not see it: draw nothing until sleep(false)
//   lang(code), theme(name)
//   checkAnswer(spec, text)    -> { status: 'right' | 'wrong' | 'error', shown: how it was read, say: explanation }
//   checkScene(checks, keep)   -> are the conditions met in the open scene
//   changedRows(keep)          -> which of the rows that must stay are missing

let calcReady = null;
function calculator() {
  calcReady ??= new Promise((resolve) => {
    const frame = document.createElement('iframe');
    frame.title = t().calc;
    frame.allow = 'clipboard-write';
    frame.onload = () => {
      const { engine } = frame.contentWindow;
      engine.lang(lang); engine.theme(theme);
      resolve(engine);
    };
    frame.srcdoc = $('calc-source').textContent.replaceAll('<\\/script', '</script').replace('/*FONTS*/', () => $('fonts').textContent); // the same font, sent once
    $('calc').append(frame);
  });
  return calcReady;
}

// On a phone the calculator lies in a folding sheet. A folded one does not load scenes: the last one waits in `waiting`.
const narrow = matchMedia('(max-width: 1000px)');
let waiting = null;

const sheet = createSheet((folded) => {
  if (!folded) loadWaiting();
  sleepOrWake();
});
const hidden = () => document.body.dataset.page === 'review' || (narrow.matches && sheet.folded && document.body.dataset.page === 'lesson');
const sleepOrWake = () => calcReady?.then((calc) => calc.sleep(hidden()));

async function loadWaiting() {
  const block = waiting;
  waiting = null;
  if (!block) return;
  const calc = await calculator();
  if (block.classList.contains('on')) calc.lesson(JSON.parse(block.dataset.scene));
}

/** Makes the scene of the block current. asked: the reader pressed a button, so a folded sheet opens. */
async function showScene(block, asked = false) {
  for (const b of document.querySelectorAll('[data-scene].on')) b.classList.remove('on');
  block.classList.add('on');
  $('sheet-title').textContent = block.querySelector('h3')?.textContent || t().calc;
  waiting = block;
  if (asked && narrow.matches) { sheet.open(); block.scrollIntoView({ block: 'start' }); }
  if (!hidden()) await loadWaiting();
}

narrow.addEventListener('change', () => { sheet.fold(); if (!hidden()) loadWaiting(); sleepOrWake(); });
// Typing an answer needs the text, not the calculator: together with the keyboard they do not fit.
$('text').addEventListener('focusin', (e) => { if (e.target.matches('input') && narrow.matches) sheet.fold(); });

// ---------- roadmap ----------

// drawMap gives the markup with the links. A map that answers to the hand has liveMap(svg, props) too: it gets pick(k) and note(text), and returns
// show(k), which the shell calls when a lesson is chosen on the map or in the list. Such a map always has a chosen lesson: on a touch screen
// a tap only chooses, since the circles are small, and the button under the picture opens.

let chosen = null; // id of the lesson chosen on a live map: it outlives a change of the theme and the language
let choose = () => {};

function showPicture() {
  const list = lessons(), here = progress.last, root = $('map-picture'), rest = list.findIndex((l) => l.id === here), live = Boolean(map.liveMap);
  const props = { lessons: list, isDone: progress.isDone, here, dark: theme === 'dark', phone: phone.matches, t: t() };
  root.innerHTML = map.drawMap(props);
  const nodes = [...root.querySelectorAll('.node')];
  const say = (k) => { $('map-title').textContent = k < 0 ? '\u00a0' : `${k === rest ? `${t().stopped} ` : ''}${k + 1}. ${list[k].title}`; };
  $('map-note').hidden = $('map-open').hidden = !live;
  if (!live) {
    say(rest);
    nodes.forEach((n, k) => { n.onpointerenter = n.onfocus = () => say(k); n.onpointerleave = n.onblur = () => say(rest); });
    return;
  }
  let now = -1, finger = false;
  const pick = (k) => {
    if (k === now) return;
    nodes[now]?.classList.remove('on'); nodes[k].classList.add('on');
    now = k; chosen = list[k].id;
    say(k); $('map-open').href = `#lesson/${chosen}`;
    show(k);
  };
  const show = map.liveMap(root.querySelector('svg'), { ...props, pick, note: (text) => { $('map-note').textContent = text; } });
  root.onpointerdown = (e) => { finger = e.pointerType !== 'mouse'; };
  nodes.forEach((n, k) => {
    n.onpointerenter = (e) => { if (e.pointerType === 'mouse') pick(k); };
    n.onfocus = () => pick(k);
    n.onclick = (e) => { if (finger && e.detail) { e.preventDefault(); pick(k); } }; // Enter has no detail and opens at once
  });
  choose = pick;
  pick(Math.max(0, list.findIndex((l) => l.id === (chosen ?? here))));
}

function showMap() {
  const list = lessons();
  showPicture();
  $('stages').replaceChildren(...[...new Set(list.map((l) => l.stage))].flatMap((stage) => {
    const mine = list.filter((l) => l.stage === stage), n = mine.filter((l) => progress.isDone(l.id)).length;
    /** What is done in a lesson that is not finished. */
    const some = (l) => { const solved = progress.solvedIn(l.id).size; return solved && !progress.isDone(l.id) ? el('span', { className: 'part', textContent: `${solved}/${l.tasks}` }) : ''; };
    return [
      el('h2', {}, stage, n ? el('span', { className: 'part', textContent: t().part(n, mine.length) }) : '', el('a', { className: 'to-review', href: `#review/${mine[0].id}`, textContent: t().reviewStage })),
      el('ol', {}, ...mine.map((l) => el('li', {},
        el('a', { href: `#lesson/${l.id}`, className: progress.isDone(l.id) ? 'done' : '', onpointerenter: (e) => { if (e.pointerType === 'mouse') choose(list.indexOf(l)); } },
          el('span', { className: 'n', textContent: list.indexOf(l) + 1 }),
          el('span', {}, el('b', { textContent: l.title }), progress.isDone(l.id) ? el('i', { className: 'tick', title: t().done, textContent: ' ✓' }) : some(l), l.optional ? el('i', { className: 'optional', textContent: t().optional }) : '', el('small', { textContent: l.short })),
        )))),
    ];
  }));
  const { id, kind } = progress.next(), k = list.findIndex((l) => l.id === id);
  $('go').href = `#lesson/${id}`;
  $('go').textContent = kind === 'start' ? `${t().start}: ${list[k].title}` : `${t()[kind]}: ${k + 1}. ${list[k].title}`;
  if (!offer) showMove();
  showAbout();
}

const away = (href, textContent) => el('a', { href, textContent, target: '_blank', rel: 'noopener' });
function showAbout() {
  $('about').replaceChildren(
    el('p', {}, `${t().others}:`),
    el('ul', {}, ...COURSES.filter((c) => c.folder !== COURSE.folder).map((c) => el('li', {}, el('a', { href: urlOf(c.folder), textContent: c[lang][0] }), `, ${c[lang][1]}`))),
    el('p', {}, `${t().by}: `, away(AUTHOR.github, AUTHOR.name[lang]), `. ${t().helpWith} `, away(contactOf(COURSE.folder), t().write), '.'),
  );
}

// ---------- progress in a link ----------

let offer = null; // progress from a link that waits for an answer

function showMove() {
  $('move').replaceChildren(...(progress.empty ? [] : [button(t().move, 'plain', async () => {
    const url = `${location.href.split('#')[0]}#progress/${progress.code()}`;
    try {
      await navigator.clipboard.writeText(url);
      $('move').replaceChildren(el('p', { textContent: t().moved }));
    } catch {
      const field = el('input', { type: 'text', readOnly: true, value: url, onfocus: () => field.select() });
      field.setAttribute('aria-label', t().moveBy);
      $('move').replaceChildren(el('p', { textContent: t().moveBy }), field);
    }
  })]));
}

/** The link #progress/<code> was opened: say what is in it and add it only if asked. */
function takeProgress(code) {
  history.replaceState(null, '', '#');
  offer = progress.read(code);
  const say = (text) => { offer = null; showMap(); $('move').prepend(el('p', { textContent: text })); };
  if (!offer) { say(t().broken); return; }
  if (!offer.lessons && !offer.tasks) { say(t().nothingNew); return; }
  $('move').replaceChildren(el('p', { textContent: t().bring(offer.lessons, offer.tasks) }), el('div', { className: 'actions' },
    button(t().add, 'main', () => { offer.apply(); showLessonTab(); say(t().added); }),
    button(t().skip, 'plain', () => { offer = null; showMap(); })));
}

// ---------- problems ----------

const button = (text, className, onclick) => el('button', { type: 'button', textContent: text, className, onclick });

function verdict(box, kind, ...content) {
  box.className = `verdict ${kind}`;
  box.replaceChildren(...content);
  box.hidden = false;
}
const html = (text) => typeset(el('span', { innerHTML: text }));

/** Renders the formulas that site/markdown.mjs left as TeX. */
function typeset(root) {
  for (const node of root.querySelectorAll('.tex')) katex.render(node.textContent, node, { displayMode: node.classList.contains('display'), strict: false });
  return root;
}

/** In the lessons the right answer stands wherever its author put it, most often in the middle: the options come in a new order every time. */
function shuffleOptions(node) {
  const pairs = [...node.querySelectorAll('.option')].map((o) => [o, o.nextElementSibling]);
  for (let k = pairs.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [pairs[k], pairs[j]] = [pairs[j], pairs[k]]; }
  node.append(...pairs.flat());
}

/** Text of a node for a screen reader: of the two copies of a formula made by katex only MathML is meant for it. */
function spokenText(node) {
  const copy = node.cloneNode(true);
  for (const extra of copy.querySelectorAll('.katex-html, annotation')) extra.remove();
  return copy.textContent.replace(/\s+/g, ' ').trim();
}

/** win({ helped, tries }) is called at every right answer: was the solution opened, and at which attempt it came. */
const setup = {
  // One choice per attempt: after an answer the options are locked until "Try again" is pressed.
  quiz(node, win) {
    shuffleOptions(node);
    const options = [...node.querySelectorAll('.option')], spoken = el('p', { className: 'spoken' }), lock = (o, on) => o.setAttribute('aria-disabled', on); // a disabled button would lose the focus
    spoken.setAttribute('role', 'status');
    const reset = button(t().again, 'plain', () => {
      for (const o of options) { lock(o, false); o.classList.remove('right', 'wrong'); o.nextElementSibling.hidden = true; }
      spoken.textContent = '';
      reset.hidden = true;
      options[0].focus();
    });
    reset.hidden = true;
    node.append(reset, spoken);
    let tries = 0;
    for (const o of options) {
      o.onclick = () => {
        if (o.getAttribute('aria-disabled') === 'true') return;
        const right = o.dataset.right === 'true';
        tries++;
        for (const other of options) lock(other, true);
        o.classList.add(right ? 'right' : 'wrong');
        o.nextElementSibling.hidden = false;
        spoken.textContent = `${right ? t().right : t().wrong} ${spokenText(o.nextElementSibling)}`;
        reset.hidden = right;
        if (right) win({ helped: false, tries });
      };
    }
  },

  input(node, win) {
    const spec = JSON.parse(node.dataset.spec), solution = node.querySelector('.solution'), hint = node.querySelector('.hint');
    const field = el('input', { type: 'text', autocomplete: 'off', spellcheck: false, placeholder: spec.variable ? t().placeholderF(spec.variable) : t().placeholder });
    field.setAttribute('aria-label', t().answer);
    const result = el('div', { hidden: true });
    result.setAttribute('role', 'status');
    let helped = false, tries = 0;
    const reveal = button(t().solution, 'plain', () => { solution.hidden = false; reveal.hidden = true; helped = true; });
    reveal.hidden = true;
    const form = el('form', {}, field, el('button', { textContent: t().check, className: 'main' }));
    form.onsubmit = async (e) => {
      e.preventDefault();
      const r = (await calculator()).checkAnswer(spec, field.value);
      const readAs = r.shown ? ` ${t().readAs(r.shown)}` : '';
      if (r.status === 'error') { verdict(result, 'wrong', r.say); return; }
      tries++;
      if (r.status === 'right') {
        verdict(result, 'right', t().right + readAs);
        solution.hidden = false; reveal.hidden = true;
        if (hint) hint.hidden = true;
        win({ helped, tries });
        return;
      }
      verdict(result, 'wrong', t().wrong + readAs + ' ', html(r.say));
      if (hint) hint.hidden = false;
      reveal.hidden = !solution.hidden;
    };
    node.querySelector('h3').after(form, result);
    node.append(reveal);
  },

  do(node, win) {
    const spec = JSON.parse(node.dataset.spec), result = el('div', { hidden: true });
    result.setAttribute('role', 'status');
    node.append(el('div', { className: 'actions' }, button(t().check, 'main', async () => {
      if (!node.classList.contains('on') || waiting === node) { await showScene(node, true); verdict(result, '', t().open); return; }
      const calc = await calculator(), changed = calc.changedRows(spec.keep), ok = calc.checkScene(spec.checks, spec.keep);
      verdict(result, ok ? 'right' : 'wrong', ok ? t().right : changed.length ? t().keepRows(changed.join(';  ')) : t().notYet);
      if (ok) win({ helped: false, tries: 1 });
    })), result);
  },
};

// ---------- review ----------

const review = createReview({ page: $('review'), el, typeset, button, setup, bank: REVIEW, lessons, t, source: (id) => lessonSource(id), language: () => lang, store, progress });

// ---------- search and cheat sheet ----------

const lessonSource = (id) => document.querySelector(`script[data-lang="${lang}"][data-id="${id}"]`).textContent;

const guides = {}; // one for a language, built at the first visit
function showGuide() {
  if (!guides[lang]) {
    const box = el('div');
    guides[lang] = { box, show: createGuide({ page: box, el, typeset, lessons: lessons(), source: lessonSource, t: t() }) };
  }
  $('index').replaceChildren(guides[lang].box);
  guides[lang].show();
}
window.addEventListener('keydown', (e) => {
  if (e.key !== '/' || e.ctrlKey || e.metaKey || e.target.closest?.('input, textarea, select')) return;
  e.preventDefault();
  location.hash = 'index';
});

// ---------- lesson ----------

let reading = null; // { id, blocks } of the open lesson

// The place in a lesson is the number of the block under the header: unlike pixels, it survives another screen and font.
let placeTimer = 0;
function notePlace() {
  clearTimeout(placeTimer);
  if (!reading || document.body.dataset.page !== 'lesson') return;
  const n = reading.blocks.findIndex((b) => b.getBoundingClientRect().bottom > 70);
  progress.setPlace(reading.id, Math.max(0, n)); // below the last block the lesson is read: next time from the beginning
}
window.addEventListener('scroll', () => { clearTimeout(placeTimer); placeTimer = setTimeout(notePlace, 150); }, { passive: true });
document.addEventListener('visibilitychange', () => { if (document.hidden) notePlace(); });

/**
 * block: number of the block to stop at, when the reader comes from the search. Without it the lesson opens where it was left,
 * unless sameSpot: the caller keeps the scroll itself. Returns the block to scroll to, if any.
 */
function openLesson(id, block, sameSpot) {
  const list = lessons(), k = list.findIndex((l) => l.id === id), lesson = list[k];
  const article = typeset(el('article', { innerHTML: lessonSource(id) }));
  const blocks = [...article.children]; // before anything is added to the article
  const left = block === undefined && !sameSpot ? blocks[progress.place(id)] : null;
  const target = blocks[block] || (left === blocks[0] ? null : left);
  if (left && target) target.before(el('p', { className: 'left' }, t().stopped, ' ', button(t().toStart, 'plain', () => window.scrollTo({ top: 0 }))));
  const count = el('p', { className: 'count' });
  const mark = button('', 'mark-done', () => { progress.mark(id, !progress.isDone(id)); refresh(); });

  function refresh() {
    const done = progress.solvedIn(id), helped = progress.helpedIn(id);
    count.textContent = t().tasks(done.size, lesson.tasks) + (helped.size ? t().tasksHelped(helped.size) : '');
    mark.textContent = progress.isDone(id) ? t().unmark : t().mark;
    for (const node of article.querySelectorAll('.task')) {
      const n = +node.dataset.task;
      node.classList.toggle('solved', done.has(n)); node.classList.toggle('helped', helped.has(n));
      node.querySelector('.badge').textContent = helped.has(n) ? t().helped : t().solved;
    }
  }

  for (const node of article.querySelectorAll('.task')) {
    const n = +node.dataset.task;
    node.prepend(el('p', { className: 'label' }, t().task(n + 1), el('span', { className: 'badge', textContent: t().solved })));
    setup[node.dataset.kind](node, ({ helped }) => {
      progress.solve(id, n, helped);
      refresh();
    });
  }
  for (const node of article.querySelectorAll('.guess')) {
    const reply = node.querySelector('.reply'), show = button(t().reply, 'plain', () => { reply.hidden = false; show.remove(); });
    node.prepend(el('p', { className: 'label', textContent: t().guess }));
    node.append(show);
  }
  for (const block of article.querySelectorAll('[data-scene]')) block.append(button(t().show, 'load', () => showScene(block, true)));

  const heads = [...article.querySelectorAll('h2')];
  article.prepend(
    el('p', { className: 'where', textContent: t().where(k + 1, list.length, lesson.stage) }),
    el('h1', { textContent: lesson.title }),
    ...(lesson.optional ? [el('p', { className: 'optional', textContent: t().optionalWhy })] : []),
    el('details', { className: 'contents' }, el('summary', { textContent: t().contents }),
      el('ol', {}, ...heads.map((h) => el('li', {}, button(h.textContent, '', () => h.scrollIntoView({ block: 'start' })))))),
  );
  const link = (to, text, className = '') => el('a', { href: to ? `#lesson/${to.id}` : '#', textContent: text, className });
  const end = el('div', { className: 'end' }, count);
  if (k > 0) end.append(link(list[k - 1], t().prev));
  end.append(mark, list[k + 1] ? link(list[k + 1], t().next(list[k + 1].title), 'next') : link(null, t().toMap, 'next'));
  if (list[k + 1]?.stage !== lesson.stage) end.append(el('a', { href: `#review/${list.find((l) => l.stage === lesson.stage).id}`, textContent: `${t().review}: ${lesson.stage}` }));
  end.append(el('p', { className: 'ask' }, `${t().unclear} `, away(contactOf(COURSE.folder), t().ask), '.'));
  if (lesson.book) article.append(el('p', { className: 'book', textContent: t().book(lesson.book) }));
  article.append(end);
  refresh();
  $('text').replaceChildren(article);
  sheet.fold();
  reading = { id, blocks };
  // The scene the text talks about: the last one before the target.
  showScene(blocks.slice(0, blocks.indexOf(target) + 1).findLast((b) => b.dataset.scene) || article.querySelector('[data-scene]'));
  return target;
}

// ---------- language, theme, navigation ----------

const phone = matchMedia('(max-width: 520px)');
phone.addEventListener('change', () => { applySettings(); if (document.body.dataset.page === 'map') showPicture(); });

function applySettings() {
  document.documentElement.lang = lang;
  for (const frame of document.querySelectorAll('iframe')) frame.title = t().calc;
  document.documentElement.dataset.theme = theme;
  for (const node of document.querySelectorAll('[data-text]')) node.textContent = t()[node.dataset.text];
  document.querySelector('[data-tab=map]').textContent = phone.matches ? t().mapShort : t().map;
  $('lang').textContent = lang === 'en' ? 'RU' : 'EN';
  $('lang').title = t().language;
  $('find').title = t().guide;
  $('find').setAttribute('aria-label', t().guide);
  $('theme').textContent = '◐';
  $('theme').title = t().theme;
  $('theme').setAttribute('aria-label', t().theme);
  sheet.translate(t());
  calcReady?.then((engine) => { engine.lang(lang); engine.theme(theme); });
}

$('lang').onclick = () => { lang = lang === 'en' ? 'ru' : 'en'; store.set('lang', lang); applySettings(); route(true); };
$('theme').onclick = () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  store.set('theme', theme);
  applySettings();
  if (document.body.dataset.page === 'map') showPicture();
};

/** Scrolls to the node, and once more when the fonts have come and moved the text, unless the reader is already scrolling. */
function stopAt(node) {
  const go = () => node.scrollIntoView({ block: 'start', behavior: 'instant' }), touched = new AbortController();
  go();
  for (const kind of ['wheel', 'touchstart', 'pointerdown', 'keydown']) window.addEventListener(kind, () => touched.abort(), { once: true, passive: true, signal: touched.signal });
  document.fonts.ready.then(() => { if (!touched.signal.aborted && node.isConnected) go(); touched.abort(); });
}

/** The tab in the header leads to the lesson opened last. */
function showLessonTab() {
  const n = Math.max(0, lessons().findIndex((l) => l.id === progress.last));
  $('tab-lesson').href = `#lesson/${lessons()[n].id}`;
  $('tab-lesson').textContent = t().lesson(n + 1);
}

/** After a move to another page the focus goes to its heading: a screen reader reads it, and Tab goes on from there, not from the link that is gone. */
function focusOn(node) {
  if (!node) return;
  node.tabIndex = -1;
  node.focus({ preventScroll: true });
}
const heading = () => document.querySelector(`#${{ lesson: 'text' }[document.body.dataset.page] || document.body.dataset.page} h1`);
$('skip').onclick = () => { const node = heading(); if (!node) { document.querySelector('#calc iframe')?.focus(); return; } focusOn(node); node.scrollIntoView({ block: 'center' }); };

let opened = false; // the first page keeps the focus where the browser has put it
async function route(sameSpot) {
  const moved = opened && sameSpot !== true;
  opened = true;
  const [page, ...tail] = location.hash.slice(1).split('/'), arg = tail.join('/');
  const id = tail[0], known = page === 'lesson' && lessons().some((l) => l.id === id);
  const name = known ? 'lesson' : ['calc', 'index', 'review'].includes(page) ? page : 'map';
  document.body.dataset.page = name;
  sleepOrWake();
  if (known) { progress.visit(id); chosen = null; } // back on the map this lesson is the chosen one
  showLessonTab();
  for (const a of document.querySelectorAll('[data-tab]')) if (a.dataset.tab === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  if (name === 'index') $('find').setAttribute('aria-current', 'page'); else $('find').removeAttribute('aria-current');
  document.title = name === 'index' ? `${t().guide}: ${t().brand}` : known ? `${lessons().find((l) => l.id === id).title}: ${t().brand}` : name === 'calc' || name === 'review' ? `${t()[name]}: ${t().brand}` : t().site;
  // When the language changes, stay at the same fraction of the page.
  const spot = sameSpot === true ? window.scrollY / Math.max(1, document.documentElement.scrollHeight) : 0;
  if (name === 'map') { showMap(); if (page === 'progress') takeProgress(arg); }
  else if (name === 'index') showGuide();
  else if (name === 'review') { review(arg); calculator(); }
  else if (known) {
    const target = openLesson(id, sameSpot === true ? undefined : tail[1], sameSpot === true);
    if (target) {
      if (target.tagName === 'DETAILS') target.open = true;
      if (tail[1]) target.classList.add('target');
      const note = target.previousElementSibling;
      stopAt(note?.className === 'left' ? note : target);
      if (moved) focusOn(tail[1] ? target : heading());
      return;
    }
  }
  if (moved && name !== 'index') focusOn(heading()); // the search page has a field for it
  if (name === 'calc' && sameSpot !== true) { const calc = await calculator(); if (document.body.dataset.page === 'calc') calc.calculator(arg); }
  window.scrollTo({ top: spot * document.documentElement.scrollHeight, behavior: 'instant' });
}
window.addEventListener('hashchange', () => route(false));
applySettings();
route(false);
