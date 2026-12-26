title: A limit from all sides
stage: Relief and map
short: Infinitely many roads lead to a point
terms: limit along a line; discontinuity
also: limit of a function of two variables; continuity
book: I, §8.4

On a line one can come to a point only from the left or from the right. On a plane there are infinitely many roads: along any straight line, along an arc, along a spiral. And all of them have to lead to the same height.

::: def Limit of a function of two variables
$\displaystyle\lim_{(x,y)\to(a,b)}f(x,y)=L$ if for every $\varepsilon>0$ there is a disk around $(a,b)$ inside which, except for the center itself, $|f(x,y)-L|<\varepsilon$ at all points of the domain.
:::

Instead of a window from “Limit” there is a disk now. The definition says nothing about roads: only the distance to the point matters.

## Different roads

::: try Turn the cut
At zero $\frac{xy}{x^2+y^2}$ has no value. Go to it along a line with the angle $a$. Along the $x$ axis the height is $0$ all the time. Turn by $45^\circ$, that is, $a\approx0.785$: the height is $\frac12$. Every line has its own constant height, so there is no limit. The fold is seen on the tab Surface.
:::

::: def How to show that there is no limit
It is enough to find two roads to the point along which $f$ tends to different numbers.
:::

For this function put in $y=kx$: $\ \dfrac{x\cdot kx}{x^2+k^2x^2}=\dfrac k{1+k^2}$. The answer depends on $k$, that is, on the road. A limit along a line is not enough.

::: guess Are all straight lines enough?
Suppose that along every straight line leading to the point the function tends to zero. Does it mean that the limit is zero?
---
No. Roads can be curved too. The next scene shows a function that deceives all straight lines at once.
:::

::: try A way around
Go to zero along the parabola $y=kx^2$. The height along it is constant and equals $\frac k{1+k^2}$, for $k=1$ it is $\frac12$. And along any straight line the same function tends to zero. Move $k$ and see how the height changes together with the path.
:::

## How to prove that a limit exists

Roads cannot be tried one by one. We need to bound $|f-L|$ from above by something that depends only on the distance to the point.

::: example Example: the limit exists
**Given.** $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^2+y^2}$.

**Step 1.** $\dfrac{x^2}{x^2+y^2}\le1$ at any point except zero.

**Step 2.** So $\left|\dfrac{x^2y}{x^2+y^2}\right|\le|y|$, and $|y|$ is at most the distance to zero.

**Answer:** the function is squeezed, the limit is $\boxed{0}$ along any road.
:::

::: def Continuity of a function of two variables
$f$ is continuous at a point $p$ if the limit there exists and equals $f(p)$. Polynomials are continuous everywhere, fractions where the denominator is not zero.
:::

In one variable a derivative implied continuity. Here partial derivatives alone are not enough for that.

::: def Partial derivatives without continuity
Set $f(0,0)=0$ for the function $\dfrac{xy}{x^2+y^2}$. Along both axes it is zero, so $f_x(0,0)=f_y(0,0)=0$. But there is no limit at zero, and the function has a discontinuity there.
:::

Partial derivatives see only two roads of all. A stronger condition will appear in lesson {{tangent-plane}}.

## Problems

::: input To which number does $\dfrac{xy}{x^2+y^2}$ tend if we go to zero along the line $y=2x$?
wrong: That is the answer for the line $y=x$.
wrong: The denominator changes too: $x^2+4x^2$.
hint: Put in $y=2x$ and cancel $x^2$.

$\dfrac{2x^2}{5x^2}=\dfrac25$.
:::

::: input Find $\displaystyle\lim_{(x,y)\to(1,1)}\frac{x^2-y^2}{x-y}$.
wrong: $\frac00$ is not an answer yet. Factor the numerator.
wrong: After canceling, the sum $x+y$ is left.
hint: $x^2-y^2=(x-y)(x+y)$.

$x+y\to2$.
:::

::: input Find $\displaystyle\lim_{(x,y)\to(0,0)}\frac{\sin(x^2+y^2)}{x^2+y^2}$.
wrong: The numerator is small, but the denominator is just as small.
hint: Denote $r^2=x^2+y^2$.

$\dfrac{\sin u}u\to1$ for $u=x^2+y^2\to0$. Nothing depends on the direction.
:::

::: quiz Along the $x$ and $y$ axes a function tends to the same number $5$ at the point $p$. What can be said?
- [ ] The limit is $5$ :: Two roads say nothing about the others.
- [x] If there is a limit, it is $5$ :: The limit has to coincide with the number on every road. Whether it exists is not known yet.
- [ ] There is no limit :: That needs two roads with different answers.
:::

::: do Choose a path
Find the parabola $y=kx^2$ along which the height is $0.4$. The second such parabola lies beyond the slider. What is its $k$?
:::
