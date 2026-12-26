title: Slicing along and across
stage: Multiple integrals
short: Two ordinary integrals instead of a double one
terms: iterated integral; order of integration
also: changing the order of integration; Fubini theorem
book: II, §2.2–2.4

A loaf of bread can be sliced across or along. The slices will be different, the bread is the same. For the double integral this is a ready way to compute.

## Volume from slices

::: try Press Slice
The knife goes along the $x$ axis, the slice is shown in orange. The tab Slices has the graph of its area $S(x)$. The painted piece under the graph grows together with the part that is cut off: it is the volume of this part.
:::

In a slice $x$ does not change, and its area is an ordinary integral in $y$. Then the slices are added in $x$.

::: def Iterated integral
For a continuous $f$ on the rectangle $a\le x\le b$, $c\le y\le d$
$$\iint_Df\,dA=\int_a^b\Big(\int_c^df(x,y)\,dy\Big)dx$$
$$\phantom{\iint_Df\,dA}=\int_c^d\Big(\int_a^bf(x,y)\,dx\Big)dy.$$
This is Fubini's theorem.
:::

::: example Example: a rectangle
**Given.** $\iint_D(x+2y)\,dA$, $\ 0\le x\le2$, $\ 0\le y\le1$.

**Step 1.** The inner integral, $x$ is constant: $\displaystyle\int_0^1(x+2y)\,dy=x+1$.

**Step 2.** The outer one: $\displaystyle\int_0^2(x+1)\,dx=2+2$.

**Answer:** $\boxed4$
:::

## A region with a curved edge

If the region is not a rectangle, the slices have different widths. Then the limits of the inner integral depend on the outer variable.

::: def Limits of integration
If $D$ is given as $a\le x\le b$, $\ \alpha(x)\le y\le\beta(x)$, then
$$\iint_Df\,dA=\int_a^b\int_{\alpha(x)}^{\beta(x)}f(x,y)\,dy\,dx.$$
The outer limits are always numbers.
:::

::: try A triangle across x
The region is the triangle under the line $y=x$. For each $x$ the knife goes from $y=0$ to $y=x$, so the first slices are short. The orange segment on the map shows where the knife is now.
:::

::: try The same triangle across y
Now $y$ changes outside from $0$ to $2$, and for each $y$ the knife goes from $x=y$ to $x=2$. The graph of the area of a slice is different, and the whole volume is $2$ again.
:::

::: guess Why change the order
We need $\displaystyle\int_0^1\int_y^1e^{x^2}\,dx\,dy$. The antiderivative of $e^{x^2}$ cannot be written with elementary functions. What can be done?
---
Change the order of integration. The region is the triangle $0\le y\le x\le1$. If we integrate in $y$ first, we get $\displaystyle\int_0^1x\,e^{x^2}dx$, and this is done by the substitution $u=x^2$.
:::

::: more How to change the order
Guessing letters does not help, a picture is needed.
1. Read the limits and draw the region: for $\int_0^1\int_y^1\ldots dx\,dy$ it is $0\le y\le1$, $y\le x\le1$.
2. Choose the other direction of the knife. Between which numbers does $x$ change in the whole region? From $0$ to $1$.
3. For a fixed $x$ see where the knife enters the region and where it leaves: from $y=0$ to $y=x$.

If the edge changes its formula on the way of the knife, the region has to be divided into parts.
:::

## Problems

::: input Find $\iint_Dxy^2\,dA$ over the rectangle $0\le x\le1$, $0\le y\le2$.
wrong: That is only $\int_0^2y^2dy$. It remains to multiply by $\int_0^1x\,dx$.
wrong: Check $\int_0^2y^2\,dy=\frac83$.
hint: The integral splits into a product of two.

$\dfrac12\cdot\dfrac83=\dfrac43$.
:::

::: input Find $\iint_Dx\,dA$, where $D$ is the triangle $0\le y\le x\le2$.
wrong: The inner integral is taken in $y$ from $0$ to $2$, and the knife goes only to $y=x$.
wrong: That is the integral of $y$ over the same region.
hint: $\displaystyle\int_0^2\int_0^xx\,dy\,dx$.

$\displaystyle\int_0^2x^2dx=\frac83$.
:::

::: input Find $\displaystyle\int_0^1\int_y^1e^{x^2}\,dx\,dy$. Write the number $e$ as the letter `e`.
wrong: The half from the substitution $u=x^2$ is lost.
wrong: The value at the lower limit is not subtracted.
hint: Change the order: $\displaystyle\int_0^1x\,e^{x^2}dx$.

$\dfrac12e^{x^2}\Big|_0^1=\dfrac{e-1}2$.
:::

::: quiz Change the order in $\displaystyle\int_0^2\int_0^{x}f\,dy\,dx$.
- [ ] $\displaystyle\int_0^{x}\int_0^2f\,dx\,dy$ :: The outer limits cannot depend on a variable.
- [ ] $\displaystyle\int_0^2\int_0^{y}f\,dx\,dy$ :: That is another triangle, above the line $y=x$.
- [x] $\displaystyle\int_0^2\int_y^2f\,dx\,dy$ :: For a given $y$ the knife enters on the line $x=y$ and leaves at $x=2$.
:::

::: do The edge of a region
The region is bounded by the lines $y=0$, $x=2$ and $y=kx$. Choose $k$ for which the volume is $3$. Check yourself by computing the integral with the letter $k$.
:::
