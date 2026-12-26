title: Volume by columns
stage: Multiple integrals
short: The double integral as a sum over the cells of a map
terms: double integral; mean value of a function
also: double integral; volume
book: II, §2.1

How much water is there in a lake? The depth is measured from a boat at the nodes of a grid, each depth is multiplied by the area of a cell, and all this is added. The finer the grid, the more exact the answer. This is how the double integral is defined.

## Cells and columns

::: try Columns over a square
A column stands on every cell of the map, its height is taken in the middle of the cell. Increase $n$: the steps get smaller, and the sum of the volumes comes to $\frac{16}3\approx5.333$. Already for $n=4$ it differs by less than $2\%$.
:::

::: def Double integral
The region $D$ is divided into cells of area $\Delta A_k$, and a point $p_k$ is chosen in each of them. Then
$$\iint_Df\,dA=\lim\sum_kf(p_k)\,\Delta A_k$$
as the greatest size of a cell tends to zero. For a continuous $f$ on a closed bounded region with a piecewise smooth boundary the limit exists and does not depend on the choice of the cells and points.
:::

For $f\ge0$ this is the volume under the surface. But anything can be added if it is distributed over an area: mass by density, the number of people by the density of population.

## Below zero

::: guess Half under the ground
What is $\iint x\,dA$ over the square $-1\le x\le1$, $-1\le y\le1$?
---
Zero. To the left of the $y$ axis the columns go down exactly as much as they rise on the right. Nothing had to be computed, symmetry was enough.
:::

::: try Plus and minus
The gray columns stand under the zero plane and enter the sum with a minus. Raise the surface by $c$ and look at the third row. Why is it always $4c$?
:::

::: def Properties of the double integral
- $\displaystyle\iint_D1\,dA$ is the area of the region $D$.
- $\displaystyle\iint_D(af+bg)\,dA=a\iint_Df\,dA+b\iint_Dg\,dA$.
- If the region is cut into two, the integrals are added.
- If $m\le f\le M$, then $\displaystyle m\,|D|\le\iint_Df\,dA\le M\,|D|$, where $|D|$ is the area.
:::

::: def Mean value of a function
$$\bar f=\frac1{|D|}\iint_Df\,dA$$
If a bulldozer levels the land, the result is a ground of the height $\bar f$.
:::

::: example Example: an estimate without computing
**Given.** $\iint_De^{-x^2-y^2}\,dA$, where $D$ is the disk of radius $1$.

**Step 1.** In the disk $0\le x^2+y^2\le1$, so $e^{-1}\le f\le1$.

**Step 2.** The area of the disk is $\pi$.

**Answer:** the integral lies $\boxed{\text{from }\pi/e\approx1.16\text{ to }\pi\approx3.14}$. The exact number will be found in lesson {{polar}}.
:::

## Problems

::: input Find $\iint_D3\,dA$ over the rectangle $0\le x\le2$, $0\le y\le5$.
wrong: That is the area of the rectangle. The height is $3$.
wrong: The volume of a block is needed here, and the sides are multiplied.
hint: This is a block of height $3$.

$3\cdot2\cdot5=30$.
:::

::: input The square $0\le x\le2$, $0\le y\le2$ is divided into four cells $1\times1$. Find the sum for $f=xy$ with the values in the middles of the cells.
wrong: The far corners of the cells are taken, this is an estimate from above.
wrong: The near corners of the cells are taken, this is an estimate from below.
hint: The middles are $\left(\frac12,\frac12\right)$, $\left(\frac32,\frac12\right)$ and so on.

$\frac14+\frac34+\frac34+\frac94=4$. For $xy$ this is also the exact value of the integral.
:::

::: input $\iint_Df\,dA=12$, the region is a disk of area $4$. Find the mean value of $f$.
wrong: It has to be divided by the area.
wrong: That is the whole volume. It has to be spread evenly over the area.
hint: $\bar f=\dfrac1{|D|}\iint_Df\,dA$.

$12:4=3$.
:::

::: quiz The density of population $f(x,y)$ is measured in people per square kilometer. What is $\iint_Df\,dA$?
- [ ] The mean density in the district $D$ :: For the mean density the result has to be divided by the area.
- [x] The number of people in the district $D$ :: The density of a cell is multiplied by its area, and the people are added.
- [ ] The area of the district $D$ :: The area is the integral of one.
:::

::: do Level the land
Raise the zero plane to the height $h$ so that the blue columns have as much volume as the gray ones. What does the number $h$ mean for this land?
:::
