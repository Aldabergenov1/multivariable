title: Gradient descent
stage: Peaks and descent
short: Find the bottom seeing only the land under your feet
terms: step size; method of least squares
also: gradient descent; learning rate; linear regression
book: I, §8.19

A large language model has hundreds of billions of numbers, and for each of them one has to decide whether to increase or decrease it. Nobody solves the equation $\nabla f=0$ with so many unknowns. They simply go down the slope.

## A step against the gradient

::: def Gradient descent
$$p_{k+1}=p_k-h\,\nabla f(p_k)$$
$h>0$ is the factor of the step, or step size, in machine learning it is called the learning rate. On a steep place the step is long, near the bottom it is short.
:::

::: try A ravine
Twenty-five steps in a long ravine. For $h=0.05$ the point quickly falls to the bottom of the ravine and crawls along it. For $h=0.4$ it jumps from wall to wall but reaches the bottom. Go beyond $0.5$: now every jump is higher than the last one, and the point flies away. The button Roll down shows the way in order.
:::

::: guess Where the number 0.5 comes from
Along the $y$ axis here $f=2y^2$. What does $y$ turn into after one step, and when does it stop decreasing?
---
$f_y=4y$, so $y\to y-4hy=(1-4h)\,y$. In absolute value this is less than before while $|1-4h|<1$, that is, $h<\frac12$.
:::

::: def The limit for the step
Near a bottom with the greatest bend $\lambda_{\max}$ (an eigenvalue of the Hessian) the descent converges for
$$0<h<\frac2{\lambda_{\max}}.$$
:::

The step is limited by the steepest direction, but one has to move along the gentlest one too. The more stretched the ravine, the longer the descent. Newton's method divides the gradient by the Hessian, $\ p-H^{-1}\nabla f$, and passes this ravine in one step, but a matrix for a billion variables cannot be written down.

## Which bottom

::: try Two pits
The left pit is deeper. The descent does not know that and comes where the slope leads. Drag the starting point and find the watershed. What will happen if you start exactly on it?
:::

## A line through points

There are measurements $(x_i,y_i)$, and we want to draw a line $y=kx+b$ through them. It will not pass exactly through all of them. Call the mean square of the vertical misses the error. It is a function of two variables, $k$ and $b$.

::: try The line learns
The tab Data shows the points, the line and the misses. On the map $k$ goes horizontally, $b$ vertically, and the height is the error. One point of the map is one line. Press Roll down and look at both pictures: the point rolls to the bottom, and the line settles on the data.
:::

::: def Method of least squares
The error $f(k,b)=\frac1n\sum(kx_i+b-y_i)^2$ is a bowl of the second degree with a single bottom if not all $x_i$ coincide. From $\nabla f=0$:
$$k=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2},\qquad b=\bar y-k\bar x,$$
where $\bar x$ and $\bar y$ are the means.
:::

::: example Example: by the formula
**Given.** The five points of the scene: $(-2,-1)$, $(-1,0)$, $(0,\frac12)$, $(1,2)$, $(2,2)$.

**Step 1.** $\bar x=0$, $\ \bar y=\dfrac{3.5}5=0.7$.

**Step 2.** $\sum x_iy_i=2+0+0+2+4=8$, $\ \sum x_i^2=10$. There is no need to subtract $\bar y$, because $\bar x=0$.

**Answer:** $\boxed{y=0.8x+0.7}$. The descent comes to the same place.
:::

For a line there is a formula, and the descent is only an illustration. A neural network has no formula, while the error and the step against the gradient are the same.

## Problems

::: input $f=x^2+3y^2$. Make one step of the descent from the point $(2,1)$ with $h=0.1$. Where will you be?
wrong: That is a step up. The gradient is subtracted.
wrong: The factor $h$ is forgotten.
hint: $\nabla f=(4,6)$.

$(2,1)-0.1\cdot(4,6)$.
:::

::: input $f=\frac12(x^2+10y^2)$. At which $h$ does the descent stop converging if the step is increased?
wrong: That is the limit for the direction $x$. The steeper $y$ is in the way.
wrong: With this step the coordinate $y$ becomes zero at once. The limit is still far away.
hint: The eigenvalues of the Hessian are $1$ and $10$.

$\dfrac2{\lambda_{\max}}=\dfrac2{10}$.
:::

::: input The line $y=kx$ passes through the origin. Find $k$ for which the sum of the squares of the misses for the points $(1,1)$ and $(2,3)$ is the least.
wrong: That is the mean of two slopes. The farther point weighs more.
wrong: That is the line exactly through the second point.
hint: The derivative of $(k-1)^2+(2k-3)^2$ in $k$ is zero.

$2(k-1)+4(2k-3)=0$, so $10k=14$.
:::

::: quiz The descent jumps across a narrow ravine and hardly moves along it. Why?
- [ ] The gradient is computed with an error :: The exact gradient behaves in the same way.
- [x] The gradient is perpendicular to the level lines, and they are stretched here :: On a wall it looks almost across the ravine, and little is left for the motion along it.
- [ ] The step is too small :: A small step makes no jumps, the point would crawl smoothly.
:::

::: do Fit the line
Be the descent yourself: drag the point on the map until the error is the least. Horizontally is $k$, vertically is $b$. Then check the answer by the formula.
:::
