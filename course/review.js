// Problems with random numbers for the page "Review", see site/review.js. The order follows the lessons.
import { ratio, sum, texRatio, vec } from '../site/random.js';

const tex = String.raw;
const dot = (u, v) => u.reduce((s, x, k) => s + x * v[k], 0);
const cross = ([a, b, c], [x, y, z]) => [b * z - c * y, c * x - a * z, a * y - b * x].map((x) => x + 0);
const TRIPLES = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10]];

export const REVIEW = [
  // ---------- relief and map ----------
  { lesson: 'surface', make(r) {
    const a = r.other(-6, 6), k = r.int(2, 7), c = a + k * k;
    return {
      q: [tex`Линия уровня $c=${c}$ функции $${sum([1, 'x^2'], [1, 'y^2'], [a])}$ — окружность. Найди её радиус.`, tex`The level line $c=${c}$ of $${sum([1, 'x^2'], [1, 'y^2'], [a])}$ is a circle. Find its radius.`],
      answer: k, wrong: [[k * k, ['Это квадрат радиуса.', 'That is the square of the radius.']]],
      verify: `sqrt(${c} - (${a}))`,
      solution: [tex`$x^2+y^2=${c}-(${a})=${k * k}$.`, tex`$x^2+y^2=${c}-(${a})=${k * k}$.`],
    };
  } },
  { lesson: 'partial', make(r) {
    const a = r.int(1, 4), b = r.other(-4, 4), p = [r.other(-3, 3), r.other(-3, 3)], f = sum([a, 'x^2y'], [b, 'y^2']), g = `${a}x^2 y + (${b})y^2`, [x, y] = p;
    return {
      q: [tex`$f(x,y)=${f}$. Найди $f_y${vec(p)}$.`, tex`$f(x,y)=${f}$. Find $f_y${vec(p)}$.`],
      answer: a * x * x + 2 * b * y, wrong: [[2 * a * x * y, ['Это $f_x$: дифференцировали по другой переменной.', 'That is $f_x$: the other variable was used.']], [a * x * x * y + b * y * y, ['Это высота, а не наклон.', 'That is the height, not the slope.']]],
      verify: `dot(grad(${g}, ${vec(p)}), (0, 1))`,
      solution: [tex`$f_y=${sum([a, 'x^2'], [2 * b, 'y'])}$, число $x$ при этом постоянно.`, tex`$f_y=${sum([a, 'x^2'], [2 * b, 'y'])}$, the number $x$ is constant here.`],
    };
  } },
  { lesson: 'partial', make(r) {
    const m = r.int(2, 4), n = r.int(2, 4), a = r.int(1, 3);
    return {
      q: [tex`Введи смешанную производную $f_{xy}$ функции $f=${sum([a, `x^${m}y^${n}`])}$.`, tex`Enter the mixed derivative $f_{xy}$ of $f=${sum([a, `x^${m}y^${n}`])}$.`],
      answer: `${a * m * n} x^${m - 1} y^${n - 1}`, variable: 'x, y', wrong: [[`${a * m} x^${m - 1} y^${n}`, ['Это $f_x$. Осталось продифференцировать по $y$.', 'That is $f_x$. It remains to differentiate with respect to $y$.']], [`${a * m * (m - 1)} x^${m - 2} y^${n}`, ['Это $f_{xx}$.', 'That is $f_{xx}$.']]],
      verify: `f(x, y) = ${a}(x^${m} - 0)(y^${n} - 0) | ${a * m * n} f(x, y)/(${a} x y)`,
      solution: [tex`$f_x=${a * m}x^{${m - 1}}y^{${n}}$, потом по $y$: множитель $${n}$ и степень на единицу меньше.`, tex`$f_x=${a * m}x^{${m - 1}}y^{${n}}$, then with respect to $y$: the factor $${n}$ and the power one less.`],
    };
  } },
  { lesson: 'limit', make(r) {
    const k = r.other(-4, 4), a = r.int(1, 5);
    return {
      q: [tex`К какому числу идёт $\dfrac{${sum([a, 'xy'])}}{x^2+y^2}$, если подходить к началу координат по прямой $y=${sum([k, 'x'])}$?`, tex`What number does $\dfrac{${sum([a, 'xy'])}}{x^2+y^2}$ go to if the origin is approached along the line $y=${sum([k, 'x'])}$?`],
      answer: ratio(a * k, 1 + k * k), wrong: [[0, ['Верх и низ одной степени, $x^2$ сокращается.', 'The top and the bottom have the same degree, $x^2$ cancels.']], [a * k, [tex`В знаменателе остаётся $1+(${k})^2$.`, tex`What remains in the denominator is $1+(${k})^2$.`]]],
      verify: `f(x, y) = ${a}x y/(x^2 + y^2) | f(1e-5, (${k})1e-5)`,
      solution: [tex`$\dfrac{${a * k}x^2}{x^2+${k * k}x^2}=${texRatio(a * k, 1 + k * k)}$. По другой прямой число другое, поэтому предела нет.`, tex`$\dfrac{${a * k}x^2}{x^2+${k * k}x^2}=${texRatio(a * k, 1 + k * k)}$. Along another line the number is different, so there is no limit.`],
    };
  } },
  { lesson: 'vectors', make(r) {
    const u = [r.other(-3, 3), r.int(-3, 3), r.other(-3, 3)], v = [r.int(-3, 3), r.other(-3, 3), r.int(-3, 3)], w = cross(u, v);
    return {
      q: [tex`Найди вектор $${vec(u)}\times${vec(v)}$.`, tex`Find the vector $${vec(u)}\times${vec(v)}$.`],
      answer: vec(w), wrong: [[vec(w.map((x) => -x + 0)), ['Порядок множителей меняет знак.', 'The order of the factors changes the sign.']], ...(w[1] ? [[vec([w[0], -w[1], w[2]]), ['У второй координаты потерян знак.', 'The sign of the second coordinate is lost.']]] : [])],
      verify: `cross(${vec(u)}, ${vec(v)})`,
      solution: [tex`Проверка: $${vec(w)}$ перпендикулярен обоим.`, tex`Check: $${vec(w)}$ is perpendicular to both.`],
    };
  } },
  { lesson: 'vectors', make(r) {
    const n = [r.other(-4, 4), r.other(-4, 4), r.other(-4, 4)], p = [r.int(-3, 3), r.int(-3, 3), r.int(-3, 3)], d = dot(n, p);
    return {
      q: [tex`Плоскость с нормалью $${vec(n)}$ проходит через $${vec(p)}$. Её уравнение $${sum([n[0], 'x'], [n[1], 'y'], [n[2], 'z'])}=d$. Найди $d$.`, tex`The plane with the normal $${vec(n)}$ passes through $${vec(p)}$. Its equation is $${sum([n[0], 'x'], [n[1], 'y'], [n[2], 'z'])}=d$. Find $d$.`],
      answer: d, wrong: [[d ? -d : 1, ['Число $d$ стоит в правой части, знак менять не нужно.', 'The number $d$ is on the right side, the sign does not change.']]],
      verify: `dot(${vec(n)}, ${vec(p)})`,
      solution: [tex`Подставь точку: $${n[0]}\cdot(${p[0]})+(${n[1]})(${p[1]})+(${n[2]})(${p[2]})=${d}$.`, tex`Substitute the point: $${n[0]}\cdot(${p[0]})+(${n[1]})(${p[1]})+(${n[2]})(${p[2]})=${d}$.`],
    };
  } },
  { lesson: 'tangent-plane', make(r) {
    const a = r.int(1, 3), p = r.other(-2, 3), q = r.other(-2, 3), f = sum([1, 'x^2'], [a, 'y^2']), h = p * p + a * q * q;
    return {
      q: [tex`Напиши касательную плоскость к $z=${f}$ в точке $${vec([p, q])}$. Введи правую часть $z=\dots$`, tex`Write the tangent plane to $z=${f}$ at the point $${vec([p, q])}$. Enter the right side of $z=\dots$`],
      answer: sum([2 * p, 'x'], [2 * a * q, 'y'], [-h]), variable: 'x, y', wrong: [[sum([2 * p, 'x'], [2 * a * q, 'y'], [h]), ['Наклоны верные, но над самой точкой плоскость не на той высоте.', 'The slopes are right, but above the point itself the plane is at the wrong height.']], [`2x (x - (${p})) + ${2 * a}y (y - (${q})) + ${h}`, ['Производные надо взять в точке, иначе это не плоскость.', 'The derivatives have to be taken at the point, otherwise it is not a plane.']]],
      verify: `f(x, y) = x^2 + ${a}y^2 | g = grad(f, ${vec([p, q])}) | f(${p}, ${q}) + dot(g, (x - (${p}), y - (${q})))`,
      solution: [tex`$z=${h}+${2 * p}(${sum([1, 'x'], [-p])})+(${2 * a * q})(${sum([1, 'y'], [-q])})$.`, tex`$z=${h}+${2 * p}(${sum([1, 'x'], [-p])})+(${2 * a * q})(${sum([1, 'y'], [-q])})$.`],
    };
  } },
  { lesson: 'tangent-plane', make(r) {
    const h = r.int(2, 9), a = r.other(-4, 4), b = r.other(-4, 4), i = r.int(1, 3), j = r.other(-3, 3);
    return {
      q: [tex`В точке $p$ высота $${h}$, а $f_x=${a}$, $f_y=${b}$. Оцени высоту в точке $p+(0.${i},\ ${j < 0 ? '-' : ''}0.${Math.abs(j)})$ по касательной плоскости.`, tex`At the point $p$ the height is $${h}$, and $f_x=${a}$, $f_y=${b}$. Estimate the height at $p+(0.${i},\ ${j < 0 ? '-' : ''}0.${Math.abs(j)})$ by the tangent plane.`],
      answer: ratio(10 * h + a * i + b * j, 10), wrong: [[ratio(a * i + b * j, 10), ['Это прирост. Его ещё надо прибавить к высоте.', 'That is the increment. It still has to be added to the height.']], [h + a * i + b * j, ['Шаг измеряется десятыми.', 'The step is measured in tenths.']]].filter(([w]) => w !== h),
      verify: `${h} + dot((${a}, ${b}), (${i / 10}, ${j / 10}))`,
      solution: [tex`$${h}+(${a})\cdot0.${i}+(${b})\cdot(${j / 10})$.`, tex`$${h}+(${a})\cdot0.${i}+(${b})\cdot(${j / 10})$.`],
    };
  } },

  // ---------- the gradient and motion ----------
  { lesson: 'gradient', make(r) {
    const a = r.int(1, 3), b = r.other(-4, 4), c = r.other(-3, 3), p = [r.other(-3, 3), r.other(-3, 3)], [x, y] = p, g = [2 * a * x + b * y, b * x + 2 * c * y];
    return {
      q: [tex`$f(x,y)=${sum([a, 'x^2'], [b, 'xy'], [c, 'y^2'])}$. Найди градиент в точке $${vec(p)}$.`, tex`$f(x,y)=${sum([a, 'x^2'], [b, 'xy'], [c, 'y^2'])}$. Find the gradient at $${vec(p)}$.`],
      answer: vec(g), wrong: [[vec([2 * a * x, 2 * c * y]), ['Слагаемое с $xy$ участвует в обеих производных.', 'The term with $xy$ takes part in both derivatives.']], [vec([g[1], g[0]]), ['Сначала производная по $x$.', 'The derivative with respect to $x$ goes first.']]],
      verify: `grad(${a}x^2 + (${b})x y + (${c})y^2, ${vec(p)})`,
      solution: [tex`$\nabla f=(${sum([2 * a, 'x'], [b, 'y'])},\ ${sum([b, 'x'], [2 * c, 'y'])})$.`, tex`$\nabla f=(${sum([2 * a, 'x'], [b, 'y'])},\ ${sum([b, 'x'], [2 * c, 'y'])})$.`],
    };
  } },
  { lesson: 'gradient', make(r) {
    const [a, b, c] = r.pick(TRIPLES), k = r.int(1, 3);
    return {
      q: [tex`$f(x,y)=${sum([k, 'x^2'], [k, 'y^2'])}$. Какой самый крутой подъём в точке $${vec([a, b])}$?`, tex`$f(x,y)=${sum([k, 'x^2'], [k, 'y^2'])}$. What is the steepest slope at the point $${vec([a, b])}$?`],
      answer: 2 * k * c, wrong: [[2 * k * (a + b), ['Крутизна — это длина градиента, она считается по Пифагору.', 'The steepness is the length of the gradient, it comes from the Pythagorean theorem.']], [k * c * c, ['Это высота.', 'That is the height.']]],
      verify: `|grad(${k}x^2 + ${k}y^2, ${vec([a, b])})|`,
      solution: [tex`$|\nabla f|=|${vec([2 * k * a, 2 * k * b])}|=${2 * k * c}$.`, tex`$|\nabla f|=|${vec([2 * k * a, 2 * k * b])}|=${2 * k * c}$.`],
    };
  } },
  { lesson: 'gradient', make(r) {
    const g = [r.other(-5, 5), r.other(-5, 5)], [a, b, c] = r.pick(TRIPLES);
    return {
      q: [tex`В точке $\nabla f=${vec(g)}$. Какой там наклон в направлении вектора $${vec([a, b])}$?`, tex`At a point $\nabla f=${vec(g)}$. What is the slope there in the direction of the vector $${vec([a, b])}$?`],
      answer: ratio(dot(g, [a, b]), c), wrong: [[dot(g, [a, b]), ['Направление надо сначала сделать единичной длины.', 'The direction has to be made of length one first.']]],
      verify: `dot(${vec(g)}, ${vec([a, b])}/|${vec([a, b])}|)`,
      solution: [tex`$\dfrac{${g[0]}\cdot${a}+(${g[1]})\cdot${b}}{${c}}=${texRatio(dot(g, [a, b]), c)}$.`, tex`$\dfrac{${g[0]}\cdot${a}+(${g[1]})\cdot${b}}{${c}}=${texRatio(dot(g, [a, b]), c)}$.`],
    };
  } },
  { lesson: 'curve', make(r) {
    const [a, b, c] = r.pick(TRIPLES), n = r.int(1, 3);
    return {
      q: [tex`$r(t)=(${a}\cos t,\ ${a}\sin t,\ ${b}t)$. Какую длину пройдёт точка за $${n}$ ${n === 1 ? 'виток' : 'витка'}, от $t=0$ до $t=${2 * n}\pi$?`, tex`$r(t)=(${a}\cos t,\ ${a}\sin t,\ ${b}t)$. What length does the point cover in $${n}$ turn${n === 1 ? '' : 's'}, from $t=0$ to $t=${2 * n}\pi$?`],
      answer: `${2 * n * c} pi`, wrong: [[`${2 * n * a} pi`, ['Это длина окружности, а точка ещё и поднимается.', 'That is the length of the circle, but the point also goes up.']], [`${2 * n * (a + b)} pi`, ['Скорости вдоль круга и вверх складываются по Пифагору.', 'The velocities along the circle and upwards add up by the Pythagorean theorem.']]],
      verify: `arc((${a}cos(t), ${a}sin(t), ${b}t), 0, ${2 * n}pi)`,
      solution: [tex`Скорость постоянна: $\sqrt{${a}^2+${b}^2}=${c}$. Умножаем на время $${2 * n}\pi$.`, tex`The speed is constant: $\sqrt{${a}^2+${b}^2}=${c}$. Multiply by the time $${2 * n}\pi$.`],
    };
  } },
  { lesson: 'chain', make(r) {
    const a = r.other(-3, 4), t = r.other(-2, 3);
    return {
      q: [tex`Высота $f=xy$, точка едет по $r(t)=(t^2,\ ${sum([1, 't'], [a])})$. Как быстро меняется высота при $t=${t}$?`, tex`The height is $f=xy$, a point moves along $r(t)=(t^2,\ ${sum([1, 't'], [a])})$. How fast does the height change at $t=${t}$?`],
      answer: 2 * t * (t + a) + t * t, wrong: [[2 * t, ['Это произведение скоростей. По каждой координате нужна своя частная производная.', 'That is the product of the velocities. Each coordinate needs its own partial derivative.']], [t * t * (t + a), ['Это сама высота.', 'That is the height itself.']]],
      verify: `g(t) = t^2 (t + ${a}) | g'(${t})`,
      solution: [tex`$\nabla f\cdot r'=(y,\ x)\cdot(2t,\ 1)=${t + a}\cdot(${2 * t})+${t * t}$.`, tex`$\nabla f\cdot r'=(y,\ x)\cdot(2t,\ 1)=${t + a}\cdot(${2 * t})+${t * t}$.`],
    };
  } },
  { lesson: 'chain', make(r) {
    const a = r.int(2, 5), p = r.other(-4, 4), q = r.other(-3, 3), c = p * p + a * q * q;
    return {
      q: [tex`Найди наклон кривой $${sum([1, 'x^2'], [a, 'y^2'])}=${c}$ в точке $${vec([p, q])}$.`, tex`Find the slope of the curve $${sum([1, 'x^2'], [a, 'y^2'])}=${c}$ at the point $${vec([p, q])}$.`],
      answer: ratio(-p, a * q), wrong: [[ratio(p, a * q), ['Перед дробью минус.', 'There is a minus before the fraction.']], [ratio(-a * q, p), ['Дробь перевёрнута: сверху $f_x$.', 'The fraction is upside down: $f_x$ is at the top.']]],
      verify: `implicit(x^2 + ${a}y^2, ${vec([p, q])})`,
      solution: [tex`$y'=-\dfrac{f_x}{f_y}=-\dfrac{${2 * p}}{${2 * a * q}}$.`, tex`$y'=-\dfrac{f_x}{f_y}=-\dfrac{${2 * p}}{${2 * a * q}}$.`],
    };
  } },
  { lesson: 'jacobian', make(r) {
    const p = r.other(-3, 3), q = r.other(-3, 3), k = r.int(1, 3);
    return {
      q: [tex`Отображение $(x,y)\to(${sum([k, 'x^2'], [-k, 'y^2'])},\ ${2 * k}xy)$. Во сколько раз оно меняет маленькую площадь у точки $${vec([p, q])}$?`, tex`The map is $(x,y)\to(${sum([k, 'x^2'], [-k, 'y^2'])},\ ${2 * k}xy)$. By which factor does it change a small area near $${vec([p, q])}$?`],
      answer: 4 * k * k * (p * p + q * q), wrong: [[4 * k * k * Math.abs(p * p - q * q), ['Проверь знак во второй строке определителя: $f_y$ у первой координаты отрицательна.', 'Check the sign in the determinant: $f_y$ of the first coordinate is negative.']]],
      verify: `|det(jacobian((${k}x^2 - ${k}y^2, ${2 * k}x y), ${vec([p, q])}))|`,
      solution: [tex`$\det J=${2 * k}x\cdot${2 * k}x-(-${2 * k}y)\cdot${2 * k}y=${4 * k * k}(x^2+y^2)$.`, tex`$\det J=${2 * k}x\cdot${2 * k}x-(-${2 * k}y)\cdot${2 * k}y=${4 * k * k}(x^2+y^2)$.`],
    };
  } },

  // ---------- peaks and descent ----------
  { lesson: 'critical', make(r) {
    const p = r.other(-4, 4), q = r.other(-4, 4, p), a = 2 * p + q, b = p + 2 * q;
    return {
      q: [tex`Найди критическую точку функции $${sum([1, 'x^2'], [1, 'xy'], [1, 'y^2'], [-a, 'x'], [-b, 'y'])}$.`, tex`Find the critical point of $${sum([1, 'x^2'], [1, 'xy'], [1, 'y^2'], [-a, 'x'], [-b, 'y'])}$.`],
      answer: vec([p, q]), wrong: [[vec([q, p]), ['Координаты перепутаны местами.', 'The coordinates are swapped.']], [vec([-p, -q]), ['Проверь знаки при переносе в правую часть.', 'Check the signs when the numbers are moved to the right.']]],
      verify: `(${2 * a - b}/3, ${2 * b - a}/3)`,
      solution: [tex`$2x+y=${a}$, $\ x+2y=${b}$.`, tex`$2x+y=${a}$, $\ x+2y=${b}$.`],
    };
  } },
  { lesson: 'hessian', make(r) {
    const a = r.int(1, 5);
    return {
      q: [tex`Найди точку, в которой у функции $x^3+y^3-${3 * a}xy$ локальный минимум.`, tex`Find the point where $x^3+y^3-${3 * a}xy$ has a local minimum.`],
      answer: vec([a, a]), wrong: [[vec([0, 0]), [tex`Она критическая, но $D=-${9 * a * a}<0$: это седло.`, tex`It is critical, but $D=-${9 * a * a}<0$: this is a saddle.`]]],
      verify: `(${a * a * a}^(1/3), ${a * a * a}^(1/3))`,
      solution: [tex`$x^2=${sum([a, 'y'])}$ и $y^2=${sum([a, 'x'])}$ дают $(0,0)$ и $${vec([a, a])}$. Во второй точке $D=${36 * a * a}-${9 * a * a}>0$ и $f_{xx}>0$.`, tex`$x^2=${sum([a, 'y'])}$ and $y^2=${sum([a, 'x'])}$ give $(0,0)$ and $${vec([a, a])}$. At the second point $D=${36 * a * a}-${9 * a * a}>0$ and $f_{xx}>0$.`],
    };
  } },
  { lesson: 'hessian', make(r) {
    const a = r.int(1, 4), b = r.other(-5, 5), f = sum([1, 'x^3'], [-3 * a * a, 'x'], [1, 'y^2'], [-2 * b, 'y']);
    return {
      q: [tex`Найди седло функции $${f}$.`, tex`Find the saddle of $${f}$.`],
      answer: vec([-a, b]), wrong: [[vec([a, b]), ['Там $D>0$ и $f_{xx}>0$: это дно.', 'There $D>0$ and $f_{xx}>0$: this is a bottom.']], [vec([-a, -b]), ['Проверь уравнение $f_y=0$.', 'Check the equation $f_y=0$.']]],
      verify: `(-sqrt(${3 * a * a}/3), ${2 * b}/2)`,
      solution: [tex`$x=\pm${a}$, $y=${b}$. $D=6x\cdot2$ отрицателен при $x=${-a}$.`, tex`$x=\pm${a}$, $y=${b}$. $D=6x\cdot2$ is negative for $x=${-a}$.`],
    };
  } },
  { lesson: 'hessian', make(r) {
    const kind = r.int(0, 2), k = r.other(-4, 4), a = r.int(2, 6), c = r.int(2, 6);
    const [xx, yy, xy] = kind === 2 ? r.pick([[a, -c, k], [a, c, a + c]]) : kind === 0 ? [a + 3, c + 3, r.other(-3, 3)] : [-a - 3, -c - 3, r.other(-3, 3)], D = xx * yy - xy * xy;
    const names = [['Дно', 'A bottom'], ['Вершина', 'A peak'], ['Седло', 'A saddle']], note = (n) => {
      if (kind === 2) return n === 2 ? [tex`$D=${D}<0$.`, tex`$D=${D}<0$.`] : [tex`$D=${D}$ отрицателен, знак $f_{xx}$ уже не важен.`, tex`$D=${D}$ is negative, the sign of $f_{xx}$ no longer matters.`];
      if (n === 2) return [tex`Для седла нужно $D<0$, а здесь $D=${D}$.`, tex`A saddle needs $D<0$, and here $D=${D}$.`];
      return n === kind ? [tex`$D=${D}>0$ и $f_{xx}=${xx}$.`, tex`$D=${D}>0$ and $f_{xx}=${xx}$.`] : [tex`Посмотри на знак $f_{xx}=${xx}$.`, tex`Look at the sign of $f_{xx}=${xx}$.`];
    };
    return { q: [tex`В критической точке $f_{xx}=${xx}$, $f_{yy}=${yy}$, $f_{xy}=${xy}$. Что это за точка?`, tex`At a critical point $f_{xx}=${xx}$, $f_{yy}=${yy}$, $f_{xy}=${xy}$. What kind of point is it?`], options: names.map((name, n) => [name, note(n)]), right: kind };
  } },
  { lesson: 'constrained', make(r) {
    const [a, b, c] = r.pick(TRIPLES), R = r.int(1, 4);
    return {
      q: [tex`Найди наибольшее значение $${sum([a, 'x'], [b, 'y'])}$ на окружности $x^2+y^2=${R * R}$.`, tex`Find the greatest value of $${sum([a, 'x'], [b, 'y'])}$ on the circle $x^2+y^2=${R * R}$.`],
      answer: c * R, wrong: [[(a + b) * R, [tex`Точка $(${R},\ ${R})$ не лежит на окружности.`, tex`The point $(${R},\ ${R})$ is not on the circle.`]], [c * R * R, ['Радиус — корень из правой части.', 'The radius is the root of the right side.']]].slice(0, R === 1 ? 1 : 2),
      verify: `dot(${vec([a, b])}, ${R} ${vec([a, b])}/|${vec([a, b])}|)`,
      solution: [tex`В точке касания радиус смотрит вдоль $${vec([a, b])}$, значение равно $${R}\cdot${c}$.`, tex`At the point of contact the radius goes along $${vec([a, b])}$, the value is $${R}\cdot${c}$.`],
    };
  } },
  { lesson: 'constrained', make(r) {
    const a = r.int(1, 4), b = r.other(1, 4, a), c = 2 * a * b * r.int(1, 3);
    return {
      q: [tex`Найди наибольшее значение $xy$ при $${sum([a, 'x'], [b, 'y'])}=${c}$, $x,y>0$.`, tex`Find the greatest value of $xy$ with $${sum([a, 'x'], [b, 'y'])}=${c}$, $x,y>0$.`],
      answer: ratio(c * c, 4 * a * b), wrong: [[ratio(c * c, 4), ['Так было бы при $x+y=c$. Коэффициенты тоже важны.', 'That would be so for $x+y=c$. The coefficients matter too.']]],
      verify: `f(x, y) = x y | f(${c}/${2 * a}, ${c}/${2 * b})`,
      solution: [tex`$y=${a === 1 ? '' : a}\lambda$, $x=${b === 1 ? '' : b}\lambda$, поэтому $${sum([a, 'x'])}=${sum([b, 'y'])}=${c / 2}$. На концах отрезка произведение равно нулю, значит, это максимум.`, tex`$y=${a === 1 ? '' : a}\lambda$, $x=${b === 1 ? '' : b}\lambda$, so $${sum([a, 'x'])}=${sum([b, 'y'])}=${c / 2}$. At the ends of the segment the product is zero, so this is the maximum.`],
    };
  } },
  { lesson: 'constrained', make(r) {
    const a = r.int(1, 4), b = r.int(1, 4), m = r.int(1, 3), c = m * (a * a + b * b);
    return {
      q: [tex`Найди наименьшее значение $x^2+y^2$ на прямой $${sum([a, 'x'], [b, 'y'])}=${c}$.`, tex`Find the least value of $x^2+y^2$ on the line $${sum([a, 'x'], [b, 'y'])}=${c}$.`],
      answer: m * m * (a * a + b * b), wrong: [[ratio(c * c, a * a), ['Это точка на оси $x$. Ближе та, где радиус перпендикулярен прямой.', 'That is the point on the $x$ axis. The one where the radius is perpendicular to the line is closer.']]],
      verify: `(${c}/|${vec([a, b])}|)^2`,
      solution: [tex`Ближайшая точка $${m === 1 ? '' : m}${vec([a, b])}$, она и лежит вдоль градиента условия.`, tex`The nearest point is $${m === 1 ? '' : m}${vec([a, b])}$, it goes along the gradient of the constraint.`],
    };
  } },
  { lesson: 'descent', make(r) {
    const a = r.int(2, 4), p = [r.other(-4, 4), r.other(-4, 4)], next = [8 * p[0], (10 - 2 * a) * p[1]];
    return {
      q: [tex`Сделай один шаг градиентного спуска для $${sum([1, 'x^2'], [a, 'y^2'])}$ из точки $${vec(p)}$ с $h=0.1$.`, tex`Make one step of gradient descent for $${sum([1, 'x^2'], [a, 'y^2'])}$ from the point $${vec(p)}$ with $h=0.1$.`],
      answer: `(${next.map((x) => ratio(x, 10)).join(', ')})`, wrong: [[`(${ratio(12 * p[0], 10)}, ${ratio((10 + 2 * a) * p[1], 10)})`, ['Так поднимаются. Спуск идёт против градиента.', 'That is a climb. Descent goes against the gradient.']], [vec([p[0] - 2 * p[0], p[1] - 2 * a * p[1]]), ['Градиент надо умножить на длину шага.', 'The gradient has to be multiplied by the step.']]],
      verify: `after(x^2 + ${a}y^2, ${vec(p)}, 0.1, 1)`,
      solution: [tex`$${vec(p)}-0.1\cdot${vec([2 * p[0], 2 * a * p[1]])}$.`, tex`$${vec(p)}-0.1\cdot${vec([2 * p[0], 2 * a * p[1]])}$.`],
    };
  } },

  // ---------- multiple integrals ----------
  { lesson: 'double', make(r) {
    const a = r.int(1, 3), b = r.other(1, 4, a), k = r.int(1, 4);
    return {
      q: [tex`Найди $\displaystyle\iint_D${k === 1 ? '' : k}xy\,dA$, где $D$: $0\le x\le${a}$, $0\le y\le${b}$.`, tex`Find $\displaystyle\iint_D${k === 1 ? '' : k}xy\,dA$, where $D$ is $0\le x\le${a}$, $0\le y\le${b}$.`],
      answer: ratio(k * a * a * b * b, 4), wrong: [[ratio(k * a * a * b * b, 2), ['Половина появляется в каждом из двух интегралов.', 'A half comes from each of the two integrals.']]],
      verify: `volume(${k}x y, 0, ${b}, 0, ${a})`,
      solution: [tex`$${k}\cdot\dfrac{${a * a}}2\cdot\dfrac{${b * b}}2$.`, tex`$${k}\cdot\dfrac{${a * a}}2\cdot\dfrac{${b * b}}2$.`],
    };
  } },
  { lesson: 'double', make(r) {
    const a = r.int(1, 4), b = r.int(1, 4), p = 2 * r.int(1, 3), q = 2 * r.int(1, 3), c = r.int(1, 5);
    return {
      q: [tex`Найди среднее значение $${sum([a, 'x'], [b, 'y'], [c])}$ на прямоугольнике $0\le x\le${p}$, $0\le y\le${q}$.`, tex`Find the mean value of $${sum([a, 'x'], [b, 'y'], [c])}$ on the rectangle $0\le x\le${p}$, $0\le y\le${q}$.`],
      answer: (a * p + b * q) / 2 + c, wrong: [[((a * p + b * q) / 2 + c) * p * q, ['Это интеграл, осталось разделить на площадь.', 'That is the integral, it remains to divide it by the area.']], [a * p + b * q + c, ['Это значение в дальнем углу.', 'That is the value at the far corner.']]],
      verify: `volume(${a}x + ${b}y + ${c}, 0, ${q}, 0, ${p})/${p * q}`,
      solution: [tex`Для линейной функции среднее равно значению в центре, в точке $${vec([p / 2, q / 2])}$.`, tex`For a linear function the mean is the value at the center, at $${vec([p / 2, q / 2])}$.`],
    };
  } },
  { lesson: 'iterated', make(r) {
    const a = r.int(1, 4), k = r.int(1, 6);
    return {
      q: [tex`Найди $\displaystyle\int_0^{${a}}\!\int_0^x${k === 1 ? '' : k}y\,dy\,dx$.`, tex`Find $\displaystyle\int_0^{${a}}\!\int_0^x${k === 1 ? '' : k}y\,dy\,dx$.`],
      answer: ratio(k * a ** 3, 6), wrong: [[ratio(k * a ** 3, 2), ['Внутренний интеграл равен $\\frac{x^2}2$, и его ещё надо проинтегрировать.', 'The inner integral is $\\frac{x^2}2$, and it still has to be integrated.']], [ratio(k * a ** 3, 3), ['Потерялась половина из внутреннего интеграла.', 'The half from the inner integral is lost.']]],
      verify: `volume(${k}y, 0, x, 0, ${a})`,
      solution: [tex`$\displaystyle\int_0^{${a}}\dfrac{${k === 1 ? '' : k}x^2}2\,dx=${texRatio(k * a ** 3, 6)}$.`, tex`$\displaystyle\int_0^{${a}}\dfrac{${k === 1 ? '' : k}x^2}2\,dx=${texRatio(k * a ** 3, 6)}$.`],
    };
  } },
  { lesson: 'iterated', make(r) {
    const a = r.int(1, 2), k = r.pick([2, 4, 6, 8]);
    return {
      q: [tex`Найди $\displaystyle\int_0^{${a}}\!\int_x^{${a}}${k}\,e^{y^2}\,dy\,dx$. В таком порядке внутренний интеграл не берётся.`, tex`Find $\displaystyle\int_0^{${a}}\!\int_x^{${a}}${k}\,e^{y^2}\,dy\,dx$. In this order the inner integral cannot be found.`],
      answer: `${k / 2}(exp(${a * a}) - 1)`, wrong: [[`${k}(exp(${a * a}) - 1)`, ['$\\int ye^{y^2}dy=\\frac12e^{y^2}$.', '$\\int ye^{y^2}dy=\\frac12e^{y^2}$.']], [`${k / 2} exp(${a * a})`, ['Нижний предел тоже даёт вклад.', 'The lower limit contributes too.']]],
      verify: `volumey(${k}exp(y^2), 0, y, 0, ${a})`,
      solution: [tex`Меняем порядок: $\displaystyle\int_0^{${a}}\!\int_0^y${k}e^{y^2}\,dx\,dy=\int_0^{${a}}${k}ye^{y^2}\,dy$.`, tex`Change the order: $\displaystyle\int_0^{${a}}\!\int_0^y${k}e^{y^2}\,dx\,dy=\int_0^{${a}}${k}ye^{y^2}\,dy$.`],
    };
  } },
  { lesson: 'polar', make(r) {
    const a = r.int(1, 4), k = r.int(1, 4);
    return {
      q: [tex`Найди $\displaystyle\iint_D(${sum([k, 'x^2'], [k, 'y^2'])})\,dA$ по кругу радиуса $${a}$ с центром в нуле.`, tex`Find $\displaystyle\iint_D(${sum([k, 'x^2'], [k, 'y^2'])})\,dA$ over the disk of radius $${a}$ centered at zero.`],
      answer: `${ratio(k * a ** 4, 2)} pi`, wrong: [[`${ratio(2 * k * a ** 3, 3)} pi`, ['Потерян множитель $r$ из $dA=r\\,dr\\,d\\varphi$.', 'The factor $r$ from $dA=r\\,dr\\,d\\varphi$ is lost.']], [ratio(k * a ** 4, 4), ['Угол тоже интегрируют, от $0$ до $2\\pi$.', 'The angle is integrated too, from $0$ to $2\\pi$.']]],
      verify: `polar(${k}x^2 + ${k}y^2, 0, ${a}, 0, 2pi)`,
      solution: [tex`$\displaystyle\int_0^{2\pi}\!\int_0^{${a}}${k === 1 ? '' : k}r^2\cdot r\,dr\,d\varphi=2\pi\cdot${texRatio(k * a ** 4, 4)}$.`, tex`$\displaystyle\int_0^{2\pi}\!\int_0^{${a}}${k === 1 ? '' : k}r^2\cdot r\,dr\,d\varphi=2\pi\cdot${texRatio(k * a ** 4, 4)}$.`],
    };
  } },
  { lesson: 'substitution', make(r) {
    const u = [r.int(1, 4), r.int(-2, 2)], v = [r.int(-2, 2), r.int(3, 6)], d = u[0] * v[1] - u[1] * v[0], k = r.int(1, 4);
    return {
      q: [tex`Найди $\displaystyle\iint_D${k}\,dA$ по параллелограмму на векторах $${vec(u)}$ и $${vec(v)}$.`, tex`Find $\displaystyle\iint_D${k}\,dA$ over the parallelogram on the vectors $${vec(u)}$ and $${vec(v)}$.`],
      answer: k * d, wrong: [[ratio(k * d, 2), ['Это половина, треугольник.', 'That is a half, a triangle.']], ...(k === 1 ? [] : [[d, [tex`Это площадь, её ещё надо умножить на $${k}$.`, tex`That is the area, it still has to be multiplied by $${k}$.`]]])],
      verify: `${k}|cross(${vec([...u, 0])}, ${vec([...v, 0])})|`,
      solution: [tex`Единичный квадрат растягивается в $|\det J|=${d}$ раз.`, tex`The unit square is stretched $|\det J|=${d}$ times.`],
    };
  } },
  { lesson: 'substitution', make(r) {
    const a = r.int(2, 6), b = r.other(1, 5, a);
    return {
      q: [tex`Найди площадь эллипса $\dfrac{x^2}{${a * a}}+\dfrac{y^2}{${b * b}}\le1$.`, tex`Find the area of the ellipse $\dfrac{x^2}{${a * a}}+\dfrac{y^2}{${b * b}}\le1$.`],
      answer: `${a * b} pi`, wrong: [[`${a * a * b * b} pi`, ['В знаменателях стоят квадраты полуосей.', 'The denominators are the squares of the semi-axes.']], [`${ratio((a + b) ** 2, 4)} pi`, ['Это круг со средним радиусом, площадь у него другая.', 'That is a disk of the mean radius, its area is different.']]],
      verify: `polar(${a * b}, 0, 1, 0, 2pi)`,
      solution: [tex`$x=${a}u$, $y=${b === 1 ? '' : b}v$, $\det J=${a * b}$, а область в новых координатах — единичный круг.`, tex`$x=${a}u$, $y=${b === 1 ? '' : b}v$, $\det J=${a * b}$, and in the new coordinates the region is the unit disk.`],
    };
  } },
  { lesson: 'triple', make(r) {
    const a = r.int(1, 4), h = r.int(1, 5);
    return {
      q: [tex`Цилиндр: $x^2+y^2\le${a * a}$, $0\le z\le${h}$. Найди $\displaystyle\iiint z\,dV$.`, tex`The cylinder is $x^2+y^2\le${a * a}$, $0\le z\le${h}$. Find $\displaystyle\iiint z\,dV$.`],
      answer: `${ratio(a * a * h * h, 2)} pi`, wrong: [[`${a * a * h * h} pi`, ['$\\int z\\,dz=\\frac{z^2}2$, половина потерялась.', '$\\int z\\,dz=\\frac{z^2}2$, the half is lost.']], ...(h === 2 ? [] : [[`${a * a * h} pi`, ['Это объём, функция $z$ не учтена.', 'That is the volume, the function $z$ is not taken into account.']]])],
      verify: `polar(${h * h}/2, 0, ${a}, 0, 2pi)`,
      solution: [tex`Площадь основания $${a * a}\pi$ умножить на $\displaystyle\int_0^{${h}}z\,dz=${texRatio(h * h, 2)}$.`, tex`The area of the base $${a * a}\pi$ times $\displaystyle\int_0^{${h}}z\,dz=${texRatio(h * h, 2)}$.`],
    };
  } },
  { lesson: 'triple', make(r) {
    const a = r.int(1, 4);
    return {
      q: [tex`Найди $\displaystyle\iiint(x^2+y^2+z^2)\,dV$ по шару радиуса $${a}$ с центром в нуле.`, tex`Find $\displaystyle\iiint(x^2+y^2+z^2)\,dV$ over the ball of radius $${a}$ centered at zero.`],
      answer: `${ratio(4 * a ** 5, 5)} pi`, wrong: [[`${ratio(4 * a ** 3, 3)} pi`, ['Это объём шара.', 'That is the volume of the ball.']], [`${ratio(4 * a ** 3, 3)} pi ${a * a}`, ['Расстояние до центра меняется, вынести его за интеграл нельзя.', 'The distance to the center changes, it cannot be taken out of the integral.']]].slice(0, a === 1 ? 1 : 2),
      verify: `polar(2(sqrt(${a * a} - x^2 - y^2) (x^2 + y^2) + sqrt(${a * a} - x^2 - y^2)^3/3), 0, ${a}, 0, 2pi)`,
      solution: [tex`По сферическим слоям: $\displaystyle\int_0^{${a}}\rho^2\cdot4\pi\rho^2\,d\rho=\dfrac{4\pi\cdot${a}^5}5$.`, tex`By spherical layers: $\displaystyle\int_0^{${a}}\rho^2\cdot4\pi\rho^2\,d\rho=\dfrac{4\pi\cdot${a}^5}5$.`],
    };
  } },

  // ---------- flows ----------
  { lesson: 'work', make(r) {
    const F = [r.other(-5, 5), r.other(-5, 5)], p = [r.int(-3, 3), r.int(-3, 3)], d = [r.other(-4, 4), r.other(-4, 4)], q = [p[0] + d[0], p[1] + d[1]];
    return {
      q: [tex`Постоянная сила $F=${vec(F)}$ перемещает точку из $${vec(p)}$ в $${vec(q)}$. Найди работу.`, tex`The constant force $F=${vec(F)}$ moves a point from $${vec(p)}$ to $${vec(q)}$. Find the work.`],
      answer: dot(F, d), wrong: [[dot(F, q), ['Нужно перемещение, а не конечная точка.', 'The displacement is needed, not the end point.']], [-dot(F, d), ['Перемещение — это конец минус начало.', 'The displacement is the end minus the beginning.']]].slice(p[0] || p[1] ? 0 : 1),
      verify: `work((${p[0]} + (${d[0]})t, ${p[1]} + (${d[1]})t), ${vec(F)}, 0, 1)`,
      solution: [tex`$F\cdot\Delta r=${vec(F)}\cdot${vec(d)}=${dot(F, d)}$.`, tex`$F\cdot\Delta r=${vec(F)}\cdot${vec(d)}=${dot(F, d)}$.`],
    };
  } },
  { lesson: 'work', make(r) {
    const a = r.int(1, 5), k = r.other(-3, 3);
    return {
      q: [tex`Поле $F=(${sum([-k, 'y'])},\ ${sum([k, 'x'])})$. Найди работу вдоль окружности радиуса $${a}$ с центром в нуле, один обход против часовой.`, tex`The field is $F=(${sum([-k, 'y'])},\ ${sum([k, 'x'])})$. Find the work along the circle of radius $${a}$ centered at zero, once counterclockwise.`],
      answer: `${2 * k * a * a} pi`, wrong: [[`${k * a * a} pi`, ['Ротор этого поля вдвое больше коэффициента.', 'The curl of this field is twice the coefficient.']], [`${-2 * k * a * a} pi`, ['Проверь, помогает поле движению или мешает.', 'Check whether the field helps the motion or hinders it.']]],
      verify: `F(x, y) = (${-k}y, ${k}x) | work((${a}cos(t), ${a}sin(t)), F, 0, 2pi)`,
      solution: [tex`Вдоль пути $F\cdot r'=${k * a * a}$ постоянно, умножаем на $2\pi$.`, tex`Along the path $F\cdot r'=${k * a * a}$ is constant, multiply by $2\pi$.`],
    };
  } },
  { lesson: 'potential', make(r) {
    const p = [r.other(-3, 3), r.other(-3, 3)], q = [r.other(-3, 3), r.other(-3, 3)], f = ([x, y]) => x * x * y, gap = f(q) - f(p);
    return {
      q: [tex`$F=(2xy,\ x^2)$. Найди работу по любому пути из $${vec(p)}$ в $${vec(q)}$.`, tex`$F=(2xy,\ x^2)$. Find the work along any path from $${vec(p)}$ to $${vec(q)}$.`],
      answer: gap, wrong: [[f(q) + f(p), ['Значение потенциала в начале вычитают.', 'The value of the potential at the beginning is subtracted.']], [f(q), ['Это потенциал в конце, ещё нужен потенциал в начале.', 'That is the potential at the end, the one at the beginning is needed too.']]],
      verify: `F(x, y) = (2x y, x^2) | work((${p[0]} + (${q[0] - p[0]})t, ${p[1]} + (${q[1] - p[1]})t), F, 0, 1)`,
      solution: [tex`Потенциал $f=x^2y$: $\ ${f(q)}-(${f(p)})=${gap}$.`, tex`The potential is $f=x^2y$: $\ ${f(q)}-(${f(p)})=${gap}$.`],
    };
  } },
  { lesson: 'potential', make(r) {
    const a = r.other(-5, 5), b = r.other(-6, 6), c = r.other(-5, 5);
    return {
      q: [tex`При каком $k$ поле $F=(${sum([a, 'x'])}+ky,\ ${sum([b, 'x'], [c, 'y'])})$ потенциально?`, tex`For which $k$ is the field $F=(${sum([a, 'x'])}+ky,\ ${sum([b, 'x'], [c, 'y'])})$ a potential one?`],
      answer: b, wrong: [[-b, ['Перекрёстные производные должны совпадать, а не отличаться знаком.', 'The cross derivatives must be equal, not opposite.']], ...(a === b ? [] : [[a, ['Сравнивать надо производную первой компоненты по $y$ и второй по $x$.', 'Compare the derivative of the first component in $y$ with that of the second in $x$.']]])],
      verify: `${b} + curl((${a}x + ${b}y, ${b}x + (${c})y), (1, 2))`,
      solution: [tex`$P_y=k$, $Q_x=${b}$.`, tex`$P_y=k$, $Q_x=${b}$.`],
    };
  } },
  { lesson: 'green', make(r) {
    const a = r.other(-4, 4), b = r.other(-4, 4, a), w = r.int(1, 4), h = r.int(1, 4);
    return {
      q: [tex`$F=(${sum([a, 'y'])},\ ${sum([b, 'x'])})$. Найди циркуляцию по границе прямоугольника $0\le x\le${w}$, $0\le y\le${h}$ против часовой.`, tex`$F=(${sum([a, 'y'])},\ ${sum([b, 'x'])})$. Find the circulation around the rectangle $0\le x\le${w}$, $0\le y\le${h}$ counterclockwise.`],
      answer: (b - a) * w * h, wrong: [[(a - b) * w * h, ['Ротор равен $Q_x-P_y$, порядок важен.', 'The curl is $Q_x-P_y$, the order matters.']], [b - a, ['Это ротор, его ещё надо умножить на площадь.', 'That is the curl, it still has to be multiplied by the area.']]].slice(0, w * h === 1 ? 1 : 2),
      verify: `F(x, y) = (${a}y, ${b}x) | work((${w}t, 0), F, 0, 1) + work((${w}, ${h}t), F, 0, 1) + work((${w} - ${w}t, ${h}), F, 0, 1) + work((0, ${h} - ${h}t), F, 0, 1)`,
      solution: [tex`Ротор $${b}-(${a})=${b - a}$ постоянен, площадь $${w * h}$.`, tex`The curl $${b}-(${a})=${b - a}$ is constant, the area is $${w * h}$.`],
    };
  } },
  { lesson: 'flux', make(r) {
    const F = [r.int(-4, 4), r.int(-4, 4), r.other(-5, 5)], u = [r.int(1, 4), 0, r.int(-2, 2)], v = [0, r.int(1, 4), r.int(-2, 2)], n = cross(u, v), out = dot(F, n);
    return {
      q: [tex`Найди поток постоянного поля $F=${vec(F)}$ сквозь параллелограмм на векторах $u=${vec(u)}$, $v=${vec(v)}$ в сторону $u\times v$.`, tex`Find the flux of the constant field $F=${vec(F)}$ through the parallelogram on $u=${vec(u)}$, $v=${vec(v)}$ in the direction of $u\times v$.`],
      answer: out, wrong: [[out ? -out : 7, ['Проверь порядок множителей: он задаёт сторону.', 'Check the order of the factors: it sets the side.']]],
      verify: `r(u, v) = (${u[0]}u, ${v[1]}v, (${u[2]})u + (${v[2]})v) | F(x, y, z) = (${F[0]}, ${F[1]}, ${F[2]} + 0z) | flux(r, F, 0, 1, 0, 1)`,
      solution: [tex`$u\times v=${vec(n)}$, поток $F\cdot(u\times v)=${out}$.`, tex`$u\times v=${vec(n)}$, the flux is $F\cdot(u\times v)=${out}$.`],
    };
  } },
  { lesson: 'divergence', make(r) {
    const a = r.int(1, 4), b = r.other(-5, 5, -2 * a), p = [r.other(-3, 3), r.other(-3, 3)];
    return {
      q: [tex`$F=(${sum([a, 'x^2'])},\ ${sum([b, 'xy'])})$. Найди дивергенцию в точке $${vec(p)}$.`, tex`$F=(${sum([a, 'x^2'])},\ ${sum([b, 'xy'])})$. Find the divergence at the point $${vec(p)}$.`],
      answer: (2 * a + b) * p[0], wrong: [[b * p[1], ['Это $Q_x$. В дивергенции каждую компоненту дифференцируют по своей переменной.', 'That is $Q_x$. In the divergence each component is differentiated in its own variable.']], [2 * a * p[0], ['Вторая компонента тоже участвует.', 'The second component takes part too.']]],
      verify: `div((${a}x^2, (${b})x y), ${vec(p)})`,
      solution: [tex`$${sum([2 * a, 'x'], [b, 'x'])}=${sum([2 * a + b, 'x'])}$.`, tex`$${sum([2 * a, 'x'], [b, 'x'])}=${sum([2 * a + b, 'x'])}$.`],
    };
  } },
  { lesson: 'divergence', make(r) {
    const c = [r.int(1, 4), r.int(1, 4), r.int(1, 4)], R = r.int(1, 3), s = c[0] + c[1] + c[2];
    return {
      q: [tex`Найди поток поля $F=(${sum([c[0], 'x'])},\ ${sum([c[1], 'y'])},\ ${sum([c[2], 'z'])})$ наружу через сферу радиуса $${R}$.`, tex`Find the outward flux of $F=(${sum([c[0], 'x'])},\ ${sum([c[1], 'y'])},\ ${sum([c[2], 'z'])})$ through the sphere of radius $${R}$.`],
      answer: `${ratio(4 * s * R ** 3, 3)} pi`, wrong: [[s, ['Это дивергенция, её ещё надо умножить на объём шара.', 'That is the divergence, it still has to be multiplied by the volume of the ball.']], [`${4 * s * R * R} pi`, ['Дивергенция умножается на объём, а не на площадь сферы.', 'The divergence is multiplied by the volume, not by the area of the sphere.']]].slice(0, R === 3 ? 1 : 2),
      verify: `polar(${s} 2 sqrt(${R * R} - x^2 - y^2), 0, ${R}, 0, 2pi)`,
      solution: [tex`Дивергенция $${s}$ постоянна, объём шара $\frac43\pi\cdot${R}^3$.`, tex`The divergence $${s}$ is constant, the volume of the ball is $\frac43\pi\cdot${R}^3$.`],
    };
  } },
  { lesson: 'stokes', make(r) {
    const a = r.other(-5, 5), b = r.other(-5, 5), c = r.other(-5, 5);
    return {
      q: [tex`Найди ротор поля $F=(${sum([a, 'z'])},\ ${sum([b, 'x'])},\ ${sum([c, 'y'])})$.`, tex`Find the curl of $F=(${sum([a, 'z'])},\ ${sum([b, 'x'])},\ ${sum([c, 'y'])})$.`],
      answer: vec([c, a, b]), wrong: [[vec([-c, -a, -b]), ['Знак обратный: первая компонента $R_y-Q_z$.', 'The sign is the opposite one: the first component is $R_y-Q_z$.']], [vec([a, b, c]), ['Это сами коэффициенты. Каждая компонента ротора берётся из двух других компонент поля.', 'These are the coefficients themselves. Each component of the curl comes from the other two components of the field.']]],
      verify: `curl((${a}z, ${b}x, ${c}y), (1, 2, 3))`,
      solution: [tex`$(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y)=${vec([c, a, b])}$.`, tex`$(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y)=${vec([c, a, b])}$.`],
    };
  } },
];
