import { type L, r } from "@/lib/tex";
import type { EocChapter } from "../eoc";

const b = (en: string, ru: string): L => ({ en, ru });

export const ch5: EocChapter = {
  ch: 5,
  parts: {
    q: [
      {
        n: 7,
        q: "What is the average value of an integrable function over a closed interval? Must the function assume its average value? Explain.",
        sol: [
          r`\operatorname{av}(f)=\frac{1}{b-a}\int_a^b f(x)\,dx`,
          b(
            r`It is the height of the rectangle on $[a,b]$ with the same (signed) area as the region under $f$.`,
            r`Это высота прямоугольника на $[a,b]$ с той же (знаковой) площадью, что и под графиком $f$.`,
          ),
          b(
            r`**If $f$ is continuous**, yes: by the Mean Value Theorem for integrals, $f(c)=\operatorname{av}(f)$ for some $c\in[a,b]$ (min $\le$ average $\le$ max, then IVT).`,
            r`**Если $f$ непрерывна** — да: по теореме о среднем для интегралов $f(c)=\operatorname{av}(f)$ для некоторого $c\in[a,b]$ (min $\le$ среднее $\le$ max, затем теорема о промежуточном значении).`,
          ),
          b(
            r`**If not**, it may not: $f=0$ on $[0,1)$, $f=1$ on $[1,2]$ has average $\frac12$ but never equals $\frac12$.`,
            r`**Если нет** — может и не принимать: $f=0$ на $[0,1)$, $f=1$ на $[1,2]$ имеет среднее $\frac12$, но никогда ему не равна.`,
          ),
        ],
      },
      {
        n: 9,
        q: "What is the Fundamental Theorem of Calculus? Why is it so important? Illustrate each part of the theorem with an example.",
        sol: [
          b(
            r`**Part 1.** If $f$ is continuous on $[a,b]$, then $F(x)=\int_a^x f(t)\,dt$ is differentiable and $F'(x)=f(x)$.`,
            r`**Часть 1.** Если $f$ непрерывна на $[a,b]$, то $F(x)=\int_a^x f(t)\,dt$ дифференцируема и $F'(x)=f(x)$.`,
          ),
          r`\frac{d}{dx}\int_0^x\cos(t^2)\,dt=\cos(x^2)`,
          b(
            r`**Part 2.** If $f$ is continuous and $F'=f$ on $[a,b]$, then $\int_a^b f(x)\,dx=F(b)-F(a)$.`,
            r`**Часть 2.** Если $f$ непрерывна и $F'=f$ на $[a,b]$, то $\int_a^b f(x)\,dx=F(b)-F(a)$.`,
          ),
          r`\int_0^\pi\sin x\,dx=\big[-\cos x\big]_0^\pi=1+1=2`,
          b(
            r`**Why it matters:** it shows differentiation and integration are inverse processes — every continuous function has an antiderivative, and areas, distances, volumes become antiderivative evaluations instead of limits of Riemann sums.`,
            r`**Почему важно:** дифференцирование и интегрирование — взаимно обратные операции; у каждой непрерывной функции есть первообразная, а площади, пути и объёмы считаются через первообразные, а не пределы римановых сумм.`,
          ),
        ],
      },
      {
        n: 15,
        q: "How does the method of substitution work for definite integrals? Give examples.",
        sol: [
          b(
            r`If $g'$ is continuous on $[a,b]$ and $f$ is continuous on the range of $u=g(x)$, change the variable **and the limits**:`,
            r`Если $g'$ непрерывна на $[a,b]$, а $f$ непрерывна на множестве значений $u=g(x)$, меняем переменную **и пределы**:`,
          ),
          r`\int_a^b f(g(x))\,g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du`,
          b(
            r`No need to go back to $x$. **Examples:**`,
            r`Возвращаться к $x$ не нужно. **Примеры:**`,
          ),
          r`\int_0^1 2x(x^2+1)^3\,dx\ \overset{u=x^2+1}{=}\ \int_1^2u^3\,du=\frac{16-1}{4}=\frac{15}{4}`,
          r`\int_0^{\pi/2}\sin x\cos x\,dx\ \overset{u=\sin x}{=}\ \int_0^1u\,du=\frac12`,
          b(
            r`**Pitfall:** substituting but keeping the old $x$-limits.`,
            r`**Ловушка:** сделать замену, но оставить старые пределы по $x$.`,
          ),
        ],
      },
    ],
    p: [
      {
        n: 21,
        q: r`Find the area of the region enclosed by the curves $y^2=4x$ and $y=4x-2$.`,
        ans: r`$\frac98$`,
        sol: [
          b(
            r`Integrate in $y$: the curves are $x=\frac{y^2}{4}$ (left) and $x=\frac{y+2}{4}$ (right). They meet where`,
            r`Интегрируем по $y$: кривые $x=\frac{y^2}{4}$ (слева) и $x=\frac{y+2}{4}$ (справа). Они пересекаются при`,
          ),
          r`y^2=y+2\iff(y-2)(y+1)=0\iff y=-1,\ 2`,
          r`A=\int_{-1}^{2}\left(\frac{y+2}{4}-\frac{y^2}{4}\right)dy=\frac14\left[\frac{y^2}{2}+2y-\frac{y^3}{3}\right]_{-1}^{2}=\frac14\left(\frac{10}{3}+\frac76\right)=\frac98`,
        ],
      },
      {
        n: 25,
        q: r`Find the area of the region enclosed by the curves $y=2\sin x$, $y=\sin 2x$, $0\le x\le\pi$.`,
        ans: r`$4$`,
        sol: [
          r`2\sin x-\sin2x=2\sin x(1-\cos x)\ge0\quad\text{on }[0,\pi]`,
          b(
            r`So $y=2\sin x$ is on top throughout, and the curves meet only at $0$ and $\pi$:`,
            r`Значит, $y=2\sin x$ всюду сверху, а кривые встречаются лишь в $0$ и $\pi$:`,
          ),
          r`A=\int_0^\pi(2\sin x-\sin2x)\,dx=\left[-2\cos x+\tfrac12\cos2x\right]_0^\pi=\left(2+\tfrac12\right)-\left(-2+\tfrac12\right)=4`,
        ],
      },
      {
        n: 67,
        q: r`Evaluate $\displaystyle\int_0^{\pi/2}\frac{3\sin x\cos x}{\sqrt{1+3\sin^2x}}\,dx$.`,
        ans: r`$1$`,
        sol: [
          r`u=1+3\sin^2x,\quad du=6\sin x\cos x\,dx;\qquad x=0\mapsto u=1,\ x=\tfrac\pi2\mapsto u=4`,
          r`\int_1^4\frac{\tfrac12\,du}{\sqrt u}=\left[\sqrt u\right]_1^4=2-1=1`,
        ],
      },
      {
        n: 76,
        q: r`Find $dy/dx$ if $y=\displaystyle\int_2^{7x^2}\sqrt{2+\cos^3t}\,dt$.`,
        ans: r`$14x\sqrt{2+\cos^3(7x^2)}$`,
        sol: [
          b(
            r`FTC Part 1 with the Chain Rule: $\frac{d}{dx}\int_a^{u(x)}f(t)\,dt=f(u(x))\,u'(x)$, here $u=7x^2$, $u'=14x$:`,
            r`ОТА, часть 1, с цепным правилом: $\frac{d}{dx}\int_a^{u(x)}f(t)\,dt=f(u(x))\,u'(x)$, здесь $u=7x^2$, $u'=14x$:`,
          ),
          r`\frac{dy}{dx}=\sqrt{2+\cos^3(7x^2)}\cdot14x`,
        ],
      },
      {
        n: 82,
        q: r`Find $dy/dx$ if $y=\displaystyle\int_{\cos x}^0\frac{1}{1-t^2}\,dt$. Explain the main steps in your calculation.`,
        ans: r`$\csc x$`,
        sol: [
          b(
            r`Flip the limits so the variable is on top, then use FTC Part 1 with the Chain Rule ($u=\cos x$, $u'=-\sin x$):`,
            r`Поменяем пределы, чтобы переменная была сверху, и применим ОТА (часть 1) с цепным правилом ($u=\cos x$, $u'=-\sin x$):`,
          ),
          r`y=-\int_0^{\cos x}\frac{dt}{1-t^2}\;\Rightarrow\;\frac{dy}{dx}=-\frac{1}{1-\cos^2x}\cdot(-\sin x)=\frac{\sin x}{\sin^2x}=\frac1{\sin x}=\csc x`,
          b(r`(Valid where $\sin x\ne0$.)`, r`(Там, где $\sin x\ne0$.)`),
        ],
      },
    ],
    a: [
      {
        n: 5,
        q: r`Find $f(4)$ if **a.** $\displaystyle\int_0^{x^2}f(t)\,dt=x\cos\pi x$; **b.** $\displaystyle\int_0^{f(x)}t^2\,dt=x\cos\pi x$.`,
        ans: r`a. $\frac14$; b. $\sqrt[3]{12}$.`,
        sol: [
          b(
            r`**a.** Differentiate both sides (Chain Rule on the left):`,
            r`**a.** Продифференцируем обе части (цепное правило слева):`,
          ),
          r`f(x^2)\cdot2x=\cos\pi x-\pi x\sin\pi x;\qquad x=2:\ f(4)\cdot4=1-0\;\Rightarrow\;f(4)=\tfrac14`,
          b(
            r`**b.** Evaluate the integral directly:`,
            r`**b.** Вычислим интеграл напрямую:`,
          ),
          r`\frac{f(x)^3}{3}=x\cos\pi x\;\Rightarrow\;f(x)=\sqrt[3]{3x\cos\pi x},\qquad f(4)=\sqrt[3]{12}`,
        ],
      },
      {
        n: 7,
        q: r`The area of the region in the $xy$-plane enclosed by the $x$-axis, the curve $y=f(x)$, $f(x)\ge0$, and the lines $x=1$ and $x=b$ is equal to $\sqrt{b^2+1}-\sqrt2$ for all $b>1$. Find $f(x)$.`,
        ans: r`$f(x)=\dfrac{x}{\sqrt{x^2+1}}$`,
        sol: [
          r`\int_1^b f(x)\,dx=\sqrt{b^2+1}-\sqrt2\quad\text{for all }b>1`,
          b(
            r`Differentiate with respect to $b$ (FTC Part 1):`,
            r`Дифференцируем по $b$ (ОТА, часть 1):`,
          ),
          r`f(b)=\frac{2b}{2\sqrt{b^2+1}}=\frac{b}{\sqrt{b^2+1}}\;\Rightarrow\;f(x)=\frac{x}{\sqrt{x^2+1}}`,
          b(
            r`Check: at $b=1$ both sides are $0$, and $f\ge0$ for $x\ge1$.`,
            r`Проверка: при $b=1$ обе части равны $0$, и $f\ge0$ при $x\ge1$.`,
          ),
        ],
      },
    ],
  },
};
