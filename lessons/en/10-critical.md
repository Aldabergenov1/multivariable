title: Peak, pit, saddle
stage: Peaks and descent
short: Where the slope becomes level
terms: critical point; saddle
also: extrema; local maximum; local minimum; stationary point
book: I, §8.17

On a level place you can put up a tent, and a ball will not roll away from it. There are few such places on a map: peaks, bottoms of pits and one more kind that curves on a sheet do not have.

## Where the gradient vanishes

::: try Catch a level place
Drag the point so that the orange arrow disappears. There are four such places here. Look at the level lines around each of them: in some places they are ovals, and in others the line through the point crosses itself.
:::

::: def Local maximum and minimum
There is a local maximum at a point $p$ if $f(q)\le f(p)$ for all $q$ near $p$. If $f(q)\ge f(p)$, it is a local minimum.
:::

::: def Necessary condition for an extremum
If $p$ is a point of a local maximum or minimum inside the domain and $f$ is differentiable there, then
$$\nabla f(p)=0.$$
A point where $\nabla f=0$ is called a critical point. Points where $f$ is not differentiable are checked separately.
:::

There is almost nothing to prove. If the gradient is not zero, a step along it goes up, and a step against it goes down. So this is neither a peak nor a bottom.

::: guess Is it enough
At a point $\nabla f=0$. Must there be a peak or a bottom?
---
No. Already in one variable there is $x^3$ with a zero derivative at zero. And on the plane there is a new case: in one direction the land goes up, in another one down.
:::

## The saddle

::: try Walk around a saddle
The point stands at the critical point $(1,-1)$, and the tangent of the cut is always horizontal. For $a=0$ the cut is curved up like a cup, the point is at the bottom. Turn the cut by $\frac\pi2$, and the same point is at the top. The tab Surface shows that this is a mountain pass.
:::

::: def Saddle
A critical point near which there are both higher and lower places. On the map the level line of an ordinary saddle crosses itself.
:::

::: try All at once
A triangle pointing up marks a peak, one pointing down marks a bottom, a cross in a circle marks a saddle. Enter your own function, for example $\sin(x)\cos(y)$, and zoom out with the mouse wheel.
:::

::: example Example: find all critical points
**Given.** $f(x,y)=\dfrac{x^3-3x+y^3-3y}3$.

**Step 1.** $f_x=x^2-1$, $\ f_y=y^2-1$.

**Step 2.** Both are zero at once: $x=\pm1$ and $y=\pm1$.

**Answer:** $\boxed{(\pm1,\pm1)}$, four points. There is a peak at $(-1,-1)$, a bottom at $(1,1)$ and saddles at the other two.
:::

## The highest place

A local peak does not have to be the highest one. And the highest place may be on the edge, where the gradient is not zero at all.

::: def The greatest value on a closed region
A continuous function on a bounded region together with its boundary reaches its greatest and least values. They are to be looked for in two places:
- at the critical points inside and where $f$ is not differentiable;
- on the boundary, separately.
:::

::: example Example: a disk with its boundary
**Given.** $f=x^2+2y^2-2x$ in the disk $x^2+y^2\le4$.

**Step 1.** Inside: $f_x=2x-2=0$, $\ f_y=4y=0$. The point is $(1,0)$, and $f=-1$ there.

**Step 2.** On the boundary $y^2=4-x^2$, so $f=8-2x-x^2$ for $-2\le x\le2$. The greatest is $9$ at $x=-1$, the least is $0$ at $x=2$.

**Answer:** $\boxed{\text{from }-1\text{ to }9}$. The bottom is inside, and the highest place is on the edge.
:::

## Problems

::: input Find the critical point of the function $x^2+xy+y^2-3x$.
wrong: The term $xy$ is lost: it takes part in both derivatives.
wrong: The coordinates have changed places.
hint: $2x+y=3$ and $x+2y=0$.

The second equation gives $x=-2y$, then $-3y=3$.
:::

::: input Find the greatest value of the function $4x+2y-x^2-y^2$.
wrong: Zero is the gradient at the peak. The height is needed.
wrong: The squares are not subtracted at the peak $(2,1)$.
hint: The peak is at the point $(2,1)$.

$8+2-4-1=5$.
:::

::: input Find the greatest value of $x^2+2y^2$ in the disk $x^2+y^2\le4$.
wrong: That is the least value, at the center of the disk.
wrong: That is the value at the point $(2,0)$. There are higher places on the boundary.
hint: Inside there is only a bottom, so the greatest is on the boundary. Put in $x^2=4-y^2$.

On the boundary $f=4+y^2$, the greatest at $y=\pm2$.
:::

::: quiz On a map a level line crosses itself, and in the four sectors around the height is greater and smaller in turn. What is at the crossing point?
- [ ] A peak :: Around a peak the lines are closed.
- [x] A saddle :: Four sectors: two are higher, two are lower. The gradient at such a point is zero, otherwise the level line would be smooth.
- [ ] A cliff :: At a cliff lines of different levels meet, and here there is one level.
:::

::: do Find the bottom
This function has two critical points: one is a saddle, the other one is a bottom. Put $p$ on the bottom. Then get both points from the equations $f_x=0$ and $f_y=0$.
:::
