title: The tangent plane
stage: Relief and map
short: Under a glass any smooth slope is flat
terms: differentiability; normal to a surface
also: total differential; linear approximation
book: I, §8.7–8.9, 9.6

Under a magnifying glass a curve turned into a straight line. What will the glass show if we point it at a map?

::: try A glass over the map
Press Zoom in. The curved level lines straighten, become parallel and go at equal distances. This is what the map of a plane looks like. Drag the point and repeat: in another place the lines go in another direction, but they are straight again.
:::

## A plane instead of a surface

Among all planes through a point of the slope there is one that fits it more closely than the others. It has the same height as the surface and the same slopes along $x$ and along $y$.

::: def Tangent plane
For the surface $z=f(x,y)$ at the point $p=(a,b)$:
$$z=f(a,b)+f_x(a,b)\,(x-a)+f_y(a,b)\,(y-b).$$
:::

::: try Put a board on the slope
An orange board is put on the slope. Its level lines on the map are straight and drawn at the same heights as the lines of the hill. Near the point they almost merge with the lines of the hill, and farther away they part. Drag the point to the top: the board becomes horizontal, and its lines on the map move apart.
:::

::: example Example: a plane for a bowl
**Given.** $f(x,y)=x^2+y^2$, the point $(1,2)$.

**Step 1.** $f(1,2)=5$, $\ f_x=2x=2$, $\ f_y=2y=4$.

**Step 2.** $z=5+2(x-1)+4(y-2)$.

**Answer:** $\boxed{z=2x+4y-5}$
:::

::: def Normal to a graph
The equation of the tangent plane can be rewritten as $-f_x(x-a)-f_y(y-b)+(z-f(a,b))=0$. By lesson {{vectors}} its normal, which is also the normal to the surface, is
$$n=(-f_x,\ -f_y,\ 1).$$
:::

## When the glass helps

::: def Differentiability of a function of two variables
$f$ is differentiable at a point $p$ if for a step $(h_1,h_2)$
$$f(p+h)=f(p)+f_x\,h_1+f_y\,h_2+r(h),\qquad\frac{r(h)}{|h|}\to0.$$
:::

This is what the glass saw: the deviation from the plane vanishes faster than the size of the window.

::: guess The top of a cone
What will the glass show if it is pointed at the top of the cone $\sqrt{x^2+y^2}$?
---
The same circles as without a glass, at any magnification. The cone does not become flat at its top, and there is no tangent plane there.
:::

In lesson {{limit}} there was a function that has both partial derivatives at zero but is discontinuous. A plane can be written for it by the formula, but it does not fit the surface. A simple condition saves us from such surprises:

::: def A sufficient condition for differentiability
If $f_x$ and $f_y$ exist near a point and are continuous at it, then $f$ is differentiable at this point.
:::

## Computing an error

::: def Total differential
$$df=f_x\,dx+f_y\,dy$$
This is the increment of the height along the tangent plane. For small $dx$ and $dy$ it is almost equal to the real increment.
:::

::: example Example: the error of an area
**Given.** The sides of a rectangle are measured as $10$ and $20$ cm, each with an error up to $0.1$ cm. How large can the error of the area be?

**Step 1.** $S=xy$, $\ dS=y\,dx+x\,dy$.

**Step 2.** In the worst case $20\cdot0.1+10\cdot0.1$.

**Answer:** about $\boxed{3}$ cm² out of $200$. The error of the short side matters more: it is multiplied by the long one.
:::

## Problems

::: input Find the tangent plane to $z=xy$ at the point $(1,1)$. Enter the right side.
wrong: The slopes are right. Check the height: for $x=y=1$ it must be $1$.
wrong: The plane has to pass at the height $f(1,1)=1$.
wrong: That is the surface itself.
hint: $1+1\cdot(x-1)+1\cdot(y-1)$.

$f_x=y=1$, $f_y=x=1$.
:::

::: input The legs $3$ and $4$ became $3.2$ and $3.9$. Estimate with the differential by how much the hypotenuse has changed.
wrong: The second leg has decreased, its contribution is negative.
wrong: The increments were added without the slopes $\frac35$ and $\frac45$.
hint: $d\sqrt{x^2+y^2}=\dfrac{x\,dx+y\,dy}{\sqrt{x^2+y^2}}$.

$\dfrac{3\cdot0.2-4\cdot0.1}5=0.04$. The exact change is $0.0448$.
:::

::: input Find the normal $(-f_x,-f_y,1)$ to the graph of $f(x,y)=x^2-y$ at the point $(2,1)$.
wrong: The signs of the derivatives have to change.
wrong: That is the gradient on the map. The normal points into space.
hint: $f_x=4$, $f_y=-1$.

$(-4,1,1)$. The vector product of the two tangent vectors $(1,0,f_x)$ and $(0,1,f_y)$ gives the same.
:::

::: quiz Both $f_x$ and $f_y$ exist at the point $p$. Is there a tangent plane there?
- [ ] Yes, its equation is made of these numbers :: It can be written, but it does not have to fit the surface.
- [x] Not necessarily :: Partial derivatives see only two directions. Differentiability is needed.
- [ ] No, second derivatives are needed too :: Second derivatives tell about curving. The first ones are enough for a plane.
:::

::: do Parallel to a board
Find the point of the hill where the tangent plane is parallel to the board $z=\frac x2+y$. What are the slopes of this board along $x$ and along $y$?
:::
