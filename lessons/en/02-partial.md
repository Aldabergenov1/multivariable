title: Partial derivatives
stage: Relief and map
short: Change one variable at a time
terms: partial derivative; mixed derivative
also: partial derivative; Schwarz theorem
book: I, §8.3, 8.5–8.6, 8.12

How cold it feels outside depends both on the temperature and on the wind. To see what the wind does by itself, the temperature has to be kept constant. The same is done with a function of two variables: one is frozen, the other one moves.

## Cutting the surface

If $y$ does not change, the point moves on the map along a line parallel to the $x$ axis. The surface is then cut by a vertical plane, and the cut shows an ordinary graph.

::: try Two cuts
The dashed line on the map is a cut through the point $p$, next to it is the cut itself with its tangent. For $a=0$ we go along the $x$ axis, the slope is $-0.5$. Turn the cut all the way: now we go along $y$, the slope is $-1$. Look at the tab Surface too, the whole cutting plane is seen there.
:::

::: def Partial derivative
$$f_x(x,y)=\lim_{h\to0}\frac{f(x+h,y)-f(x,y)}h$$
$$f_y(x,y)=\lim_{h\to0}\frac{f(x,y+h)-f(x,y)}h$$
Another notation: $\dfrac{\partial f}{\partial x}$ and $\dfrac{\partial f}{\partial y}$.
:::

No new rules are needed. Treat $y$ as a number and take the ordinary derivative in $x$, then the other way round.

::: example Example: both derivatives
**Given.** $f(x,y)=x^2y^3-4x$.

**Step 1.** $y$ is a number: $f_x=2xy^3-4$.

**Step 2.** $x$ is a number: $f_y=3x^2y^2$. The term $-4x$ does not depend on $y$ and disappears.

**Answer:** $\boxed{f_x=2xy^3-4,\quad f_y=3x^2y^2}$
:::

::: guess Half of the knowledge
It is known that $f_x=0$ at all points of the plane. What can be said about the function?
---
It does not depend on $x$: $f(x,y)=g(y)$. The height is constant along every horizontal line, and from line to line it may change in any way. The level lines consist of horizontal lines.
:::

## The derivative of a derivative

$f_x$ and $f_y$ depend on $x$ and $y$ themselves, so they can be differentiated further. This gives four second derivatives.

::: def Second partial derivatives
$$f_{xx},\quad f_{xy}=(f_x)_y,\quad f_{yx}=(f_y)_x,\quad f_{yy}$$
The derivatives $f_{xy}$ and $f_{yx}$ are called mixed; each of them is a mixed derivative.
:::

$f_{xx}$ tells which way the cut along $x$ is curved. And the mixed derivative shows how the slope along $x$ changes if we move in $y$.

::: try A twisted surface
The cut along $x$ is a straight line here with the slope $\frac y2$. Lead the point up and down the map and watch the slope under the row: it changes, the line turns. The surface is twisted, and the rate of twisting $f_{xy}=\frac12$ is the same everywhere.
:::

::: def Equality of mixed derivatives
If $f_{xy}$ and $f_{yx}$ are continuous near a point, then at this point
$$f_{xy}=f_{yx}.$$
:::

::: more Why the order does not matter
Take a small rectangle with the sides $h$ and $k$ and make a number from the heights at its corners:
$$D=f(x+h,y+k)-f(x+h,y)-f(x,y+k)+f(x,y).$$
If the terms are grouped in pairs along $y$, the mean value theorem applied twice gives $D=f_{xy}\cdot hk$ at some point of the rectangle. If along $x$, we get $D=f_{yx}\cdot hk$ at another point. The number is the same. Shrink the rectangle to a point, and by continuity both derivatives coincide.
:::

## Problems

::: input $f(x,y)=x^2y^3$. Find $f_x(1,2)$.
wrong: That is $f_y(1,2)$: you differentiated in $y$.
wrong: Both factors were differentiated, and $y$ is a constant now.
hint: $f_x=2xy^3$.

$2\cdot1\cdot8=16$.
:::

::: input Enter $f_y$ for the function $f(x,y)=x\,e^{2y}$. You can write the power as `exp(2y)`.
wrong: That is $f_x$.
wrong: The chain rule: the derivative of $2y$ is $2$.
hint: $x$ is a constant factor.

$x\cdot2e^{2y}$.
:::

::: input $f(x,y)=x^3y^2$. Find $f_{xy}(1,2)$.
wrong: That is $f_{xx}$: it was differentiated in $x$ twice.
wrong: That is $f_y(1,2)$. It remains to take the derivative in $x$.
hint: $f_x=3x^2y^2$, now in $y$.

$f_{xy}=6x^2y=12$.
:::

::: quiz At the point $p$ we know that $f_x=3$, $f_y=0$. What does it mean?
- [ ] The height at $p$ is $3$ :: Derivatives tell about the slope, not about the height.
- [x] To the east the land goes up, and to the north it does not change at first :: $f_x$ is the slope along $x$, $f_y$ along $y$.
- [ ] There is a peak at $p$ :: At a peak both slopes would be zero.
:::

::: do Level both cuts
The third row shows $f_x$ and $f_y$ at once. Put the point where both slopes are zero. Then find it from the equations $f_x=0$ and $f_y=0$.
:::
