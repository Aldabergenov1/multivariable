// The roadmap: a slope with level lines. A section is a line, a lesson is a mark on it, and the way goes from the foot to the top.

const wave = (x, j) => Math.sin(x / 78 + 0.5 + 0.28 * j) + 0.35 * Math.sin(x / 31 + 0.4 * j);

/** Marks in a square from -250 to 250, their radius, heights of the lines. rows: how many lessons each section has; a long one takes several lines. */
export function layout(rows) {
  const cap = Math.max(6, Math.ceil(Math.sqrt(rows.reduce((a, b) => a + b, 0))));
  const lines = rows.flatMap((n) => { const parts = Math.ceil(n / cap); return Array.from({ length: parts }, (_, k) => Math.floor((n + k) / parts)); });
  const gap = Math.min(110, 400 / lines.length), across = Math.min(110, 440 / Math.max(...lines)), swing = 0.17 * gap;
  const base = (j) => ((lines.length - 1) / 2 - j) * gap, y = (x, j) => base(j) + swing * wave(x, j);
  return {
    size: Math.min(26, 0.33 * across, 0.33 * gap), gap, lines: lines.length, y,
    points: lines.flatMap((n, j) => Array.from({ length: n }, (_, i) => { const x = (i - (n - 1) / 2) * across; return [x, y(x, j)]; })),
  };
}

/**
 * Markup of the map. The shell expects links a.node with data-k, the number of the lesson from zero.
 * lessons: [{ id, title, stage }]; isDone(id); here: id of the lesson where the reader stopped, or null; dark: theme; t: texts.
 */
export function drawMap({ lessons, isDone, here, t }) {
  const rows = [...new Set(lessons.map((l) => l.stage))].map((s) => lessons.filter((l) => l.stage === s).length);
  const { points, size, y, lines } = layout(rows), xs = Array.from({ length: 53 }, (_, k) => -260 + 10 * k);
  const trace = (j) => xs.map((x) => `${x} ${y(x, j).toFixed(1)}`).join(' L ');
  const land = Array.from({ length: lines }, (_, j) => `<path class="land" style="opacity: ${(0.1 + 0.4 / lines).toFixed(3)}" d="M ${trace(j)} L 260 -260 L -260 -260 Z"/>`).join(''); // each next step of the slope lies over the previous ones and is darker
  const levels = Array.from({ length: lines }, (_, j) => `<path class="level" d="M ${trace(j)}"/>`).join('');
  const nodes = lessons.map((l, k) => {
    const [x, h] = points[k], state = [l.id === here && 'here', isDone(l.id) && 'done'].filter(Boolean).join(' ');
    const label = `${t.lesson(k + 1)}: ${l.title}${isDone(l.id) ? `, ${t.done}` : ''}${l.id === here ? `, ${t.here}` : ''}`;
    return `<a class="node ${state}" href="#lesson/${l.id}" data-k="${k}" aria-label="${label}" transform="translate(${x.toFixed(1)} ${h.toFixed(1)})"><circle r="${size.toFixed(1)}"/><text style="font-size: ${size.toFixed(1)}px">${k + 1}</text></a>`;
  }).join('');
  return `<svg viewBox="-260 -260 520 520" role="group" aria-label="${t.mapLabel}">${land}${levels}${nodes}</svg>`;
}
