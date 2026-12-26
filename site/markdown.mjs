// Lesson (.md) -> HTML. A formula stays TeX inside <span class="tex">, and typeset() in site.js renders the open lesson:
// ready-made formulas of all lessons weigh 18 MB, too much for a phone. Here KaTeX only checks that they are correct.
//
// A block starts with "::: kind Title" and ends with a ":::" line.
//   def      a definition or a theorem
//   example  a worked example
//   more     collapsed details
//   guess    "guess first": a question, a --- line, the answer (revealed by a button)
//   try      an experiment; the first line "scene: {…}" is loaded into the calculator;
//            its keys that begin with "expect" are for test/engine.mjs and are not sent to the reader
//            A scene told in steps (engine/script.js) has captions in both languages: "say": ["по-русски", "in English"]
//   do       a calculator task: scene, then "check: I = 4πi; J = 0" (a semicolon inside [ ] does not divide) and, if needed, "keep: f(z) = 1/z"
//   quiz     options "- [x] answer :: explanation"
//   input    a typed answer: "answer: …", "var: z" for functions, traps "wrong: value :: explanation",
//            a hint "hint: …", and the solution after a blank line
//
// The header may have a line "optional: yes": the rest of the course does not need this lesson, and the reader is told so.
// The header may have a line "terms: a; b": entries of the index besides the titles of definitions.
//
// The header may have a line "also: a; b": other names of the same things, only for the search. They need not occur in the text.
//
// An English lesson does not repeat scenes and answers: it takes them from the Russian one in order (parameter base).
// The name of another course in quotation marks, «Базис» or “Basis”, becomes a link to it, see author.js.
import { createRequire } from 'node:module';
import { COURSES, urlOf } from './author.js';
import { COURSE } from '../course/config.js';
const katex = createRequire(import.meta.url)('../vendor/katex/katex.min.cjs');

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = (value) => escape(JSON.stringify(value)).replace(/"/g, '&quot;');

function render(text, where) {
  const math = [];
  const tex = (code, displayMode) => {
    katex.renderToString(code.trim(), { displayMode, throwOnError: true, strict: (c) => (c === 'unicodeTextInMathMode' ? 'ignore' : 'warn') });
    math.push(`<span class="tex${displayMode ? ' display' : ''}">${escape(code.trim())}</span>`);
    return `\u0001${math.length - 1}\u0002`;
  };
  const inline = (s) => escape(s)
    .replace(/([«“])([\p{L}]+)([»”])/gu, (all, open, name, close) => { const to = COURSES.find((c) => c.names.test(name) && c.folder !== COURSE.folder); return to ? `${open}<a href="${urlOf(to.folder)}">${name}</a>${close}` : all; })
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\s][^*]*)\*/g, '<em>$1</em>');
  const cells = (line) => line.replace(/^\||\|$/g, '').split('|').map((c) => inline(c.trim()));
  const list = (lines, tag, mark) => `<${tag}>${lines.map((l) => `<li>${inline(l.replace(mark, ''))}</li>`).join('')}</${tag}>`;

  try {
    text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, c) => `\n\n${tex(c, true)}\n\n`).replace(/\$([^$]+)\$/g, (_, c) => tex(c, false));
  } catch (e) { throw new Error(`${where}: ${e.message}`); }

  text = text.replace(/^(?!- |\d+\. )(.+)\n(?=(?:- |\d+\. ))/gm, '$1\n\n'); // a list right under its introduction
  const html = text.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean).map((b) => {
    if (/^\u0001\d+\u0002$/.test(b) && math[+b.slice(1, -1)].startsWith('<span class="tex display">')) return `<div class="formula">${b}</div>`;
    if (b.startsWith('## ')) return `<h2>${inline(b.slice(3))}</h2>`;
    const lines = b.split('\n');
    if (lines.every((l) => l.startsWith('- '))) return list(lines, 'ul', /^- /);
    if (lines.every((l) => /^\d+\. /.test(l))) return list(lines, 'ol', /^\d+\. /);
    if (lines[0].startsWith('|')) {
      const [head, , ...rows] = lines.map(cells);
      return `<div class="table"><table><thead><tr>${head.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
    return `<p>${inline(lines.join(' '))}</p>`;
  }).join('\n');
  // A comma or a period after a short formula stays with it; a long formula may still be broken between lines.
  return html.replace(/\u0001(\d+)\u0002([.,;:!?)»”]+)?/g, (_, k, mark = '') => (mark && math[+k].length < 43 ? `<span class="joined">${math[+k]}${mark}</span>` : math[+k] + mark));
}

const unwrap = (html) => html.replace(/^<p>([\s\S]*)<\/p>$/, '$1');

// "key: value" lines at the start of a block. Returns [{ key: [values] }, rest].
function readFields(body, keys) {
  const fields = {}, lines = body.split('\n');
  while (lines.length) {
    const m = /^(\w+): (.*)$/.exec(lines[0]);
    if (!m || !keys.includes(m[1])) break;
    (fields[m[1]] ??= []).push(m[2].trim());
    lines.shift();
  }
  return [fields, lines.join('\n')];
}

/** { id, title, stage, short, html, scenes, quizzes, inputs, tasks } */
export function parseLesson(source, file, base = null) {
  source = source.replace(/\r\n/g, '\n');
  const [head, ...rest] = source.split('\n\n');
  const meta = Object.fromEntries(head.split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]));
  const scenes = [], quizzes = [], inputs = [];
  let tasks = 0, html = '';
  const md = (text) => render(text, file);
  const task = (kind, spec, name, inner) => `<section class="task ${kind}" data-kind="${kind}" data-task="${tasks++}"${spec}><h3>${name}</h3>${inner}</section>`;

  const blocks = {
    def: (name, body) => `<section class="def"><h3>${name}</h3>${md(body)}</section>`,
    example: (name, body) => `<section class="example"><h3>${name}</h3>${md(body)}</section>`,
    more: (name, body) => `<details><summary>${name}</summary>${md(body)}</details>`,

    guess: (name, body, title) => {
      const [question, answer] = body.split('\n---\n');
      if (!answer) throw new Error(`${file}: "${title}" has no answer after ---`);
      return `<section class="guess"><h3>${name}</h3>${md(question)}<div class="reply" hidden>${md(answer)}</div></section>`;
    },

    try: (name, body, title) => {
      const [fields, text] = readFields(body, ['scene']);
      const scene = addScene(title, fields);
      return `<section class="try" data-scene="${attr(scene)}"><h3>${name}</h3>${md(text)}</section>`;
    },

    do: (name, body, title) => {
      const [fields, text] = readFields(body, ['scene', 'check', 'keep']);
      const scene = addScene(title, fields), entry = scenes.at(-1), from = base?.scenes[scenes.length - 1];
      entry.checks = fields.check ? fields.check[0].split(/;(?![^[]*\])/).map((c) => c.trim()) : from.checks;
      entry.keep = fields.keep ?? from?.keep ?? [];
      return task('do', ` data-scene="${attr(scene)}" data-spec="${attr({ checks: entry.checks, keep: entry.keep })}"`, name, md(text));
    },

    quiz: (name, body, title) => {
      const options = body.split('\n').filter(Boolean).map((line) => {
        const m = /^- \[( |x)\] (.+?) :: (.+)$/.exec(line);
        if (!m) throw new Error(`${file}: bad option "${line}"`);
        return { right: m[1] === 'x', text: m[2], why: m[3] };
      });
      quizzes.push({ title, options });
      return task('quiz', '', name, options.map((o) => `<button type="button" class="option" data-right="${o.right}">${unwrap(md(o.text))}</button><div class="why" hidden>${md(o.why)}</div>`).join(''));
    },

    input: (name, body, title) => {
      const [fields, solution] = readFields(body, ['answer', 'var', 'wrong', 'hint', 'verify']);
      const from = base?.inputs[inputs.length];
      if (!fields.answer && !from) throw new Error(`${file}: task "${title}" has no answer`);
      const wrong = (fields.wrong || []).map((line, k) => {
        const [value, say] = line.includes(' :: ') ? line.split(' :: ') : [from?.wrong[k]?.value, line];
        if (!value) throw new Error(`${file}: bad trap "${line}"`);
        return { value, say: unwrap(md(say)) };
      });
      const spec = { answer: fields.answer?.[0] ?? from.answer, variable: fields.var?.[0] ?? from?.variable, wrong };
      inputs.push({ title, ...spec, verify: fields.verify?.[0] });
      const hint = fields.hint ? `<div class="hint" hidden>${md(fields.hint[0])}</div>` : '';
      return task('input', ` data-spec="${attr(spec)}"`, name, `${hint}<div class="solution" hidden>${md(solution)}</div>`);
    },
  };

  /** The scene for the reader: captions of the steps in one language. */
  const told = (scene) => (scene.steps ? { ...scene, steps: scene.steps.map((step) => {
    if (step.say?.length !== 2 || !step.say.every((s) => typeof s === 'string')) throw new Error(`${file}: a step needs "say": ["по-русски", "in English"]`);
    return { ...step, say: step.say[base ? 1 : 0] };
  }) } : scene);

  function addScene(title, fields) {
    const from = base?.scenes[scenes.length];
    if (!fields.scene) {
      if (!from) throw new Error(`${file}: block "${title}" has no scene`);
      scenes.push({ ...from, title });
      return told(from.scene);
    }
    const all = Object.entries(JSON.parse(fields.scene[0])), forTests = ([key]) => key.startsWith('expect');
    const scene = Object.fromEntries(all.filter((e) => !forTests(e)));
    scenes.push({ title, scene, ...Object.fromEntries(all.filter(forTests)) });
    return told(scene);
  }

  const parts = rest.join('\n\n').split(/^::: *(\w+) (.+)\n([\s\S]*?)\n:::$/m);
  for (let k = 0; k < parts.length; k += 4) {
    html += md(parts[k]);
    if (k + 1 >= parts.length) break;
    const [kind, title, body] = parts.slice(k + 1, k + 4);
    if (!blocks[kind]) throw new Error(`${file}: unknown block ${kind}`);
    html += blocks[kind](unwrap(md(title)), body, title);
  }
  if (/:::/.test(html)) throw new Error(`${file}: unclosed block :::`);
  return { id: file.replace(/^\d+-|\.md$/g, ''), ...meta, optional: meta.optional === 'yes', terms: meta.terms ? meta.terms.split('; ') : [], also: meta.also ? meta.also.split('; ') : [], html, scenes, quizzes, inputs, tasks };
}
