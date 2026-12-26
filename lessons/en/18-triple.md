title: The triple integral
stage: Multiple integrals
short: A body of cubes and the cells of a ball
terms: cylindrical coordinates; spherical coordinates
also: volume of a ball; center of mass
book: II, §2.11–2.13

A scanner divides the body into cubes and finds the density of each. To get the mass, the densities are multiplied by the volume of a cube and added. There are no heights and columns any more, we add up space itself.

## Cubes

::: try A ball of cubes
We take the cubes whose middle is inside the ball of radius $2$. Increase $n$ and compare their volume with the exact one in the third row. The ball can be turned.
:::

::: def Triple integral
$$\iiint_Bf\,dV=\lim\sum_kf(p_k)\,\Delta V_k$$
For $f=1$ this is the volume of the body $B$, for a density $f$ it is the mass.
:::

It is computed by three ordinary integrals, one inside another. The inner limits may depend on the outer variables, the outermost ones are numbers.

::: example Example: a pyramid
**Given.** The volume of the body $x,y,z\ge0$, $\ x+y+z\le1$.

**Step 1.** For given $x$ and $y$ the height goes from $0$ to $1-x-y$.

**Step 2.** $\displaystyle\int_0^1\int_0^{1-x}(1-x-y)\,dy\,dx=\int_0^1\frac{(1-x)^2}2\,dx$.

**Answer:** $\boxed{\dfrac16}$
:::

## Coordinates for the shape of the body

::: def Cylindrical coordinates
$x=\rho\cos\varphi$, $\ y=\rho\sin\varphi$, and $z$ stays as it is:
$$dV=\rho\,d\rho\,d\varphi\,dz.$$
They are convenient if the body has an axis of rotation.
:::

::: def Spherical coordinates
$r$ is the distance to the origin, $\theta$ the angle from the $z$ axis, $\varphi$ the angle around it:
$$x=r\sin\theta\cos\varphi,\quad y=r\sin\theta\sin\varphi,\quad z=r\cos\theta,$$
$$dV=r^2\sin\theta\,dr\,d\theta\,d\varphi.$$
:::

::: try A cell of a ball
The cell has three sides: $dr$ outwards, $r\,d\theta$ along the meridian and $r\sin\theta\,d\varphi$ along the parallel. Their lengths are written under the row. Decrease $t$, which is the angle $\theta$: the cell rises to the pole and becomes narrow, only the third side changes.
:::

Multiply the sides, and you get $r^2\sin\theta\,dr\,d\theta\,d\varphi$. The determinant of the $3\times3$ Jacobian matrix gives the same factor.

::: guess Where there is more room
A ball of radius $1$ is divided into the inner ball of radius $\frac12$ and the remaining layer. How many times is the layer larger?
---
Seven times. The volume of the inner ball is $\left(\frac12\right)^3=\frac18$ of the whole, and the layer gets $\frac78$. In the plane it was $\frac14$ and $\frac34$. As the number of dimensions grows, almost all of the volume goes to the surface.
:::

::: example Example: the volume of a ball
**Given.** A ball of radius $R$.

**Step 1.** $0\le r\le R$, $\ 0\le\theta\le\pi$, $\ 0\le\varphi\le2\pi$.

**Step 2.** $\displaystyle\int_0^{2\pi}d\varphi\int_0^\pi\sin\theta\,d\theta\int_0^Rr^2dr=2\pi\cdot2\cdot\frac{R^3}3$.

**Answer:** $\boxed{\dfrac43\pi R^3}$
:::

## Problems

::: input Find $\iiint xyz\,dV$ over the block $0\le x\le1$, $0\le y\le2$, $0\le z\le3$.
wrong: That is the volume of the block. There is also the function $xyz$.
wrong: Three halves from integrals like $\int x\,dx$ are lost.
hint: The integral splits into a product of three.

$\dfrac12\cdot2\cdot\dfrac92$.
:::

::: input Find the volume of the body between the plane $z=0$ and the surface $z=4-x^2-y^2$.
wrong: That is the cylinder of height $4$ over the same disk.
wrong: The factor $\rho$ is lost.
hint: Cylindrical coordinates: $0\le z\le4-\rho^2$, $\ 0\le\rho\le2$.

$2\pi\displaystyle\int_0^2(4-\rho^2)\rho\,d\rho=2\pi\cdot4$, half of the cylinder.
:::

::: input Find the mean distance from the points of a ball of radius $1$ to its center.
wrong: It would be so if there were equally many points at every distance. There are more far ones.
wrong: That is the answer for a disk in the plane.
hint: Divide $\displaystyle\iiint r\,dV$ by the volume $\frac43\pi$.

$\displaystyle4\pi\int_0^1r^3dr=\pi$, and $\pi:\frac43\pi=\frac34$.
:::

::: quiz Why is there $\sin\theta$ in $dV$ of spherical coordinates?
- [ ] To make the volume independent of the rotation of the axes :: The volume does not depend on it in any correct formula.
- [x] Parallels near a pole are shorter, and the cell is narrower there :: The radius of a parallel is $r\sin\theta$, so the third side is $r\sin\theta\,d\varphi$.
- [ ] Because $z=r\cos\theta$ :: This formula alone says nothing about the size of a cell.
:::

::: do Half of a ball in the layer
A cavity of radius $a$ is made in a ball of radius $2$, and the upper half is taken off to let you see it. The second row shows which part of the volume is left. Choose $a$ for which exactly a half is left. How many times is the layer thinner than the radius?
:::
