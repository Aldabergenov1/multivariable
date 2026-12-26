// Numbers and formulas for the problems of course/review.js. The same seed always gives the same problem, so a set survives a change of the language.

/** Source of random numbers: { int(a, b), other(a, b, ...not), pick(list), shuffle(list) }; int includes both ends, other skips 0 and the listed numbers. */
export function dice(seed) {
  let state = seed >>> 0;
  const next = () => { // mulberry32
    state = (state + 0x6d2b79f5) >>> 0;
    let z = state;
    z = Math.imul(z ^ (z >>> 15), z | 1);
    z ^= z + Math.imul(z ^ (z >>> 7), z | 61);
    return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
  };
  const self = {
    int: (a, b) => a + Math.floor(next() * (b - a + 1)),
    other(a, b, ...not) { for (;;) { const n = self.int(a, b); if (n !== 0 && !not.includes(n)) return n; } },
    pick: (list) => list[self.int(0, list.length - 1)],
    shuffle(list) {
      const out = [...list];
      for (let k = out.length - 1; k > 0; k--) { const j = self.int(0, k); [out[k], out[j]] = [out[j], out[k]]; }
      return out;
    },
  };
  return self;
}

const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));

// Text that both TeX and the calculator understand:
/** sum([2, 'x^2'], [-1, 'x'], [3]) is 2x^2 - x + 3; terms with zero are left out. */
export function sum(...terms) {
  const live = terms.filter(([c]) => c !== 0);
  if (!live.length) return '0';
  return live.map(([c, what = ''], k) => {
    const size = Math.abs(c), body = what && size === 1 ? what : `${size}${what}`;
    return (k ? (c < 0 ? ' - ' : ' + ') : c < 0 ? '-' : '') + body;
  }).join('');
}
/** (1, -2) */
export const vec = (v) => `(${v.join(', ')})`;

// For the calculator:
export const ratio = (p, q) => { const d = gcd(p, q) * Math.sign(q); return q / d === 1 ? `${p / d}` : `${p / d}/${q / d}`; };
/** Rows of numbers -> [1, 2; 3, 4] */
export const mat = (rows) => `[${rows.map((r) => r.join(', ')).join('; ')}]`;

// For TeX:
export const texRatio = (p, q) => {
  const d = gcd(p, q) * Math.sign(q), [a, b] = [p / d, q / d];
  return b === 1 ? `${a}` : `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{${b}}`;
};
export const texMat = (rows) => `\\begin{pmatrix}${rows.map((r) => r.join('&')).join('\\\\')}\\end{pmatrix}`;

// Small matrices of whole numbers:
export const times = (a, b) => a.map((r) => b[0].map((_, j) => r.reduce((s, x, k) => s + x * b[k][j], 0)));
export const apply = (a, v) => a.map((r) => r.reduce((s, x, k) => s + x * v[k], 0));
/** A matrix 2x2 with the determinant 1 and its inverse. */
export function unit(r) {
  const p = r.other(-2, 2), q = r.other(-3, 3);
  return { m: [[1, p], [q, 1 + p * q]], inverse: [[1 + p * q, -p], [-q, 1]] };
}
