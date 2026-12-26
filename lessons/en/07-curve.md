title: A curve in space
stage: The gradient and motion
short: Velocity looks ahead, acceleration looks anywhere
terms: vector function; radius of curvature
also: arc length; velocity and acceleration; curvature
book: I, §9.1–9.4

A car enters a turn, the needle of the speedometer stands still, and you are pressed against the door. The speed on the dial does not change, but there is an acceleration. To see where it comes from, the velocity has to be treated as a vector.

## A point that depends on time

::: def A curve as motion
A vector function $r(t)=(x(t),\,y(t),\,z(t))$ says where the point is at the moment $t$. Its derivative is taken coordinate by coordinate:
$$r'(t)=(x'(t),\,y'(t),\,z'(t)).$$
$r'$ is the velocity vector, it is directed along the tangent. $r''$ is the acceleration vector.
:::

::: try A helix
Press Go. The orange arrow $v$ touches the curve. The arrow $a$ looks at the axis all the time, though the length of the velocity does not change. The first picture is the view from above: from there it is just a ride around a circle. Set $k=0$, and the helix folds into a circle. Has the acceleration changed?
:::

::: def Rule for products
$$(u\cdot v)'=u'\cdot v+u\cdot v',\qquad(u\times v)'=u'\times v+u\times v'$$
The order of the factors in the second equality is kept.
:::

## What acceleration does

Differentiate the square of the speed: $(v\cdot v)'=2\,v\cdot a$. If $v\cdot a>0$, the point speeds up, if $v\cdot a<0$, it slows down. For $v\cdot a=0$ the speed does not change at this moment, and the acceleration only turns.

::: guess The needle stands still
A point moves with a constant speed. At which angle to the velocity does the acceleration stand?
---
At a right angle, if it is not zero: $|v|^2$ is constant, so $v\cdot a=0$. This is how the circle, the helix and a car in a turn work.
:::

::: try Speeding up and slowing down
A point runs along an ellipse, its speed is written above the picture in space. Move the slider slowly. Where the angle between $v$ and $a$ is acute, the speed grows, where it is obtuse, it falls. Find the four places where the angle is right.
:::

::: def Two parts of acceleration
$$a=a_\tau+a_n,\qquad|a_\tau|=\frac{|v\cdot a|}{|v|},\qquad|a_n|=\frac{|v\times a|}{|v|}$$
$a_\tau$ goes along the velocity and changes the speed. $a_n$ goes across it and turns the motion.
:::

::: def Curvature
$$\kappa=\frac{|v\times a|}{|v|^3},\qquad|a_n|=\kappa\,|v|^2$$
A circle of radius $R$ has the curvature $\frac1R$. The number $\frac1\kappa$ is called the radius of curvature: the circle of this radius fits the curve at this point more closely than all others.
:::

Curvature depends only on the shape of the road. And the acceleration across it grows as the square of the speed: a turn at twice the speed presses you against the door four times as hard.

## Length of the way

::: def Length of a curve
$$L=\int_a^b|r'(t)|\,dt$$
:::

::: example Example: one turn of a spring
**Given.** $r(t)=(\cos t,\ \sin t,\ t)$, one turn $0\le t\le2\pi$.

**Step 1.** $r'=(-\sin t,\ \cos t,\ 1)$.

**Step 2.** $|r'|=\sqrt{\sin^2t+\cos^2t+1}=\sqrt2$, the speed is constant.

**Answer:** $\boxed{L=2\sqrt2\,\pi}$. Cut the cylinder and unroll it into a sheet: the turn becomes the diagonal of a square with the side $2\pi$.
:::

## Problems

::: input $r(t)=(t^2,\ t^3,\ 2t)$. Find the velocity vector at $t=1$.
wrong: That is the position of the point, and the derivative is needed.
wrong: That is the acceleration: you differentiated twice.
hint: Differentiate every coordinate separately.

$r'=(2t,\ 3t^2,\ 2)$.
:::

::: input Find the length of the curve $r(t)=(3\cos t,\ 3\sin t,\ 4t)$ for $0\le t\le\pi$.
wrong: That is the length of the shadow on the floor, half of a circle. The climb makes the way longer too.
wrong: The lengths of the parts are added by the Pythagorean theorem.
hint: $|r'|=\sqrt{9+16}$.

The speed is $5$, the time is $\pi$.
:::

::: input A point moves around a circle of radius $2$ with the constant speed $3$. Find the length of the acceleration vector.
wrong: Only the speed is constant, and the direction changes.
wrong: The speed is squared here.
hint: $|a_n|=\kappa|v|^2$, where $\kappa=\frac12$.

$\dfrac{3^2}2=4.5$.
:::

::: quiz During the whole motion $r(t)\cdot r'(t)=0$. What can be said about the path?
- [ ] The point stands still :: The velocity can be any vector across $r$.
- [x] It lies on a sphere with the center at the origin :: $(r\cdot r)'=2r\cdot r'=0$, and the distance to the origin is constant.
- [ ] It is a straight line :: On a line along which the point moves the angle between $r$ and $r'$ changes.
:::

::: do The pitch of a helix
Choose $k$ for which the point flies with the speed $1.5$. Then get this number from the Pythagorean theorem.
:::
