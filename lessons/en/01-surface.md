title: Surfaces and level lines
stage: Relief and map
short: How to draw a mountain on a flat sheet
terms: domain; height map
also: function of two variables; level lines
book: I, §8.1–8.2, 8.13

A weather forecast, a hiking map and a thermal picture of a processor are built in the same way: every point of a plane is given a number. Temperature, height, temperature again. This is a function of two variables.

## A number at every point

::: def Function of two variables
A function $f$ assigns one number $f(x,y)$ to every point $(x,y)$ of its domain. Its graph is the surface $z=f(x,y)$: above the point $(x,y)$ we rise to the height $f(x,y)$.
:::

The graph of a function of one variable lies on a sheet. Here it needs space, and it is inconvenient to draw. Map makers have found a way out, the height map: they draw lines along which the height does not change.

::: try The water rises
The water is gray, and there is an island above it. Its shore on the map is a line of one height. Raise $h$. At $h=1$ the water reaches the pass between the peaks, and the island splits into two. At $h=2$ the peaks go under water too.
:::

::: def Level line
The set of points where $f(x,y)=c$. Along it the height is the same, $c$. A collection of level lines for equally spaced $c$ is a map of the function.
:::

::: guess Can they cross
Can level lines for two different heights cross?
---
No: at the crossing point the function would have two values at once. But a line of one height can cross itself. This happened at the pass, when the island was splitting.
:::

## Reading a map

Neighboring lines differ by the same height. So the distance between them tells about steepness.

::: try A cone or a bowl
For $k=1$ this is a cone, and the rings go at equal distances: the slope is the same everywhere. For $k=2$ we get a bowl. It is gentle at the bottom and steeper and steeper towards the edges, and the rings get denser there. And what happens for $k<1$?
:::

::: example Example: a map from a formula
**Given.** $f(x,y)=\sqrt{9-x^2-y^2}$.

**Step 1.** The number under the root cannot be negative: $x^2+y^2\le9$. The domain is a disk of radius $3$.

**Step 2.** The level $c$: $\ x^2+y^2=9-c^2$. These are circles, of radius $3$ for $c=0$ and of radius $\sqrt5$ for $c=2$.

**Answer:** $\boxed{\text{the upper half of the sphere of radius }3}$. This is seen at once from $z^2=9-x^2-y^2$.
:::

If there are three variables, the graph would need four dimensions. But the same trick works.

::: def Level surface
For a function of three variables the condition $f(x,y,z)=c$ gives a surface in space. For example, for $f=x^2+y^2+z^2$ these are spheres.
:::

## Problems

::: input $f(x,y)=x^2-3y$. Find $f(2,-1)$.
wrong: Two minuses give a plus: $-3\cdot(-1)=3$.
wrong: The coordinates have changed places: $x=2$, $y=-1$.
hint: Put in $x=2$ and $y=-1$.

$4+3=7$.
:::

::: input The level line of $x^2+y^2$ at the height $9$ is a circle. Find its radius.
wrong: That is the height. In the equation of a circle the square of the radius is on the right.
wrong: The square root of $9$ is needed.
hint: $x^2+y^2=r^2$.

$r^2=9$.
:::

::: input A level line of the function $x-2y$ passes through the point $(4,1)$. At which $x$ does it cross the $x$ axis?
wrong: That is the coordinate of the given point. First find the height of this line.
wrong: That is where it crosses the $y$ axis.
hint: The height is $f(4,1)$.

$c=4-2=2$, and for $y=0$ we get $x=2$.
:::

::: quiz On a map the level rings go at equal distances, and the numbers grow towards the center. Which land is it?
- [ ] A bowl with a round bottom :: The numbers grow towards the center, so there is a hill there.
- [x] A cone with its top up :: Equal distances mean a constant slope.
- [ ] A hill with a smooth top :: Near a smooth top the slope is gentle, and the rings there would be sparse.
:::

::: do Up to the pass
Raise the water exactly to the pass. At this moment the shore on the map turns into two straight lines that cross.
:::
