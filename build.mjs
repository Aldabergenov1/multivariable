// Puts the course into course.html with the calculator inside; it opens with a double click.
// With --pages the same file goes to _site/index.html for GitHub Pages.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { page, script, style } from './calculator/bundle.mjs';
import { COURSE } from './course/config.js';
import { AUTHOR, urlOf } from './site/author.js';
import { readCourse } from './site/course.mjs';

const root = new URL('./', import.meta.url), read = (path) => readFileSync(new URL(path, root), 'utf8');
const closeSafe = (text) => text.replaceAll('</script', '<\\/script');

const course = readCourse();
const list = Object.fromEntries(Object.entries(course).map(([lang, all]) => [lang, all.map(({ id, title, stage, short, tasks, book, terms, also, optional }) => ({ id, title, stage, short, tasks, book, terms, also, optional }))]));
const texts = Object.entries(course).flatMap(([lang, all]) => all.map((l) => `<script type="text/html" data-lang="${lang}" data-id="${l.id}">${closeSafe(l.html)}</script>`)).join('\n');

const unused = /KaTeX_(Caligraphic|Fraktur|SansSerif|Script|Typewriter)/; // and of the other fonts only woff2
const katexCss = style(root, 'vendor/katex/katex.min.css', (css) => css.replace(/@font-face\{[^}]*\}/g, (face) => (unused.test(face) ? '' : face.replace(/src:(url\([^)]+\.woff2\))[^}]*/, 'src:$1 format("woff2")'))));

// What messengers and search engines show for a link. The picture is course/preview.jpg, 1200 by 630.
const quoted = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'), url = urlOf(COURSE.folder), picture = existsSync(new URL('course/preview.jpg', root));
const meta = [
  `<meta name="description" content="${quoted(COURSE.ru.intro)}">`, `<meta name="author" content="${AUTHOR.name.en}">`, `<link rel="canonical" href="${url}">`,
  ...Object.entries({ type: 'website', title: `${COURSE.ru.brand}: ${COURSE.ru.about}`, description: COURSE.ru.intro, url, ...(picture && { image: `${url}preview.jpg`, 'image:width': 1200, 'image:height': 630 }), locale: 'ru_RU', 'locale:alternate': 'en_US' })
    .map(([key, value]) => `<meta property="og:${key}" content="${quoted(String(value))}">`),
  `<meta name="twitter:card" content="${picture ? 'summary_large_image' : 'summary'}">`,
].join('\n');

// The calculator is a page of its own in a frame. Scenes of the lessons live in one of its modes. The font it shares with the course is given to it
// by site.js: written twice, it would weigh as much as the whole engine.
const FONT = 'vendor/cmu/cmu.css', calculator = page(new URL('calculator/', root), FONT).replace('<html lang="ru">', `<html lang="ru" data-embedded="yes" data-mode="${COURSE.mode}">`);
const html = read('site/index.html')
  .replace('<!--META-->', () => meta)
  .replace('/*FONTS*/', () => style(root, `calculator/${FONT}`))
  .replace('/*STYLE*/', () => katexCss + read('site/site.css') + read('course/map.css'))
  .replace('<!--TITLE-->', () => COURSE.ru.site)
  .replace('<!--ICON-->', () => COURSE.icon)
  .replace('<!--LESSONS-->', () => texts)
  .replace('/*LIST*/null', () => closeSafe(JSON.stringify(list)))
  .replace('<!--CALC-->', () => closeSafe(calculator))
  .replace('/*KATEX*/', () => closeSafe(read('vendor/katex/katex.min.cjs')))
  .replace('/*SCRIPT*/', () => closeSafe(script(root, 'site/site.js')));

const name = process.argv.includes('--pages') ? '_site/index.html' : 'course.html', target = new URL(name, root);
mkdirSync(new URL('./', target), { recursive: true });
writeFileSync(target, html);
if (picture && name.startsWith('_site')) copyFileSync(new URL('course/preview.jpg', root), new URL('_site/preview.jpg', root));
console.log(`${name}: ${(html.length / 1024).toFixed(0)} KB, lessons: ${course.ru.length}`);
