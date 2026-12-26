title: Green's formula
stage: Flows
short: Little whirls inside, the way around outside
terms: curl on the plane; circulation
also: Green theorem; circulation
book: II, §3.3

There is an instrument called a planimeter: you trace the border of a plot on a map with a pin, and a little wheel shows its area. The instrument does not look inside the plot. How can the edge know how much there is inside?

## Adding whirls

The work of a field around a closed contour is called circulation. Take many small cells and go around each of them counterclockwise.

::: try Neighbors cancel each other
Press Join. The cells move together, and neighbors pass their common side in opposite directions. The contributions cancel, only the edge is left. There are two numbers under the row: the sum over the cells and the way around the edge.
:::

It remains to find the circulation of one small cell.

::: def Curl on the plane
$$\operatorname{rot}F=Q_x-P_y$$
The circulation around a small cell of area $\Delta A$ is about $\operatorname{rot}F\cdot\Delta A$. A little wheel put into a current with the velocity $F$ turns with the angular velocity $\frac12\operatorname{rot}F$.
:::

::: more Where this difference comes from
A cell has the sides $h$ and $k$, its lower left corner is $(x,y)$. Along the lower side we go right, along the upper one left: together they give about $\big(P(x,y)-P(x,y+k)\big)h\approx-P_y\,hk$. Up along the right side, down along the left one: $\big(Q(x+h,y)-Q(x,y)\big)k\approx Q_x\,hk$. The sum is $(Q_x-P_y)\,hk$, the rest is small compared with $hk$.
:::

::: def Green's formula
$D$ is a bounded region with a piecewise smooth edge $\partial D$, passed so that $D$ stays on the left. For a smooth field
$$\oint_{\partial D}P\,dx+Q\,dy=\iint_D(Q_x-P_y)\,dA.$$
:::

::: try Whirls of different signs
Here $\operatorname{rot}F=x$. All cells are passed counterclockwise, and the color shows the sign of the circulation. On the right the field turns the same way, the cells are orange, on the left it turns against it, they are gray. For $c=0$ the sum is zero. Move the square to the right and check that both numbers under the row grow alike.
:::

::: guess A field with a potential
What is the curl of $F=\nabla f$, and what does Green's formula say then?
---
$Q_x-P_y=f_{yx}-f_{xy}=0$. The circulation around any contour is zero if the field is smooth in the whole region inside it. This requirement was broken by the hole in lesson {{potential}}.
:::

## Area from the edge

Choose a field with the curl $1$, and the area is left on the right side of the formula.

::: def Area by going around
$$|D|=\oint_{\partial D}x\,dy=\frac12\oint_{\partial D}x\,dy-y\,dx$$
:::

A planimeter computes such an integral. The same formula gives the area of a polygon from the coordinates of its vertices.

::: example Example: a short way
**Given.** $\displaystyle\oint_C(x-y)\,dx+(x+y)\,dy$, $C$ is the circle of radius $2$ passed counterclockwise.

**Step 1.** $Q_x-P_y=1-(-1)=2$.

**Step 2.** $\displaystyle\iint_D2\,dA=2\cdot4\pi$.

**Answer:** $\boxed{8\pi}$, and there was no need to parametrize the circle.
:::

## Problems

::: input The rectangle $0\le x\le2$, $0\le y\le5$ is passed counterclockwise. Find $\displaystyle\oint y\,dx+3x\,dy$.
wrong: The sign: $Q_x-P_y=3-1$.
wrong: The term $P_y=1$ is forgotten.
hint: $\operatorname{rot}F=3-1=2$.

$2\cdot10=20$.
:::

::: input Find $\displaystyle\oint-y^3\,dx+x^3\,dy$ around the unit circle counterclockwise.
wrong: The function $3(x^2+y^2)$ is $3$ only on the edge, inside it is less.
wrong: The factor $\rho$ of polar coordinates is lost.
hint: $\displaystyle\iint3(x^2+y^2)\,dA$.

$\displaystyle2\pi\int_0^13\rho^3\,d\rho=2\pi\cdot\frac34$.
:::

::: input An astroid: $x=\cos^3t$, $\ y=\sin^3t$, $\ 0\le t\le2\pi$. Find its area.
wrong: The half in the formula of the area is lost.
wrong: That is the unit disk. The astroid lies inside it.
hint: $x\,dy-y\,dx=3\sin^2t\cos^2t\,dt$.

$\displaystyle\frac12\int_0^{2\pi}\frac34\sin^22t\,dt=\frac38\pi$.
:::

::: quiz The contour was passed clockwise. What changes in Green's formula?
- [ ] Nothing :: Work changes its sign when the path is passed backwards.
- [x] A minus appears before the double integral :: The region is on the right now, and the double integral does not depend on the direction.
- [ ] The curl changes its sign :: The curl is a property of the field, it does not know about the contour.
:::

::: do A circle of the right size
Choose the radius for which the circulation is $4\pi$. Then compute it by Green's formula with the letter $R$.
:::
