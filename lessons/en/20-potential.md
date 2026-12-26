title: When the path does not matter
stage: Flows
short: The work of a gradient is a difference of heights
terms: potential; potential field
also: path independence; conservative field
book: II, §3.4

Climb a mountain by a winding road or straight up: gravity will do the same work. For a wind this is not true, it pays to go around. How do these fields differ?

## A field with a height

::: try Any road
The field is the gradient of the height $f$, with its map below. The road leads from $(-2,-1)$ to $(2,1)$, the slider $k$ bends it. Change $k$ and watch the second row: the work is always $2$. This is the difference of the heights $f(2,1)-f(-2,-1)=\frac32-\left(-\frac12\right)$.
:::

::: def Work of a gradient
For any piecewise smooth curve from $A$ to $B$
$$\int_C\nabla f\cdot dr=f(B)-f(A).$$
:::

This is the chain rule from lesson {{chain}}: $\nabla f\cdot r'(t)$ is the derivative of the height $f(r(t))$, and the integral of a derivative gives the increment.

::: def Potential field
A field $F$ is potential if $F=\nabla f$ for some function $f$. This function is called a potential, it is defined up to a constant.
:::

In physics the potential is taken with a minus, $F=-\nabla U$: a force pulls to where the energy is less.

::: try A field without a height
The road is the same, the field is different. Now the work depends on $k$. So there is no height for which this field would be the gradient.
:::

## How to recognize a potential field

::: def Three equal conditions
For a continuous field in a connected region these statements are equivalent:
- $F=\nabla f$;
- the work depends only on the beginning and the end of the path;
- the work around any closed path is zero.
:::

It is impossible to check all paths. There is a quick test: if $P=f_x$ and $Q=f_y$, then $P_y=f_{xy}=f_{yx}=Q_x$.

::: def Test for a potential field
If $F=(P,Q)$ is potential and smooth, then $P_y=Q_x$. The converse is true in a region without holes.
:::

::: guess Why the words about holes
For the field $F=\dfrac{(-y,\ x)}{x^2+y^2}$ the equality $P_y=Q_x$ holds wherever it is defined. What is its work around a circle with the center at the origin?
---
$2\pi$. On the unit circle $F=(-\sin t,\cos t)=r'$, and $F\cdot r'=1$. The field is not defined at one point, and going around it does not give zero any more.
:::

::: try A hole at one point
Move the circle to the right. While the origin is inside, the work is $2\pi$ wherever the circle stands. When it gets outside, the work drops to zero. At $c=1$ the path goes through the hole itself, and there is no integral.
:::

::: example Example: find a potential
**Given.** $F=(2xy,\ x^2+3y^2)$.

**Step 1.** $P_y=2x=Q_x$, the field is defined on the whole plane. There is a potential.

**Step 2.** $f_x=2xy$, so $f=x^2y+g(y)$. A function of $y$ stands in place of a constant.

**Step 3.** $f_y=x^2+g'(y)=x^2+3y^2$, so $g=y^3$.

**Answer:** $\boxed{f=x^2y+y^3+C}$
:::

## Problems

::: input Find the work of the field $\nabla(x^2y)$ on a path from $(0,0)$ to $(2,3)$.
wrong: The value at the beginning is subtracted from the value at the end.
wrong: That is the sum of the components of the gradient at the end of the path. The function itself is needed.
hint: $f(2,3)-f(0,0)$.

$2^2\cdot3-0$.
:::

::: input Find the potential of the field $F=(2x+y,\ x)$ that is zero at the origin.
wrong: The term $xy$ is seen in both $P$ and $Q$, but it is one term.
wrong: Check the derivative in $y$: it must be $x$.
hint: $f_x=2x+y$, so $f=x^2+xy+g(y)$.

$f_y=x+g'(y)=x$, and $g$ is constant.
:::

::: input For which $a$ is the field $F=(axy,\ x^2)$ potential?
wrong: Check: $P_y=x$, and $Q_x=2x$.
wrong: It is upside down: $ax=2x$.
hint: $P_y=Q_x$.

$ax=2x$. The potential is $x^2y$.
:::

::: quiz The work of a field around one closed path turned out to be zero. Is the field potential?
- [ ] Yes, this is the condition :: The condition speaks about all closed paths.
- [x] It is not known yet :: On one path the contributions could cancel by chance, as for a shear wind on a symmetric curve.
- [ ] No :: For a potential field the work is zero too.
:::

::: do Make the field potential
Choose $a$ for which the work in the third row stops depending on $k$. Which function is the potential then?
:::
