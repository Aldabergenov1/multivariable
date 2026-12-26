title: Stokes and the whole picture
stage: Flows
short: The edge knows everything that is inside
terms: curl in space; edge of a surface
also: Stokes theorem
book: II, §3.7, 3.9

Dip a wire ring into soap water and blow. The film bulges into a bubble, and the ring stays the same. There is a number that does not change here, and it depends only on the ring.

## Curl in space

On the plane a whirl turned around an axis sticking out of the sheet. In space the axis can look anywhere, and the curl becomes a vector.

::: def Curl in space
For $F=(P,Q,R)$
$$\operatorname{rot}F=(R_y-Q_z,\ \ P_z-R_x,\ \ Q_x-P_y).$$
It is directed along the axis around which a little wheel turns the fastest. The third component is the curl on the plane from lesson {{green}}.
:::

Formally this is $\nabla\times F$, the vector product of the “vector” $\left(\frac{\partial}{\partial x},\frac{\partial}{\partial y},\frac{\partial}{\partial z}\right)$ and $F$.

::: def Stokes' formula
$S$ is a piecewise smooth two-sided surface with the edge $\partial S$. The edge of the surface is passed so that for somebody who stands along the normal the surface is on the left. The field $F$ is smooth on $S$ and near it. Then
$$\oint_{\partial S}F\cdot dr=\iint_S\operatorname{rot}F\cdot n\,dS.$$
:::

::: try A film on a ring
$G$ is the curl of the field $F$, the arrows show it on the film. Bend the film with the slider $h$: the coloring changes, and the flux under the second row stays $2\pi\approx6.283$. The third row has the work of the field $F$ around the ring, it is the same.
:::

The formula is proved like Green's one: the film is divided into cells, each of them is passed around, and the inner sides cancel.

::: guess Two films on one ring
The flux of the curl through both films is the same. What can be said about the flux of the curl through the closed surface that they form together?
---
It is zero: a closed surface has the outer normal, so one of the films enters with a minus. A closed surface has no edge, and there is nothing to go around.
:::

::: example Example: choose a simpler film
**Given.** The upward flux of $\operatorname{rot}F$ through the half-sphere $x^2+y^2+z^2=1$, $z\ge0$, where $F=(-y,\ x,\ e^{xz})$.

**Step 1.** The edge of the half-sphere is the circle $x^2+y^2=1$ in the plane $z=0$. A flat disk has the same edge.

**Step 2.** On the disk the normal is $(0,0,1)$, and only $Q_x-P_y=2$ is needed.

**Answer:** $2\cdot\pi=\boxed{2\pi}$. The term $e^{xz}$ was not needed.
:::

## The whole picture

The theorems of this course and of “Limit” say the same thing: add up a derivative inside, and you will get the function itself on the edge.

| Theorem | Inside | On the edge |
|---|---|---|
| Newton and Leibniz | $\int_a^bf'\,dx$ | $f(b)-f(a)$ |
| Work of a gradient | $\int_C\nabla f\cdot dr$ | $f(B)-f(A)$ |
| Green | $\iint_D(Q_x-P_y)\,dA$ | $\oint P\,dx+Q\,dy$ |
| Stokes | $\iint_S\operatorname{rot}F\cdot n\,dS$ | $\oint F\cdot dr$ |
| Divergence theorem | $\iiint_B\operatorname{div}F\,dV$ | $\iint F\cdot n\,dS$ |

An edge has no edge itself: a contour is closed, and so is a shell. This is why a derivative taken twice vanishes.

::: def Two identities
$$\operatorname{rot}(\nabla f)=0,\qquad\operatorname{div}(\operatorname{rot}F)=0$$
Both follow from the equality of mixed derivatives.
:::

::: more Where this leads
All five rows of the table are written as one formula $\displaystyle\int_{\partial M}\omega=\int_Md\omega$ in the language of differential forms, and it works in any number of dimensions. In “Contour” Green's formula turns into Cauchy's theorem: for an analytic function the curl and the divergence of the right fields are zero, and the integral around a closed path vanishes. And in physics Maxwell's equations are four statements about the divergence and the curl of two fields.
:::

## Problems

::: input Find the curl of the field $F=(z-y,\ x,\ xy)$ at the point $(1,2,3)$.
wrong: The second component is $P_z-R_x=1-y$.
wrong: The third component is $Q_x-P_y=1-(-1)$.
hint: $(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y)$.

$(x,\ 1-y,\ 2)$.
:::

::: input Find the work of the field $F=(-3y,\ x,\ z)$ around the unit circle in the plane $z=0$, counterclockwise when seen from above.
wrong: That is the curl. It has to be multiplied by the area of the disk.
wrong: The sign: $Q_x-P_y=1-(-3)$.
hint: Stretch a flat disk on the circle.

$(1+3)\cdot\pi$.
:::

::: input Find the flux of $\operatorname{rot}F$ through the whole sphere for the field $F=(yz,\ x^2,\ xy)$.
wrong: There is no need to compute the area: a sphere has no edge.
hint: $\operatorname{div}(\operatorname{rot}F)=0$.

By the divergence theorem this is $\iiint0\,dV$. By Stokes it is zero too: there is nothing to go around.
:::

::: quiz For a field $\operatorname{rot}F=0$ in the whole space. What follows from this?
- [ ] The field is constant :: For $F=(x,y,z)$ the curl is zero, and the field changes.
- [x] The work around any closed path is zero, and the field is a gradient :: Stretch a film on the path: the flux of the curl through it is zero.
- [ ] The flux through any closed surface is zero :: The divergence is responsible for that.
:::

::: do A ring of the right size
Choose the radius of the ring for which the work around it is $8\pi$. The flux under the third row will suggest the same answer. Which of the three components of the curl decides here?
:::
