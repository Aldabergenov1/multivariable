title: Polar coordinates
stage: Multiple integrals
short: Cells in a fan and an extra factor ρ
terms: Gaussian integral; element of area
also: polar substitution; Gaussian integral
book: II, §2.5

The function $e^{-x^2}$ cannot be integrated in elementary functions, but the area under its whole graph is known exactly: $\sqrt\pi$. It was obtained through a volume, and the cells were round.

## Cells in a fan

It is inconvenient to pave a disk with squares: scraps are left at the edge. Let us take the cells into which circles and rays cut it.

::: try A fan of columns
The step in the distance and in the angle is the same for all cells, and the cells themselves are different: narrow at the center, wide at the edge. The second row has the sum over the columns, the third one has the exact volume.
:::

::: def Element of area
The cell between $\rho$ and $\rho+d\rho$, $\varphi$ and $\varphi+d\varphi$ is almost a rectangle. Its sides are $d\rho$ and $\rho\,d\varphi$, so
$$dA=\rho\,d\rho\,d\varphi.$$
:::

The same factor $\rho$ was the Jacobian in lesson {{jacobian}}.

::: def Integral in polar coordinates
$$\iint_Df(x,y)\,dA=\int_\alpha^\beta\int_{\rho_1(\varphi)}^{\rho_2(\varphi)}f(\rho\cos\varphi,\ \rho\sin\varphi)\ \rho\,d\rho\,d\varphi$$
:::

::: example Example: a dome over a disk
**Given.** $f=2-\dfrac{x^2+y^2}3$ over the disk of radius $2$.

**Step 1.** $x^2+y^2=\rho^2$, the limits: $0\le\rho\le2$, $\ 0\le\varphi\le2\pi$.

**Step 2.** $\displaystyle\int_0^2\Big(2-\frac{\rho^2}3\Big)\rho\,d\rho=\Big[\rho^2-\frac{\rho^4}{12}\Big]_0^2=4-\frac43=\frac83$.

**Answer:** $\boxed{\dfrac{16\pi}3}\approx16.76$, this is the third row of the scene.
:::

::: guess When to change over
Which regions and functions ask for polar coordinates: a square and $xy$, a ring and $\sqrt{x^2+y^2}$, a triangle and $e^x$?
---
The ring and $\sqrt{x^2+y^2}$: the limits become numbers, and the root turns into $\rho$. In the other two cases the edge would become more complicated than it was.
:::

## The Gaussian integral

::: try A bell
The height of the bell is doubled here to make it easier to see. Increase $R$: the volume grows and then almost stops near $2\pi\approx6.283$. So the volume under $e^{-x^2-y^2}$ on the whole plane is $\pi$.
:::

::: example Example: the area under e^(−x²)
**Given.** $I=\displaystyle\int_{-\infty}^\infty e^{-x^2}dx$.

**Step 1.** Multiply the integral by itself: $I^2=\displaystyle\iint e^{-x^2}e^{-y^2}\,dA$ over the whole plane.

**Step 2.** In polar coordinates $I^2=\displaystyle\int_0^{2\pi}\int_0^\infty e^{-\rho^2}\rho\,d\rho\,d\varphi=2\pi\cdot\frac12$.

**Answer:** $\boxed{I=\sqrt\pi}$. The factor $\rho$, which seemed to be in the way, made it possible to take the integral.
:::

::: more Is this allowed with infinity
The function is positive, so the volumes over the disk of radius $R$ and over the square with the side $2R$ grow together with $R$. The square lies between the disks of radii $R$ and $R\sqrt2$, and the volumes over them are $\pi(1-e^{-R^2})$ and $\pi(1-e^{-2R^2})$. Both tend to $\pi$, and the volume over the square, which is $\big(\int_{-R}^Re^{-x^2}dx\big)^2$, is squeezed between them.
:::

This is where the factor $\dfrac1{\sqrt{2\pi}}$ of the normal distribution comes from: it makes the total probability equal to one.

## Problems

::: input Find $\iint_D(x^2+y^2)\,dA$ over the disk of radius $2$.
wrong: The factor $\rho$ of $dA$ is lost.
wrong: That is the area of the disk, and $\int_0^2\rho^3d\rho=4$ is still multiplied by $2\pi$.
hint: $\displaystyle\int_0^{2\pi}\int_0^2\rho^2\cdot\rho\,d\rho\,d\varphi$.

$2\pi\cdot4=8\pi$.
:::

::: input Find $\iint_Dy\,dA$ over the upper half of a disk $x^2+y^2\le9$, $y\ge0$.
wrong: The factor $\rho$ is lost: it should be $\int_0^3\rho^2d\rho$.
wrong: Zero would be the answer for the whole disk. In the upper half $y$ is not negative.
hint: $y=\rho\sin\varphi$, $\ 0\le\varphi\le\pi$.

$\displaystyle\int_0^\pi\sin\varphi\,d\varphi\cdot\int_0^3\rho^2d\rho=2\cdot9$.
:::

::: input Find $\displaystyle\int_{-\infty}^\infty e^{-x^2/2}\,dx$.
wrong: That is for $e^{-x^2}$. Substitute $x=u\sqrt2$.
wrong: That is the square of the integral we need.
hint: $I^2=2\pi\displaystyle\int_0^\infty e^{-\rho^2/2}\rho\,d\rho$.

$I^2=2\pi\cdot1$.
:::

::: quiz A point is thrown into a disk of radius $1$ so that all places are equally likely. Where is it more likely to be: closer than half of the radius to the center or farther?
- [ ] Equally: half of the radius divides the disk in two :: The radius is divided in two, not the area.
- [x] Farther :: The disk of radius $\frac12$ takes a quarter of the area. Far rings are wider, this is the same factor $\rho$.
- [ ] Closer :: For that the density near the center would have to be higher.
:::

::: do Half of a bell
The whole volume under this bell is $2\pi$. Choose the radius $R$ inside which exactly a half lies. Then find $R$ exactly.
:::
