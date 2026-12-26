title: Which way is steepest
stage: The gradient and motion
short: An arrow that shows the steepest climb
terms: level line; steepness
also: gradient; directional derivative
book: I, §8.13–8.15

You stand on a slope in a fog and want to get up. The top cannot be seen, only the ground under your feet. Which way should you step for the steepest climb? It turns out that two numbers are enough: how much the land rises to the east and how much to the north.

## Two slopes in one arrow

The height of the land is a function $f(x,y)$. The partial derivative $f_x$ shows the slope if we go along the $x$ axis without changing $y$, and $f_y$ shows the slope along the $y$ axis. Put them into a vector.

::: def Gradient
$$\nabla f=(f_x,\ f_y)$$
The gradient is a vector on the map, not on the slope: it shows where to go, not where to look up.
:::

::: try An arrow on the map
Next to each other are the map of a hill and the hill itself, which can be turned. The thick level line passes through the point $p$: the height does not change along it. Drag the point on the map and watch two things. At which angle does the arrow meet the line? Where is the arrow longer, on a gentle place or on a steep one?
:::

The arrow always stands across the level line, and the steeper the slope, the longer it is. Why this is so can be seen if we look in all directions at once.

## The slope in any direction

Step from the point $p$ in the direction of a unit vector $u$. The height changes at its own rate.

::: def Directional derivative
$$D_uf=\lim_{h\to0}\frac{f(p+hu)-f(p)}h=\nabla f\cdot u,\qquad|u|=1$$
:::

::: more Why a dot product
Near the point the surface can hardly be told from its tangent plane: a step $(h_1,h_2)$ raises us by $f_xh_1+f_yh_2$ with an error that is small compared with the length of the step. Put in the step $hu=(hu_1,hu_2)$ and divide by $h$. We get $f_xu_1+f_yu_2$, and the error disappears in the limit. This needs $f$ to be differentiable, partial derivatives alone are not enough.
:::

::: try Look around
The scene tells itself step by step, and then you can turn the arrow by hand. The graph shows the slope in all directions: one top, one bottom and two zeros. Where are the zeros relative to the orange arrow?
:::

A dot product can be written through an angle: $\nabla f\cdot u=|\nabla f|\cos\varphi$, where $\varphi$ is the angle between the direction and the gradient. This shows at once everything we saw in the scene.

::: def Direction of the steepest climb
- Along the gradient the slope is the greatest and equals $|\nabla f|$, the steepness of the land.
- Against the gradient is the steepest descent.
- Across the gradient the slope is zero, so the gradient is perpendicular to the level line.
:::

::: example Example: the slope of a road
**Given.** $f(x,y)=x^2y$, the point $(1,2)$, a road goes in the direction $(3,4)$.

**Step 1.** $\nabla f=(2xy,\ x^2)$, at the point $(1,2)$ it is $(4,1)$.

**Step 2.** The direction has to be a unit vector: $|(3,4)|=5$, so $u=\left(\frac35,\frac45\right)$.

**Step 3.** $D_uf=4\cdot\frac35+1\cdot\frac45$.

**Answer:** $\boxed{\dfrac{16}5}$. The steepest climb here is $|\nabla f|=\sqrt{17}\approx4.12$.
:::

## Does it point to the top

::: guess Straight to the top?
Go back to the hill $3-\frac{x^2}4-\frac{y^2}2$. Its top is at the origin. Does the gradient at the point $(2,1)$ point to it?
---
No. The gradient is $(-1,-1)$, and the way to the top is $(-2,-1)$. The gradient knows only about the ground under your feet: it chooses the best first step and has no idea about the top.
:::

If we keep going along the gradient, correcting the direction at every step, we get a curve. It crosses every level line at a right angle.

::: try A climb in the fog
There are two peaks here, the left one is higher. The path from the point $p$ leads to one of them. Move the point little by little and find the place where the path suddenly turns to the other one. The steepest way brings us to the peak nearest along the slope, and not necessarily to the highest one.
:::

If we follow the same path down, we get gradient descent. This is how neural networks are trained, only there are billions of variables instead of two.

## Problems

::: input Find the gradient of $x^2+3xy$ at the point $(1,2)$.
wrong: The term $3xy$ takes part in $f_x$ too: for a constant $y$ its derivative is $3y$.
wrong: In $f_y$ it is $x$ that is constant, and the derivative of $3xy$ is $3x$.
hint: $f_x=2x+3y$, $f_y=3x$.

$(2+6,\ 3)=(8,3)$.
:::

::: input $\nabla f=(5,-10)$ at the point $p$. Find the slope in the direction of the vector $(3,4)$.
wrong: The direction has to be made a unit vector: divide by the length $5$.
wrong: The minus of $-10$ is lost.
hint: $u=\left(\frac35,\frac45\right)$.

$5\cdot\frac35-10\cdot\frac45=3-8=-5$: the road goes down.
:::

::: input $\nabla f=(-6,8)$ at the point $p$. What is the slope of the steepest climb from it?
wrong: The coordinates cannot be added: they belong to different directions.
wrong: The length of the vector is needed, not the sum of absolute values.
hint: $|\nabla f|$.

$\sqrt{36+64}=10$.
:::

::: quiz On a hiking map level lines are dense in one place and sparse in another. What does it mean?
- [ ] It is higher where they are dense :: The height is told by the numbers on the lines. They may be dense at the foot too.
- [x] It is steeper where they are dense :: Neighboring lines differ by the same height. The smaller the distance between them, the greater the slope.
- [ ] The gradient is smaller where they are dense :: On the contrary: a short distance for the same rise gives a long gradient.
:::

::: do Find a point by its gradient
Drag $p$ to the place where the gradient equals $(1,-2)$. First try it by eye, then solve two equations $f_x=1$ and $f_y=-2$.
:::
