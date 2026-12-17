import { type L, r } from "@/lib/tex";
import type { Exam } from "../finals";

const b = (en: string, ru: string): L => ({ en, ru });

export const exam2023: Exam = {
  year: 2023,
  date: b("December 18, 2023 · 13:30–16:30", "18 декабря 2023 · 13:30–16:30"),
  total: 162,
  questions: [
    {
      n: 1,
      pts: 12,
      th: ["one-sided", "growth-rates", "improper", "numerical", "phase-line"],
      intro: "True (T) or False (F)? No justification is required.",
      parts: [
        {
          label: "(i)",
          q: r`The limit $\displaystyle\lim_{x\to0}\frac{\sin x}{x^{4/3}}$ does not exist.`,
          ans: "True",
          sol: [
            r`\frac{\sin x}{x^{4/3}}=\frac{\sin x}{x}\cdot x^{-1/3}\to\pm\infty\ \text{ as }x\to0^\pm`,
            b(
              "Different one-sided behaviour ⇒ no limit.",
              "Разное поведение слева и справа ⇒ предела нет.",
            ),
          ],
        },
        {
          label: "(ii)",
          q: r`If $f,g>0$ for large $x$ and $f$ and $g$ grow at the same rate as $x\to\infty$, then $f=O(g)$ and $g=O(f)$.`,
          ans: "True",
          sol: [
            r`\frac fg\to L\in(0,\infty)\ \Rightarrow\ \frac fg\text{ and }\frac gf\text{ are bounded for large }x`,
          ],
        },
        {
          label: "(iii)",
          q: r`$\dfrac1x-\dfrac1{x^2}=o\!\left(\dfrac1x\right)$ as $x\to\infty$.`,
          ans: "False",
          sol: [r`\frac{1/x-1/x^2}{1/x}=1-\frac1x\to1\ne0`],
        },
        {
          label: "(iv)",
          q: r`$\displaystyle\int_{-\infty}^\infty x\,dx=0$.`,
          ans: "False",
          sol: [
            b(
              r`$\int_0^\infty x\,dx$ diverges, so the whole integral diverges (symmetry doesn’t help).`,
              r`$\int_0^\infty x\,dx$ расходится, значит, и весь интеграл (симметрия не спасает).`,
            ),
          ],
        },
        {
          label: "(v)",
          q: r`Using $n$ evenly spaced subintervals, Simpson’s rule with $n$ subintervals always provides a smaller error than the trapezoidal rule with $n$ subintervals.`,
          ans: "False",
          sol: [
            b(
              r`Counterexample: $\int_0^2\cos(\pi x)\,dx=0$ with $n=2$, $h=1$. Trapezoid: $\frac12(1-2+1)=0$ (exact). Simpson: $\frac13(1-4+1)=-\frac23$.`,
              r`Контрпример: $\int_0^2\cos(\pi x)\,dx=0$, $n=2$, $h=1$. Трапеции: $\frac12(1-2+1)=0$ (точно). Симпсон: $\frac13(1-4+1)=-\frac23$.`,
            ),
          ],
        },
        {
          label: "(vi)",
          q: "Every autonomous differential equation has at least one equilibrium value.",
          ans: "False",
          sol: [r`y'=1\quad\text{or}\quad y'=e^y\quad\text{never vanish}`],
        },
      ],
    },
    {
      n: 2,
      pts: 18,
      th: [
        "ftc1",
        "inverse-derivative",
        "separable",
        "implicit",
        "linearization",
        "partial-fractions",
      ],
      intro: "Short questions: no intermediate step is required.",
      parts: [
        {
          label: "(i)",
          q: r`If $y=\displaystyle\int_{\tan x}^0\frac{dt}{1+t^2}$, then $dy/dx=$ ___.`,
          ans: "$-1$",
          sol: [r`\frac{dy}{dx}=-\frac{1}{1+\tan^2x}\cdot\sec^2x=-1`],
        },
        {
          label: "(ii)",
          q: r`Let $f(x)=x^3-3x^2-1$, $x\ge2$. Then $\dfrac{df^{-1}}{dy}$ at $y=15=f(4)$ is ___.`,
          ans: r`$\tfrac1{24}$`,
          sol: [r`f'(x)=3x^2-6x,\quad f'(4)=24,\quad (f^{-1})'(15)=\frac1{24}`],
        },
        {
          label: "(iii)",
          q: r`Let $y$ satisfy $yy'=-x$ and $y(0)=-1$. Which could be its graph? A. a straight line B. a circle C. the upper half of a semicircle D. the lower half of a semicircle`,
          ans: "D",
          sol: [r`yy'+x=0\ \Rightarrow\ x^2+y^2=C=1,\qquad y(0)=-1<0`],
        },
        {
          label: "(iv)",
          q: r`The equation $2xy+y^2=x+y$ defines a curve. The slope of the tangent at $(0,0)$ is ___.`,
          ans: "$-1$",
          sol: [r`2y+2xy'+2yy'=1+y'\ \overset{(0,0)}{\Longrightarrow}\ 0=1+y'`],
        },
        {
          label: "(v)",
          q: r`The linearization of $f(x)=\sin(2x)$ centred at $x=0$ is $L(x)=$ ___.`,
          ans: "$L(x)=2x$",
          sol: [r`f(0)=0,\quad f'(0)=2\cos0=2`],
        },
        {
          label: "(vi)",
          q: r`Find the partial fraction decomposition of $\dfrac{2}{x^3-x^2+x-1}$.`,
          ans: r`$\dfrac1{x-1}-\dfrac{x+1}{x^2+1}$`,
          sol: [
            r`x^3-x^2+x-1=(x-1)(x^2+1)`,
            r`2=A(x^2+1)+(Bx+C)(x-1):\quad A=1,\ B=-1,\ C=-1`,
          ],
        },
      ],
    },
    {
      n: 3,
      pts: 15,
      th: ["lhopital", "riemann-sums"],
      intro: "Evaluate the following limits.",
      parts: [
        {
          label: "(i)",
          q: r`$\displaystyle\lim_{x\to0}\frac{\sqrt{4+x}-\sqrt[3]{8+x}}{x}$`,
          ans: r`$\tfrac16$`,
          sol: [
            b(
              r`It is the derivative of $\sqrt{4+x}-\sqrt[3]{8+x}$ at $0$:`,
              r`Это производная $\sqrt{4+x}-\sqrt[3]{8+x}$ в нуле:`,
            ),
            r`\frac{1}{2\sqrt4}-\frac1{3\sqrt[3]{64}}=\frac14-\frac1{12}=\frac16`,
          ],
        },
        {
          label: "(ii)",
          q: r`$\displaystyle\lim_{x\to\infty}\frac{e^{2x}\arctan(e^x)}{e^{2x}+x}$`,
          ans: r`$\tfrac\pi2$`,
          sol: [r`=\lim\frac{\arctan(e^x)}{1+xe^{-2x}}=\frac{\pi/2}{1+0}`],
        },
        {
          label: "(iii)",
          q: r`$\displaystyle\lim_{n\to\infty}\sum_{k=1}^n\ln\sqrt[n]{1+\frac kn}$`,
          ans: r`$2\ln2-1$`,
          sol: [
            r`\sum_{k=1}^n\frac1n\ln\Big(1+\frac kn\Big)\to\int_0^1\ln(1+x)\,dx=\big[(1+x)\ln(1+x)-x\big]_0^1=2\ln2-1`,
          ],
        },
      ],
    },
    {
      n: 4,
      pts: 35,
      th: [
        "substitution",
        "trig-sub",
        "parts",
        "trig-integrals",
        "partial-fractions",
      ],
      intro: "Evaluate the following integrals.",
      parts: [
        {
          label: "(i)",
          q: r`$\displaystyle\int(x+10)(x-10)^{1/3}\,dx$`,
          ans: r`$\tfrac37(x-10)^{7/3}+15(x-10)^{4/3}+C$`,
          sol: [r`u=x-10,\ x+10=u+20:\quad\int\big(u^{4/3}+20u^{1/3}\big)\,du`],
        },
        {
          label: "(ii)",
          q: r`$\displaystyle\int\frac{dx}{9x^2+6x+5}$`,
          ans: r`$\tfrac16\arctan\dfrac{3x+1}2+C$`,
          sol: [
            r`9x^2+6x+5=(3x+1)^2+4,\quad u=3x+1:\ \frac13\int\frac{du}{u^2+4}=\frac13\cdot\frac12\arctan\frac u2`,
          ],
        },
        {
          label: "(iii)",
          q: r`$\displaystyle\int\frac{\ln x}{x^2}\,dx$`,
          ans: r`$-\dfrac{\ln x}x-\dfrac1x+C$`,
          sol: [
            r`u=\ln x,\ dv=x^{-2}dx:\quad-\frac{\ln x}x+\int\frac{dx}{x^2}`,
          ],
        },
        {
          label: "(iv)",
          q: r`$\displaystyle\int\cos(\ln x)\,dx$`,
          ans: r`$\tfrac x2\big[\cos(\ln x)+\sin(\ln x)\big]+C$`,
          sol: [
            r`I=x\cos(\ln x)+\int\sin(\ln x)\,dx=x\cos(\ln x)+x\sin(\ln x)-I`,
          ],
        },
        {
          label: "(v)",
          q: r`$\displaystyle\int\tan^5\theta\sec^7\theta\,d\theta$`,
          ans: r`$\dfrac{\sec^{11}\theta}{11}-\dfrac{2\sec^9\theta}9+\dfrac{\sec^7\theta}7+C$`,
          sol: [
            r`u=\sec\theta,\ du=\sec\theta\tan\theta\,d\theta:\quad\int(u^2-1)^2u^6\,du=\int(u^{10}-2u^8+u^6)\,du`,
          ],
        },
        {
          label: "(vi)",
          q: r`$\displaystyle\int_2^3\frac{dx}{x^2\sqrt{x^2-1}}$`,
          ans: r`$\dfrac{2\sqrt2}3-\dfrac{\sqrt3}2$`,
          sol: [
            r`x=\sec\theta:\ \int\frac{\sec\theta\tan\theta}{\sec^2\theta\tan\theta}d\theta=\int\cos\theta\,d\theta=\sin\theta=\frac{\sqrt{x^2-1}}x`,
            r`\Big[\frac{\sqrt{x^2-1}}x\Big]_2^3=\frac{\sqrt8}3-\frac{\sqrt3}2`,
          ],
        },
        {
          label: "(vii)",
          q: r`$\displaystyle\int_0^1\frac{x^4(1-x)^4}{1+x^2}\,dx$`,
          ans: r`$\dfrac{22}7-\pi$`,
          sol: [
            r`\frac{x^4(1-x)^4}{1+x^2}=x^6-4x^5+5x^4-4x^2+4-\frac4{1+x^2}`,
            r`\int_0^1=\frac17-\frac23+1-\frac43+4-\pi=\frac{22}7-\pi`,
          ],
        },
      ],
    },
    {
      n: 5,
      pts: 6,
      th: ["arc-length"],
      parts: [
        {
          q: r`Find the length of the curve $x=(y/4)^2-2\ln(y/4)$, $4\le y\le12$.`,
          ans: r`$8+2\ln3$`,
          sol: [
            r`\frac{dx}{dy}=\frac y8-\frac2y,\qquad 1+\Big(\frac y8-\frac2y\Big)^2=\Big(\frac y8+\frac2y\Big)^2`,
            r`L=\int_4^{12}\Big(\frac y8+\frac2y\Big)dy=\Big[\frac{y^2}{16}+2\ln y\Big]_4^{12}=8+2\ln3`,
          ],
        },
      ],
    },
    {
      n: 6,
      pts: 6,
      th: ["volumes", "inverse-trig"],
      parts: [
        {
          q: r`Find the volume of the solid generated by revolving $y=\dfrac1{\sqrt{1+x^2}}$, $-\frac{\sqrt3}3\le x\le\sqrt3$, about the $x$-axis.`,
          ans: r`$\dfrac{\pi^2}2$`,
          sol: [
            r`V=\pi\int_{-\sqrt3/3}^{\sqrt3}\frac{dx}{1+x^2}=\pi\Big[\frac\pi3-\Big(-\frac\pi6\Big)\Big]=\frac{\pi^2}2`,
          ],
        },
      ],
    },
    {
      n: 7,
      pts: 6,
      th: ["ftc1", "inverse-derivative", "chain-rule"],
      parts: [
        {
          q: r`Suppose $y=\displaystyle\int_0^x\frac{dt}{\sqrt{1+t^2}}$. Show that $\dfrac{d^2x}{dy^2}=Kx$ for some real $K$, and find $K$.`,
          ans: "$K=1$",
          sol: [
            r`\frac{dy}{dx}=\frac1{\sqrt{1+x^2}}\ \Rightarrow\ \frac{dx}{dy}=\sqrt{1+x^2}`,
            r`\frac{d^2x}{dy^2}=\frac{x}{\sqrt{1+x^2}}\cdot\frac{dx}{dy}=x`,
          ],
        },
      ],
    },
    {
      n: 8,
      pts: 10,
      th: ["lhopital", "improper", "parts"],
      parts: [
        {
          q: r`Find the nonzero real constant $a$ for which $\displaystyle\lim_{x\to0}(\cos x)^{2a/x^2}=2\int_a^\infty xe^{-x}\,dx$.`,
          ans: r`$a=-\tfrac12$`,
          sol: [
            r`\lim\frac{2a\ln\cos x}{x^2}=2a\cdot\Big(-\frac12\Big)=-a\ \Rightarrow\ \text{LHS}=e^{-a}`,
            r`2\int_a^\infty xe^{-x}\,dx=2\big[-(x+1)e^{-x}\big]_a^\infty=2(a+1)e^{-a}`,
            r`e^{-a}=2(a+1)e^{-a}\ \Rightarrow\ a=-\tfrac12`,
          ],
        },
      ],
    },
    {
      n: 9,
      pts: 7,
      th: ["separable"],
      parts: [
        {
          q: r`Solve $\dfrac{dy}{dx}+xy^2-2y^2=2-x$, $y(0)=1$.`,
          ans: r`$y=\tan\Big(2x-\dfrac{x^2}2+\dfrac\pi4\Big)$`,
          sol: [
            r`y'=(2-x)+(2-x)y^2=(2-x)(1+y^2)`,
            r`\arctan y=2x-\frac{x^2}2+C,\qquad C=\arctan1=\frac\pi4`,
          ],
        },
      ],
    },
    {
      n: 10,
      pts: 7,
      th: ["linear-ode"],
      parts: [
        {
          q: r`Find the general solution of $y'-\dfrac{\sin x}{1+\cos x}\,y=\dfrac{x^2}{1+\cos x}$, $1+\cos x\ne0$.`,
          ans: r`$y=\dfrac{x^3/3+C}{1+\cos x}$`,
          sol: [
            r`v=e^{\int-\frac{\sin x}{1+\cos x}dx}=e^{\ln(1+\cos x)}=1+\cos x`,
            r`\big((1+\cos x)\,y\big)'=x^2\ \Rightarrow\ (1+\cos x)\,y=\frac{x^3}3+C`,
          ],
        },
      ],
    },
    {
      n: 11,
      pts: 14,
      th: ["ftc2", "work-fluid"],
      intro: r`A particle moves along the $x$-axis with velocity $v(t)=2t-t^2$ (m/s), $t\ge0$, starting at $x=0$.`,
      parts: [
        {
          label: "(i)",
          q: r`Compute the distance traveled over $0\le t\le3$.`,
          ans: r`$\tfrac83$ m`,
          sol: [r`\int_0^2(2t-t^2)\,dt-\int_2^3(2t-t^2)\,dt=\frac43+\frac43`],
        },
        {
          label: "(ii)",
          q: r`Compute its $x$-coordinate at $t=3$.`,
          ans: "$0$",
          sol: [r`x(3)=\int_0^3(2t-t^2)\,dt=\Big[t^2-\frac{t^3}3\Big]_0^3=0`],
        },
        {
          label: "(iii)",
          q: r`A resistive force $F(t)=-a\,v(t)$ ($a>0$) acts on the particle. Compute the work done to overcome the force over $0\le t\le3$.`,
          ans: r`$\tfrac{18a}5$ J`,
          sol: [
            r`W=\int|F|\,|dx|=\int_0^3a\,v(t)^2\,dt=a\int_0^3(4t^2-4t^3+t^4)\,dt=a\Big(36-81+\frac{243}5\Big)=\frac{18a}5`,
          ],
        },
      ],
    },
    {
      n: 12,
      pts: 10,
      th: ["volumes", "related-rates"],
      intro: r`The curve $y=\arctan x$, $0\le x\le a$, is rotated around the $y$-axis to form a bowl. Water enters at the constant rate $r$ m³/s from $t=0$ (empty). Assume $\arctan a>\pi/4$.`,
      parts: [
        {
          label: "(i)",
          q: r`Find the time $T$ for the water level to reach $y=\pi/4$.`,
          ans: r`$T=\dfrac{\pi(1-\pi/4)}{r}$`,
          sol: [
            r`V(h)=\pi\int_0^h\tan^2y\,dy=\pi(\tan h-h),\qquad V(\tfrac\pi4)=\pi\Big(1-\frac\pi4\Big)=rT`,
          ],
        },
        {
          label: "(ii)",
          q: r`At $t=T$, find the rate at which the water level is rising.`,
          ans: r`$\dfrac r\pi$ m/s`,
          sol: [
            r`\frac{dV}{dt}=\pi\tan^2h\,\frac{dh}{dt}=r\ \Rightarrow\ \frac{dh}{dt}=\frac{r}{\pi\tan^2(\pi/4)}=\frac r\pi`,
          ],
        },
      ],
    },
    {
      n: 13,
      pts: 10,
      th: ["improper", "substitution"],
      intro:
        "For each improper integral, find its value or show that it diverges.",
      parts: [
        {
          label: "(i)",
          q: r`$\displaystyle\int_0^\infty\frac{3^x}{1+3^{2x}}\,dx$`,
          ans: r`$\dfrac{\pi}{4\ln3}$`,
          sol: [
            r`u=3^x,\ du=3^x\ln3\,dx:\quad\frac1{\ln3}\int_1^\infty\frac{du}{1+u^2}=\frac1{\ln3}\Big(\frac\pi2-\frac\pi4\Big)`,
          ],
        },
        {
          label: "(ii)",
          q: r`$\displaystyle\int_0^1\frac{\ln^2(x+1)\,\sqrt[3]{x^2+x\sin x}}{x^4}\,dx$`,
          ans: b("diverges", "расходится"),
          sol: [
            r`\ln^2(1+x)\sim x^2,\quad \sqrt[3]{x^2+x\sin x}\sim\sqrt[3]{2}\,x^{2/3}\ \Rightarrow\ \text{integrand}\sim\frac{\sqrt[3]2}{x^{4/3}}`,
            b(
              r`$p=\frac43\ge1$ near $0$: diverges by limit comparison.`,
              r`$p=\frac43\ge1$ около нуля: расходится по предельному признаку.`,
            ),
          ],
        },
      ],
    },
    {
      n: 14,
      pts: 6,
      th: ["substitution", "definite-integral"],
      parts: [
        {
          q: r`Supposing $\displaystyle\int_0^4e^{(x-2)^4}\,dx=K$, find $\displaystyle\int_0^4xe^{(x-2)^4}\,dx$.`,
          ans: "$2K$",
          sol: [
            r`\int_0^4xe^{(x-2)^4}dx=\int_0^4(x-2)e^{(x-2)^4}dx+2\int_0^4e^{(x-2)^4}dx`,
            b(
              r`The first integrand is odd about $x=2$ ($u=x-2$, $u\in[-2,2]$), so it is $0$.`,
              r`Первая функция нечётна относительно $x=2$ ($u=x-2\in[-2,2]$), интеграл равен $0$.`,
            ),
          ],
        },
      ],
    },
  ],
};
