// Tools for a roadmap that answers to the hand. course/map.js takes from here what it needs.

export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const mix = (a, b, s) => a + (b - a) * s;
const f1 = (x) => x.toFixed(1);

/** A broken line through the points, for the attribute d. */
export const path = (points, closed = false) => `M${points.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L')}${closed ? 'Z' : ''}`;
/** An arrow as two values of d: the stem and the tip. size: half of the width of the tip. */
export function arrow(a, b, size) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = (b[0] - a[0]) / d, y = (b[1] - a[1]) / d, c = [b[0] - 2 * size * x, b[1] - 2 * size * y];
  return [path([a, c]), path([b, [c[0] - size * y, c[1] + size * x], [c[0] + size * y, c[1] - size * x]], true)];
}
export const shift = ([x, y]) => `translate(${f1(x)} ${f1(y)})`;
/** A number for the reader: a comma in Russian, a point in English, a real minus. */
export const number = (x, digits, locale) => { const s = Math.abs(x).toFixed(digits); return `${x < 0 && Number(s) ? '−' : ''}${locale === 'ru' ? s.replace('.', ',') : s}`; };

/** Links to the lessons as circles with numbers, at the given points. The arguments are those of drawMap. */
export function nodes({ lessons, isDone, here, t }, points, r) {
  return lessons.map((l, k) => {
    const state = [l.id === here && 'here', isDone(l.id) && 'done', l.optional && 'optional'].filter(Boolean).join(' ');
    const label = `${t.lesson(k + 1)}: ${l.title}${l.optional ? `, ${t.optional}` : ''}${isDone(l.id) ? `, ${t.done}` : ''}${l.id === here ? `, ${t.here}` : ''}`;
    return `<a class="node ${state}" href="#lesson/${l.id}" data-k="${k}" aria-label="${label}" transform="${shift(points[k])}"><circle r="${f1(r)}"/><text style="font-size: ${f1(1.05 * r)}px">${k + 1}</text></a>`;
  }).join('');
}

/** The largest radius, not above the given one, with which circles at the points do not touch. */
export function radius(points, most) {
  let least = Infinity;
  points.forEach((p, i) => points.slice(0, i).forEach((q) => { least = Math.min(least, Math.hypot(p[0] - q[0], p[1] - q[1])); }));
  return Math.min(most, 0.465 * least);
}

export function nearest(points, [x, y]) {
  return points.reduce((best, p, k) => { const d = Math.hypot(p[0] - x, p[1] - y); return d < best.d ? { k, d } : best; }, { k: 0, d: Infinity });
}

/** Where a mouse or a finger is, in the units of the picture. */
export function spot(svg, { clientX, clientY }) {
  const p = new DOMPoint(clientX, clientY).matrixTransform(svg.getScreenCTM().inverse());
  return [p.x, p.y];
}

/** Calls move(point) while the handle is dragged. The handle needs the class "handle". */
export function drag(svg, handle, move) {
  const go = (e) => move(spot(svg, e)), stop = () => handle.removeEventListener('pointermove', go);
  handle.addEventListener('pointerdown', (e) => { handle.setPointerCapture(e.pointerId); e.preventDefault(); handle.addEventListener('pointermove', go); });
  for (const end of ['pointerup', 'pointercancel']) handle.addEventListener(end, stop);
}

/**
 * Choice of a lesson along a curve. A mouse chooses when it comes near; a finger that starts near the curve slides along it, elsewhere it
 * scrolls the page. points(): places of the lessons now; pick(k); busy(point): something else is taken by the hand here.
 */
export function slide(svg, points, pick, busy = () => false) {
  const REACH = 40; let sliding = false;
  const choose = (p) => { const { k, d } = nearest(points(), p); if (d < REACH) pick(k); return d < REACH; };
  svg.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !e.buttons) choose(spot(svg, e)); });
  svg.addEventListener('touchstart', (e) => {
    const p = spot(svg, e.touches[0]), handle = e.target.classList.contains('handle');
    sliding = !handle && e.touches.length === 1 && !busy(p) && choose(p);
    if (sliding || handle) e.preventDefault(); // otherwise the page would scroll under the finger
  }, { passive: false });
  svg.addEventListener('touchmove', (e) => { if (sliding) { e.preventDefault(); pick(nearest(points(), spot(svg, e.touches[0])).k); } }, { passive: false });
}

/** A number that moves to its new value smoothly: draw(value) is called on the way. Returns to(value). */
export function glide(svg, value, draw, ms = 420) {
  let from = value, goal = value, start = 0, running = false;
  const step = (now) => {
    if (!svg.isConnected) return;
    const s = clamp((now - start) / ms, 0, 1);
    draw(value = mix(from, goal, 1 - (1 - s) ** 3));
    if (s < 1) requestAnimationFrame(step); else running = false;
  };
  draw(value);
  return (next) => {
    if (document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) { draw(value = from = goal = next); return; }
    from = value; goal = next; start = performance.now();
    if (!running) { running = true; requestAnimationFrame(step); }
  };
}
