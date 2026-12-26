title: Vectors in space
stage: Relief and map
short: Two directions give birth to a third one, across both
terms: right-hand rule; normal vector
also: cross product; dot product; equation of a plane
book: I, §9.1, 9.6

You screw a lid on: the hand moves in a circle, and the lid goes down, across the circle. A turn in a plane and the direction across it are related, and this relation is written by the vector product. It will be needed wherever there is a surface: a plane has no single “slope”, but it has a direction across.

## Length and angle

Everything that was true in the plane works here too, only there are three coordinates.

::: def Dot product in space
$$u\cdot v=u_1v_1+u_2v_2+u_3v_3=|u|\,|v|\cos\varphi$$
$$|u|=\sqrt{u\cdot u}$$
Vectors are perpendicular when $u\cdot v=0$.
:::

## Across both

::: try Twist the parallelogram
Next to each other are the view from above and the space, which can be turned. The tips of $u$ and $v$ are dragged on the view from above, and $h$ raises the tip of $v$. The third arrow, $u\times v$, stands across both vectors. Fold the parallelogram almost into a segment: the arrow vanishes together with the area. Then move $v$ across $u$, and the arrow turns over.
:::

::: def Vector product
$$u\times v=(u_2v_3-u_3v_2,\ \ u_3v_1-u_1v_3,\ \ u_1v_2-u_2v_1)$$
- $u\times v$ is perpendicular to both $u$ and $v$.
- Its length $|u|\,|v|\sin\varphi$ is the area of the parallelogram on $u$ and $v$.
- Its direction is given by the right-hand rule: the fingers bend from $u$ to $v$, the thumb shows $u\times v$.
:::

::: more Why it is perpendicular
Let us check $u\cdot(u\times v)$:
$$u_1(u_2v_3-u_3v_2)+u_2(u_3v_1-u_1v_3)+u_3(u_1v_2-u_2v_1)=0.$$
Every product occurs twice with different signs. For $v$ it is the same. The third coordinate $u_1v_2-u_2v_1$ is the determinant from “Basis”: the area of the shadow of the parallelogram on the floor.
:::

::: guess The order of the factors
What is $v\times u$ if $u\times v=(1,2,3)$? And $u\times u$?
---
$v\times u=(-1,-2,-3)$: the fingers bend the other way. And $u\times u=0$, because the parallelogram has folded into a segment.
:::

::: example Example: the area of a triangle
**Given.** The vertices $A(1,0,0)$, $B(0,2,0)$, $C(0,0,2)$.

**Step 1.** The sides from $A$: $\ u=(-1,2,0)$, $\ v=(-1,0,2)$.

**Step 2.** $u\times v=(2\cdot2-0\cdot0,\ 0\cdot(-1)-(-1)\cdot2,\ (-1)\cdot0-2\cdot(-1))=(4,2,2)$.

**Step 3.** The length $\sqrt{16+4+4}=2\sqrt6$ is the area of the parallelogram.

**Answer:** $\boxed{\sqrt6}$
:::

## A plane and a line

The simplest way to give a plane is a point and the direction across it, a normal vector.

::: def Equation of a plane
The plane through a point $p$ with the normal $n$: $\ n\cdot(r-p)=0$. In coordinates
$$n_1x+n_2y+n_3z=d,\qquad d=n\cdot p.$$
:::

::: try Tilt the plane
The arrow is the normal $(a,b,2)$. Move $a$ and $b$: the plane turns together with it. For which $a$ and $b$ is it horizontal? Notice that the coefficients of the equation under the row are the coordinates of the normal.
:::

::: def Line in space
The line through a point $p$ along a vector $d$: $\ r(t)=p+t\,d$, where $t$ is any number.
:::

## Problems

::: input Find $(1,0,2)\times(0,3,1)$.
wrong: The order in the second coordinate is reversed: $u_3v_1-u_1v_3$.
wrong: Coordinates cannot be multiplied separately.
hint: The first coordinate is $0\cdot1-2\cdot3$.

Check: $(-6,-1,3)\cdot(1,0,2)=-6+6=0$.
:::

::: input The vertices of a triangle are $(0,0,0)$, $(2,0,0)$, $(0,3,4)$. Find its area.
wrong: That is the area of the parallelogram.
wrong: That is the area of the shadow on the floor. The triangle itself is tilted.
hint: $|u\times v|/2$.

$u\times v=(0,-8,6)$, the length is $10$.
:::

::: input A plane with the normal $(2,-1,3)$ passes through the point $(1,2,1)$. Its equation is $2x-y+3z=d$. Find $d$.
wrong: The minus of $-y$ is lost.
wrong: Zero happens only if the plane passes through the origin.
hint: Put the point into the left side.

$2-2+3=3$.
:::

::: quiz The vectors $u$ and $v$ are not zero, and $u\times v=0$. What does it mean?
- [ ] They are perpendicular :: For perpendicular vectors the dot product is zero, and the vector product is the longest.
- [x] They are parallel :: The parallelogram has folded, its area is zero.
- [ ] One of them is a unit vector :: Lengths have nothing to do with it.
:::

::: do An arrow pointing up
Change the vector $v$ so that $u\times v$ points straight up and has the length $3$. The tip of $v$ can be dragged, and the third coordinate is edited in the row. Many answers will do: what do they have in common?
:::
