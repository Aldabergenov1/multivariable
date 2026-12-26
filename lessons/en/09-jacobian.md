title: The Jacobian matrix
stage: The gradient and motion
short: Any smooth map is a matrix when seen up close
terms: map of the plane; Jacobian
also: Jacobian; matrix of partial derivatives
book: II, §2.6

On a world map in the Mercator projection Greenland looks as large as Africa, and in fact it is about fourteen times smaller. But a city plan taken from the same map is right: the streets cross at the correct angles. The map strongly distorts the whole and almost does not distort the small.

## Bending the grid

::: def Map of the plane
A pair of functions $g(x,y)=(u(x,y),\,v(x,y))$ takes the point $(x,y)$ to the point $(u,v)$. This is a map of the plane.
:::

::: try Straight lines become curves
The tab Before shows the plane before the map, the main picture shows it after. Press Bend: every point of the grid goes to its image. For $k=0$ nothing changes, and the grid bends more as $k$ grows.
:::

A matrix from “Basis” cannot bend like this: it keeps straight lines straight. But let us point a magnifying glass at the grid.

::: try A glass over the grid
Press Zoom in. Under the glass there are equal parallelograms, as for a matrix. The glass stands over the point $g(p)$. Drag $p$ and look again: the parallelograms are different, so every point has its own matrix.
:::

## The matrix at a point

::: def Jacobian matrix
$$J=\begin{pmatrix}u_x&u_y\\v_x&v_y\end{pmatrix},\qquad g(p+h)\approx g(p)+J\,h$$
The first column shows where the image goes for a step in $x$, the second one for a step in $y$. The error is small compared with $|h|$ if $g$ is differentiable.
:::

::: try A cell and a parallelogram
The blue cell is the image of a square with the side $1$. The dashed line leads from the corner $p$ to its image. The orange arrows are the columns of the Jacobian matrix, and a parallelogram is built on them. The sides of the cell are curved, and they agree only roughly. Change the side $1$ to $0.3$ in the row `cell` and compare.
:::

::: def Jacobian
The determinant $\det J$. A small cell of area $S$ near the point $p$ goes to a cell of area about $|\det J|\,S$. A minus of the determinant means that the cell has turned over.
:::

::: example Example: polar coordinates
**Given.** $g(\rho,\varphi)=(\rho\cos\varphi,\ \rho\sin\varphi)$.

**Step 1.** $J=\begin{pmatrix}\cos\varphi&-\rho\sin\varphi\\\sin\varphi&\rho\cos\varphi\end{pmatrix}$.

**Step 2.** $\det J=\rho\cos^2\varphi+\rho\sin^2\varphi$.

**Answer:** $\boxed{\det J=\rho}$. The farther from the center, the larger the cells.
:::

::: try A rectangle rolls up into a disk
The tab Before shows a rectangle: $\rho$ goes from $0$ to $3$ horizontally, the angle $\varphi$ from $0$ to $2\pi$ vertically. The main picture shows the same after the map. Decrease $\rho$ in the first row: the cell gets narrower, and the determinant under the row stays equal to $\rho$. Where does the whole left edge of the rectangle go?
:::

## All of this is one derivative

The gradient, the velocity and the Jacobian matrix are matrices of derivatives of different shapes. Such a matrix has as many rows as there are numbers at the output and as many columns as there are at the input.

::: def The chain rule in matrices
$$J_{f\circ g}=J_f\,J_g$$
The matrix $J_f$ is taken at the point $g(p)$, and $J_g$ at the point $p$.
:::

For a height $f(x,y)$ it is the row $(f_x,\ f_y)$, for a motion $r(t)$ the column $(x',\ y')$. A row times a column gives the number $f_xx'+f_yy'$, the rule from lesson {{chain}}.

::: guess The way back
The determinant $\det J$ at a point is not zero. Can we return from $g(p)$ to $p$ near it?
---
Yes, if the partial derivatives are continuous: near the point the map behaves like an invertible matrix, and the inverse map has the Jacobian matrix $J^{-1}$. This is the inverse function theorem. It speaks only about a small neighborhood. Polar coordinates can be inverted near every point with $\rho>0$, but the angles $\varphi$ and $\varphi+2\pi$ give the same place.
:::

## Problems

::: input Find the Jacobian matrix of the map $g(x,y)=(x^2y,\ 2x+3y)$ at the point $(1,2)$. Write a matrix like this: `[1, 2; 3, 4]`.
wrong: The matrix is transposed. The first row has both derivatives of the first function.
wrong: For $x^2y$ we have $u_x=2xy$, $u_y=x^2$, and $x=1$, $y=2$ have to be put in.
hint: $u_x=2xy$, $u_y=x^2$, $v_x=2$, $v_y=3$.

Functions go in rows, variables in columns.
:::

::: input How many times does the same map increase the area of a small cell near the point $(1,2)$?
wrong: The product of the other diagonal is subtracted.
wrong: That is only the first term of the determinant.
hint: $\det J=4\cdot3-1\cdot2$.

$12-2=10$.
:::

::: input $g(x,y)=(x^2-y^2,\ 2xy)$. How many times is the area of a small cell increased near the point $(1,2)$?
wrong: There are two minuses in the second term. Write out the whole matrix.
wrong: That is $x^2+y^2$. A factor of two comes out of every column.
hint: $J=\begin{pmatrix}2x&-2y\\2y&2x\end{pmatrix}$.

$4x^2+4y^2=20$. This is $z^2$ in complex numbers, and the factor is $|2z|^2$.
:::

::: quiz At the point $p$ the Jacobian is zero, and the Jacobian matrix itself is not zero. What happens to a small cell near this point?
- [ ] It stays where it is :: The determinant says nothing about where the cell has gone.
- [x] It is squashed almost into a segment :: The columns of the matrix are parallel, and the parallelogram on them has zero area.
- [ ] It turns :: A turn does not change the area, the determinant would be $1$.
:::

::: do Fold the cell
Find a point $p$ where the orange parallelogram folds into a segment. The grid is folded there like a sheet of paper. There is a whole curve of such points. What is its equation?
:::
