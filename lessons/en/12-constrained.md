title: Constrained extremum
stage: Peaks and descent
short: The highest place on a road
terms: Lagrange multiplier; constraint
also: Lagrange multipliers; Lagrange method
book: I, §8.18

A road goes around a mountain and does not visit the top. Where is its highest place? The gradient of the mountain is not zero there, and the last two lessons will not help. A map will.

## The road touches a level line

::: try Riding around a circle
The orange arrow is the gradient of the height $f$, the other one is the gradient of the constraint $g$, it always stands across the road. Watch the story, then move $t$ yourself and find the other two places where the arrows lie on one line.
:::

If a level line crosses the road at an angle, then on one side of the crossing the road is higher, on the other side it is lower. This cannot be so at the highest place, so the lines touch there. Lines that touch have a common perpendicular, and both gradients lie on it.

::: def Lagrange condition
If the function $f$ reaches a maximum or a minimum on the line $g(x,y)=c$ at a point $p$ and $\nabla g(p)\ne0$, then
$$\nabla f(p)=\lambda\,\nabla g(p).$$
The equality $g(x,y)=c$ is the constraint, the number $\lambda$ is the Lagrange multiplier.
:::

Together with $g(x,y)=c$ these are three equations for three unknowns: $x$, $y$ and $\lambda$. The condition is necessary: it finds the candidates but does not promise that a greatest value exists at all.

- If the line $g=c$ is closed and bounded, like a circle, and $f$ is continuous, the greatest and the least values on it exist. Compare the heights at all the points found and at those where $\nabla g=0$.
- If the line goes to infinity, first check what happens to the height far away. For $x+y$ on the hyperbola $xy=1$ the condition gives the points $(1,1)$ and $(-1,-1)$ with the heights $2$ and $-2$, but there is no greatest value: for a small $x>0$ the sum $x+\frac1x$ is as large as you like.

::: more Derivation from the chain rule
Let $r(t)$ be a motion along the road with a nonzero velocity that passes through $p$ at $t_0$. The height $f(r(t))$ has an extremum at $t_0$, so by lesson {{chain}} $\nabla f\cdot r'=0$. And $g(r(t))=c$ is constant, so $\nabla g\cdot r'=0$. In the plane both vectors are perpendicular to the same $r'$, so they are parallel. Such a motion exists thanks to $\nabla g\ne0$ and the implicit function theorem.
:::

::: example Example: a circle and a saddle
**Given.** $f=xy$ with $x^2+y^2=8$.

**Step 1.** $\nabla f=(y,x)$, $\ \nabla g=(2x,2y)$. The equations: $y=2\lambda x$, $\ x=2\lambda y$.

**Step 2.** Put one into the other: $x=4\lambda^2x$. For $x=0$ we get $y=0$ too, and this is not on the circle. So $\lambda=\pm\frac12$ and $y=\pm x$.

**Step 3.** The constraint gives $x^2=4$: the points $(\pm2,\pm2)$.

**Answer:** $\boxed{\text{the greatest is }4,\ \text{the least is }-4}$
:::

## The nearest point

::: try Circles touch a line
Here $f$ is the square of the distance to the origin, and the road is the line $x+2y=5$. Drag the point along the line and watch the circle through it. When the circle is the smallest, it touches the line, and the radius meets the line at a right angle.
:::

## What λ means

::: guess Move the boundary
The greatest value of $xy$ with $x+y=c$ is $\frac{c^2}4$. By how much, roughly, will it grow if $c$ is increased by a small $dc$?
---
By $\frac c2\,dc$. And the multiplier here is exactly $\lambda=\frac c2$: from $(y,x)=\lambda(1,1)$ it follows that $\lambda=x=y$.
:::

::: def The price of a constraint
$\lambda$ shows how fast the greatest value $M$ changes if the boundary is moved: $\ \dfrac{dM}{dc}=\lambda$.
:::

Economists call it the shadow price: how much profit one more unit of a resource would bring.

## Problems

::: input Find the greatest value of $xy$ with the constraint $x+y=10$.
wrong: That is $x$ and $y$ at the maximum. Their product is needed.
wrong: The sum is $10$, not each of the factors.
hint: The Lagrange condition gives $y=\lambda$, $x=\lambda$.

$x=y=5$: of all rectangles with a given perimeter the square is the largest. The line is infinite, so let us check that nothing is greater: $xy=25-(x-5)^2\le25$.
:::

::: input Find the greatest value of $3x+4y$ on the circle $x^2+y^2=1$.
wrong: The point $(1,1)$ does not lie on the circle.
wrong: That is the value at the point $(0,1)$. The lines touch at another point.
hint: The gradient $(3,4)$ has to look along the radius.

The point is $\left(\frac35,\frac45\right)$, the value is $\frac95+\frac{16}5=5$.
:::

::: input The function $x^2+y^2$ on the line $x+2y=5$ is the least at the point $(1,2)$. Find the multiplier $\lambda$.
wrong: That is the least value of the function.
wrong: It is upside down: $\nabla f=\lambda\nabla g$.
hint: $\nabla f=(2,4)$, $\nabla g=(1,2)$.

$(2,4)=2\cdot(1,2)$.
:::

::: quiz You stand on a road, and a level line crosses it at the angle $30^\circ$. Is it the highest place of the road?
- [ ] Yes, if the gradient points up the slope :: The gradient always points where the climb is the steepest.
- [x] No :: On one side the road goes up, on the other one down. At the highest place the lines would touch.
- [ ] It depends on the angle :: Any angle except zero means that the road goes from level to level.
:::

::: do The lowest point of a line
Now the level lines are ellipses. Find the point with the least height on the line $x+2y=5$: there an ellipse touches the line. The second coordinate in the fourth row tells whether the point is on the line. Check yourself with the Lagrange equations.
:::
