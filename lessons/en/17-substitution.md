title: Change of variables
stage: Multiple integrals
short: Straighten the region and pay with the Jacobian
terms: change of variables in an integral; stretching of area
also: Jacobian of a substitution; area of an ellipse
book: II, §2.6

Polar coordinates are a special case. Any map that turns a simple region into a complicated one will do for a change of variables if we know how many times it stretches every cell.

## Cells of different sizes

::: try A square turns into a petal
The tab Before has a hundred equal cells. Press Bend: the cells near the origin shrink, the far ones grow. The deeper the blue, the more a cell has grown. The area of the image under the row is the sum of the areas of all hundred cells.
:::

A cell of area $\Delta A$ near the point $(u,v)$ goes to a cell of area about $|\det J|\,\Delta A$, as in lesson {{jacobian}}. This is the stretching of area. It remains to add the columns over the new cells.

::: def Change of variables
Let $(x,y)=g(u,v)$ map the interior of a region $D'$ one-to-one onto the interior of $D$, with continuous partial derivatives and $\det J\ne0$. Then
$$\iint_Df(x,y)\,dx\,dy=\iint_{D'}f(g(u,v))\,|\det J|\,du\,dv.$$
:::

In an integral of one variable the part of the Jacobian is played by the factor $x'(u)$ in $dx=x'(u)\,du$. The absolute value is needed because an area is never negative, even if the cell has turned over.

::: guess A check with one
What do we get if we put $f=1$ into the formula of the change of variables in an integral?
---
The area: $\ |D|=\displaystyle\iint_{D'}|\det J|\,du\,dv$. For a linear map the determinant is constant, and the area is simply multiplied by $|\det A|$, as in “Basis”.
:::

::: example Example: the area of an ellipse
**Given.** $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}\le1$.

**Step 1.** $x=a\rho\cos\varphi$, $\ y=b\rho\sin\varphi$ with $0\le\rho\le1$, $\ 0\le\varphi\le2\pi$.

**Step 2.** $\det J=ab\rho$.

**Step 3.** $\displaystyle\int_0^{2\pi}\int_0^1ab\rho\,d\rho\,d\varphi=2\pi\cdot\frac{ab}2$.

**Answer:** $\boxed{\pi ab}$
:::

::: try A rectangle becomes an ellipse
Change the half-axes and compare the sum over the cells with $\pi ab$ in the fourth row. The palest cells are near the center: $\rho$ is almost zero there.
:::

## How to choose a change

First look at the edge of the region, then at the function. If the edge is made of lines $u(x,y)=\text{const}$ and $v(x,y)=\text{const}$, these $u$ and $v$ are taken as the new variables.

::: example Example: a rhombus
**Given.** $\iint_D(x+y)^2\,dA$, where $D$: $\ 0\le x+y\le2$, $\ 0\le x-y\le2$.

**Step 1.** $u=x+y$, $\ v=x-y$. The region has become the square $0\le u,v\le2$.

**Step 2.** The determinant of the inverse change: $\begin{vmatrix}1&1\\1&-1\end{vmatrix}=-2$, so $dx\,dy=\frac12\,du\,dv$.

**Step 3.** $\displaystyle\frac12\int_0^2\int_0^2u^2\,du\,dv=\frac12\cdot2\cdot\frac83$.

**Answer:** $\boxed{\dfrac83}$
:::

The second step used a rule: the determinants of a map and of its inverse are reciprocal. There was no need to express $x$ and $y$ through $u$ and $v$.

## Problems

::: input Find the area of the ellipse $\dfrac{x^2}9+\dfrac{y^2}4\le1$.
wrong: The half-axes are $3$ and $2$: take the square roots of $9$ and $4$.
wrong: The half-axes are multiplied, not added.
hint: $\pi ab$.

$\pi\cdot3\cdot2$.
:::

::: input Find $\iint_D(x+y)\,dA$, where $D$: $\ 1\le x+y\le3$, $\ 0\le x-y\le2$.
wrong: The factor $\frac12$ of the change is lost.
wrong: The Jacobian of the inverse change is $-2$, and $\frac12$ is needed: divide by $2$, do not multiply.
hint: $u=x+y$, $v=x-y$, $\ dx\,dy=\frac12\,du\,dv$.

$\displaystyle\frac12\int_1^3u\,du\cdot\int_0^2dv=\frac12\cdot4\cdot2$.
:::

::: input Find the area of the parallelogram $\ 0\le2x+y\le10$, $\ 0\le x+3y\le5$.
wrong: That is the area of the rectangle in the variables $u$ and $v$.
wrong: Divide by the determinant $5$: it belongs to the passage from $(x,y)$ to $(u,v)$.
hint: $\begin{vmatrix}2&1\\1&3\end{vmatrix}=5$.

$dx\,dy=\frac15\,du\,dv$, so $50:5$.
:::

::: quiz Why does the formula have the absolute value of the determinant?
- [x] The area of a cell is positive even if the map turns it over :: The sign tells about orientation, and volumes of columns are added.
- [ ] To avoid division by zero :: The absolute value of zero is still zero.
- [ ] Because $f$ may be negative :: The sign of $f$ is kept, the absolute value does not touch it.
:::

::: do Triple the area
Choose $k$ for which the image of the unit square has the area $3$. For which $k$ does it fold into a segment?
:::
