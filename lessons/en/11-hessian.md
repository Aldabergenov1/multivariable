title: The Hessian
stage: Peaks and descent
short: Four numbers that recognize a saddle
terms: matrix of second derivatives; Taylor's formula
book: I, §8.12, 8.16–8.17

At a critical point the gradient is zero and will say nothing more. To tell a bottom from a saddle, we need to know how the land bends, and in all directions at once.

## Three handles

The simplest land that bends: $f=\frac12(ax^2+2bxy+cy^2)$.

::: try From a bowl to a saddle
The numbers $a$ and $c$ bend the surface along the axes, $b$ twists it. Increase $b$: the circles stretch into ovals, at $b=1$ they turn into parallel lines and then into the cross of a saddle. Watch the determinant in the fourth row. What is its sign in each case?
:::

::: def Hessian
$$H=\begin{pmatrix}f_{xx}&f_{xy}\\f_{xy}&f_{yy}\end{pmatrix}$$
The matrix of second derivatives at a point. It is symmetric because $f_{xy}=f_{yx}$.
:::

## The bend in all directions

Go from the point in the direction of a unit vector $u$. The second derivative of the height along this way is $u\cdot Hu$.

::: try Look around once more
The graph shows the bend in all directions. Turn the line. The greatest and the least values stand at a right angle to each other. Here they have different signs, this is a saddle. Replace $3$ by $1$ and see whether the graph goes above zero.
:::

These two extreme bends are the eigenvalues of the matrix $H$ from “Basis”, and the directions are its eigenvectors. The determinant is their product, so its sign decides everything.

::: def Sufficient condition for an extremum
Let $\nabla f(p)=0$ and $D=f_{xx}f_{yy}-f_{xy}^2$ at the point $p$, with continuous second derivatives.
- $D>0$ and $f_{xx}>0$: a bottom.
- $D>0$ and $f_{xx}<0$: a peak.
- $D<0$: a saddle.
- $D=0$: the second derivatives cannot decide.
:::

::: guess When the determinant is zero
Compare $x^2+y^4$ and $x^2-y^4$ at the origin. They have the same Hessian, $D=0$. What is really there?
---
The first one has a bottom, the second one a saddle: it goes down along the $y$ axis. The second derivatives do not see this difference, higher derivatives or a direct check are needed.
:::

::: example Example: sort out critical points
**Given.** $f=\dfrac{x^3}3-xy+\dfrac{y^2}2$, the critical points are $(0,0)$ and $(1,1)$.

**Step 1.** $f_{xx}=2x$, $\ f_{xy}=-1$, $\ f_{yy}=1$, so $D=2x-1$.

**Step 2.** At $(0,0)$: $D=-1<0$. At $(1,1)$: $D=1>0$ and $f_{xx}=2>0$.

**Answer:** $\boxed{(0,0)\text{ is a saddle},\quad(1,1)\text{ is a bottom}}$
:::

## More exact than a plane

The tangent plane knows the height and the slope. Let us add the bend.

::: def Taylor's formula of the second degree
If the second derivatives of $f$ are continuous near $p$, then
$$f(p+h)=f(p)+\nabla f\cdot h+\tfrac12\,h\cdot Hh+o(|h|^2)$$
:::

::: try Fit a bowl
The orange net is the surface of the second degree with the same height, slopes and bends as the land at the point $p$. On the map its level lines are orange. Near the point they merge with the lines of the land over a larger distance than the straight ones in lesson {{tangent-plane}}. Drag the point from a peak to a saddle: the bowl will turn into a saddle together with it.
:::

::: more Why the test works
At a critical point there is no linear term: $f(p+h)-f(p)=\frac12h\cdot Hh+o(|h|^2)$. Complete the square when $f_{xx}\ne0$:
$$h\cdot Hh=f_{xx}\Big(h_1+\frac{f_{xy}}{f_{xx}}h_2\Big)^2+\frac D{f_{xx}}h_2^2.$$
For $D>0$ both terms have the sign of $f_{xx}$, and so does the whole difference. For $D<0$ the signs are different, and the height changes both ways. The remainder $o(|h|^2)$ is small near the point and does not change the sign. If $f_{xx}=f_{yy}=0$ and $D<0$, then $2f_{xy}h_1h_2$ is left, which is a saddle too.
:::

## Problems

::: input Find the determinant of the Hessian of the function $x^2+4xy+y^2$.
wrong: The square of the mixed derivative is subtracted.
wrong: That is only $f_{xx}f_{yy}$. There is also $f_{xy}=4$.
hint: $H=\begin{pmatrix}2&4\\4&2\end{pmatrix}$.

$4-16=-12$, there is a saddle at the origin, though the surface curves up along both axes.
:::

::: input For which $k>0$ does the bottom of the function $x^2+kxy+4y^2$ at the origin stop being a bottom, so that a saddle begins?
wrong: That is $k^2$.
wrong: Check $f_{yy}$: the second derivative of $4y^2$ is $8$.
hint: $D=2\cdot8-k^2$.

$16-k^2=0$. For $k=4$ the function is $(x+2y)^2$, a trough.
:::

::: input Write the Taylor polynomial of the second degree for $e^x\cos y$ at the origin.
wrong: That is the tangent plane. Add the terms of the second degree.
wrong: There is a factor $\frac12$ before the second derivatives.
hint: $f_{xx}=1$, $f_{xy}=0$, $f_{yy}=-1$.

One can also multiply $1+x+\frac{x^2}2$ by $1-\frac{y^2}2$ and keep the second degree.
:::

::: quiz At a critical point $f_{xx}=-3$, $f_{yy}=-2$, $f_{xy}=1$. What kind of point is it?
- [x] A peak :: $D=6-1=5>0$ and $f_{xx}<0$.
- [ ] A bottom :: The second derivatives are negative, the cuts curve down.
- [ ] A saddle :: A saddle needs $D<0$, and here $D=5$.
:::

::: do A trough
Choose $b$ for which the bowl turns into a trough: the level lines become parallel lines. In which direction can you go along the bottom of the trough without changing the height?
:::
