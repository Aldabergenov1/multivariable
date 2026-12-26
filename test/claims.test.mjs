// Mathematics promised in the lessons: numbers and identities from the texts are checked with the calculator.
import test from 'node:test';
import assert from 'node:assert/strict';
import { climbFrom, gradientAt, levelLine, levelStep, mainRange, sample } from '../calculator/subjects/surfaces/terrain.js';
import { mul } from '../calculator/engine/values.js';
import { criticalPoints, descent, hessian, kindOf, quadratic } from '../calculator/subjects/surfaces/extrema.js';
import { isMap, jacobian } from '../calculator/subjects/surfaces/warp.js';
import { cross } from '../calculator/subjects/surfaces/vector.js';
import { camera, paintSurface } from '../calculator/subjects/surfaces/surface.js';
import { EXAMPLES } from '../calculator/subjects/surfaces/examples.js';
import { drawMap, height, heights, layout } from '../course/map.js';
import { close, last, scene, testScene } from './engine.mjs';

const HILL = 'f(x, y) = 3 - x^2/4 - y^2/2', hill = (x, y) => 3 - x * x / 4 - y * y / 2, value = (...rows) => last(...rows).value;
const peaks = (x, y) => 2 * Math.exp(-((x + 1.5) ** 2) - y * y) + 1.5 * Math.exp(-((x - 1.2) ** 2) / 2 - (y - 0.5) ** 2);

test('claims made in the lessons', () => {
  close(value(HILL, 'grad(f, (2, 1))'), [-1, -1], 'the gradient of the hill');
  close([0, 2.356, 3.927].map((a) => value(HILL, `slope(f, (2, 1), ${a})`)), [-1, 0, Math.SQRT2], 'steps of the story', 1e-3);
  close(value('f(x, y) = x^2 y', 'grad(f, (1, 2))'), [4, 1], 'the road'); close(value('f(x, y) = x^2 y', 'dot(grad(f, (1, 2)), (3, 4))/5'), 16 / 5, 'the road'); close(value('sqrt(17)'), 4.12, 'the steepest', 1e-3);
  close(value(HILL, 'f(2, 1)'), 1.5, 'the level through p');
  assert.ok(peaks(-1.5, 0) > peaks(1.2, 0.5)); // the left peak is higher
  const ends = [[-0.6, -1.6], [0.8, -1.6]].map((p) => climbFrom(peaks, p, 0.02).at(-1)); assert.ok(ends[0][0] < -1 && ends[1][0] > 0.8); // different peaks
});

test('relief and map: numbers from the lessons', () => {
  const near = (rows, v, eps) => close(value(...[rows].flat()), v, `${rows}`, eps), shape = (...rows) => last(...rows).shape;
  const ISLE = 'f(x, y) = 2 - (x^2 - 1)^2 - y^2'; near([ISLE, 'f(0, 0)'], 1); near([ISLE, 'grad(f, (0, 0))'], [0, 0]); near([ISLE, 'f(1, 0)'], 2); near([ISLE, 'grad(f, (-1, 0))'], [0, 0]);
  close([0, Math.PI / 2].map((a) => shape(HILL, `slice(f, (1, 1), ${a})`).slope), [-0.5, -1], 'two sections'); close(shape('f(x, y) = x y/2', 'slice(f, (0.5, 1), 0)').slope, 0.5, 'the twist');
  near(['f(x, y) = x^2 y^3 - 4x', 'grad(f, (1.3, -0.7))'], [2 * 1.3 * -0.343 - 4, 3 * 1.69 * 0.49]);
  const fold = shape('slice(x y/(x^2 + y^2), (0, 0), 0.785398)'); assert.equal(fold.slope, null); for (const t of [-1, 0.01, 2]) close(fold.height(t), 0.5, 'along the diagonal', 1e-5);
  for (const k of [-2, 0.5, 1]) { const { height } = shape('f(x, y) = x^2 y/(x^4 + y^2)', `trail((t, ${k} t^2), f, -1, 1)`); for (const t of [0.01, 0.7]) close(height(t), k / (1 + k * k), 'along a parabola'); }
  for (const a of [0, 0.4, 2]) assert.ok(Math.abs(shape('f(x, y) = x^2 y/(x^4 + y^2)', `slice(f, (0, 0), ${a})`).height(1e-4)) < 1e-3); // every straight road leads to zero
  near('cross((-1, 2, 0), (-1, 0, 2))', [4, 2, 2]); const [u, v] = [[0.3, -1.2, 2], [1.1, 0.4, -0.6]], n = cross(u, v), dot = (a, b) => a.reduce((s, x, k) => s + x * b[k], 0);
  close([dot(u, n), dot(v, n)], [0, 0], 'across both'); close(dot(n, n), dot(u, u) * dot(v, v) - dot(u, v) ** 2, 'the area'); close(cross(v, u), n.map((x) => -x), 'the other order');
  const board = shape('tangent(x^2 + y^2, (1, 2))'); close([board.height, ...board.vector], [5, 2, 4], 'the board'); near('sqrt(3.2^2 + 3.9^2) - 5', 0.0448, 1e-4);
  assert.ok(scene(['cross((1, 2), (3, 4))']).items[0].error && scene(['plane((0, 0, 0), (1, 1, 1))']).items[0].error);
});

test('gradient and motion: numbers from the lessons', () => {
  const near = (rows, v, eps) => close(value(...[rows].flat()), v, `${rows}`, eps), shape = (...rows) => last(...rows).shape;
  const HELIX = 'r(t) = (2cos(t), 2sin(t), t/3)', OVAL = 'r(t) = (3cos(t), 1.5sin(t), 0)';
  for (const t of [-1, 0.4, 3]) { near([HELIX, `dot(velocity(r, ${t}), acceleration(r, ${t}))`], 0); near([HELIX, `acceleration(r, ${t})`], [-2 * Math.cos(t), -2 * Math.sin(t), 0]); }
  near([OVAL, 'dot(velocity(r, 0.4), acceleration(r, 0.4))/|velocity(r, 0.4)|'], (value(OVAL, '|velocity(r, 0.4001)|') - value(OVAL, '|velocity(r, 0.3999)|')) / 2e-4, 1e-5); // the part along the velocity changes the speed
  for (let q = 0; q < 4; q++) near([OVAL, `dot(velocity(r, ${q} pi/2), acceleration(r, ${q} pi/2))`], 0); // four right angles
  near(['r(t) = (5cos(3t), 5sin(3t), 0)', '|cross(velocity(r, 1), acceleration(r, 1))|/|velocity(r, 1)|^3'], 1 / 5); near('arc((cos(t), sin(t), t), 0, 2pi)', 2 * Math.SQRT2 * Math.PI);
  assert.equal(shape('curve((t, t^2), 0, 1)').way(1).length, 3); assert.ok(scene(['curve(t, 0, 1)']).items[0].error);
  near(['g(t) = cos(t)^2 + 3t^2', "g'(0.8)"], 6 * 0.8 - Math.sin(1.6));
  const OVAL2 = 'f(x, y) = (x^2 + x y + y^2)/3'; for (const p of ['(1, -2)', '(-1, 2)']) near([OVAL2, `(height(f, ${p}), implicit(f, ${p}))`], [1, 0]); near([OVAL2, 'grad(f, (2, -1))'], [1, 0]); assert.ok(scene([OVAL2, 'implicit(f, (2, -1))']).items[1].error);
  near(['g(r, t) = (r cos(t), r sin(t))', 'det(jacobian(g, (1.7, 0.6)))'], 1.7); near(['g(x, y) = (x + y^2/2, y + x^2/2)', 'det(jacobian(g, (2, 0.5)))'], 0);
  const outer = (u, v) => [u * v + v, u - v * v], inner = (x, y) => [x / 2 + y, x * y], p = [-1, 2]; close(mul(jacobian(outer, inner(...p)), jacobian(inner, p)), jacobian((x, y) => outer(...inner(x, y)), p), 'the chain rule in matrices');
  assert.ok(scene(['warp(x + y)']).items[0].error && scene(['warp((x, y), 1, 2)']).items[0].error); assert.equal(isMap(hill), false); assert.equal(isMap((x, y) => [x, y]), true);
});

test('peaks and descent: numbers from the lessons', () => {
  const near = (rows, v, eps) => close(value(...[rows].flat()), v, `${rows}`, eps), size = [-2.3, 2.3, -2.3, 2.3];
  const kinds = (f, box = size) => Object.fromEntries(criticalPoints(f, box).map(({ at, kind }) => [at.map((x) => Math.round(x * 1000) / 1000 + 0).join(), kind]));
  assert.deepEqual(kinds((x, y) => (x ** 3 - 3 * x + y ** 3 - 3 * y) / 3), { '-1,-1': 'peak', '-1,1': 'saddle', '1,-1': 'saddle', '1,1': 'pit' });
  assert.deepEqual(kinds((x, y) => x ** 3 / 3 - x * y + y * y / 2), { '0,0': 'saddle', '1,1': 'pit' }); assert.deepEqual(kinds((x, y) => x + y), {});
  const disk = (x, y) => x * x + 2 * y * y - 2 * x, rim = Array.from({ length: 3601 }, (_, k) => disk(2 * Math.cos((k * Math.PI) / 1800), 2 * Math.sin((k * Math.PI) / 1800)));
  close([disk(1, 0), Math.max(...rim), Math.min(...rim)], [-1, 9, 0], 'the disk', 1e-5); assert.ok(Math.max(...rim.map((_, k) => 4 + 4 * Math.sin((k * Math.PI) / 1800) ** 2)) <= 8 + 1e-9);
  for (const [b, kind] of [[0, 'pit'], [0.9, 'pit'], [1, ''], [1.5, 'saddle']]) assert.equal(kindOf(hessian((x, y) => (x * x + 2 * b * x * y + y * y) / 2, [0, 0])), kind);
  assert.equal(kindOf({ m: [[-3, 1], [1, -2]] }), 'peak'); for (const s of [1, -1]) assert.equal(kindOf(hessian((x, y) => x * x + s * y ** 4, [0, 0])), '');
  near(['f(x, y) = sin(x) y^3 + x^2 y', 'hessian(f, (0.7, -1.2))'], { m: [[Math.sin(0.7) * 1.728 - 2.4, Math.cos(0.7) * 4.32 + 1.4], [Math.cos(0.7) * 4.32 + 1.4, -7.2 * Math.sin(0.7)]] });
  const wavy = (x, y) => Math.sin(x) + Math.cos(2 * y) / 2 + (x * y) / 5, bowl = quadratic(wavy, [0.9, 0.6]), gap = (h) => Math.abs(wavy(0.9 + h, 0.6 + h) - bowl(0.9 + h, 0.6 + h)); assert.ok(gap(0.1) / gap(0.05) > 6); // an error of the third degree
  const bend = last('bend((x^2 + 3x y + y^2)/2, (0, 0), 0)').shape; close([bend.along(Math.PI / 4), bend.along((3 * Math.PI) / 4), bend.curve], [2.5, -0.5, 1], 'the bends');
  const mild = last('bend((x^2 + x y + y^2)/2, (0, 0), 0)').shape; assert.ok(mild.along((3 * Math.PI) / 4) > 0);
  for (const [t, k] of [[0.7854, 1], [2.3562, -1]]) { const p = `(2cos(${t}), 2sin(${t}))`; close(value(`grad(x y/2, ${p})`), value(`grad((x^2 + y^2)/4, ${p})`).map((x) => k * x), 'the arrows', 1e-4); }
  const ravine = (x, y) => (x * x + 8 * y * y) / 4, end = (h) => descent(ravine, [-3, 1], h, 25).at(-1);
  assert.ok(Math.abs(end(0.05)[1]) < 0.01 && Math.abs(end(0.05)[0]) > 1); assert.ok(Math.hypot(...end(0.4)) < 0.02); assert.ok(Math.abs(end(0.55)[1]) > 50);
  const pits = (x, y) => (x ** 4 - 4 * x * x + x) / 4 + y * y / 2, [left, right] = [-2, 2].map((x) => descent(pits, [x, 1.5], 0.1, 60).at(-1)); assert.ok(left[0] < -1 && right[0] > 1 && pits(...left) < pits(...right));
  const D = 'D = [-2, -1; -1, 0; 0, 0.5; 1, 2; 2, 2]', F = 'f(k, b) = miss(D, (k, b))'; near([D, F, 'grad(f, (0.8, 0.7))'], [0, 0]); near([D, F, 'after(f, (-1, 2), 0.2, 20)'], [0.8, 0.7], 1e-3); close(last(D, 'learn(D, (-1, 2), 0.1, 20)').shape.path.at(-1), [0.8, 0.7], 'the line has learned', 0.03);
  near(['p = (2.5, 1.25)', '(height((x^2 + 4y^2)/2, p), height(x + 2y, p))'], [6.25, 5]); assert.ok([2.3, 2.7].every((x) => (x * x + 4 * ((5 - x) / 2) ** 2) / 2 > 6.25));
  assert.ok(scene(['miss([1, 2, 3; 1, 2, 3], (1, 1))']).items[0].error);
});

test('multiple integrals: numbers from the lessons', () => {
  const near = (rows, v, eps) => close(value(...[rows].flat()), v, `${rows}`, eps), shape = (...rows) => last(...rows).shape, F = 'f(x, y) = (x^2 + y^2)/2', DOME = 'f(x, y) = 2 - (x^2 + y^2)/3';
  near([F, 'volume(f, 0, 2, 0, 2)'], 16 / 3); assert.ok(Math.abs(shape(F, 'columns(f, 0, 2, 0, 2, 4)').total / (16 / 3) - 1) < 0.02); close(shape(F, 'columns(f, 0, 2, 0, 2, 40)').total, 16 / 3, 'fine columns', 1e-3);
  near(['c = 0.3', 'volume(x + c, -1, 1, -1, 1)'], 1.2); const bell = value('polar(exp(-x^2 - y^2), 0, 1, 0, 2pi)'); assert.ok(bell > Math.PI / Math.E && bell < Math.PI); close(bell, Math.PI * (1 - 1 / Math.E), 'the bell');
  const T = 'f(x, y) = (x + y)/2'; near([T, 'volume(f, 0, x, 0, 2)'], 2); near([T, 'volumey(f, y, 2, 0, 2)'], 2); close([shape(T, 'sweep(f, 0, x, 0, 2)').total, shape(T, 'sweepy(f, y, 2, 0, 2)').total], [2, 2], 'both ways');
  near('volume(x + 2y, 0, 1, 0, 2)', 4); near('volume(1, -sqrt(4 - x^2), sqrt(4 - x^2), -2, 2)', 4 * Math.PI);
  near([DOME, 'polar(f, 0, 2, 0, 2pi)'], (16 * Math.PI) / 3); close(shape(DOME, 'fan(f, 0, 2, 0, 2pi, 20)').total, (16 * Math.PI) / 3, 'the fan', 2e-3); near('polar(exp(-x^2 - y^2), 0, 3, 0, 2pi)', Math.PI, 1e-3);
  assert.ok(shape('g(x, y) = (x^2 - y^2, 2x y)', 'tiles(g, 0, 1, 0, 1)').cells.length === 100); close(shape('g(x, y) = (x^2 - y^2, 2x y)', 'tiles(g, 0, 1, 0, 1)').area, 8 / 3, 'the petal', 4e-3); close(shape('tiles((3x cos(y), 2x sin(y)), 0, 1, 0, 2pi)').area, 6 * Math.PI, 'the ellipse');
  near('volume(x^2/2, 0, 2, 0, 2)', 8 / 3); near('volume(1 - x - y, 0, 1 - x, 0, 1)', 1 / 6);
  close(shape('cubes(4 - x^2 - y^2 - z^2, 2, 24)').total, (32 * Math.PI) / 3, 'the ball', 0.02); assert.ok(shape('cubes(1, 1, 4, 0)').count === 32);
  const place = (r, t, p) => [r * Math.sin(t) * Math.cos(p), r * Math.sin(t) * Math.sin(p), r * Math.cos(t)], at = [1.7, 0.8, 2.1], h = 1e-5, d = [0, 1, 2].map((k) => { const [a, b] = [1, -1].map((s) => place(...at.map((x, i) => x + (i === k ? s * h : 0)))); return a.map((x, i) => (x - b[i]) / (2 * h)); });
  close(cross(d[0], d[1]).reduce((s, x, k) => s + x * d[2][k], 0), 1.7 ** 2 * Math.sin(0.8), 'the cell of a ball', 1e-6);
  assert.ok(scene(['columns(1/x, 0, 2, 0, 2, 1)']).items[0].shape && scene(['columns(sqrt(x), -2, 2, 0, 2, 2)']).items[0].error);
});

test('flows: numbers from the lessons', () => {
  const near = (rows, v, eps) => close(value(...[rows].flat()), v, `${rows}`, eps), shape = (...rows) => last(...rows).shape, TAU = 2 * Math.PI;
  near(['F(x, y) = (y, x^2)', 'work((t, t^2), F, 0, 1)'], 5 / 6); near('work((2cos(t), 2sin(t)), (1, 0), 0, 2pi)', 0); near(['F(x, y) = (y, x^2)', 'work((t^3, t^6), F, 0, 1)'], 5 / 6); // the speed does not matter
  const ROAD = 'r(t) = (t, t/2 + k (4 - t^2)/4)', HILLY = ['f(x, y) = x/2 + x y/4', 'F(x, y) = grad(f, (x, y))', ROAD];
  for (const k of [-2, 0.3, 1]) { near([`k = ${k}`, ...HILLY, 'work(r, F, -2, 2)'], 2); near([`k = ${k}`, ROAD, 'F(x, y) = (y, x)', 'work(r, F, -2, 2)'], 0); }
  assert.ok(Math.abs(value('k = 1', ROAD, 'F(x, y) = (-y, x)/2', 'work(r, F, -2, 2)') - value('k = 0', ROAD, 'F(x, y) = (-y, x)/2', 'work(r, F, -2, 2)')) > 1);
  for (const [c, v] of [[0, TAU], [0.6, TAU], [1.6, 0]]) near([`c = ${c}`, 'F(x, y) = (-y, x)/(x^2 + y^2)', 'work((c + cos(t), sin(t)), F, 0, 2pi)'], v, 1e-3);
  near(['f(x, y) = x^2 y + y^3', 'grad(f, (1.2, -0.7))'], [2 * 1.2 * -0.7, 1.44 + 3 * 0.49]);
  const whirl = shape('F(x, y) = (-y, x)/2', 'whirls(F, -1.5, 1.5, -1.5, 1.5, 4)'); close([whirl.sum, whirl.edge], [9, 9], 'the cells and the edge'); const mixed = shape('F(x, y) = (0, x^2/2)', 'whirls(F, -0.5, 1.5, -1, 1, 6)'); close([mixed.sum, mixed.edge], [2, 2], 'both signs');
  near(['F(x, y) = (x - y, x + y)', 'work((2cos(t), 2sin(t)), F, 0, 2pi)'], 8 * Math.PI);
  near(['r(u, v) = ((2 + cos(v)) cos(u), (2 + cos(v)) sin(u), sin(v))', 'area(r, 0, 2pi, 0, 2pi)'], 8 * Math.PI ** 2); assert.equal(shape('r(u, v) = ((2 + cos(v)) cos(u), (2 + cos(v)) sin(u), sin(v))', 'sheet(r, 0, 2pi, 0, 2pi)').rim.length, 0);
  for (const a of [0, 0.7, 2]) near([`a = ${a}`, 'r(u, v) = (-u sin(a), u cos(a), v)', 'flux(r, (1, 0, 0), -1, 1, -1, 1)'], 4 * Math.cos(a));
  const BALL = 'r(u, v) = (c + sin(u) cos(v), sin(u) sin(v), cos(u))'; for (const [c, v] of [[0, 2 * TAU], [0.4, 2 * TAU], [1.7, 0]]) near([`c = ${c}`, BALL, 'F(x, y, z) = (x, y, z)/(x^2 + y^2 + z^2)^1.5', 'flux(r, F, 0, pi, 0, 2pi)'], v, 5e-3);
  near(['c = 0', BALL, 'flux(r, (x^3, y^3, z^3), 0, pi, 0, 2pi)'], (12 * Math.PI) / 5); near(['F(x, y, z) = (x, y, z)/(x^2 + y^2 + z^2)^1.5', 'div(F, (0.6, -1, 0.8))'], 0);
  const blob = (a, b) => shape(`a = ${a}`, `b = ${b}`, 'F(x, y) = (a x - b y, b x + a y)', 'drift(F, (1, 0.5), 0.5, 1)'); close(blob(0.6, 0).after / blob(0.6, 0).before, Math.exp(1.2), 'the drop grows', 1e-5); close(blob(0, 2).after, blob(0, 2).before, 'the drop turns', 1e-5);
  const still = shape('F(x, y) = (x + y, x - y)', 'drift(F, (0.5, 0.5), 0.5, 1)'); close(still.after, still.before, 'the drop keeps its area', 1e-4);
  for (const h of [-1.5, 0, 1]) near([`h = ${h}`, 'r(u, v) = (u cos(v), u sin(v), h (1 - u^2))', 'F(x, y, z) = (z - y, x, x y)', 'G(x, y, z) = curl(F, (x, y, z))', 'flux(r, G, 0, 1, 0, 2pi)'], TAU);
  near(['F(x, y, z) = (z - y, x, x y)', 'work((cos(t), sin(t), 0), F, 0, 2pi)'], TAU); near(['F(x, y, z) = (-y, x, exp(x z))', 'work((cos(t), sin(t), 0), F, 0, 2pi)'], TAU);
  near(['F(x, y, z) = (y z^2, sin(x) z, x y)', 'G(x, y, z) = curl(F, (x, y, z))', 'div(G, (0.4, 1.1, -0.6))'], 0, 1e-6);
  const film = shape('r(u, v) = (u cos(v), u sin(v), 1 - u^2)', 'sheet(r, 0, 1, 0, 2pi)'); assert.equal(film.rim.length, 1); const [line] = film.rim; close(cross(line[0], line[4])[2] > 0 ? 1 : -1, 1, 'the edge goes counterclockwise');
  assert.ok(scene(['field(x + y)']).items[0].error && scene(['flood((x, y), (x, y, z), 0, 1, 0, 1)']).items[0].error);
});

test('the glass: level lines near a point become straight and equally spaced', () => {
  const f = (x, y) => Math.sin(x) + Math.cos(2 * y) / 2 + (x * y) / 5, p = [0.9, 0.6], g = gradientAt(f, p), half = 0.01, grid = sample(f, [p[0] - half, p[0] + half, p[1] - half, p[1] + half], 20, 20);
  for (const q of levelLine(grid, f(...p) + 0.003).flat()) assert.ok(Math.abs(g[0] * (q[0] - p[0]) + g[1] * (q[1] - p[1]) - 0.003) < 2e-4);
});

test('level lines, gradients and paths', () => {
  const grid = sample(hill, [-3, 3, -3, 3], 60, 60), line = levelLine(grid, 1.5);
  assert.ok(line.length > 40); for (const p of line.flat()) close(hill(...p), 1.5, 'the height on the line', 5e-3);
  close(gradientAt((x, y) => Math.sin(x) * y ** 3, [0.7, -1.2]), [Math.cos(0.7) * (-1.2) ** 3, Math.sin(0.7) * 3 * 1.44], 'partial derivatives');
  const path = climbFrom(hill, [2, 1], 0.02); for (let k = 1; k < path.length; k++) assert.ok(hill(...path[k]) > hill(...path[k - 1]));
  assert.ok(Math.hypot(...path.at(-1)) < 0.05); for (const [x, y] of path) close(y, (x / 2) ** 2, 'dy/dx = 2y/x along the path', 0.02);
  assert.equal(climbFrom(hill, [0, 0], 0.02).length, 1);
  assert.equal(levelLine(sample((x, y) => Math.log(x), [-1, 1, -1, 1], 10, 10), 0).flat().some((p) => p.some(Number.isNaN)), false);
  assert.deepEqual([levelStep([0, 10]), levelStep([0, 3]), levelStep([-40, 60])], [1, 0.5, 10]); assert.ok(mainRange([NaN, 1, 2, 3])[0] === 1);
  assert.ok(scene(['f(x, y) = 1/x', 'gradient(f, (0, 1))']).items[1].error && scene(['f(x, y) = x', 'gradient(f, 2)']).items[1].error);
});

test('the surface: height goes up, near cells are painted last', () => {
  const look = camera({ yaw: -0.5, tilt: 0.35 }, [0, 0, 0], 1), faces = [];
  assert.ok(look([0, 0, 1])[1] > 0 && Math.abs(look([0, 0, 1])[0]) < 1e-12);
  paintSurface(hill, [-2, 2, -2, 2], look, { low: 0, high: 3, step: 0.5 }, { face: (points, t, light) => faces.push([points[0][2], t, light]), lines() {} });
  assert.ok(faces.length > 900 && faces[0][0] > faces.at(-1)[0] && faces.every(([, t, l]) => Number.isFinite(t) && l >= 0 && l <= 1));
});

test('scenes of the examples open', () => { for (const e of EXAMPLES) testScene({ title: e.title, scene: e }); });

test('marks of the map do not touch each other and fit into the picture', () => {
  for (const phone of [false, true]) for (const n of [1, 5, 24, 27, 39, 60]) {
    const { points, size, width, tall } = layout(n, phone);
    assert.equal(points.length, n); assert.ok(size >= 9, `${n}: ${size}`);
    points.forEach((p, i) => {
      assert.ok([width, tall].every((most, j) => p[j] - size > 0 && p[j] + size < most), `${n}: ${p}`);
      points.slice(0, i).forEach((q) => assert.ok(Math.hypot(p[0] - q[0], p[1] - q[1]) > 2.08 * size, `${n}`));
    });
    const lessons = Array.from({ length: n }, (_, k) => ({ id: `l${k}`, title: 'x', stage: 's' }));
    assert.ok(!/NaN|undefined/.test(drawMap({ lessons, isDone: () => false, here: null, t: { lesson: String, mapLabel: '' } })));
  }
});

test('the map: heights of a whole grid are the same as one by one', () => {
  const w = 62, h = 60, field = heights(w, h);
  assert.equal(field.length, (w + 1) * (h + 1));
  for (const [i, j] of [[0, 0], [62, 60], [17, 44], [40, 3], [5, 59]]) assert.ok(Math.abs(field[j * (w + 1) + i] - height((i * 620) / w, (j * 620) / h)) < 1e-6, `${i}, ${j}`);
});
