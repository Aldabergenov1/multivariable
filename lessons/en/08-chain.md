title: A point rides along a path
stage: The gradient and motion
short: How fast the height changes when you walk yourself
terms: chain rule for several variables; implicit function
also: chain rule; implicit differentiation
book: I, §8.10–8.11

You walk along a mountain path, and your watch shows the rate of climb: so many meters per minute. Where does this number come from? It depends on the slope and on where and how fast you go.

## The slope and the motion together

A path on the map is a curve $r(t)=(x(t),y(t))$. The height at the moment $t$ is $f(r(t))$, an ordinary function of one variable.

::: try Go
Next to the map is the graph of the height of the point over time. On the map the orange arrow is the gradient, the other one is the velocity, and the thin line through the point is the level where it is now. Stop the point at a top or a bottom of the graph. How do the path and the level line stand at this moment?
:::

::: def The chain rule along a curve
$$\frac d{dt}f(r(t))=\nabla f\cdot r'(t)=f_x\,x'(t)+f_y\,y'(t)$$
The gradient is taken at the point where you are now.
:::

At a top of the graph $\nabla f\cdot r'=0$. The velocity stands across the gradient, and the path touches a level line. We will need this again when we look for the highest place on a road.

::: more Where the formula comes from
In the time $h$ the point moves by $\Delta r=r'(t)h+o(h)$. By lesson {{tangent-plane}} the height changes by $\nabla f\cdot\Delta r+o(|\Delta r|)$. Divide by $h$ and pass to the limit: $\nabla f\cdot r'(t)$ is left. This needs $f$ to be differentiable.
:::

::: example Example: in two ways
**Given.** $f(x,y)=x^2+3y$, $\ x=\cos t$, $\ y=t^2$.

**Step 1.** $f_x=2x$, $\ f_y=3$, $\ x'=-\sin t$, $\ y'=2t$.

**Step 2.** $\dfrac{df}{dt}=2\cos t\cdot(-\sin t)+3\cdot2t$.

**Answer:** $\boxed{6t-\sin2t}$. If we substitute at once, $f=\cos^2t+3t^2$, and the derivative is the same.
:::

## Two new variables

It happens that $x$ and $y$ depend on two variables, say, on $u$ and $v$. Freeze $v$, and the same rule is left. This is the chain rule for several variables.

::: def The chain rule for partial derivatives
$$f_u=f_x\,x_u+f_y\,y_u,\qquad f_v=f_x\,x_v+f_y\,y_v$$
:::

::: example Example: the slope away from the center
**Given.** $x=\rho\cos\varphi$, $\ y=\rho\sin\varphi$. Find $f_\rho$.

**Step 1.** $x_\rho=\cos\varphi$, $\ y_\rho=\sin\varphi$.

**Answer:** $\boxed{f_\rho=f_x\cos\varphi+f_y\sin\varphi}$. This is the derivative in the direction away from the origin, as in lesson {{gradient}}.
:::

## A curve given by an equation

The equation $x^2+xy+y^2=3$ gives a curve, but it is inconvenient to express $y$ from it. The slope can be found without that. The curve is a level line of a function $F(x,y)$, and the height is constant along it.

::: def Derivative of an implicit function
If $F(x,y)=c$ and $F_y\ne0$, then near the point the curve is the graph of a function $y(x)$, and
$$y'=-\frac{F_x}{F_y}.$$
:::

To get the formula, differentiate $F(x,y(x))=c$ in $x$: $\ F_x+F_y\,y'=0$.

::: try A slope without a formula for y
A level line passes through the point, with its tangent of the slope $k=-\frac{f_x}{f_y}$. The gradient stands across it. Drag the point to a place where the tangent is vertical, for example to $(2,-1)$. There $f_y=0$, and the row says that there is no slope: near such a point $y$ is not a function of $x$.
:::

::: guess What to do with such a point
At the point $(2,-1)$ there is no slope $y'$. Has the curve disappeared?
---
The curve is still there, it just goes vertically. There $f_x\ne0$, so the roles can be exchanged: treat $x$ as a function of $y$, then $x'=-\frac{f_y}{f_x}=0$.
:::

## Problems

::: input $f(x,y)=x^2y$, $\ x=1+t$, $\ y=2-t$. Find $\dfrac{df}{dt}$ at $t=0$.
wrong: Only the motion in $x$ is counted. The second term is $f_y\,y'$.
wrong: $y'=-1$, so the second term is subtracted.
hint: At $t=0$ the point is $(1,2)$, and $\nabla f=(4,1)$.

$4\cdot1+1\cdot(-1)=3$.
:::

::: input At a point $\nabla f=(2,-1)$, the velocity of the motion is $r'=(3,4)$. How fast does the height change?
wrong: There is no need to divide by the speed here: the faster you go, the faster you climb.
wrong: The minus of the second coordinate of the gradient is lost.
hint: $\nabla f\cdot r'$.

$6-4=2$.
:::

::: input The curve $x^2+xy+y^2=7$ passes through the point $(1,2)$. Find $y'$ there.
wrong: The minus is lost: it appears when $F_x$ goes to the other side.
wrong: $F_y$ stands in the denominator.
hint: $F_x=2x+y$, $F_y=x+2y$.

$-\dfrac{2+2}{1+4}=-\dfrac45$.
:::

::: quiz You walk on a slope, the gradient under your feet is not zero, and the height does not change at this moment. How do you go?
- [ ] To the top :: Then the height would grow.
- [x] Along a level line :: $\nabla f\cdot r'=0$, that is, the velocity is perpendicular to the gradient.
- [ ] Against the gradient :: That is the steepest descent.
:::

::: do A horizontal tangent
Find a point on the curve $x^2+xy+y^2=3$ where the tangent is horizontal. On this curve the height in the second row is $1$. There are two such points. How can they be found from two equations?
:::
