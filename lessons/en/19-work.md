title: A vector field and work
stage: Flows
short: Carry a point through a field, and a number piles up
terms: line integral; field line
also: line integral; work of a force
book: II, §3.1–3.2

You ride a bicycle in a circle, and a steady wind blows. For half of the circle it helps, for half of it it hinders. Will it help in total? To answer, the contribution of the wind has to be added over the whole road.

## An arrow at every point

::: def Vector field
A function $F(x,y)=(P(x,y),\,Q(x,y))$ assigns a vector to every point. It may be a force, the velocity of a wind or of a current. In space a field has three components.
:::

::: try Lines of a field
The lengths of the arrows are shown in a common scale, or they would cover each other. A field line passes through the point $p$: it touches the arrows everywhere, a chip of wood would float along it. Here these are circles. Enter another field, for example $(x,-y)$ or $(1,\sin x)$.
:::

We already know one field: the gradient puts an arrow at every point of a map.

## Work

On a straight piece $\Delta r$ a force $F$ does the work $F\cdot\Delta r$. On a curved road the force and the direction change, so we divide the road into short pieces and add.

::: def Work of a field along a curve
$$\int_CF\cdot dr=\int_CP\,dx+Q\,dy=\int_a^bF(r(t))\cdot r'(t)\,dt$$
This is a line integral of the second kind. $r(t)$ for $a\le t\le b$ is a motion along $C$.
:::

::: try A circle in the wind
The blue arrow is the wind, the other one is the velocity. The road becomes orange where the wind helps and gray where it hinders. On the tab Work the areas above and below the axis are added with their signs. Go to the end of the circle.
:::

::: def Properties of work
- Work does not depend on the speed of going: the path and the direction matter.
- When the path is passed backwards, it changes its sign.
- If a path is made of pieces, the works are added.
:::

::: guess Twice as fast
The same path was passed twice as fast. Why has the work not changed?
---
The velocity $r'$ has doubled, and the time has halved. The product $r'(t)\,dt$ is the displacement $dr$, and it is the same.
:::

::: example Example: along a parabola
**Given.** $F=(y,\ x^2)$, the path $y=x^2$ from $(0,0)$ to $(1,1)$.

**Step 1.** $r(t)=(t,\,t^2)$, $\ r'=(1,\,2t)$, $\ 0\le t\le1$.

**Step 2.** $F(r(t))=(t^2,\,t^2)$, so $F\cdot r'=t^2+2t^3$.

**Answer:** $\displaystyle\int_0^1(t^2+2t^3)\,dt=\frac13+\frac12=\boxed{\frac56}$
:::

::: more The integral of the first kind
Sometimes an ordinary function is added along a curve instead of work: the mass of a wire from its density or the area of a fence from its height. Then we multiply by the length of a piece:
$$\int_Cf\,ds=\int_a^bf(r(t))\,|r'(t)|\,dt.$$
The direction does not matter here. For $f=1$ this is the length of a curve from lesson {{curve}}. The two integrals are related: $F\cdot dr=(F\cdot\tau)\,ds$, where $\tau$ is the unit tangent vector.
:::

## Problems

::: input A constant force $F=(3,4)$ moves a point from $(0,0)$ to $(2,1)$. Find the work.
wrong: That is the length of the force vector.
wrong: Work is a dot product, not a product of sums.
hint: $F\cdot\Delta r$.

$3\cdot2+4\cdot1=10$, whatever the path.
:::

::: input Find $\displaystyle\int_Cx\,dy$ along the segment from $(0,0)$ to $(1,2)$.
wrong: That is $\int dy$. There is also the factor $x$, it grows from $0$ to $1$.
wrong: That is $\int x\,dx$, and here $dy=2\,dt$.
hint: $x=t$, $y=2t$.

$\displaystyle\int_0^1t\cdot2\,dt=1$.
:::

::: input Find the work of the field $F=(y,-x)$ around the circle of radius $1$ passed counterclockwise.
wrong: This field turns clockwise and hinders the motion.
wrong: The field is directed against the motion all the time, nothing cancels.
hint: $r=(\cos t,\sin t)$, $\ r'=(-\sin t,\cos t)$.

$F\cdot r'=-\sin^2t-\cos^2t=-1$.
:::

::: quiz A force is perpendicular to the velocity all the time. What work does it do?
- [x] Zero :: $F\cdot r'=0$ at every moment. This is how a magnetic field turns a charge without speeding it up.
- [ ] Equal to the length of the path :: For that the force has to be a unit one and point along the path.
- [ ] It depends on the speed :: The speed does not affect work.
:::

::: do Choose a path
The field blows to the right, and the higher the point, the stronger it blows. Choose $k$ for which the work is $2$. Then write the work as an integral: the area of which figure is it?
:::
