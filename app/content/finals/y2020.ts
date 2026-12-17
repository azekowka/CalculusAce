import { type L, r } from "@/lib/tex";
import type { Exam } from "../finals";

const b = (en: string, ru: string): L => ({ en, ru });

export const exam2020: Exam = {
  year: 2020,
  date: b("December 20, 2020 · 8:30–11:30", "20 декабря 2020 · 8:30–11:30"),
  total: 267,
  questions: [
    {
      n: 1,
      pts: 30,
      th: [
        "limit-laws",
        "newton",
        "riemann-sums",
        "definite-integral",
        "improper",
        "numerical",
        "growth-rates",
        "arc-length",
        "related-rates",
      ],
      intro:
        "Short questions (3 points each) — no work needed, no partial credit.",
      parts: [
        {
          label: "(i)",
          q: r`If $f(x)>1$ for all $x$ and $\lim_{x\to0}f(x)$ exists, then $\lim_{x\to0}f(x)>1$. (True / False)`,
          ans: "False",
          sol: [
            b(
              r`Limits keep only **non-strict** inequalities. $f(x)=1+x^2$ for $x\ne0$, $f(0)=2$: $f>1$ everywhere, but the limit is $1$.`,
              r`Пределы сохраняют лишь **нестрогие** неравенства. $f(x)=1+x^2$ при $x\ne0$, $f(0)=2$: $f>1$ всюду, а предел равен $1$.`,
            ),
          ],
        },
        {
          label: "(ii)",
          q: r`To approximate the positive root of $x^4+x^2-1=0$ by Newton’s method with $x_0\in(0.25,0.5)$: then $x_0<$ the root and $x_1>x_2>\dots>$ the root. (True / False)`,
          ans: "True",
          sol: [
            r`\text{root}=\sqrt{\tfrac{\sqrt5-1}2}\approx0.786,\qquad f''=12x^2+2>0`,
            b(
              r`$f$ is increasing and concave up: a tangent lies **below** the curve, so its zero overshoots to the right of the root, and from there the iterates decrease to it.`,
              r`$f$ возрастает и выпукла вниз: касательная лежит **под** кривой, её ноль перескакивает правее корня, а дальше итерации убывают к корню.`,
            ),
          ],
        },
        {
          label: "(iii)",
          q: r`$f$ is continuous on $[0,1]$; $g=f$ on $[0,1]$ except at $x=0,\frac1n$ ($n=1,\dots,100$). Which is correct? (a) $g$ discontinuous there; not integrable (b) $g$ discontinuous there; integrable but the integrals of $f$ and $g$ may differ (c) $\int_0^1f=\int_0^1g$ (d) there exists $H$ with $H'=g$ on $[0,1]$`,
          ans: "(c)",
          sol: [
            b(
              r`Changing finitely many values changes no Riemann sum in the limit, so the integrals agree. (d) fails: derivatives have the intermediate-value property, while $g$ has removable jumps.`,
              r`Изменение конечного числа значений не меняет предел сумм Римана — интегралы равны. (d) неверно: производная обладает свойством промежуточного значения, а у $g$ есть устранимые разрывы.`,
            ),
          ],
        },
        {
          label: "(iv)",
          q: r`$f$ is differentiable on $[1,3]$ with $f(1)=1$, $f(3)=5$ (see figure). What is the average value of $f'(x)$ on $[1,3]$?`,
          figs: [
            {
              src: "/fig/2020-1iv.png",
              alt: "Graph of f on [1,3] from 1 to 5",
              w: 339,
              h: 343,
            },
          ],
          ans: "$2$",
          sol: [
            r`\frac1{3-1}\int_1^3f'(x)\,dx=\frac{f(3)-f(1)}2=\frac{5-1}2=2`,
          ],
        },
        {
          label: "(v)",
          q: r`$\displaystyle\int_{-\infty}^\infty\sin x\,dx$ is convergent and equals $0$ because the integrand is odd. (True / False)`,
          ans: "False",
          sol: [
            r`\int_0^b\sin x\,dx=1-\cos b\ \text{ has no limit as }b\to\infty`,
          ],
        },
        {
          label: "(vi)",
          q: r`$f$ is infinitely differentiable on $[0,1]$. Which is **incorrect**? (a) If $f$ is a polynomial of order $<4$, Simpson’s rule is exact. (b) If $f$ is concave down, the midpoint rule over-estimates and the trapezoidal rule under-estimates. (c) In general the midpoint rule and the left sum are equally good. (d) In general Simpson’s rule is better than the midpoint rule. (e) The trapezoidal rule is the average of the left and right sums.`,
          ans: "(c)",
          sol: [
            b(
              r`Left sums have error $O(h)$, the midpoint rule $O(h^2)$ — not equally good.`,
              r`Ошибка левых сумм $O(h)$, середин — $O(h^2)$: не одинаково хороши.`,
            ),
          ],
        },
        {
          label: "(vii)",
          q: r`$1-\cos(1/x)=O(x^{-2})$ as $x\to\infty$. (True / False)`,
          ans: "True",
          sol: [
            r`1-\cos u\sim\frac{u^2}2,\ u=\frac1x\ \Rightarrow\ \frac{1-\cos(1/x)}{x^{-2}}\to\frac12`,
          ],
        },
        {
          label: "(viii)",
          q: r`$p(x)$ is a polynomial of order $>0$, $a>1$. Then as $x\to\infty$, $p(x)=o(a^x)$ and $\ln x=o(p(x))$. (True / False)`,
          ans: "True",
          sol: [
            b(
              r`Growth ladder: $\ln x\ll x^n\ll a^x$ (L’Hôpital).`,
              r`Лестница роста: $\ln x\ll x^n\ll a^x$ (Лопиталь).`,
            ),
          ],
        },
        {
          label: "(ix)",
          q: r`The arc length of the graph of $y=\frac23x^{3/2}$, $x\in[0,1]$, is ___.`,
          ans: r`$\dfrac{4\sqrt2-2}3$`,
          sol: [
            r`y'=\sqrt x,\qquad L=\int_0^1\sqrt{1+x}\,dx=\frac23\big(2^{3/2}-1\big)`,
          ],
        },
        {
          label: "(x)",
          q: r`A particle moves on the unit circle $x^2+y^2=1$. When it is at $\big(1/\sqrt3,\sqrt{2/3}\big)$ its horizontal velocity is $10$ m/s. Its vertical velocity then is ___.`,
          ans: r`$-5\sqrt2$ m/s`,
          sol: [
            r`xx'+yy'=0\ \Rightarrow\ y'=-\frac{x}{y}x'=-\frac{1/\sqrt3}{\sqrt2/\sqrt3}\cdot10=-\frac{10}{\sqrt2}`,
          ],
        },
      ],
    },
    {
      n: 2,
      pts: 4,
      th: ["euler-slope"],
      parts: [
        {
          q: r`Match: (i) $y'=x+y$, (ii) $y'=y+1$, (iii) $y'=-\frac xy$, (iv) $y'=y^2-x^2$ with the slope fields (a)–(d).`,
          figs: [
            {
              src: "/fig/2020-2-ab.png",
              alt: "Slope fields (a) and (b)",
              w: 594,
              h: 316,
            },
            {
              src: "/fig/2020-2-cd.png",
              alt: "Slope fields (c) and (d)",
              w: 567,
              h: 302,
            },
          ],
          ans: "(i) d · (ii) c · (iii) a · (iv) b",
          sol: [
            b(
              r`(iii) $-x/y$ is perpendicular to the radius: circles → (a).`,
              r`(iii) $-x/y$ перпендикулярно радиусу: окружности → (a).`,
            ),
            b(
              r`(ii) depends on $y$ only, flat at $y=-1$ → (c).`,
              r`(ii) зависит только от $y$, ноль при $y=-1$ → (c).`,
            ),
            b(
              r`(i) flat along the line $y=-x$ → (d). (iv) flat along both lines $y=\pm x$ → (b).`,
              r`(i) ноль вдоль прямой $y=-x$ → (d). (iv) ноль вдоль обеих прямых $y=\pm x$ → (b).`,
            ),
          ],
        },
      ],
    },
    {
      n: 3,
      pts: 24,
      th: ["sin-x-over-x", "lhopital", "riemann-sums"],
      intro: r`Find each limit or explain why it does not exist (the limit may be $\pm\infty$).`,
      parts: [
        {
          label: "(a)",
          q: r`$\displaystyle\lim_{z\to0}\frac{\sin(z^2)}z$`,
          ans: "$0$",
          sol: [r`\frac{\sin(z^2)}{z^2}\cdot z\to1\cdot0=0`],
        },
        {
          label: "(b)",
          q: r`$\displaystyle\lim_{t\to\infty}\left(\frac{t+a}{t-a}\right)^t$`,
          ans: r`$e^{2a}$`,
          sol: [
            r`\ln L=\lim t\ln\Big(1+\frac{2a}{t-a}\Big)=\lim\frac{2at}{t-a}=2a`,
          ],
        },
        {
          label: "(c)",
          q: r`$\displaystyle\lim_{x\to0}\frac{\tan x-\sin x}{1-\cos^2(4x)}$`,
          ans: "$0$",
          sol: [
            r`\tan x-\sin x=\tan x(1-\cos x)\sim\frac{x^3}2,\qquad 1-\cos^24x=\sin^24x\sim16x^2`,
            r`\lim\frac{x^3/2}{16x^2}=0`,
          ],
        },
        {
          label: "(d)",
          q: r`$\displaystyle\lim_{n\to\infty}\frac1n\sum_{i=1}^n\Big(1+\frac in\Big)^{2020}$`,
          ans: r`$\dfrac{2^{2021}-1}{2021}$`,
          sol: [r`\to\int_1^2x^{2020}\,dx=\frac{2^{2021}-1}{2021}`],
        },
      ],
    },
    {
      n: 4,
      pts: 18,
      th: ["ln-exp", "ftc1", "inverse-derivative"],
      intro: "Find the derivatives.",
      parts: [
        {
          label: "(a)",
          q: r`$\dfrac{d}{dx}(\sin x)^x$`,
          ans: r`$(\sin x)^x\big(\ln\sin x+x\cot x\big)$`,
          sol: [
            r`\ln y=x\ln\sin x\ \Rightarrow\ \frac{y'}y=\ln\sin x+x\frac{\cos x}{\sin x}`,
          ],
        },
        {
          label: "(b)",
          q: r`$\dfrac{dy}{dx}$, where $y=\log_5\!\Big(\dfrac{\sin x\cos x}{2x}\Big)$.`,
          ans: r`$\dfrac1{\ln5}\Big(\cot x-\tan x-\dfrac1x\Big)$`,
          sol: [r`y=\frac{\ln\sin x+\ln\cos x-\ln2x}{\ln5}`],
        },
        {
          label: "(c)",
          q: r`$x$ and $y$ are related by $y=\displaystyle\int_1^x\frac{dt}{\sqrt{10+3t^2}}$. Find $\dfrac{d^2x}{dy^2}$.`,
          ans: "$3x$",
          sol: [
            r`\frac{dx}{dy}=\sqrt{10+3x^2},\qquad\frac{d^2x}{dy^2}=\frac{3x}{\sqrt{10+3x^2}}\cdot\frac{dx}{dy}=3x`,
          ],
        },
      ],
    },
    {
      n: 5,
      pts: 16,
      th: ["derivative-def", "sandwich", "continuity"],
      intro: r`Let $f(x)=x^2\sin(1/x)$ for $x\ne0$ and $f(0)=0$.`,
      parts: [
        {
          label: "(a)",
          q: r`Is $f'$ continuous at $x=0$?`,
          ans: b("No", "Нет"),
          sol: [
            r`f'(0)=\lim_{h\to0}h\sin\tfrac1h=0\quad\text{(sandwich)}`,
            r`x\ne0:\ f'(x)=2x\sin\tfrac1x-\cos\tfrac1x`,
            b(
              r`$\cos\frac1x$ oscillates, so $\lim_{x\to0}f'(x)$ does not exist — $f'$ exists everywhere but is discontinuous at $0$.`,
              r`$\cos\frac1x$ колеблется, предела $f'(x)$ при $x\to0$ нет: $f'$ существует всюду, но разрывна в $0$.`,
            ),
          ],
        },
        {
          label: "(b)",
          q: r`How about the derivative of $g(x)=xf(x)$?`,
          ans: b("Yes, continuous", "Да, непрерывна"),
          sol: [
            r`g'(0)=\lim h^2\sin\tfrac1h=0,\qquad g'(x)=3x^2\sin\tfrac1x-x\cos\tfrac1x\to0`,
          ],
        },
      ],
    },
    {
      n: 6,
      pts: 8,
      th: ["mvt-consequences"],
      parts: [
        {
          q: r`Prove that $e^x-x-1\ge0$ for all real $x$.`,
          sol: [
            r`g(x)=e^x-x-1,\quad g(0)=0,\quad g'(x)=e^x-1`,
            b(
              r`$g'<0$ on $(-\infty,0)$ and $g'>0$ on $(0,\infty)$: $g$ decreases to $g(0)=0$, then increases. So $g(0)=0$ is the absolute minimum.`,
              r`$g'<0$ на $(-\infty,0)$ и $g'>0$ на $(0,\infty)$: $g$ убывает до $g(0)=0$, затем возрастает. Значит, $0$ — наименьшее значение.`,
            ),
          ],
        },
      ],
    },
    {
      n: 7,
      pts: 12,
      th: ["linearization", "concavity"],
      intro: r`A differentiable $f$ satisfies $f(2)=-4$ and $f'(x)=\sqrt{x^2+5}$.`,
      parts: [
        {
          label: "(a)",
          q: r`Use a linear approximation to estimate $f(1.95)$ and $f(2.05)$.`,
          ans: r`$-4.15$ and $-3.85$`,
          sol: [r`L(x)=-4+3(x-2):\quad L(1.95)=-4.15,\quad L(2.05)=-3.85`],
        },
        {
          label: "(b)",
          q: "Are your estimates too large or too small? Explain.",
          ans: b("too small", "занижены"),
          sol: [
            r`f''(x)=\frac x{\sqrt{x^2+5}}>0\ \text{ near }2`,
            b(
              "Concave up: the tangent line lies below the graph.",
              "Выпукла вниз: касательная лежит под графиком.",
            ),
          ],
        },
      ],
    },
    {
      n: 8,
      pts: 16,
      th: ["first-derivative-test", "concavity", "asymptotes"],
      intro: r`Consider $f(x)=xe^{-x}$ on $(-\infty,\infty)$.`,
      parts: [
        {
          label: "(a)",
          q: "Intervals of increase / decrease.",
          ans: r`up on $(-\infty,1)$, down on $(1,\infty)$`,
          sol: [r`f'(x)=(1-x)e^{-x}`],
        },
        {
          label: "(b)",
          q: "Intervals of concavity.",
          ans: r`down on $(-\infty,2)$, up on $(2,\infty)$`,
          sol: [r`f''(x)=(x-2)e^{-x}`],
        },
        {
          label: "(c)",
          q: "Find all asymptotes (horizontal, vertical, oblique).",
          ans: r`$y=0$ as $x\to\infty$ only`,
          sol: [
            r`\lim_{x\to\infty}\frac x{e^x}=0;\qquad x\to-\infty:\ f\to-\infty,\ \frac{f(x)}x=e^{-x}\to\infty`,
            b(
              "No vertical asymptote (continuous), no oblique one.",
              "Вертикальных нет (непрерывна), наклонных нет.",
            ),
          ],
        },
        {
          label: "(d)",
          q: "Sketch the graph; label extreme points, inflection points and asymptotes.",
          sol: [
            r`\text{max }\big(1,\tfrac1e\big),\qquad\text{inflection }\big(2,\tfrac2{e^2}\big),\qquad f(0)=0`,
          ],
        },
      ],
    },
    {
      n: 9,
      pts: 12,
      th: ["ftc1"],
      parts: [
        {
          q: "State and prove Part I of the Fundamental Theorem of Calculus.",
          sol: [
            b(
              r`**Statement.** If $f$ is continuous on $[a,b]$, then $F(x)=\int_a^xf(t)\,dt$ is continuous on $[a,b]$, differentiable on $(a,b)$ and $F'(x)=f(x)$.`,
              r`**Формулировка.** Если $f$ непрерывна на $[a,b]$, то $F(x)=\int_a^xf(t)\,dt$ непрерывна на $[a,b]$, дифференцируема на $(a,b)$ и $F'(x)=f(x)$.`,
            ),
            r`\frac{F(x+h)-F(x)}h=\frac1h\int_x^{x+h}f(t)\,dt=f(c_h),\quad c_h\text{ between }x\text{ and }x+h`,
            b(
              r`(Mean Value Theorem for integrals.) As $h\to0$, $c_h\to x$, and by continuity $f(c_h)\to f(x)$. $\blacksquare$`,
              r`(Теорема о среднем для интегралов.) При $h\to0$ $c_h\to x$, и по непрерывности $f(c_h)\to f(x)$. $\blacksquare$`,
            ),
          ],
        },
      ],
    },
    {
      n: 10,
      pts: 42,
      th: [
        "antiderivatives",
        "definite-integral",
        "trig-integrals",
        "substitution",
        "parts",
        "trig-sub",
        "partial-fractions",
      ],
      intro: "Compute the following integrals.",
      parts: [
        {
          label: "(i)",
          q: r`$\displaystyle\int\Big(\frac{1+x}{x^2}+2\cos x-3e^x\Big)dx$`,
          ans: r`$-\dfrac1x+\ln|x|+2\sin x-3e^x+C$`,
          sol: [r`\frac{1+x}{x^2}=x^{-2}+x^{-1}`],
        },
        {
          label: "(ii)",
          q: r`$\displaystyle\int_{-\pi/4}^{\pi/2}|\sin x|\,dx$`,
          ans: r`$2-\dfrac{\sqrt2}2$`,
          sol: [
            r`\int_{-\pi/4}^0(-\sin x)\,dx+\int_0^{\pi/2}\sin x\,dx=\Big(1-\frac{\sqrt2}2\Big)+1`,
          ],
        },
        {
          label: "(iii)",
          q: r`$\displaystyle\int_0^\pi\cos(nx)\cos(mx)\,dx$, where $m\ne n$ are positive integers.`,
          ans: "$0$",
          sol: [
            r`=\frac12\int_0^\pi\big[\cos(n-m)x+\cos(n+m)x\big]dx=\frac12\Big[\frac{\sin(n-m)x}{n-m}+\frac{\sin(n+m)x}{n+m}\Big]_0^\pi=0`,
          ],
        },
        {
          label: "(iv)",
          q: r`$\displaystyle\int e^{\sqrt x}\,dx$`,
          ans: r`$2(\sqrt x-1)e^{\sqrt x}+C$`,
          sol: [r`u=\sqrt x,\ dx=2u\,du:\quad2\int ue^u\,du=2(u-1)e^u+C`],
        },
        {
          label: "(v)",
          q: r`$\displaystyle\int\frac{dx}{(x^2+1)^{3/2}}$`,
          ans: r`$\dfrac x{\sqrt{x^2+1}}+C$`,
          sol: [
            r`x=\tan\theta:\quad\int\frac{\sec^2\theta}{\sec^3\theta}\,d\theta=\sin\theta+C`,
          ],
        },
        {
          label: "(vi)",
          q: r`$\displaystyle\int\sec^3x\,dx$`,
          ans: r`$\tfrac12\big(\sec x\tan x+\ln|\sec x+\tan x|\big)+C$`,
          sol: [
            r`I=\sec x\tan x-\int\sec x\tan^2x\,dx=\sec x\tan x-I+\int\sec x\,dx`,
          ],
        },
        {
          label: "(vii)",
          q: r`$\displaystyle\int\frac{dx}{x^3-1}$`,
          ans: r`$\tfrac13\ln|x-1|-\tfrac16\ln(x^2+x+1)-\tfrac1{\sqrt3}\arctan\dfrac{2x+1}{\sqrt3}+C$`,
          sol: [
            r`\frac1{(x-1)(x^2+x+1)}=\frac{1/3}{x-1}-\frac13\cdot\frac{x+2}{x^2+x+1}`,
            r`\int\frac{x+2}{x^2+x+1}dx=\frac12\ln(x^2+x+1)+\frac32\int\frac{dx}{(x+\frac12)^2+\frac34}=\frac12\ln(x^2+x+1)+\sqrt3\arctan\frac{2x+1}{\sqrt3}`,
          ],
        },
      ],
    },
    {
      n: 11,
      pts: 8,
      th: ["volumes"],
      fig: {
        src: "/fig/2020-11.png",
        alt: "Region R under y = f(x) between x = a and x = b",
        w: 447,
        h: 355,
      },
      parts: [
        {
          q: r`$R$ is bounded by $y=f(x)>0$, $x=a>0$, $x=b>a$, $y=0$. Revolving $R$ about the $x$-axis gives volume $10\pi$; about the line $y=-2$ gives $20\pi$. Find the area of $R$.`,
          ans: r`$\tfrac52$`,
          sol: [
            r`\pi\int_a^bf^2\,dx=10\pi\ \Rightarrow\ \int f^2=10`,
            r`\pi\int_a^b\big[(f+2)^2-2^2\big]dx=\pi\int(f^2+4f)=20\pi\ \Rightarrow\ 10+4\int f=20`,
          ],
        },
      ],
    },
    {
      n: 12,
      pts: 8,
      th: ["surface-area"],
      parts: [
        {
          q: r`Use calculus to prove that the surface area of a ball of radius $r$ is $4\pi r^2$.`,
          sol: [
            r`y=\sqrt{r^2-x^2},\ y'=-\frac xy,\quad y\sqrt{1+y'^2}=\sqrt{y^2+x^2}=r`,
            r`S=\int_{-r}^r2\pi y\sqrt{1+y'^2}\,dx=\int_{-r}^r2\pi r\,dx=4\pi r^2`,
          ],
        },
      ],
    },
    {
      n: 13,
      pts: 12,
      th: ["work-fluid"],
      fig: {
        src: "/fig/2020-13.png",
        alt: "Rectangular tank 10 m × 12 m × 20 m deep, top at ground level",
        w: 380,
        h: 324,
      },
      intro:
        "The rectangular tank (10 m × 12 m, 20 m deep), with its top at ground level, catches runoff water. Water weighs 9800 N/m³. Do not compute the integrals.",
      parts: [
        {
          label: "(a)",
          q: "Set up an integral for the work needed to empty the full tank by pumping the water back to ground level.",
          ans: r`$W=\displaystyle\int_0^{20}9800\cdot120\,y\,dy$`,
          sol: [
            b(
              r`A slab at depth $y$ has volume $10\cdot12\,dy$ and is lifted $y$ metres.`,
              r`Слой на глубине $y$ объёмом $10\cdot12\,dy$ поднимаем на $y$ м.`,
            ),
          ],
        },
        {
          label: "(b)",
          q: "Set up an integral for the fluid force on the side facing you (height 20 m, width 12 m).",
          ans: r`$F=\displaystyle\int_0^{20}9800\cdot y\cdot12\,dy$`,
          sol: [
            b(
              r`A horizontal strip at depth $y$: pressure $9800y$, area $12\,dy$.`,
              r`Горизонтальная полоска на глубине $y$: давление $9800y$, площадь $12\,dy$.`,
            ),
          ],
        },
      ],
    },
    {
      n: 14,
      pts: 12,
      th: ["improper"],
      intro: "Determine convergence; if convergent, find the value.",
      parts: [
        {
          label: "(i)",
          q: r`$\displaystyle\int_0^{\pi/2}\frac{1+e^x}{\cos x}\,dx$`,
          ans: b("diverges", "расходится"),
          sol: [
            r`\cos x=\sin\big(\tfrac\pi2-x\big)\sim\tfrac\pi2-x,\qquad\frac{1+e^x}{\cos x}\ge\frac{1}{\cos x}\ge\frac{1}{\frac\pi2-x}`,
            b(
              r`$\int\frac{dx}{\frac\pi2-x}$ diverges at $\frac\pi2$ ($p=1$).`,
              r`$\int\frac{dx}{\frac\pi2-x}$ расходится в $\frac\pi2$ ($p=1$).`,
            ),
          ],
        },
        {
          label: "(ii)",
          q: r`$\displaystyle\int_1^\infty\frac{e^{-\sqrt x}}{\sqrt x}\,dx$`,
          ans: r`$\tfrac2e$`,
          sol: [
            r`u=\sqrt x,\ du=\frac{dx}{2\sqrt x}:\quad2\int_1^\infty e^{-u}\,du=\frac2e`,
          ],
        },
      ],
    },
    {
      n: 15,
      pts: 8,
      th: ["numerical", "ftc2"],
      parts: [
        {
          q: r`An object moves with positive velocity $v(t)$: $v(0)=1$, $v(1)=2$, $v(2)=2$, $v(3)=1$, $v(4)=3$. Use the trapezoidal rule to estimate the distance travelled from $t=0$ to $t=4$.`,
          ans: "$7$",
          sol: [r`T=\frac12\big(1+2\cdot2+2\cdot2+2\cdot1+3\big)=\frac{14}2=7`],
        },
      ],
    },
    {
      n: 16,
      pts: 12,
      th: ["separable", "linear-ode"],
      intro: "Solve the differential equations.",
      parts: [
        {
          label: "(a)",
          q: r`$\dfrac{dy}{dx}=4x^3e^{-y}$`,
          ans: r`$y=\ln(x^4+C)$`,
          sol: [r`e^y\,dy=4x^3\,dx\ \Rightarrow\ e^y=x^4+C`],
        },
        {
          label: "(b)",
          q: r`$xy'+2y=x^3-1$, $y(1)=2$.`,
          ans: r`$y=\dfrac{x^3}5-\dfrac12+\dfrac{23}{10x^2}$`,
          sol: [
            r`v=x^2:\ (x^2y)'=x^4-x\ \Rightarrow\ x^2y=\frac{x^5}5-\frac{x^2}2+C`,
            r`y(1)=2:\ 2=\frac15-\frac12+C\Rightarrow C=\frac{23}{10}`,
          ],
        },
      ],
    },
    {
      n: 17,
      pts: 10,
      th: ["mixing"],
      parts: [
        {
          q: r`A tank initially contains 50 L of saltwater at 0.1 kg/L. From $t=0$, saltwater at 0.2 kg/L is pumped in at 5 L/min; well-mixed water flows out at the same rate. Derive the ODE for the salt $S(t)$ and give $S(0)$. Do not solve.`,
          ans: r`$S'=1-\dfrac S{10}$, $S(0)=5$`,
          sol: [r`S'=5(0.2)-5\cdot\frac S{50},\qquad S(0)=50(0.1)=5`],
        },
      ],
    },
    {
      n: 18,
      pts: 15,
      th: ["phase-line"],
      intro: r`Compare the logistic model $P'=P(100-P)$ with the cubic model $P'=P(P-2)(100-P)$.`,
      parts: [
        {
          label: "(a)",
          q: "Perform phase-line analysis on both models.",
          sol: [
            b(
              r`**Logistic:** $0$ unstable, $100$ stable ($P'>0$ on $(0,100)$, $<0$ above).`,
              r`**Логистическая:** $0$ неустойчиво, $100$ устойчиво ($P'>0$ на $(0,100)$, $<0$ выше).`,
            ),
            b(
              r`**Cubic:** $0$ stable, $2$ unstable, $100$ stable ($-$ on $(0,2)$, $+$ on $(2,100)$, $-$ above).`,
              r`**Кубическая:** $0$ устойчиво, $2$ неустойчиво, $100$ устойчиво ($-$ на $(0,2)$, $+$ на $(2,100)$, $-$ выше).`,
            ),
          ],
        },
        {
          label: "(b)",
          q: r`For each, find $\lim_{t\to\infty}P(t)$ if $P(0)=200$.`,
          ans: b("$100$ in both models", "$100$ в обеих моделях"),
          sol: [
            b(
              r`Above $100$ both have $P'<0$: decreasing to $100$.`,
              r`Выше $100$ в обеих $P'<0$: убывает к $100$.`,
            ),
          ],
        },
        {
          label: "(c)",
          q: "Explain the difference between the models. Why is the cubic model better?",
          sol: [
            b(
              r`The cubic model has a **threshold** $P=2$: a very small population ($P<2$) dies out (too few to find mates — the Allee effect), whereas the logistic model lets any positive population recover to $100$.`,
              r`В кубической модели есть **порог** $P=2$: слишком малая популяция ($P<2$) вымирает (эффект Олли), а логистическая позволяет любой положительной популяции восстановиться до $100$.`,
            ),
          ],
        },
      ],
    },
  ],
};
