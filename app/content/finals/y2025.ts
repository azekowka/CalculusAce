import { type L, r } from "@/lib/tex";
import type { Exam } from "../finals";

const b = (en: string, ru: string): L => ({ en, ru });
const tf = r`True or False:`;
const sf = (c: string) => ({
  src: `/fig/2025-1xviii-${c}.png`,
  alt: `Slope field (${c})`,
  w: 790,
  h: 732,
});

export const exam2025: Exam = {
  year: 2025,
  date: b("December 16, 2025 · 13:30–16:30", "16 декабря 2025 · 13:30–16:30"),
  total: 220,
  questions: [
    {
      n: 1,
      pts: 54,
      th: [
        "extreme-values",
        "mvt",
        "concavity",
        "growth-rates",
        "newton",
        "inverse-trig",
        "inverse-derivative",
        "numerical",
        "improper",
        "euler-slope",
      ],
      intro:
        "Short questions (3 points each) — no work needed, no partial credit.",
      parts: [
        {
          label: "(i)",
          q: `${tf} ${r`If $f$ is continuous on $(a,b)$ then $f$ attains an absolute maximum value $f(c)$ and an absolute minimum value $f(d)$ at some numbers $c$ and $d$ in $(a,b)$.`}`,
          ans: "False",
          sol: [
            b(
              r`EVT needs a **closed** interval. $f(x)=\frac1x$ on $(0,1)$ has no maximum.`,
              r`EVT требует **замкнутого** отрезка. $f(x)=\frac1x$ на $(0,1)$ не имеет максимума.`,
            ),
          ],
        },
        {
          label: "(ii)",
          q: `${tf} ${r`If $f$ is an increasing function and $f>0$ on $I$, then $g(x)=1/f(x)$ is decreasing on $I$.`}`,
          ans: "True",
          sol: [
            r`x_1<x_2:\quad 0<f(x_1)<f(x_2)\ \Rightarrow\ \frac1{f(x_1)}>\frac1{f(x_2)}`,
          ],
        },
        {
          label: "(iii)",
          q: `${tf} ${r`If $f'(c)=0$ but $f''(c)=0$ then $f$ cannot have an extremum at $c$.`}`,
          ans: "False",
          sol: [
            b(
              r`$f(x)=x^4$: $f'(0)=f''(0)=0$, yet $0$ is a minimum. The second-derivative test is just inconclusive.`,
              r`$f(x)=x^4$: $f'(0)=f''(0)=0$, но в $0$ минимум. Признак по второй производной просто не работает.`,
            ),
          ],
        },
        {
          label: "(iv)",
          q: r`The limit $\displaystyle\lim_{x\to-\infty}\left(1+\frac1x\right)^x$ equals (a) $1/2.718\ldots$ (b) $2.71828\ldots$ (c) $0$ (d) $-\infty$`,
          ans: "(b)",
          sol: [
            r`\ln L=\lim_{x\to-\infty}x\ln\!\left(1+\tfrac1x\right)=\lim_{u\to0^-}\frac{\ln(1+u)}{u}=1\ \Rightarrow\ L=e`,
          ],
        },
        {
          label: "(v)",
          q: `${tf} ${r`If a function $f(x)$ is differentiable on $[a,b]$ and $f(b)>f(a)$, then $f'(x)$ is positive at some point between $a$ and $b$.`}`,
          ans: "True",
          sol: [
            b(
              r`MVT: $f'(c)=\frac{f(b)-f(a)}{b-a}>0$ for some $c\in(a,b)$.`,
              r`MVT: $f'(c)=\frac{f(b)-f(a)}{b-a}>0$ для некоторого $c\in(a,b)$.`,
            ),
          ],
        },
        {
          label: "(vi)",
          q: `${tf} ${r`If $f(x)=o(g(x))$ as $x\to929$, then $f(x)=O(g(x))$ as $x\to929$.`}`,
          ans: "True",
          sol: [
            b(
              r`$\frac fg\to0$ implies $\left|\frac fg\right|\le1$ near the point — bounded.`,
              r`$\frac fg\to0$ ⇒ $\left|\frac fg\right|\le1$ вблизи точки — ограничено.`,
            ),
          ],
        },
        {
          label: "(vii)",
          q: `${tf} ${r`$\dfrac1x-\dfrac1{x^2}=o\!\left(\dfrac1x\right)$ as $x\to\infty$.`}`,
          ans: "False",
          sol: [r`\frac{1/x-1/x^2}{1/x}=1-\frac1x\to1\ne0`],
        },
        {
          label: "(viii)",
          q: r`Suppose $f(x)$ is continuous in an open interval containing $0$, and $f(x)=1+2x+O(x^2)$ when $x\to0$. Then $f'(0)=$ ___.`,
          ans: "$2$",
          sol: [r`f(0)=1,\qquad \frac{f(h)-f(0)}{h}=2+O(h)\to2`],
        },
        {
          label: "(ix)",
          q: r`Use Newton’s Method to solve $x^2-2=0$ with initial guess $x_0=1$. Compute the next estimate $x_1$.`,
          ans: r`$\tfrac32$`,
          sol: [r`x_1=1-\frac{1^2-2}{2\cdot1}=\frac32`],
        },
        {
          label: "(x)",
          q: `${tf} ${r`If $\int_0^1f(x)\,dx=4$ and $f(x)\ge0$, then $\int_0^1\sqrt{f(x)}\,dx=2$.`}`,
          ans: "False",
          sol: [
            b(
              r`$f\equiv4$ happens to give $2$, but $f(x)=8x$ has $\int_0^18x\,dx=4$ and $\int_0^1\sqrt{8x}\,dx=\frac{4\sqrt2}3\ne2$.`,
              r`$f\equiv4$ случайно даёт $2$, но для $f(x)=8x$: $\int_0^18x\,dx=4$, а $\int_0^1\sqrt{8x}\,dx=\frac{4\sqrt2}3\ne2$.`,
            ),
          ],
        },
        {
          label: "(xi)",
          q: r`Find values of $a$ and $b$ ($a<b$) that maximize the value of $\displaystyle\int_a^b(x-x^2)\,dx$.`,
          ans: r`$a=0,\ b=1$`,
          sol: [
            b(
              r`Collect exactly the region where the integrand $x-x^2=x(1-x)$ is **positive**: $(0,1)$.`,
              r`Берём ровно ту область, где $x-x^2=x(1-x)$ **положительна**: $(0,1)$.`,
            ),
          ],
        },
        {
          label: "(xii)",
          q: `${tf} ${r`If a function is continuous on $[a,b]$, then it is the derivative of some function on $[a,b]$.`}`,
          ans: "True",
          sol: [
            b(
              r`FTC 1: $F(x)=\int_a^xf(t)\,dt$ satisfies $F'=f$.`,
              r`ОТА-1: $F(x)=\int_a^xf(t)\,dt$ удовлетворяет $F'=f$.`,
            ),
          ],
        },
        {
          label: "(xiii)",
          q: `${tf} ${r`$y=\sin\!\left(2x+\frac\pi4\right)$ on $\left[\frac{3\pi}{16},\frac{11\pi}{16}\right]$ has an inverse.`}`,
          ans: "False",
          sol: [
            r`2x+\tfrac\pi4\in\left[\tfrac{5\pi}8,\tfrac{13\pi}8\right]\ni\tfrac{3\pi}2`,
            b(
              r`$\sin$ decreases then increases there — not one-to-one.`,
              r`$\sin$ там сначала убывает, потом возрастает — не взаимно однозначна.`,
            ),
          ],
        },
        {
          label: "(xiv)",
          q: r`For $x>1$, $\arcsin\dfrac{2x}{x^2+1}+\arctan\dfrac{x^2-1}{2x}=$ ___. Hint: draw a right triangle with one of the acute angles being $\arcsin\frac{2x}{x^2+1}$.`,
          ans: r`$\tfrac\pi2$`,
          sol: [
            b(
              r`Legs $2x$ and $x^2-1$, hypotenuse $x^2+1$ (since $(2x)^2+(x^2-1)^2=(x^2+1)^2$). The two terms are the two acute angles of this triangle.`,
              r`Катеты $2x$ и $x^2-1$, гипотенуза $x^2+1$. Слагаемые — два острых угла этого треугольника.`,
            ),
          ],
        },
        {
          label: "(xv)",
          q: r`Let $f(x)=e^x+x^3+x$, find the derivative of its inverse function $f^{-1}(y)$ at $y=f(0)=1$.`,
          ans: r`$\tfrac12$`,
          sol: [
            r`\left(f^{-1}\right)'(1)=\frac1{f'(0)}=\frac1{e^0+0+1}=\frac12`,
          ],
        },
        {
          label: "(xvi)",
          q: r`To approximate $\int_a^bf(x)\,dx$ numerically ($n$ even and large), which statement is **NOT** correct? (a) The trapezoidal rule is better than the left endpoint rule (b) Simpson’s rule is better than the midpoint rule (c) If $f$ is concave up on $[a,b]$, then the midpoint rule gives an under-estimate (d) The trapezoidal rule is better than the midpoint rule`,
          ans: "(d)",
          sol: [
            b(
              r`The midpoint error is about half the trapezoid error (opposite sign), so the midpoint rule is better. (c) is true: the tangent at the midpoint lies below a concave-up curve.`,
              r`Ошибка середин примерно вдвое меньше ошибки трапеций (с другим знаком) — середины лучше. (c) верно: касательная в середине лежит под выпуклой вниз кривой.`,
            ),
          ],
        },
        {
          label: "(xvii)",
          q: `${tf} ${r`Let $f$ and $g$ be continuous on $[a,\infty)$ with $0\le f(x)\le g(x)$. Then $\int_a^\infty f$ converges if and only if $\int_a^\infty g$ converges.`}`,
          ans: "False",
          sol: [
            b(
              r`Only one direction holds: $\int g$ converges ⇒ $\int f$ converges. Counterexample: $f=0$, $g=1$.`,
              r`Верно лишь в одну сторону: $\int g$ сх. ⇒ $\int f$ сх. Контрпример: $f=0$, $g=1$.`,
            ),
          ],
        },
        {
          label: "(xviii)",
          q: r`Match the differential equation $\dfrac{dx}{dt}=x^2-t$ to one of the slope fields (a)–(d) (horizontal axis $t$, vertical axis $x$).`,
          ans: "(c)",
          figs: [sf("a"), sf("b"), sf("c"), sf("d")],
          sol: [
            b(
              r`Horizontal arrows where $x^2=t$: a parabola opening to the **right** with vertex at the origin.`,
              r`Горизонтальные стрелки там, где $x^2=t$: парабола, открытая **вправо**, с вершиной в начале координат.`,
            ),
            b(
              r`Inside it ($t>x^2$) slopes are negative, outside positive; for $t<0$ every slope is positive. Only (c) fits.`,
              r`Внутри ($t>x^2$) наклоны отрицательны, снаружи положительны; при $t<0$ все наклоны положительны. Подходит только (c).`,
            ),
          ],
        },
      ],
    },
    {
      n: 2,
      pts: 10,
      th: ["one-sided", "lhopital", "parts", "improper"],
      intro: r`Let $n$ be a positive integer and $f(x)=x^n\ln x$ for $0<x\le1$, $f(0)=0$.`,
      parts: [
        {
          label: "(i)",
          q: r`Show that $f(x)$ is right-continuous at $x=0$.`,
          sol: [
            r`\lim_{x\to0^+}x^n\ln x=\lim_{x\to0^+}\frac{\ln x}{x^{-n}}\overset{\text{L'H}}{=}\lim\frac{1/x}{-nx^{-n-1}}=\lim\frac{-x^n}{n}=0=f(0)`,
          ],
        },
        {
          label: "(ii)",
          q: r`Compute $\displaystyle\int_0^1f(x)\,dx$.`,
          ans: r`$-\dfrac1{(n+1)^2}$`,
          sol: [
            b(
              r`Parts with $u=\ln x$, $dv=x^n\,dx$. The integral is improper at $0$, but the boundary term vanishes by (i):`,
              r`По частям: $u=\ln x$, $dv=x^n\,dx$. Интеграл несобственный в $0$, но граничный член исчезает по (i):`,
            ),
            r`\int_0^1x^n\ln x\,dx=\Big[\tfrac{x^{n+1}}{n+1}\ln x\Big]_{0^+}^1-\int_0^1\frac{x^n}{n+1}\,dx=0-\frac1{(n+1)^2}`,
          ],
        },
      ],
    },
    {
      n: 3,
      pts: 18,
      th: ["sandwich", "lhopital"],
      intro:
        "Find each of the following limits or explain why the limit does not exist.",
      parts: [
        {
          label: "(i)",
          q: r`$\displaystyle\lim_{x\to2025^+}\sqrt{x-2025}\,\sin\frac1{x-2025}$`,
          ans: "$0$",
          sol: [
            r`-\sqrt{x-2025}\le\sqrt{x-2025}\,\sin\tfrac1{x-2025}\le\sqrt{x-2025}`,
            b(
              r`Both bounds $\to0$: Sandwich Theorem.`,
              r`Обе границы $\to0$: теорема о двух милиционерах.`,
            ),
          ],
        },
        {
          label: "(ii)",
          q: r`$\displaystyle\lim_{x\to0}\frac{2x-\sin2x}{\tan3x-3x}$`,
          ans: r`$\tfrac4{27}$`,
          sol: [
            r`\overset{0/0}{=}\lim\frac{2-2\cos2x}{3\sec^23x-3}=\lim\frac{2(1-\cos2x)\cos^23x}{3\sin^23x}`,
            r`=\lim\frac{2\cdot\frac{(2x)^2}{2}}{3(3x)^2}=\frac{4}{27}`,
          ],
        },
        {
          label: "(iii)",
          q: r`$\displaystyle\lim_{x\to0}\left(\frac1x-\frac1{\ln(1+x)}\right)$`,
          ans: r`$-\tfrac12$`,
          sol: [
            r`=\lim\frac{\ln(1+x)-x}{x\ln(1+x)}\overset{\text{L'H}}{=}\lim\frac{-x}{(1+x)\ln(1+x)+x}`,
            r`\overset{\text{L'H}}{=}\lim\frac{-1}{\ln(1+x)+2}=-\frac12`,
          ],
        },
      ],
    },
    {
      n: 4,
      pts: 18,
      th: ["ln-exp", "ftc1", "implicit", "arc-length"],
      intro: "Compute the following derivatives / differential.",
      parts: [
        {
          label: "(i)",
          q: r`$\dfrac{d}{dx}(e^x-1)^x$`,
          ans: r`$(e^x-1)^x\Big[\ln(e^x-1)+\dfrac{xe^x}{e^x-1}\Big]$`,
          sol: [
            r`\ln y=x\ln(e^x-1)\ \Rightarrow\ \frac{y'}y=\ln(e^x-1)+\frac{xe^x}{e^x-1}`,
          ],
        },
        {
          label: "(ii)",
          q: r`$f'(x)$, where $f(x)=\displaystyle\int_{x^2}^{\cos x}\sin(t^3)\,dt$.`,
          ans: r`$-\sin x\,\sin(\cos^3x)-2x\sin(x^6)$`,
          sol: [
            r`f'(x)=\sin(\cos^3x)\cdot(\cos x)'-\sin\big((x^2)^3\big)\cdot(x^2)'`,
          ],
        },
        {
          label: "(iii)",
          q: r`Consider the curve $x^2+y^2-e^x=0$. Show that $ds=\sqrt{\dfrac{e^{2x}+4(1-x)e^x}{4(e^x-x^2)}}\,dx$.`,
          sol: [
            r`2x+2yy'-e^x=0\ \Rightarrow\ y'=\frac{e^x-2x}{2y},\qquad y^2=e^x-x^2`,
            r`ds^2=\Big(1+\frac{(e^x-2x)^2}{4y^2}\Big)dx^2=\frac{4(e^x-x^2)+e^{2x}-4xe^x+4x^2}{4(e^x-x^2)}\,dx^2=\frac{e^{2x}+4(1-x)e^x}{4(e^x-x^2)}\,dx^2`,
          ],
        },
      ],
    },
    {
      n: 5,
      pts: 16,
      th: ["extreme-values", "first-derivative-test", "concavity"],
      intro: r`Let $f(x)=x^3-6x^2+9x+2$ on the interval $[0,4]$.`,
      parts: [
        {
          label: "(i)",
          q: r`Find all critical points of $f$ in $(0,4)$.`,
          ans: r`$x=1,\ x=3$`,
          sol: [r`f'(x)=3x^2-12x+9=3(x-1)(x-3)`],
        },
        {
          label: "(ii)",
          q: "Classify each critical point as the location for local maximum or local minimum, or neither.",
          ans: r`local max at $1$, local min at $3$`,
          sol: [r`f''(x)=6x-12:\quad f''(1)=-6<0,\quad f''(3)=6>0`],
        },
        {
          label: "(iii)",
          q: r`Find the absolute maximum and minimum values of $f$ on $[0,4]$.`,
          ans: r`max $6$ (at $x=1,4$), min $2$ (at $x=0,3$)`,
          sol: [r`f(0)=2,\quad f(1)=6,\quad f(3)=2,\quad f(4)=6`],
        },
        {
          label: "(iv)",
          q: "Determine intervals of concavity and find inflection points.",
          ans: r`down on $(0,2)$, up on $(2,4)$; inflection $(2,4)$`,
          sol: [
            r`f''=6x-12<0\text{ on }(0,2),\quad >0\text{ on }(2,4);\qquad f(2)=8-24+18+2=4`,
          ],
        },
      ],
    },
    {
      n: 6,
      pts: 8,
      th: ["linearization"],
      parts: [
        {
          q: "The measurement taken of the side of a cubical container gives the value 8.1 m, with a possible error of at most 0.01 m. Use a differential to give an estimate of the possible error in the measured value for the volume of the container.",
          ans: r`$|dV|\le1.9683\approx1.97$ m³`,
          sol: [
            r`V=x^3,\quad dV=3x^2\,dx`,
            r`|dV|\le3(8.1)^2(0.01)=3\cdot65.61\cdot0.01=1.9683\text{ m}^3`,
          ],
        },
      ],
    },
    {
      n: 7,
      pts: 10,
      th: ["related-rates"],
      plot: {
        x: [-0.4, 4.2],
        y: [-0.5, 3],
        axes: false,
        w: 300,
        h: 180,
        items: [
          { k: "seg", a: [-0.3, 0], b: [4, 0], style: "faint" },
          {
            k: "poly",
            pts: [
              [0.3, 0],
              [3.3, 0],
              [3.3, 2.4],
            ],
            closed: true,
            style: "bold",
          },
          { k: "pt", at: [0.3, 0] },
          { k: "pt", at: [3.3, 2.4] },
          { k: "txt", at: [0.3, -0.38], s: "O", anchor: "middle" },
          { k: "txt", at: [3.45, 2.5], s: "R" },
          { k: "txt", at: [1.8, -0.38], s: "1800", anchor: "middle" },
          { k: "txt", at: [3.45, 1.2], s: "h", italic: true },
          { k: "txt", at: [1.65, 1.4], s: "s", anchor: "end", italic: true },
        ],
      },
      parts: [
        {
          q: r`A rocket is fired vertically upwards; O is an observer 1800 m from the launching site. The rocket’s height after $t$ seconds is $h=400t-16t^2$. How fast is the distance $s$ from the rocket to the observer changing when the rocket is still rising and is 2400 m above the ground?`,
          ans: "$64$ m/s",
          sol: [
            r`400t-16t^2=2400\ \Rightarrow\ t^2-25t+150=0\ \Rightarrow\ t=10\text{ or }15`,
            b(
              r`Still rising means $h'=400-32t>0$, so $t=10$ and $h'=80$ m/s.`,
              r`Ракета ещё поднимается: $h'=400-32t>0$, значит $t=10$ и $h'=80$ м/с.`,
            ),
            r`s^2=1800^2+h^2\ \Rightarrow\ s=\sqrt{1800^2+2400^2}=3000`,
            r`2ss'=2hh'\ \Rightarrow\ s'=\frac{2400\cdot80}{3000}=64\text{ m/s}`,
          ],
        },
      ],
    },
    {
      n: 8,
      pts: 36,
      th: [
        "substitution",
        "parts",
        "trig-sub",
        "partial-fractions",
        "trig-integrals",
        "improper",
      ],
      intro: "Compute the following integrals.",
      parts: [
        {
          label: "(i)",
          q: r`$\displaystyle\int_0^{\pi/2}\frac{\cos x}{1+\sin^2x}\,dx$`,
          ans: r`$\tfrac\pi4$`,
          sol: [r`u=\sin x:\quad\int_0^1\frac{du}{1+u^2}=\arctan1=\frac\pi4`],
        },
        {
          label: "(ii)",
          q: r`$\displaystyle\int e^{-x}\sin x\,dx$`,
          ans: r`$-\tfrac12e^{-x}(\sin x+\cos x)+C$`,
          sol: [
            r`I=-e^{-x}\sin x+\int e^{-x}\cos x\,dx=-e^{-x}\sin x-e^{-x}\cos x-I`,
            r`2I=-e^{-x}(\sin x+\cos x)`,
          ],
        },
        {
          label: "(iii)",
          q: r`$\displaystyle\int\frac{dx}{\sqrt{1+x^2}}$`,
          ans: r`$\ln\big(x+\sqrt{1+x^2}\big)+C$`,
          sol: [
            r`x=\tan\theta,\ dx=\sec^2\theta\,d\theta:\quad\int\sec\theta\,d\theta=\ln|\sec\theta+\tan\theta|+C`,
          ],
        },
        {
          label: "(iv)",
          q: r`$\displaystyle\int\frac{9x^2-3x+1}{x^3-x^2}\,dx$`,
          ans: r`$2\ln|x|+\dfrac1x+7\ln|x-1|+C$`,
          sol: [
            r`\frac{9x^2-3x+1}{x^2(x-1)}=\frac Ax+\frac B{x^2}+\frac C{x-1}`,
            r`x=1:\ C=7;\quad x=0:\ B=-1;\quad [x^2]:\ A+C=9\Rightarrow A=2`,
          ],
        },
        {
          label: "(v)",
          q: r`$\displaystyle\int\cos(2x)\sin(3x)\,dx$`,
          ans: r`$-\dfrac{\cos5x}{10}-\dfrac{\cos x}2+C$`,
          sol: [r`\sin3x\cos2x=\tfrac12\big[\sin5x+\sin x\big]`],
        },
        {
          label: "(vi)",
          q: r`$\displaystyle\int_2^\infty\frac{dx}{x\sqrt{x^2-1}}$`,
          ans: r`$\tfrac\pi6$`,
          sol: [
            r`\lim_{b\to\infty}\big[\operatorname{arcsec}x\big]_2^b=\frac\pi2-\frac\pi3=\frac\pi6`,
          ],
        },
      ],
    },
    {
      n: 9,
      pts: 8,
      th: ["volumes"],
      parts: [
        {
          q: r`Consider the region bounded by $y=x^2$ ($0\le x\le1$), $y=1$ and the $y$-axis. Find the volume of the solid generated by revolving this region about the $y$-axis.`,
          ans: r`$\tfrac\pi2$`,
          sol: [
            b(
              r`Disks perpendicular to the $y$-axis, radius $x=\sqrt y$:`,
              r`Диски перпендикулярно оси $y$, радиус $x=\sqrt y$:`,
            ),
            r`V=\pi\int_0^1(\sqrt y)^2\,dy=\frac\pi2`,
          ],
        },
      ],
    },
    {
      n: 10,
      pts: 8,
      th: ["work-fluid"],
      plot: {
        x: [-6.5, 6.5],
        y: [-0.6, 7],
        axes: false,
        w: 300,
        h: 180,
        items: [
          { k: "seg", a: [-6.2, 0], b: [6.2, 0], style: "bold" },
          { k: "hline", y: 6, style: "dash" },
          {
            k: "param",
            fx: (t) => 5 * Math.cos(t),
            fy: (t) => 5 * Math.sin(t),
            t: [0, Math.PI],
            style: "bold",
          },
          { k: "seg", a: [5.8, 0], b: [5.8, 6], arrow: true },
          { k: "txt", at: [5.95, 3], s: "6 m", size: 10 },
          { k: "txt", at: [0, 0.5], s: "r = 5", anchor: "middle", size: 10 },
        ],
      },
      parts: [
        {
          q: "Set up an integral to calculate the fluid force on one side of a semicircular plate of radius 5 m that rests vertically on its diameter at the bottom of a pool filled with water to a depth of 6 m. The weight-density of water is 9800 N/m³. Do not compute the integral.",
          ans: r`$F=9800\displaystyle\int_0^5(6-y)\cdot2\sqrt{25-y^2}\,dy$`,
          sol: [
            b(
              r`Put $y=0$ at the bottom. A horizontal strip at height $y$ has depth $6-y$ and width $2\sqrt{25-y^2}$; add up pressure × area.`,
              r`$y=0$ на дне. Полоска на высоте $y$: глубина $6-y$, ширина $2\sqrt{25-y^2}$; суммируем давление × площадь.`,
            ),
          ],
        },
      ],
    },
    {
      n: 11,
      pts: 6,
      th: ["separable"],
      parts: [
        {
          q: r`Solve the initial value problem $\dfrac{dy}{dt}=-t(y-2)^2$, $y(2)=3$.`,
          ans: r`$y=2+\dfrac2{t^2-2}$`,
          sol: [
            r`\int\frac{dy}{(y-2)^2}=-\int t\,dt\ \Rightarrow\ -\frac1{y-2}=-\frac{t^2}2+C`,
            r`t=2,\ y=3:\ -1=-2+C\Rightarrow C=1\ \Rightarrow\ \frac1{y-2}=\frac{t^2-2}2`,
          ],
        },
      ],
    },
    {
      n: 12,
      pts: 10,
      th: ["mixing"],
      intro:
        "A 100 L tank initially contains 50 L of brine containing 25 kg of salt. Brine containing 1 kg of salt per liter enters the tank at a rate of 4 L/s, and the well-mixed brine flows out of the tank at a rate of 2 L/s. Do not solve the ODE.",
      parts: [
        {
          label: "(i)",
          q: r`Derive a differential equation for the amount $S(t)$ of salt (kg) at time $t$ (s).`,
          ans: r`$\dfrac{dS}{dt}=4-\dfrac{2S}{50+2t}$`,
          sol: [
            r`V(t)=50+(4-2)t,\qquad S'=\underbrace{4\cdot1}_{\text{in}}-\underbrace{2\cdot\tfrac{S}{50+2t}}_{\text{out}}`,
          ],
        },
        {
          label: "(ii)",
          q: r`Specify the initial condition $S(0)$.`,
          ans: "$S(0)=25$ kg",
          sol: [
            b(
              "Given: 25 kg of salt at the start.",
              "Дано: вначале 25 кг соли.",
            ),
          ],
        },
        {
          label: "(iii)",
          q: r`Indicate the time $t_{\text{full}}$ when the tank is full.`,
          ans: "$t=25$ s",
          sol: [r`50+2t=100\ \Rightarrow\ t=25`],
        },
      ],
    },
    {
      n: 13,
      pts: 18,
      th: ["phase-line"],
      intro: r`A rumor is spreading on campus. Let $p(t)\in[0,1]$ be the portion of the students who have heard it by time $t$ (hours).`,
      parts: [
        {
          label: "(i)",
          q: r`Explain why $\dfrac{dp}{dt}=kp$ ($k>0$) is NOT a reasonable model.`,
          sol: [
            b(
              r`Its solutions $p=p_0e^{kt}$ grow without bound and exceed $1$ — but $p$ is a portion, so $p\le1$.`,
              r`Решения $p=p_0e^{kt}$ растут неограниченно и превышают $1$, а $p$ — доля, $p\le1$.`,
            ),
          ],
        },
        {
          label: "(ii)",
          q: r`Explain why $\dfrac{dp}{dt}=kp(1-p)$ is a reasonable one.`,
          sol: [
            b(
              r`Spreading needs a meeting between someone who has heard ($p$) and someone who hasn’t ($1-p$): the rate is proportional to $p(1-p)$ and dies out as $p\to1$.`,
              r`Слух передаётся при встрече знающего ($p$) и незнающего ($1-p$): скорость $\propto p(1-p)$ и затухает при $p\to1$.`,
            ),
          ],
        },
        {
          label: "(iii)",
          q: "Perform phase-line analysis on the model in (ii).",
          ans: r`$p=0$ unstable, $p=1$ stable`,
          sol: [
            r`g(p)=kp(1-p):\quad g>0\text{ on }(0,1),\quad g<0\text{ for }p>1\text{ or }p<0`,
            r`p''=g'(p)\,g(p)=k^2p(1-p)(1-2p)`,
          ],
        },
        {
          label: "(iv)",
          q: r`Sketch representative solution curves on the $tp$-plane.`,
          sol: [
            b(
              r`S-shaped curves rising from near $0$ to $1$, with inflection at $p=\frac12$; the constant lines $p=0$ and $p=1$.`,
              r`S-образные кривые от $0$ к $1$ с перегибом при $p=\frac12$; прямые $p=0$ и $p=1$.`,
            ),
          ],
        },
        {
          label: "(v)",
          q: r`Predict the value of $p$ for which the rumor is spreading most rapidly.`,
          ans: r`$p=\tfrac12$`,
          sol: [r`\frac{d}{dp}\big[kp(1-p)\big]=k(1-2p)=0`],
        },
        {
          label: "(vi)",
          q: "What is the percentage of students who will eventually hear the rumor?",
          ans: r`$100\%$`,
          sol: [
            b(
              r`Every start $p(0)\in(0,1)$ tends to the stable equilibrium $1$.`,
              r`Любой старт $p(0)\in(0,1)$ стремится к устойчивому равновесию $1$.`,
            ),
          ],
        },
      ],
    },
  ],
};
