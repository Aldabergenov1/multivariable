title: Divergence
stage: Flows
short: Where a field is born and where it vanishes
terms: source and sink; divergence theorem
also: divergence theorem; Gauss theorem
book: II, §3.8

All windows in a room are closed, but air comes out from under the door. So a gas cylinder is open somewhere inside. The flux through the walls gives the source away even if it is not seen.

## A drop in a current

::: try Expansion and rotation
Press Flow. The dashed line shows where the drop was. For $a>0$ it grows, for $a<0$ it shrinks. Set $a=0$ and move $b$: the drop turns together with the orange spoke, and the area stays the same.
:::

The curl from lesson {{green}} is responsible for the rotation. Another sum of derivatives is responsible for the expansion.

::: def Divergence
$$\operatorname{div}F=P_x+Q_y+R_z$$
On the plane there is no third term.
This is the relative rate at which the volume of a small drop grows. Where $\operatorname{div}F>0$ there is a source, where $\operatorname{div}F<0$ there is a sink. So a source and a sink differ by the sign.
:::

In the scene $\operatorname{div}F=2a$ and $\operatorname{rot}F=2b$, so the sliders control them separately.

## The flux through a shell

Divide the body into cubes. Through a common face as much flows out of one cube as flows into its neighbor. In total only the flux through the outer shell is left, as with the whirls in Green's formula.

::: def Divergence theorem
$B$ is a bounded body with a piecewise smooth boundary $\partial B$, the normal is the outer one, the field is smooth. Then
$$\iint_{\partial B}F\cdot n\,dS=\iiint_B\operatorname{div}F\,dV.$$
:::

::: more The flux through a small box
The sides $a,b,c$ go along the axes. The faces across $x$ give $\big(P(x+a,y,z)-P(x,y,z)\big)bc\approx P_x\,abc$. The other two pairs give $Q_y\,abc$ and $R_z\,abc$. So the outward flux is about $\operatorname{div}F\cdot abc$.
:::

::: example Example: a flux without parameters
**Given.** $F=(x^3,\,y^3,\,z^3)$, the sphere of radius $1$, the outward flux.

**Step 1.** $\operatorname{div}F=3(x^2+y^2+z^2)=3r^2$.

**Step 2.** $\displaystyle\iiint3r^2\,dV=4\pi\int_0^13r^4\,dr$.

**Answer:** $\boxed{\dfrac{12\pi}5}$
:::

## A source at one point

The field of a point charge $F=\dfrac{(x,y,z)}{r^3}$ decreases as $\dfrac1{r^2}$. Everywhere except the origin its divergence is zero.

::: guess A sphere around the charge
What is the flux of this field through the sphere of radius $R$ with the center at the charge? Does it depend on $R$?
---
$4\pi$ for any $R$: the length of the field is $\frac1{R^2}$, the area is $4\pi R^2$. The field weakens exactly as the sphere grows.
:::

::: try Move the sphere
The charge is at the origin, the sphere of radius $1$ can be moved. While the charge is inside, the flux stays $4\pi\approx12.57$, though the coloring changes. When the charge is outside, the field comes in on the near side and goes out on the far one, and the total is zero. Near $c=1$ the sphere passes through the charge, and the number under the row loses its meaning there.
:::

In physics this is Gauss's law: the flux of the electric field through a closed surface counts the charge inside it.

## Problems

::: input Find the divergence of the field $F=(x^2y,\ yz,\ z^2)$ at the point $(1,2,3)$.
wrong: That is the sum of the components themselves. Each of them has to be differentiated in its own variable.
wrong: $R_z=2z$ is forgotten.
hint: $\operatorname{div}F=2xy+z+2z$.

$4+3+6=13$.
:::

::: input Find the flux of the field $F=(2x,\,3y,\,-z)$ out of the surface of a cube with the side $2$.
wrong: That is the divergence. It has to be multiplied by the volume.
wrong: The derivative of $-z$ is $-1$, it is subtracted.
hint: $\operatorname{div}F=2+3-1$.

$4\cdot8=32$, wherever the cube stands.
:::

::: input The flux of the field $(x,y,z)$ out of the boundary of a body is $60$. Find the volume of the body.
wrong: The divergence of this field is $3$, not $1$.
wrong: The volume is three times less than the flux, not greater.
hint: $\operatorname{div}F=3$.

$60:3$.
:::

::: quiz For an incompressible fluid $\operatorname{div}F=0$. What happens to a drop of paint in it?
- [ ] It does not change its shape :: The shape can change in any way: the drop is stretched and twisted.
- [x] It can change its shape, but its volume is constant :: The divergence is the rate of growth of the volume.
- [ ] It stands still :: The velocity field can be any one without sources.
:::

::: do An incompressible flow
Choose $a$ for which the area of the drop does not change. The shape changes a lot. In which direction is the drop stretched?
:::
