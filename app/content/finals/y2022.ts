import { type L, r } from "@/lib/tex";
import type { Exam } from "../finals";

const b = (en: string, ru: string): L => ({ en, ru });

export const exam2022: Exam = {
  year: 2022,
  date: b("December 20, 2022 · 18:30–21:30", "20 декабря 2022 · 18:30–21:30"),
  total: 148,
  questions: [
    {
      n: 1,
      pts: 12,
      th: ["growth-rates", "chain-rule", "mvt-consequences"],
      intro: r`True or False (in general)? For (i)–(iv), $f,g>0$ for large $x$ and $x\to\infty$.`,
      parts: [
        {
          label: "(i)",
          q: r`If $f=o(g)$, then $f=O(g)$.`,
          ans: "True",
          sol: [
            b(r`$\frac fg\to0$ ⇒ bounded.`, r`$\frac fg\to0$ ⇒ ограничено.`),
          ],
        },
        {
          label: "(ii)",
          q: r`If $f$ and $g$ grow at the same rate, then $f=O(g)$ and $g=O(f)$.`,
          ans: "True",
          sol: [r`\frac fg\to L\in(0,\infty)`],
        },
        {
          label: "(iii)",
          q: r`The function $\log_2$ grows faster than $\log_{10}$.`,
          ans: "False",
          sol: [
            r`\frac{\log_2x}{\log_{10}x}=\frac{\ln10}{\ln2}\ \text{(a constant)}`,
          ],
        },
        {
          label: "(iv)",
          q: r`$\ln(\ln x)=O(\ln x)$.`,
          ans: "True",
          sol: [r`\frac{\ln u}{u}\to0\ \ (u=\ln x\to\infty)`],
        },
        {
          label: "(v)",
          q: r`If $f$ and $g$ are both increasing and differentiable on $(-\infty,\infty)$, then $f\circ g$ is also increasing and differentiable on $(-\infty,\infty)$.`,
          ans: "True",
          sol: [
            b(
              r`$x_1<x_2\Rightarrow g(x_1)<g(x_2)\Rightarrow f(g(x_1))<f(g(x_2))$; differentiable by the chain rule.`,
              r`$x_1<x_2\Rightarrow g(x_1)<g(x_2)\Rightarrow f(g(x_1))<f(g(x_2))$; дифференцируемость — цепное правило.`,
            ),
          ],
        },
        {
          label: "(vi)",
          q: r`The function $f(x)=x-\sin x$ is increasing on $(-\infty,\infty)$.`,
          ans: "True",
          sol: [
            b(
              r`$f'=1-\cos x\ge0$, zero only at isolated points $2k\pi$ — still strictly increasing.`,
              r`$f'=1-\cos x\ge0$, нули только в изолированных точках $2k\pi$ — всё равно строго возрастает.`,
            ),
          ],
        },
      ],
    },
    {
      n: 2,
      pts: 15,
      th: ["implicit", "inverse-trig", "ln-exp", "ftc1", "partial-fractions"],
      intro: "Short questions. No explanation is required.",
      parts: [
        {
          label: "(i)",
          q: r`The equation $x^3-3y+1=e^y$ determines $y$ as a function of $x$ implicitly. Find $dy/dx$ at $x=0$ (note $(0,0)$ satisfies the equation).`,
          ans: "$0$",
          sol: [
            r`3x^2-3y'=e^yy'\ \Rightarrow\ y'=\frac{3x^2}{3+e^y}\Big|_{(0,0)}=0`,
          ],
        },
        {
          label: "(ii)",
          q: r`Fill in the blank: $\operatorname{arccot}'(x)=$ ___.`,
          ans: r`$-\dfrac1{1+x^2}$`,
          sol: [r`\operatorname{arccot}x=\frac\pi2-\arctan x`],
        },
        {
          label: "(iii)",
          q: r`Find $dy/dx$, where $y=x^{\sqrt x}$.`,
          ans: r`$x^{\sqrt x}\,\dfrac{\ln x+2}{2\sqrt x}$`,
          sol: [
            r`\ln y=\sqrt x\ln x\ \Rightarrow\ \frac{y'}y=\frac{\ln x}{2\sqrt x}+\frac{\sqrt x}{x}=\frac{\ln x+2}{2\sqrt x}`,
          ],
        },
        {
          label: "(iv)",
          q: r`Find $f'(x)$, where $f(x)=\displaystyle\int_{\cos x}^1\sqrt{1-t^2}\,dt$.`,
          ans: r`$\sin x\,|\sin x|$`,
          sol: [r`f'(x)=-\sqrt{1-\cos^2x}\cdot(-\sin x)=|\sin x|\sin x`],
        },
        {
          label: "(v)",
          q: r`Decompose $\dfrac1{(x-1)^2(x-2)}$ into partial fractions.`,
          ans: r`$-\dfrac1{x-1}-\dfrac1{(x-1)^2}+\dfrac1{x-2}$`,
          sol: [
            r`x=2:\ C=1;\quad x=1:\ B=-1;\quad [x^2]:\ A+C=0\Rightarrow A=-1`,
          ],
        },
      ],
    },
    {
      n: 3,
      pts: 4,
      th: ["euler-slope"],
      fig: {
        src: "/fig/2022-3.png",
        alt: "Four slope fields I–IV",
        w: 538,
        h: 548,
      },
      parts: [
        {
          q: r`Match the differential equations to the slope fields (I)–(IV): (1) $y'=\sin x\sin y$ (2) $y'=2-y$ (3) $y'=x(2-y)$ (4) $y'=x+y-1$.`,
          ans: "(1) II · (2) III · (3) I · (4) IV",
          sol: [
            b(
              r`(1) flat along $y=0,\pm\pi$ **and** $x=0,\pm\pi$: II.`,
              r`(1) горизонтально вдоль $y=0,\pm\pi$ **и** $x=0,\pm\pi$: II.`,
            ),
            b(
              r`(2) slope depends only on $y$, flat at $y=2$: III (same in every column).`,
              r`(2) наклон зависит только от $y$, ноль при $y=2$: III (одинаково во всех столбцах).`,
            ),
            b(
              r`(3) flat at $y=2$ **and** along $x=0$, sign flips with $x$: I.`,
              r`(3) ноль при $y=2$ **и** вдоль $x=0$, знак меняется с $x$: I.`,
            ),
            b(
              r`(4) flat along the line $y=1-x$: IV.`,
              r`(4) ноль вдоль прямой $y=1-x$: IV.`,
            ),
          ],
        },
      ],
    },
    {
      n: 4,
      pts: 4,
      th: ["linearization", "inverse-trig"],
      parts: [
        {
          q: r`Approximate $\arctan(1.01)$ using the standard linear approximation centred at $x=1$. State your answer to three decimal places.`,
          ans: "$0.790$",
          sol: [
            r`L(x)=\frac\pi4+\frac{1}{1+1^2}(x-1)\ \Rightarrow\ \arctan1.01\approx0.7854+0.005=0.790`,
          ],
        },
      ],
    },
    {
      n: 5,
      pts: 9,
      th: ["numerical", "concavity"],
      intro: r`Consider $\displaystyle\int_0^{1.2}e^{x^2}\,dx$ approximated by the Trapezoidal Rule and Simpson’s Rule with $n=6$.`,
      parts: [
        {
          label: "(i)",
          q: r`Write down the expressions of the two approximations $T$ and $S$ as sums. No simplification required.`,
          sol: [
            r`h=0.2,\quad y_k=e^{(0.2k)^2}`,
            r`T=0.1\big(y_0+2y_1+2y_2+2y_3+2y_4+2y_5+y_6\big)`,
            r`S=\tfrac{0.2}3\big(y_0+4y_1+2y_2+4y_3+2y_4+4y_5+y_6\big)`,
          ],
        },
        {
          label: "(ii)",
          q: "Will the Trapezoidal Rule over-estimate or under-estimate the true value? Briefly explain why.",
          ans: b("over-estimate", "завышает"),
          sol: [
            r`f''(x)=(2+4x^2)e^{x^2}>0`,
            b(
              "Concave up: each chord lies above the curve.",
              "Выпукла вниз: каждая хорда лежит над кривой.",
            ),
          ],
        },
      ],
    },
    {
      n: 6,
      pts: 6,
      th: ["inverse-derivative", "mvt-consequences"],
      intro: r`Consider $f(x)=2x^3-3x^2+4$ on $D=[1,\infty)$.`,
      parts: [
        {
          label: "(i)",
          q: r`Prove that $f^{-1}$ exists by showing $f$ is injective.`,
          sol: [
            r`f'(x)=6x^2-6x=6x(x-1)>0\ \text{ for }x>1`,
            b(
              r`So $f$ is strictly increasing on $[1,\infty)$, hence one-to-one.`,
              r`Значит, $f$ строго возрастает на $[1,\infty)$ и взаимно однозначна.`,
            ),
          ],
        },
        {
          label: "(ii)",
          q: r`Find $(f^{-1})'(4)$.`,
          ans: r`$\tfrac29$`,
          sol: [
            r`f(a)=4\Rightarrow a^2(2a-3)=0\Rightarrow a=\tfrac32,\qquad f'(\tfrac32)=\tfrac{27}2-9=\tfrac92`,
          ],
        },
      ],
    },
    {
      n: 7,
      pts: 6,
      th: ["area-between"],
      parts: [
        {
          q: r`Find the area enclosed by $y=2x^2+x-9$ and $y=x-1$.`,
          ans: r`$\tfrac{64}3$`,
          sol: [
            r`2x^2+x-9=x-1\Rightarrow x=\pm2`,
            r`A=\int_{-2}^2\big[(x-1)-(2x^2+x-9)\big]dx=\int_{-2}^2(8-2x^2)\,dx=\frac{64}3`,
          ],
        },
      ],
    },
    {
      n: 8,
      pts: 16,
      th: ["lhopital", "riemann-sums", "ftc1"],
      intro: "Evaluate the following limits, or explain why they do not exist.",
      parts: [
        {
          label: "(i)",
          q: r`$\displaystyle\lim_{x\to0^+}(1+\sin4x)^{\cot x}$`,
          ans: "$e^4$",
          sol: [r`\ln L=\lim\frac{\ln(1+\sin4x)}{\tan x}=\lim\frac{4x}{x}=4`],
        },
        {
          label: "(ii)",
          q: r`$\displaystyle\lim_{n\to\infty}\Big(\frac n{n^2+1^2}+\frac n{n^2+2^2}+\dots+\frac n{n^2+n^2}\Big)$`,
          ans: r`$\tfrac\pi4$`,
          sol: [
            r`\sum_{k=1}^n\frac1n\cdot\frac1{1+(k/n)^2}\to\int_0^1\frac{dx}{1+x^2}=\frac\pi4`,
          ],
        },
        {
          label: "(iii)",
          q: r`$\displaystyle\lim_{x\to\infty}\left(\frac{a^x-1}{(a-1)x}\right)^{1/x}$, where $a\in(0,1)$.`,
          ans: "$1$",
          sol: [
            r`a^x\to0\ \Rightarrow\ \frac{a^x-1}{(a-1)x}\sim\frac1{(1-a)x}`,
            r`\ln L=\lim\frac{-\ln x-\ln(1-a)}{x}=0`,
          ],
        },
        {
          label: "(iv)",
          q: r`$\displaystyle\lim_{x\to0}\frac{x-\int_0^xe^{t^2}dt}{x^2\sin(2x)}$`,
          ans: r`$-\tfrac16$`,
          sol: [
            r`\int_0^xe^{t^2}dt=x+\frac{x^3}3+O(x^5),\qquad x^2\sin2x\sim2x^3`,
            r`\lim\frac{-x^3/3}{2x^3}=-\frac16`,
          ],
        },
      ],
    },
    {
      n: 9,
      pts: 24,
      th: [
        "substitution",
        "trig-sub",
        "parts",
        "trig-integrals",
        "inverse-trig",
        "improper",
      ],
      intro: "Find the following integrals.",
      parts: [
        {
          label: "(i)",
          q: r`$\displaystyle\int\frac{e^{1/x}}{x^2}\,dx$`,
          ans: r`$-e^{1/x}+C$`,
          sol: [r`u=\tfrac1x,\ du=-\tfrac{dx}{x^2}`],
        },
        {
          label: "(ii)",
          q: r`$\displaystyle\int_0^{1/2}\frac{x^2}{\sqrt{1-x^2}}\,dx$`,
          ans: r`$\dfrac\pi{12}-\dfrac{\sqrt3}8$`,
          sol: [
            r`x=\sin\theta:\ \int_0^{\pi/6}\sin^2\theta\,d\theta=\Big[\frac\theta2-\frac{\sin2\theta}4\Big]_0^{\pi/6}`,
          ],
        },
        {
          label: "(iii)",
          q: r`$\displaystyle\int_0^1\arccos x\,dx$`,
          ans: "$1$",
          sol: [
            r`\big[x\arccos x\big]_0^1+\int_0^1\frac{x\,dx}{\sqrt{1-x^2}}=0+\big[-\sqrt{1-x^2}\big]_0^1=1`,
          ],
        },
        {
          label: "(iv)",
          q: r`$\displaystyle\int_{-3}^1\frac{x+8}{x^2+6x+13}\,dx$`,
          ans: r`$\tfrac12\ln5+\tfrac52\arctan2$`,
          sol: [
            r`\frac{(x+3)+5}{(x+3)^2+4}:\quad\Big[\tfrac12\ln\big((x+3)^2+4\big)+\tfrac52\arctan\tfrac{x+3}2\Big]_{-3}^1`,
          ],
        },
        {
          label: "(v)",
          q: r`$\displaystyle\int_0^{\pi/4}\tan^5x\,dx$`,
          ans: r`$\tfrac12\ln2-\tfrac14$`,
          sol: [
            r`\tan^5=\tan^3\sec^2-\tan\sec^2+\tan`,
            r`\Big[\frac{\tan^4x}4-\frac{\tan^2x}2-\ln\cos x\Big]_0^{\pi/4}=\frac14-\frac12+\frac12\ln2`,
          ],
        },
        {
          label: "(vi)",
          q: r`$\displaystyle\int_0^\infty\frac{1+x^2}{1+x^4}\,dx$ (hint: consider $u=x-\frac1x$).`,
          ans: r`$\dfrac\pi{\sqrt2}$`,
          sol: [
            r`\frac{1+x^{-2}}{x^2+x^{-2}}=\frac{1+x^{-2}}{(x-x^{-1})^2+2},\qquad du=(1+x^{-2})\,dx,\ u:-\infty\to\infty`,
            r`\int_{-\infty}^\infty\frac{du}{u^2+2}=\frac\pi{\sqrt2}`,
          ],
        },
      ],
    },
    {
      n: 10,
      pts: 6,
      th: ["linear-ode"],
      parts: [
        {
          q: r`Solve $xy'=y+x^2\sin x$, $x>0$, $y(\pi)=0$.`,
          ans: r`$y=-x(1+\cos x)$`,
          sol: [
            r`y'-\frac yx=x\sin x,\quad v=\frac1x:\ \Big(\frac yx\Big)'=\sin x\ \Rightarrow\ \frac yx=-\cos x+C`,
            r`y(\pi)=0\Rightarrow0=1+C\Rightarrow C=-1`,
          ],
        },
      ],
    },
    {
      n: 11,
      pts: 6,
      th: ["optimization"],
      parts: [
        {
          q: r`A material of area $A$ makes a closed cylindrical can (top, bottom, side) of radius $r$ and height $h$. Find $r$ and $h$ that maximize the volume.`,
          ans: r`$r=\sqrt{\dfrac A{6\pi}}$, $h=2r$`,
          sol: [
            r`A=2\pi r^2+2\pi rh\ \Rightarrow\ V=\pi r^2h=\frac{Ar}2-\pi r^3`,
            r`V'=\frac A2-3\pi r^2=0\ \Rightarrow\ r^2=\frac A{6\pi},\qquad V''=-6\pi r<0`,
            r`h=\frac{A-2\pi r^2}{2\pi r}=\frac{6\pi r^2-2\pi r^2}{2\pi r}=2r`,
          ],
        },
      ],
    },
    {
      n: 12,
      pts: 6,
      th: ["arc-length", "ftc1"],
      parts: [
        {
          q: r`Find the length of the curve $y=\displaystyle\int_0^x\sqrt{\cos2t}\,dt$, $0\le x\le\frac\pi2$.`,
          ans: r`$\sqrt2$`,
          sol: [
            r`y'=\sqrt{\cos2x},\quad 1+y'^2=1+\cos2x=2\cos^2x`,
            r`L=\int_0^{\pi/2}\sqrt2\cos x\,dx=\sqrt2`,
          ],
        },
      ],
    },
    {
      n: 13,
      pts: 15,
      th: ["volumes", "improper", "related-rates"],
      intro: r`The curve $y=\arcsin(x/a)$, $0\le x\le a$, is revolved around the $y$-axis to form an open bowl. From $t=0$ water enters at the rate $r(t)=Ae^{-t/k}$ ($A,a,k>0$).`,
      parts: [
        {
          label: "(i)",
          q: "Find the volume of the bowl.",
          ans: r`$\dfrac{\pi^2a^2}4$`,
          sol: [
            r`x=a\sin y,\ 0\le y\le\tfrac\pi2:\quad V=\pi\int_0^{\pi/2}a^2\sin^2y\,dy=\frac{\pi^2a^2}4`,
          ],
        },
        {
          label: "(ii)",
          q: r`For given $A,k$, find $a$ so that the bowl becomes full (not overflowing) as $t\to\infty$.`,
          ans: r`$a=\dfrac{2\sqrt{Ak}}\pi$`,
          sol: [r`\int_0^\infty Ae^{-t/k}\,dt=Ak=\frac{\pi^2a^2}4`],
        },
        {
          label: "(iii)",
          q: r`Find the time $t_0$ when the water level is at $y=\pi/4$.`,
          ans: r`$t_0=k\ln\dfrac{2\pi}{\pi+2}$`,
          sol: [
            r`V(\tfrac\pi4)=\pi a^2\Big[\frac y2-\frac{\sin2y}4\Big]_0^{\pi/4}=\pi a^2\Big(\frac\pi8-\frac14\Big)=Ak\Big(\frac12-\frac1\pi\Big)`,
            r`Ak\big(1-e^{-t_0/k}\big)=Ak\Big(\frac12-\frac1\pi\Big)\ \Rightarrow\ e^{-t_0/k}=\frac12+\frac1\pi`,
          ],
        },
      ],
    },
    {
      n: 14,
      pts: 7,
      th: ["work-fluid"],
      intro: r`A plate is the region enclosed by $y=\ln(bx)$ ($b>0$), the line $x=a$ ($a>0$) and the $x$-axis, with $ab=e$. It is immersed in water (weight-density $w$) with the surface at $y=H$.`,
      parts: [
        {
          label: "(i)",
          q: r`Find the smallest $H=L$ so that the plate is totally immersed.`,
          ans: "$L=1$",
          sol: [r`\text{top of plate: }y=\ln(ab)=\ln e=1`],
        },
        {
          label: "(ii)",
          q: r`Compute the force on one side of the plate when the water depth is $L$.`,
          ans: r`$F=\dfrac{w(4-e)}{2b}$`,
          sol: [
            r`\text{strip at height }y\in[0,1]:\ \text{depth }1-y,\ \text{width }a-\frac{e^y}b=\frac{e-e^y}b`,
            r`F=\frac wb\int_0^1(1-y)(e-e^y)\,dy=\frac wb\Big[\frac e2-(e-2)\Big]=\frac{w(4-e)}{2b}`,
          ],
        },
      ],
    },
    {
      n: 15,
      pts: 12,
      th: ["improper"],
      intro: "Determine whether each improper integral converges or diverges.",
      parts: [
        {
          label: "(i)",
          q: r`$\displaystyle\int_2^\infty\frac{e^{-x}}x\,dx$`,
          ans: b("converges", "сходится"),
          sol: [
            r`0<\frac{e^{-x}}x\le\frac{e^{-x}}2,\qquad\int_2^\infty e^{-x}dx<\infty`,
          ],
        },
        {
          label: "(ii)",
          q: r`$\displaystyle\int_1^2\frac{x}{x^3-1}\,dx$`,
          ans: b("diverges", "расходится"),
          sol: [
            r`x^3-1=(x-1)(x^2+x+1)\ \Rightarrow\ \frac x{x^3-1}\sim\frac1{3(x-1)}\ \text{ as }x\to1^+`,
          ],
        },
        {
          label: "(iii)",
          q: r`$\displaystyle\int_0^{\pi/2}\tan^2\theta\,d\theta$`,
          ans: b("diverges", "расходится"),
          sol: [
            r`\int_0^b(\sec^2\theta-1)\,d\theta=\tan b-b\to\infty\ \ (b\to\tfrac\pi2^-)`,
          ],
        },
      ],
    },
  ],
};
