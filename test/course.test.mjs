// Any course on this shell: lessons are consistent, translations have the same structure, answers and scenes work.
// What a scene or an answer means in this subject is told by test/engine.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readCourse } from '../site/course.mjs';
import { find, placeOf } from '../site/search.js';
import { createProgress } from '../site/progress.js';
import { parseLesson } from '../site/markdown.mjs';
import { AUTHOR, COURSES, contactOf, urlOf } from '../site/author.js';
import { COURSE } from '../course/config.js';
import { drawMap } from '../course/map.js';
import { TEXT } from '../site/text.js';
import { dice } from '../site/random.js';
import { makeProblem, makeSet } from '../site/review.js';
import { REVIEW } from '../course/review.js';
import { SOLUTIONS, checkAnswer, checkScene, testScene, verify } from './engine.mjs';

const katex = createRequire(import.meta.url)('../vendor/katex/katex.min.cjs');
const { ru, en } = readCourse();
const text = (row) => (Array.isArray(row) ? row[0] : row);

ru.forEach((lesson, k) => {
  test(lesson.title, () => {
    const solutions = [...(SOLUTIONS[lesson.id] || [])];
    for (const s of lesson.scenes) {
      const rows = s.scene.rows.map(text);
      for (const row of s.scene.rows) if (Array.isArray(row)) assert.ok(row[1] < row[2] && (row[3] === undefined || row[3] > 0), `${s.title}: bounds of ${row[0]}`);
      testScene(s);
      for (const { say } of s.scene.steps || []) for (const line of say) assert.ok(line.length <= 90, `${s.title}: two lines on a phone, not more: ${line}`);
      if (!s.checks) continue;
      assert.equal(checkScene(rows, s.checks, s.keep), false, `${s.title}: the task is already done at the start`);
      for (const line of s.keep) assert.ok(rows.includes(line), `${s.title}: no row ${line}`);
      const line = solutions.shift(), head = line?.split('=')[0];
      assert.ok(line, `${s.title}: no solution in test/engine.mjs`);
      assert.ok(checkScene(rows.map((r) => (r.startsWith(head) ? line : r)), s.checks, s.keep), `${s.title}: ${line} does not solve it`);
    }
    assert.equal(solutions.length, 0, 'extra solutions in test/engine.mjs');
    for (const q of lesson.quizzes) assert.equal(q.options.filter((o) => o.right).length, 1, q.title);
    for (const task of lesson.inputs) {
      assert.equal(checkAnswer(task, task.answer).status, 'right', task.title);
      for (const w of task.wrong) {
        const r = checkAnswer(task, w.value);
        assert.equal(r.status, 'wrong', `${task.title}: trap ${w.value} was accepted or cannot be read (${r.say})`);
        assert.equal(r.say, w.say, `${task.title}: trap ${w.value} shows a wrong explanation`);
      }
      if (task.verify) verify(task);
    }
  });

  test(`${en[k].title}: the translation has the same structure`, () => {
    const e = en[k];
    assert.equal(e.book, lesson.book);
    assert.equal(e.optional, lesson.optional);
    assert.equal(e.tasks, lesson.tasks);
    assert.deepEqual(e.scenes.map((s) => s.scene), lesson.scenes.map((s) => s.scene));
    assert.deepEqual(e.inputs.map((i) => [i.answer, i.variable, i.wrong.map((w) => w.value)]), lesson.inputs.map((i) => [i.answer, i.variable, i.wrong.map((w) => w.value)]));
    assert.deepEqual(e.quizzes.map((q) => q.options.map((o) => o.right)), lesson.quizzes.map((q) => q.options.map((o) => o.right)));
    for (const tag of ['<h2>', 'class="def"', 'class="example"', 'class="guess"', '<details>']) assert.equal(e.html.split(tag).length, lesson.html.split(tag).length, tag);
    assert.ok(!/[А-Яа-яЁё]/.test(e.html + e.title + e.stage + e.short + e.terms), 'Cyrillic left in an English lesson');
  });
});

test('a list is never glued to the paragraph above it', () => {
  for (const l of [...ru, ...en]) assert.ok(!/<p>(?:(?!<\/p>)[^])*(?:^| )(?:- |1\. )/.test(l.html.replace(/<code>.*?<\/code>/g, '')), l.id);
});

test('formulas are sent to the browser as TeX: ready-made ones weigh ten times more, and phones close such a page', () => {
  const pages = [...ru, ...en].map((l) => l.html);
  assert.ok(pages.every((html) => !html.includes('class="katex"')));
  assert.ok(pages.join('').length < 3e4 * pages.length);
});

test('search: word forms, order of the results, index entries', () => {
  const plain = (html) => html.replace(/<(\w+) class="tex[^>]*>[^<]*<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');
  const parts = [{ title: 'Поток', text: 'Здесь пригодится лемма Жордана.', kind: 'text' }, { title: 'Лемма Жордана', text: 'Дуга исчезает', kind: 'def' }, { title: 'Леммы', text: 'Имени Жордана тут нет, лемма другая', kind: 'text' }];
  for (const q of ['лемма Жордана', 'лемме жордана', 'Жордан лемма']) assert.equal(find(q, parts)[0].title, 'Лемма Жордана', q);
  assert.equal(find('лемма Жордана', parts)[1].title, 'Поток');
  assert.deepEqual([find('', parts), find('матрица', parts)], [[], []]);
  assert.equal(placeOf('леммой Жордана', parts[0].text), 17);
  ru.forEach((lesson, k) => {
    assert.equal(lesson.terms.length, en[k].terms.length, lesson.id);
    for (const l of [lesson, en[k]]) for (const term of l.terms) assert.ok(find(term, [{ title: '', text: plain(l.html), kind: 'text' }]).length, `${l.id}: ${term}`);
  });
});

const memory = (data = {}) => ({
  get: (key, fallback) => data[key] ?? fallback, set: (key, value) => { data[key] = String(value); },
  json: (key, fallback) => { try { return JSON.parse(data[key]) ?? fallback; } catch { return fallback; } },
});

test('search: a lesson is found by its title and by other names of its subject', () => {
  for (const all of [ru, en]) {
    const parts = all.map((l) => ({ kind: 'lesson', title: l.title, text: l.short, also: [...l.terms, ...l.also].join(' '), id: l.id }));
    for (const l of all) { assert.equal(find(l.title, parts)[0].id, l.id, l.title); for (const name of l.also) assert.ok(find(name, parts).some((p) => p.id === l.id), name); }
  }
});

// Every generator of course/review.js on many seeds: the answer is accepted, computed in another way it is the same, traps are not right answers.
REVIEW.forEach((maker, k) => {
  const stageOf = (all, id) => all.find((l) => l.id === id)?.stage;
  test(`review ${k + 1}: ${maker.lesson}`, () => {
    assert.ok(stageOf(ru, maker.lesson), 'no such lesson');
    const texts = new Set(), traps = new Map();
    for (let seed = 1; seed <= 40; seed++) {
      const [a, b] = [0, 1].map((l) => makeProblem(maker, seed, l));
      texts.add(a.title);
      for (const [p, l] of [[a, 0], [b, 1]]) {
        const all = [p.title, p.solution, ...(p.options || []).flatMap((o) => [o.text, o.why]), ...(p.spec?.wrong || []).map((w) => w.say)].join(' ');
        assert.ok(!/undefined|NaN|\$|\[object/.test(all), all);
        if (l) assert.ok(!/[А-Яа-яЁё]/.test(all), `Cyrillic: ${all}`);
        for (const [, tex] of all.matchAll(/<span class="tex">(.*?)<\/span>/g)) katex.renderToString(tex.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'), { throwOnError: true, strict: 'ignore' });
      }
      if (a.options) { assert.equal(a.options.filter((o) => o.right).length, 1, a.title); continue; }
      const r = checkAnswer(a.spec, a.spec.answer);
      assert.equal(r.status, 'right', `${a.title}: ${a.spec.answer}: ${r.say}`);
      assert.deepEqual([b.spec.answer, b.verify], [a.spec.answer, a.verify]);
      assert.ok(a.verify, 'no verify');
      verify({ title: `${a.title} [${a.spec.answer}]`, ...a.spec, verify: a.verify });
      a.spec.wrong.forEach((w, n) => {
        const got = checkAnswer(a.spec, w.value);
        assert.notEqual(got.status, 'error', `${a.title}: ${w.value}: ${got.say}`);
        const [count, all] = traps.get(n) || [0, 0];
        traps.set(n, [count + (got.status === 'wrong'), all + 1]);
      });
    }
    assert.ok(texts.size > 3, 'too few variants');
    for (const [n, [count, all]] of traps) assert.ok(count >= 0.7 * all, `trap ${n + 1} coincides with the answer too often`);
  });
});

test('review: every section has enough problems, a set does not depend on the language', () => {
  for (const stage of new Set(ru.map((l) => l.stage))) {
    const set = makeSet(REVIEW, (id) => ru.find((l) => l.id === id).stage, stage, 5), k = ru.findIndex((l) => l.stage === stage);
    assert.ok(set.length >= (ru.length > 5 ? 6 : 1), `${stage}: ${set.length}`); // a course that has just begun may have fewer
    assert.equal(new Set(set.map((s) => s.maker)).size, set.length);
    assert.deepEqual(makeSet(REVIEW, (id) => en.find((l) => l.id === id).stage, en[k].stage, 5), set);
  }
  const r = dice(3), many = Array.from({ length: 500 }, () => r.other(-2, 2, 1));
  assert.deepEqual([...new Set(many)].sort(), [-1, -2, 2]);
});

test('progress: a problem solved with help', () => {
  const lessons = [{ id: 'a', tasks: 2 }, { id: 'b', tasks: 3 }], p = createProgress(memory(), lessons), q = createProgress(memory(), lessons);
  p.solve('a', 0, true); p.solve('a', 1); p.solve('a', 1, true); p.solve('b', 2, true);
  assert.deepEqual([[...p.helpedIn('a')], [...p.solvedIn('a')], p.isDone('a')], [[0], [0, 1], true]);
  q.read(p.code()).apply();
  assert.deepEqual([[...q.helpedIn('a')], [...q.helpedIn('b')]], [[0], [2]]);
  p.solve('a', 0);
  assert.equal(p.helpedIn('a').size, 0);
});

test('progress: where to continue, a link to another device', () => {
  const lessons = [{ id: 'a', tasks: 2 }, { id: 'b', tasks: 3 }, { id: 'c', tasks: 1 }, { id: 'd', tasks: 2 }], p = createProgress(memory(), lessons);
  assert.deepEqual([p.empty, p.next()], [true, { id: 'a', kind: 'start' }]);
  p.visit('b');
  assert.deepEqual(p.next(), { id: 'b', kind: 'resume' }); // the lesson left, although the first one is not finished
  for (const n of [0, 1, 2]) p.solve('b', n);
  p.solve('a', 1); p.setPlace('a', 7);
  assert.deepEqual([p.isDone('b'), p.isDone('a'), p.place('a'), p.next().id], [true, false, 7, 'c']);

  const other = createProgress(memory(), lessons);
  other.solve('d', 0); other.mark('d', true);
  const gift = other.read(p.code());
  assert.deepEqual([gift.lessons, gift.tasks], [1, 4]);
  assert.equal(other.isDone('b'), false); // nothing changes before the consent
  gift.apply();
  assert.deepEqual([other.isDone('b'), other.isDone('d'), [...other.solvedIn('a')], other.last], [true, true, [1], 'b']);
  const size = ({ lessons: l, tasks }) => [l, tasks], code = (v) => Buffer.from(JSON.stringify(v)).toString('base64url');
  assert.deepEqual(size(other.read(p.code())), [0, 0]);
  for (const bad of ['', '%%%', 'abc', code(5), code({ d: 1 })]) assert.equal(other.read(bad), null, bad);
  assert.deepEqual(size(other.read(code({ d: ['nope', '<b>'], s: { a: 1 << 30, nope: 1, d: 'x' }, l: 'nope' }))), [0, 0]);
  for (const l of lessons) p.mark(l.id, true);
  assert.equal(p.next().kind, 'repeat');
  assert.equal(createProgress(memory({ done: '7', solved: '[1]', places: 'x' }), lessons).empty, true);
});

test('author, contact and links between the courses', () => {
  const others = COURSES.filter((c) => c.folder !== COURSE.folder);
  assert.ok(others.length && others.every((c) => c.ru.length === 2 && c.en.length === 2 && urlOf(c.folder).endsWith(`/${c.folder}/`)));
  assert.match(contactOf(COURSE.folder), /^https:\/\//); assert.match(AUTHOR.github, /^https:\/\//);
  const { html } = parseLesson(`title: t\n\nСм. «Контур», «${COURSE.ru.brand}» и «матрицу».`, '01-t.md');
  assert.ok(html.includes('«<a href="https://aldabergenov1.github.io/complex-desmos/">Контур</a>»') && html.includes(`«${COURSE.ru.brand}»`) && html.includes('«матрицу»'), html);
});

test('the map has a link to every lesson, the config has both languages', () => {
  assert.deepEqual(Object.keys(COURSE.en), Object.keys(COURSE.ru));
  assert.ok(!/[А-Яа-яЁё]/.test(Object.values(COURSE.en).join('')));
  for (const [lang, lessons] of [['ru', ru], ['en', en]]) {
    const html = drawMap({ lessons, isDone: (id) => id === lessons[0].id, here: lessons.at(-1).id, dark: false, t: { ...TEXT[lang], ...COURSE[lang] } });
    lessons.forEach((l, k) => assert.ok(html.includes(`href="#lesson/${l.id}" data-k="${k}"`), l.id));
    assert.ok(!/undefined|NaN/.test(html));
    assert.ok(/class="node[^"]*done/.test(html) && /class="node[^"]*here/.test(html));
  }
});
