// The roadmap: a walking map. Heights are a real function of two variables, so the level lines, the shades and the arrow of the gradient are
// computed from it, and the way through the lessons climbs its hills.
import { arrow, clamp, mix, nearest, nodes, path, radius, spot } from '../site/picture.js';

const LAND = 620; // side of the square on which the heights are given; the picture may stretch it
const HILLS = [[140, 160, 105, 110, 0.44], [205, 455, 90, 115, 0.46], [435, 215, 135, 130, 0.92], [485, 500, 100, 85, 0.44], [40, 600, 120, 105, -0.42], [365, 420, 60, 70, -0.15], [330, 40, 80, 60, -0.1], [600, 40, 90, 70, -0.12]]; // center, half-widths, height
const WAY = [[62, 465], [115, 392], [58, 315], [75, 225], [140, 158], [190, 80], [280, 52], [292, 140], [232, 222], [172, 298], [218, 372], [178, 450], [205, 540], [298, 575], [325, 490], [285, 400], [318, 312], [388, 248], [445, 185], [535, 130], [570, 225], [512, 312], [562, 405], [482, 480]];
const WATER = 0.12, GAP = 0.06; // everything below the first is a lake; the second is the step between the level lines
const COLORS = {
  light: [[176, 212, 226], [166, 203, 168], [192, 214, 160], [226, 221, 160], [234, 202, 136], [214, 164, 112], [226, 200, 178], [250, 248, 244]],
  dark: [[33, 66, 84], [44, 84, 74], [70, 102, 72], [112, 122, 78], [142, 122, 80], [160, 118, 84], [196, 176, 158], [226, 222, 216]],
};

/** Height of the land, about a kilometer in a unit. */
export function height(x, y) {
  let s = 0.24 + 0.016 * Math.sin(x / 31 + y / 47) + 0.012 * Math.sin(y / 25 - x / 43);
  for (const [a, b, c, d, h] of HILLS) s += h * Math.exp(-(((x - a) / c) ** 2) - ((y - b) / d) ** 2);
  return s;
}

/** The way as a smooth line through its corners. */
const TRAIL = WAY.slice(0, -1).flatMap((p, i) => {
  const a = WAY[Math.max(0, i - 1)], b = WAY[i + 1], c = WAY[Math.min(WAY.length - 1, i + 2)];
  return Array.from({ length: 20 }, (_, j) => { const s = j / 20; return [0, 1].map((m) => 0.5 * (2 * p[m] + (b[m] - a[m]) * s + (2 * a[m] - 5 * p[m] + 4 * b[m] - c[m]) * s * s + (3 * p[m] - a[m] - 3 * b[m] + c[m]) * s ** 3)); });
}).concat([WAY.at(-1)]);

/** Size of the picture, places of n lessons at equal steps of the way and the radius of their circles. A phone gets a picture of its own: smaller, taller, with larger numbers. */
export function layout(n, phone = false) {
  const [width, tall] = phone ? [340, 410] : [620, 600], to = ([x, y]) => [x * width / LAND, y * tall / LAND], trail = TRAIL.map(to);
  const length = [0]; for (let i = 1; i < trail.length; i++) length.push(length[i - 1] + Math.hypot(trail[i][0] - trail[i - 1][0], trail[i][1] - trail[i - 1][1]));
  const points = Array.from({ length: n }, (_, k) => {
    const l = n > 1 ? length.at(-1) * k / (n - 1) : 0, i = Math.max(1, length.findIndex((v) => v >= l - 1e-9)), s = (l - length[i - 1]) / (length[i] - length[i - 1]);
    return [0, 1].map((m) => mix(trail[i - 1][m], trail[i][m], s));
  });
  return { width, tall, trail, points, size: radius(points, phone ? 12.5 : 16) };
}

/**
 * Markup of the map. The shell expects links a.node with data-k, the number of the lesson from zero.
 * lessons: [{ id, title, stage }]; isDone(id); here: id of the lesson where the reader stopped, or null; dark: theme; phone: a narrow screen; t: texts.
 */
export function drawMap(props) {
  const { width, tall, trail, points, size } = layout(props.lessons.length, props.phone), way = path(trail);
  return `<svg class="${props.phone ? 'small' : ''}" viewBox="0 0 ${width} ${tall}" role="group" aria-label="${props.t.mapLabel}"><path class="way under" d="${way}"/><path class="way" d="${way}"/><g class="gradient"><path class="stem"/><path/></g>${nodes(props, points, size)}</svg>`;
}

/**
 * Heights in the nodes of a grid w by h over the whole land, (w + 1) numbers in a row. The same as height(), but hills and ripples are products
 * of a function of x and a function of y, so exponents and sines are taken only along the sides.
 */
export function heights(w, h) {
  const row = w + 1, field = new Float32Array(row * (h + 1)).fill(0.24), xs = Array.from({ length: w + 1 }, (_, i) => (i * LAND) / w), ys = Array.from({ length: h + 1 }, (_, j) => (j * LAND) / h);
  const { sin, cos, exp } = Math, add = (fx, fy, size) => {
    const across = Float64Array.from(xs, fx);
    for (let j = 0; j <= h; j++) { const k = size * fy(ys[j]); for (let i = 0, o = j * row; i <= w; i++, o++) field[o] += k * across[i]; }
  };
  add((x) => sin(x / 31), (y) => cos(y / 47), 0.016); add((x) => cos(x / 31), (y) => sin(y / 47), 0.016);
  add((x) => cos(x / 43), (y) => sin(y / 25), 0.012); add((x) => sin(x / 43), (y) => cos(y / 25), -0.012);
  for (const [a, b, c, d, size] of HILLS) add((x) => exp(-(((x - a) / c) ** 2)), (y) => exp(-(((y - b) / d) ** 2)), size);
  return field;
}

const reliefs = new Map(), fields = new Map(); // a painted land for each size and theme, and its heights, common for both themes

/** The land as a canvas: colors by height, light from the upper left corner, level lines, every fifth of them bold. */
function relief(width, tall, dark) {
  const key = `${width} ${dark}`;
  if (reliefs.has(key)) return reliefs.get(key);
  const Q = 2, w = width * Q, h = tall * Q, canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
  canvas.setAttribute('aria-hidden', 'true');
  reliefs.set(key, canvas);
  setTimeout(() => paint(canvas, w, h, dark)); // the page is shown first
  return canvas;
}
function paint(canvas, w, h, dark) {
  if (!fields.has(w)) fields.set(w, heights(w, h));
  const ctx = canvas.getContext('2d'), image = ctx.createImageData(w, h), sx = LAND / w, sy = LAND / h, row = w + 1, field = fields.get(w), colors = COLORS[dark ? 'dark' : 'light'];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const o = j * row + i, z = field[o], dx = field[o + 1] - z, dy = field[o + row] - z, water = z < WATER, level = z / GAP, line = Math.round(level), bold = line % 5 === 0;
    const band = water ? 0 : clamp(0.14 + 0.74 * (Math.floor(level) * GAP - WATER), 0, 0.999) * (colors.length - 1), n = Math.floor(band);
    const light = water ? 1 : clamp(1 - 26 * (dx / sx + dy / sy), 0.72, 1.16), away = Math.abs(level - line) * GAP / (Math.hypot(dx, dy) + 1e-7); // distance to the line in pixels
    const ink = water && line < 2 ? 0 : clamp((bold ? 2 : 1.25) - away, 0, 1) * (bold ? 0.62 : 0.36), p = 4 * (j * w + i);
    for (let c = 0; c < 3; c++) image.data[p + c] = mix(clamp(mix(colors[n][c], colors[n + 1][c], band - n) * light, 0, 255), dark ? 18 : 92 - 22 * c, ink);
    image.data[p + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
}

/** Makes the map answer to the hand, see showPicture in site/site.js. The arrow of the gradient stands under the pointer or at the chosen lesson. */
export function liveMap(svg, { lessons, dark, phone, note, t }) {
  const { width, tall, points, size } = layout(lessons.length, phone), [stem, tip] = svg.querySelectorAll('.gradient path');
  svg.before(relief(width, tall, dark));
  const z = (x, y) => height(x * LAND / width, y * LAND / tall);
  let chosen = 0;
  const show = (p) => {
    const g = [z(p[0] + 0.5, p[1]) - z(p[0] - 0.5, p[1]), z(p[0], p[1] + 0.5) - z(p[0], p[1] - 0.5)], m = Math.hypot(...g) + 1e-9, l = 1.9 * size + clamp(7000 * m * width / LAND, 0, 50);
    const [a, b] = arrow(p, [p[0] + g[0] / m * l, p[1] + g[1] / m * l], phone ? 6 : 7);
    stem.setAttribute('d', a); tip.setAttribute('d', b);
    note(t.heightHere(Math.round(1000 * z(...p))));
  };
  svg.addEventListener('pointermove', (e) => { const p = spot(svg, e), { k, d } = nearest(points, p); if (d > 1.5 * size) show(p); else show(points[k]); });
  svg.addEventListener('pointerleave', () => show(points[chosen]));
  return (k) => { chosen = k; show(points[k]); };
}
