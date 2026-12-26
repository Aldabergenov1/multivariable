title: Surface and flux
stage: Flows
short: How much passes through a window
terms: area of a surface; orientation of a surface
also: surface integral; flux through a surface
book: II, §2.7, 3.5–3.6

You hold a net across the wind, and all of the air goes through it. You turn it edgewise, and nothing goes through. The flux depends on the field, on the area and on how the surface stands.

## A net on a surface

::: def Parametric surface
$r(u,v)=(x(u,v),\,y(u,v),\,z(u,v))$ takes a rectangle of parameters to a piece of a surface. The vectors $r_u$ and $r_v$ touch it, and
$$N=r_u\times r_v$$
stands across it.
:::

A small rectangle $du\,dv$ turns almost into a parallelogram on the vectors $r_u\,du$ and $r_v\,dv$. Its area is the length of the vector product, as in lesson {{vectors}}.

::: def Area of a surface
$$S=\iint|r_u\times r_v|\,du\,dv$$
For a graph $z=f(x,y)$ this is
$$S=\iint\sqrt{1+f_x^2+f_y^2}\,dx\,dy.$$
:::

::: try A bagel with normals
Two angles run from $0$ to $2\pi$ and give a torus. The dashes are unit normals. The area under the second row is computed by an integral, the third row has its formula: the length of the tube $2\pi R$ times its girth $2\pi$. Turn the torus and change $R$.
:::

::: example Example: the area of a sphere
**Given.** $r=(R\sin\theta\cos\varphi,\ R\sin\theta\sin\varphi,\ R\cos\theta)$.

**Step 1.** $|r_\theta\times r_\varphi|=R^2\sin\theta$. These are two sides of the cell of a ball from lesson {{triple}}.

**Step 2.** $\displaystyle\int_0^{2\pi}\int_0^\pi R^2\sin\theta\,d\theta\,d\varphi=2\pi\cdot2R^2$.

**Answer:** $\boxed{4\pi R^2}$
:::

## Flux

::: try A window in the wind
The wind blows along the $x$ axis, the area of the window is $4$, the angle $a$ is between the wind and the normal. Turn the window. Orange means that the wind goes to the side of the normal, gray that it goes against it. By which law does the flux change?
:::

::: def Flux through a surface
$$\Phi=\iint_SF\cdot n\,dS=\iint F(r(u,v))\cdot(r_u\times r_v)\,du\,dv$$
$n$ is the unit normal, it gives the side to which the flux is counted as positive.
:::

If $F$ is the velocity of a fluid, then $\Phi$ is the volume that passes through the surface in a unit of time. Motion along the surface adds nothing, only the component across it counts.

::: guess Turn the normal over
What will happen to the area and to the flux if the normal is directed to the other side?
---
The area will not change, the flux will change its sign. So the side is agreed upon before computing. For a closed surface the outer normal is usually taken: a positive flux means that more goes out than comes in.
:::

::: try A sheet with one side
A Möbius strip. Turn it and find the seam: on its two sides the normals look in different directions. They cannot be chosen consistently on the whole strip, so the flux through it is not defined.
:::

::: def Orientation of a surface
A surface has two sides if a unit normal that changes continuously can be chosen on it. The flux is defined only for such surfaces.
:::

## Problems

::: input Find the area of the part of the plane $z=2x+2y$ above the square $0\le x,y\le1$.
wrong: That is the area of the shadow on the floor.
wrong: The squares of the slopes are added: $1+4+4$ under the root.
hint: $\sqrt{1+f_x^2+f_y^2}$.

$\sqrt9\cdot1=3$.
:::

::: input The field $F=(0,0,5)$ passes through a disk of radius $2$. The normal of the disk makes the angle $60^\circ$ with the field. Find the flux.
wrong: It would be so with the normal along the field. $\cos60^\circ$ is needed too.
wrong: The area of the disk is $\pi r^2=4\pi$.
hint: $|F|\cdot S\cdot\cos60^\circ$.

$5\cdot4\pi\cdot\frac12$.
:::

::: input Find the flux of the field $F=(x,y,z)$ out of the sphere of radius $2$ with the center at the origin.
wrong: That is the area of the sphere. The length of the field on it is $2$.
wrong: The area of the sphere is $4\pi R^2=16\pi$.
hint: On the sphere $F$ goes along the normal and $F\cdot n=2$.

$2\cdot16\pi$.
:::

::: quiz The flux of a constant wind through a closed surface, for example a soap bubble, is
- [x] zero :: As much air has come in on one side as has gone out on the other.
- [ ] the area of the bubble times the speed :: The wind passes through the bubble, and half of the contribution is negative.
- [ ] a number that depends on the shape of the bubble :: For any closed surface as much flows in as flows out. The next lesson will show why.
:::

::: do Half of the flux
Turn the window so that exactly half of the greatest flux passes through it. What is this angle in degrees?
:::
