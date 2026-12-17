import { type L, r } from "@/lib/tex";
import type { Exam } from "../finals";

const b = (en: string, ru: string): L => ({ en, ru });
const tf = "True or False:";

export const exam2024: Exam = {
  year: 2024,
  date: b("December 16, 2024 · 13:30–16:30", "16 декабря 2024 · 13:30–16:30"),
  total: 232,
  questions: [
    {
      n: 1,
      pts: 54,
      th: [
        "derivative-def",
        "one-sided",
        "implicit",
        "first-derivative-test",
        "ivt",
        "linearization",
        "inverse-derivative",
        "numerical",
        "growth-rates",
        "surface-area",
        "volumes",
        "parts",
        "trig-integrals",
        "euler-slope",
        "phase-line",
      ],
      intro:
        "Short questions (3 points each) — no work needed, no partial credit.",
      parts: [
        {
          label: "(i)",
          q: `${tf} ${r`If $f$ is differentiable at $c$, then $f$ is continuous at $c$.`}`,
          ans: "True",
          sol: [
            b(
              "Theorem in §3.2: differentiable ⇒ continuous.",
              "Теорема из §3.2: дифференцируема ⇒ непрерывна.",
            ),
          ],
        },
        {
          label: "(ii)",
          q: `${tf} The derivative of an even and differentiable function is odd, and the derivative of an odd and differentiable function is even.`,
          ans: "True",
          sol: [
            r`f(-x)=f(x)\Rightarrow -f'(-x)=f'(x);\qquad f(-x)=-f(x)\Rightarrow -f'(-x)=-f'(x)`,
          ],
        },
        {
          label: "(iii)",
          q: `${tf} ${r`Given $h(x)=\dfrac{|x|}{x}$, $x\ne0$. By appropriately defining $h(0)$, the extended function is continuous on $(-\infty,\infty)$.`}`,
          ans: "False",
          sol: [
            b(
              r`One-sided limits are $-1$ and $1$: a jump, not removable.`,
              r`Односторонние пределы $-1$ и $1$: скачок, а не устранимый разрыв.`,
            ),
          ],
        },
        {
          label: "(iv)",
          q: r`Find the slope of the devil’s curve $y^4-4y^2=x^4-9x^2$ at the point $(-3,2)$.`,
          ans: r`$-\tfrac{27}8$`,
          sol: [
            r`(4y^3-8y)\,y'=4x^3-18x`,
            r`(32-16)\,y'=-108+54\ \Rightarrow\ y'=-\frac{54}{16}=-\frac{27}8`,
          ],
        },
        {
          label: "(v)",
          q: `${tf} ${r`Let $f(x)=x^3+bx^2+cx+d$. If $b^2<3c$, then $f$ has no local extreme values.`}`,
          ans: "True",
          sol: [
            r`f'=3x^2+2bx+c,\quad \Delta=4b^2-12c<0\ \Rightarrow\ f'>0\text{ everywhere}`,
          ],
        },
        {
          label: "(vi)",
          q: `${tf} ${r`If $f$ is continuous in $[a,b]$, then there is a point $a<c<b$ such that $f(c)=f(a)+\big(f(b)-f(a)\big)/3$.`}`,
          ans: "False",
          sol: [
            b(
              r`IVT gives $c\in[a,b]$, possibly only an endpoint. If $f(a)=f(b)=0$ and $f>0$ inside, the value $0$ is hit only at $a,b$.`,
              r`IVT даёт $c\in[a,b]$, возможно лишь на конце. Если $f(a)=f(b)=0$ и $f>0$ внутри, значение $0$ достигается только в $a,b$.`,
            ),
          ],
        },
        {
          label: "(vii)",
          q: r`Find the linearization $L(x)$ of $x+\frac1x$ at $x=1$.`,
          ans: "$L(x)=2$",
          sol: [r`f(1)=2,\quad f'(x)=1-\frac1{x^2},\ f'(1)=0`],
        },
        {
          label: "(viii)",
          q: r`Let $f(x)=x^3-3x^2-1$, $x\ge2$. Find $(f^{-1})'(-1)$.`,
          ans: r`$\tfrac19$`,
          sol: [
            r`f(a)=-1\Rightarrow a^2(a-3)=0\Rightarrow a=3,\quad f'(3)=27-18=9`,
          ],
        },
        {
          label: "(ix)",
          q: r`For $f(x)=-2x^3-x^2+6x+10$, let $M$ be a midpoint Riemann sum of $f$ over $[0,1]$. Which is true? (a) $f$ is concave down; $M>\int_0^1f$ always holds no matter what partition we use. (b) $f$ is concave down; $M<\int_0^1f$ always. (c) None of the above.`,
          ans: "(a)",
          sol: [
            b(
              r`$f''=-12x-2<0$ on $[0,1]$. For concave-down $f$, on every subinterval the midpoint rectangle equals the area under the tangent line at the midpoint, which lies **above** the curve.`,
              r`$f''=-12x-2<0$ на $[0,1]$. Для выпуклой вверх $f$ прямоугольник по середине равен площади под касательной в середине, а она лежит **над** кривой.`,
            ),
          ],
        },
        {
          label: "(x)",
          q: r`Which grows fastest as $x\to\infty$? (a) $(1314x)^{\pi+2024}$ (b) $e^x+48$ (c) $e^{x^2}$ (d) $x^x/3$`,
          ans: "(c)",
          sol: [
            r`x^x=e^{x\ln x},\qquad x\ln x=o(x^2)\ \Rightarrow\ \frac{x^x}{e^{x^2}}\to0`,
          ],
        },
        {
          label: "(xi)",
          q: r`As $x\to\infty$, choose all that are true: (a) $\arctan x=O(1)$ (b) $\ln(\ln x)=O(\ln x)$ (c) $x^{-2}+x^{-4}=O(x^{-4})$ (d) $x=o(x+\ln x)$`,
          ans: "(a), (b)",
          sol: [
            b(
              r`(a) $|\arctan x|<\frac\pi2$. (b) ratio $\to0$. (c) $\frac{x^{-2}+x^{-4}}{x^{-4}}=x^2+1\to\infty$. (d) $\frac{x}{x+\ln x}\to1\ne0$.`,
              r`(a) $|\arctan x|<\frac\pi2$. (b) отношение $\to0$. (c) $\frac{x^{-2}+x^{-4}}{x^{-4}}=x^2+1\to\infty$. (d) $\frac{x}{x+\ln x}\to1\ne0$.`,
            ),
          ],
        },
        {
          label: "(xii)",
          q: r`Revolving $y=f(x)$, $a\le x\le b$, about the $x$-axis, the surface area is: (a) $2\pi\int_a^b|y|\sqrt{1+(\frac{dx}{dy})^2}\,dy$ (b) $2\pi\int_a^b|y|\sqrt{1+(\frac{dy}{dx})^2}\,dx$ (c) $2\pi\int_a^b|y|\sqrt{1+\frac{dy}{dx}}\,dx$ (d) $2\pi\int_a^b|y|\sqrt{1+\frac{dx}{dy}}\,dy$`,
          ans: "(b)",
          sol: [
            r`S=\int 2\pi|y|\,ds,\qquad ds=\sqrt{1+(y')^2}\,dx,\ x\in[a,b]`,
          ],
        },
        {
          label: "(xiii)",
          q: r`The volume of the solid generated by rotating about the $x$-axis the region below $y=\sqrt x$ and above $[0,1]$ is (a) $\frac\pi2$ (b) $\frac\pi3$ (c) $2\pi$ (d) $\pi^2$`,
          ans: "(a)",
          sol: [r`V=\pi\int_0^1x\,dx=\frac\pi2`],
        },
        {
          label: "(xiv)",
          q: `${tf} ${r`If $uv=(x-1)e^x$ and $\int_0^1u\,dv=-1$, then $\int_0^1v\,du=0$.`}`,
          ans: "False",
          sol: [
            r`\int_0^1v\,du=\big[uv\big]_0^1-\int_0^1u\,dv=(0-(-1))-(-1)=2`,
          ],
        },
        {
          label: "(xv)",
          q: r`To find $\int\sec^4\theta\,d\theta$ we use the substitution: (a) $u=\sin\theta$ (b) $u=\cos\theta$ (c) $u=\tan\theta$`,
          ans: "(c)",
          sol: [
            r`\int(1+\tan^2\theta)\sec^2\theta\,d\theta=\tan\theta+\tfrac13\tan^3\theta+C`,
          ],
        },
        {
          label: "(xvi)",
          q: r`Estimate $I=\displaystyle\int_0^1\frac{dx}{1+x^2}$ by Simpson’s Rule with $n=2$.`,
          ans: r`$\tfrac{47}{60}$`,
          sol: [
            r`h=\tfrac12:\quad S=\frac{1/2}3\Big(1+4\cdot\frac45+\frac12\Big)=\frac16\cdot\frac{47}{10}=\frac{47}{60}`,
          ],
        },
        {
          label: "(xvii)",
          q: r`Use Euler’s method to approximate $y(3)$, where $y'=1-\frac yx$, $y(2)=-1$, with $dx=0.5$.`,
          ans: "$0.30$",
          sol: [
            r`y_1=-1+0.5\Big(1+\tfrac12\Big)=-0.25`,
            r`y_2=-0.25+0.5\Big(1+\tfrac{0.25}{2.5}\Big)=-0.25+0.55=0.30`,
          ],
        },
        {
          label: "(xviii)",
          q: r`Which statement is NOT correct? (a) $dH/dt=H_S-H$ can model Newton’s Law of Cooling. (b) The criticism of the Malthusian model $dP/dt=kP$ is that exponential growth cannot be sustained with limited resources. (c) $dP/dt=P^2-P$ is a special case of the logistic model.`,
          ans: "(c)",
          sol: [
            b(
              r`$P^2-P=P(P-1)$: here $1$ is **unstable** and populations above $1$ explode — the opposite of logistic $kP(M-P)$ with $k,M>0$.`,
              r`$P^2-P=P(P-1)$: здесь $1$ **неустойчиво**, а популяция выше $1$ взрывается — противоположность логистической $kP(M-P)$, $k,M>0$.`,
            ),
          ],
        },
      ],
    },
    {
      n: 2,
      pts: 24,
      th: ["asymptotes", "lhopital", "riemann-sums"],
      intro:
        "Find each of the following limits or explain why the limit does not exist.",
      parts: [
        {
          label: "(a)",
          q: r`$\displaystyle\lim_{x\to-\infty}\left(\sqrt{x^2+2024}+x\right)$`,
          ans: "$0$",
          sol: [
            r`=\lim\frac{(x^2+2024)-x^2}{\sqrt{x^2+2024}-x}=\lim\frac{2024}{\sqrt{x^2+2024}-x}=0`,
            b(
              r`For $x\to-\infty$ the denominator is $|x|+|x|\to\infty$.`,
              r`При $x\to-\infty$ знаменатель $\approx2|x|\to\infty$.`,
            ),
          ],
        },
        {
          label: "(b)",
          q: r`$\displaystyle\lim_{x\to0}\frac{\sin(3x)-3x+x^2}{\sin x\sin(2x)}$`,
          ans: r`$\tfrac12$`,
          sol: [
            r`\sin3x-3x=O(x^3),\qquad \sin x\sin2x\sim2x^2`,
            r`\lim\frac{x^2+O(x^3)}{2x^2}=\frac12`,
          ],
        },
        {
          label: "(c)",
          q: r`$\displaystyle\lim_{x\to0^+}\big[\cos\sqrt x\big]^{1/\sin x}$`,
          ans: r`$e^{-1/2}$`,
          sol: [
            r`\ln L=\lim\frac{\ln\cos\sqrt x}{\sin x}=\lim\frac{-\frac x2+O(x^2)}{x}=-\frac12`,
          ],
        },
        {
          label: "(d)",
          q: r`$\displaystyle\lim_{n\to\infty}\frac1n\sum_{k=1}^ne^{k/n}$`,
          ans: "$e-1$",
          sol: [
            r`\Delta x=\tfrac1n,\ x_k=\tfrac kn:\quad \lim R_n=\int_0^1e^x\,dx=e-1`,
          ],
        },
      ],
    },
    {
      n: 3,
      pts: 18,
      th: ["ln-exp", "ftc1", "derivative-def"],
      intro:
        "Find each of the following derivatives or explain why the derivative does not exist.",
      parts: [
        {
          label: "(a)",
          q: r`$\dfrac{d}{dx}x^{\sin x}$`,
          ans: r`$x^{\sin x}\Big(\cos x\ln x+\dfrac{\sin x}x\Big)$`,
          sol: [
            r`\ln y=\sin x\ln x\ \Rightarrow\ \frac{y'}y=\cos x\ln x+\frac{\sin x}{x}`,
          ],
        },
        {
          label: "(b)",
          q: r`$f'(x)$, where $f(x)=\displaystyle\int_{x^4}^{x^2}\log_{10}(\sqrt u)\,du$.`,
          ans: r`$2x(1-4x^2)\log_{10}|x|$, $x\ne0$`,
          sol: [
            r`f'(x)=\log_{10}\sqrt{x^2}\cdot2x-\log_{10}\sqrt{x^4}\cdot4x^3=2x\log_{10}|x|-8x^3\log_{10}|x|`,
            b(
              r`At $x=0$ the integrand is undefined ($\log 0$), so $f'(0)$ is not given by this formula.`,
              r`В $x=0$ подынтегральная функция не определена ($\log 0$), формула там не работает.`,
            ),
          ],
        },
        {
          label: "(c)",
          q: r`$f'(1)$, where $f(x)=|x^2-1|$.`,
          ans: b("does not exist", "не существует"),
          sol: [
            r`\lim_{h\to0^-}\frac{|(1+h)^2-1|}{h}=\lim\frac{-(2h+h^2)}{h}=-2,\qquad \lim_{h\to0^+}\frac{2h+h^2}{h}=2`,
            b(
              "One-sided derivatives differ: corner at $x=1$.",
              "Односторонние производные различны: излом при $x=1$.",
            ),
          ],
        },
      ],
    },
    {
      n: 4,
      pts: 16,
      th: ["first-derivative-test", "concavity"],
      intro: r`Let $f(x)=(x^2+2x+2)e^{-x}$.`,
      parts: [
        {
          label: "(a)",
          q: r`Find the open intervals on which $f$ is increasing and decreasing.`,
          ans: r`decreasing on $(-\infty,\infty)$`,
          sol: [
            r`f'(x)=(2x+2)e^{-x}-(x^2+2x+2)e^{-x}=-x^2e^{-x}\le0`,
            b(
              r`$f'=0$ only at $x=0$, so $f$ is strictly decreasing everywhere.`,
              r`$f'=0$ лишь при $x=0$, значит $f$ строго убывает всюду.`,
            ),
          ],
        },
        {
          label: "(b)",
          q: "Find the coordinates of its local maximums and local minimums (if any).",
          ans: b("none", "нет"),
          sol: [
            b(
              r`$f'$ does not change sign at $0$ — no extremum.`,
              r`$f'$ не меняет знак в $0$ — экстремума нет.`,
            ),
          ],
        },
        {
          label: "(c)",
          q: r`Find the open intervals on which $f$ is concave up and concave down.`,
          ans: r`up on $(-\infty,0)\cup(2,\infty)$, down on $(0,2)$`,
          sol: [r`f''(x)=(-2x+x^2)e^{-x}=x(x-2)e^{-x}`],
        },
        {
          label: "(d)",
          q: "Find the coordinates of its inflection points (if any).",
          ans: r`$(0,2)$ and $(2,10e^{-2})$`,
          sol: [r`f(0)=2,\qquad f(2)=(4+4+2)e^{-2}=10e^{-2}`],
        },
      ],
    },
    {
      n: 5,
      pts: 8,
      th: ["optimization"],
      fig: {
        src: "/fig/2024-5.png",
        alt: "Rectangle under y = ln x / x²",
        w: 728,
        h: 374,
      },
      parts: [
        {
          q: r`The rectangle has one side on the positive $y$-axis, one side on the positive $x$-axis, and its upper-right vertex on the curve $y=\frac{\ln x}{x^2}$, $x\ge1$. What value of $x$ gives the rectangle its largest area, and what is that area?`,
          ans: r`$x=e$, $A=\tfrac1e$`,
          sol: [
            r`A(x)=x\cdot\frac{\ln x}{x^2}=\frac{\ln x}{x},\qquad A'(x)=\frac{1-\ln x}{x^2}`,
            b(
              r`$A'>0$ on $[1,e)$, $A'<0$ on $(e,\infty)$ ⇒ absolute max at $x=e$.`,
              r`$A'>0$ на $[1,e)$, $A'<0$ на $(e,\infty)$ ⇒ наибольшее значение при $x=e$.`,
            ),
          ],
        },
      ],
    },
    {
      n: 6,
      pts: 8,
      th: ["area-between"],
      parts: [
        {
          q: r`Find the area of the region in the first quadrant bounded by $f(x)=e^x$, $g(x)=\cos x$ and the line $x=\pi/2$.`,
          ans: r`$e^{\pi/2}-2$`,
          sol: [
            r`A=\int_0^{\pi/2}(e^x-\cos x)\,dx=\big[e^x-\sin x\big]_0^{\pi/2}=(e^{\pi/2}-1)-1`,
          ],
        },
      ],
    },
    {
      n: 7,
      pts: 8,
      th: ["volumes"],
      parts: [
        {
          q: r`Let $R$ be the region bounded by $y=(x-1)^2$ and $y=x+1$. Find the volume of the solid obtained by rotating $R$ about the $x$-axis.`,
          ans: r`$\tfrac{72\pi}5$`,
          sol: [
            r`(x-1)^2=x+1\Rightarrow x^2-3x=0\Rightarrow x=0,3`,
            r`V=\pi\int_0^3\big[(x+1)^2-(x-1)^4\big]dx=\pi\Big[\tfrac{(x+1)^3}3-\tfrac{(x-1)^5}5\Big]_0^3=\pi\Big(21-\tfrac{33}5\Big)=\frac{72\pi}5`,
          ],
        },
      ],
    },
    {
      n: 8,
      pts: 36,
      th: [
        "substitution",
        "partial-fractions",
        "trig-sub",
        "parts",
        "trig-integrals",
      ],
      intro: "Compute the following integrals.",
      parts: [
        {
          label: "(i)",
          q: r`$\displaystyle\int\frac{\cos\sqrt x}{\sqrt x\sin\sqrt x}\,dx$`,
          ans: r`$2\ln|\sin\sqrt x|+C$`,
          sol: [
            r`u=\sin\sqrt x,\ du=\frac{\cos\sqrt x}{2\sqrt x}dx:\quad\int\frac{2\,du}{u}`,
          ],
        },
        {
          label: "(ii)",
          q: r`$\displaystyle\int\frac{dx}{(x+3)(x^2+2x+1)}$`,
          ans: r`$\tfrac14\ln\left|\dfrac{x+3}{x+1}\right|-\dfrac1{2(x+1)}+C$`,
          sol: [
            r`\frac1{(x+3)(x+1)^2}=\frac{1/4}{x+3}-\frac{1/4}{x+1}+\frac{1/2}{(x+1)^2}`,
          ],
        },
        {
          label: "(iii)",
          q: r`$\displaystyle\int\frac{dx}{\sqrt{4x-x^2}}$`,
          ans: r`$\arcsin\dfrac{x-2}2+C$`,
          sol: [r`4x-x^2=4-(x-2)^2`],
        },
        {
          label: "(iv)",
          q: r`$\displaystyle\int x\ln(x+1)\,dx$`,
          ans: r`$\dfrac{x^2-1}2\ln(x+1)-\dfrac{x^2}4+\dfrac x2+C$`,
          sol: [
            b(
              r`Parts with $u=\ln(x+1)$ and $v=\frac{x^2-1}2$ (a clever antiderivative of $x$):`,
              r`По частям: $u=\ln(x+1)$, $v=\frac{x^2-1}2$ (удобная первообразная $x$):`,
            ),
            r`=\frac{x^2-1}2\ln(x+1)-\int\frac{x-1}2\,dx`,
          ],
        },
        {
          label: "(v)",
          q: r`$\displaystyle\int\frac{e^x\,dx}{\sqrt{e^{2x}-4}}$`,
          ans: r`$\ln\big(e^x+\sqrt{e^{2x}-4}\big)+C$`,
          sol: [
            r`u=e^x:\quad\int\frac{du}{\sqrt{u^2-4}}\ \ (u=2\sec\theta)=\ln\big|u+\sqrt{u^2-4}\big|+C`,
          ],
        },
        {
          label: "(vi)",
          q: r`$\displaystyle\int\sin(2x)\sin(6x)\,dx$`,
          ans: r`$\dfrac{\sin4x}8-\dfrac{\sin8x}{16}+C$`,
          sol: [r`\sin2x\sin6x=\tfrac12\big[\cos4x-\cos8x\big]`],
        },
      ],
    },
    {
      n: 9,
      pts: 10,
      th: ["work-fluid"],
      parts: [
        {
          q: r`The graph of $y=x^3$ on $0\le x\le1$ is revolved about the $y$-axis to form a tank that is then filled with salt water (weight-density $11400$ N/m³). Set up an integral for the work needed to pump all the water to the top of the tank. Do not compute it.`,
          ans: r`$W=11400\pi\displaystyle\int_0^1y^{2/3}(1-y)\,dy$`,
          sol: [
            b(
              r`A slice at height $y$ is a disk of radius $x=y^{1/3}$, volume $\pi y^{2/3}\,dy$, lifted $1-y$ metres.`,
              r`Слой на высоте $y$ — диск радиуса $x=y^{1/3}$, объём $\pi y^{2/3}\,dy$, поднимаем на $1-y$ м.`,
            ),
          ],
        },
      ],
    },
    {
      n: 10,
      pts: 12,
      th: ["improper"],
      intro: "Determine the convergence of each improper integral.",
      parts: [
        {
          label: "(i)",
          q: r`$\displaystyle\int_1^\infty\frac{2+\sin x}{x}\,dx$`,
          ans: b("diverges", "расходится"),
          sol: [
            r`\frac{2+\sin x}x\ge\frac1x,\qquad\int_1^\infty\frac{dx}x=\infty`,
          ],
        },
        {
          label: "(ii)",
          q: r`$\displaystyle\int_0^1\frac{dx}{\sin\sqrt x}$`,
          ans: b("converges", "сходится"),
          sol: [
            r`\lim_{x\to0^+}\frac{1/\sin\sqrt x}{1/\sqrt x}=1,\qquad\int_0^1\frac{dx}{\sqrt x}=2<\infty`,
            b("Limit comparison test.", "Предельный признак сравнения."),
          ],
        },
      ],
    },
    {
      n: 11,
      pts: 12,
      th: ["separable", "linear-ode"],
      intro: "Solve the following differential equations.",
      parts: [
        {
          label: "(a)",
          q: r`$\dfrac{dy}{dx}=xe^{x^2-y}$`,
          ans: r`$y=\ln\big(\tfrac12e^{x^2}+C\big)$`,
          sol: [r`e^y\,dy=xe^{x^2}\,dx\ \Rightarrow\ e^y=\tfrac12e^{x^2}+C`],
        },
        {
          label: "(b)",
          q: r`$x\dfrac{dy}{dx}-2y=x^3$, $x>0$, $y(1)=2$.`,
          ans: r`$y=x^3+x^2$`,
          sol: [
            r`y'-\frac2xy=x^2,\quad v=x^{-2}:\quad\Big(\frac y{x^2}\Big)'=1\ \Rightarrow\ y=x^3+Cx^2`,
            r`y(1)=1+C=2\Rightarrow C=1`,
          ],
        },
      ],
    },
    {
      n: 12,
      pts: 10,
      th: ["mixing"],
      parts: [
        {
          q: r`A tank initially contains 200 L of fresh water. A solution containing 0.08 kg/L of fertilizer runs in at 3 L/min, and the well-mixed mixture is pumped out at the same rate. Derive a differential equation for the amount $F(t)$ of fertilizer, and specify $F(0)$. Do not solve.`,
          ans: r`$F'=0.24-\dfrac{3F}{200}$, $F(0)=0$`,
          sol: [r`V\equiv200,\qquad F'=3(0.08)-3\cdot\frac F{200}`],
        },
      ],
    },
    {
      n: 13,
      pts: 16,
      th: ["phase-line"],
      intro: r`Consider $\dfrac{dP}{dt}=3P(9-P)(P-0.07)$, where $P(t)$ (thousands) is the number of graduate students.`,
      parts: [
        {
          label: "(i)",
          q: "Find all equilibrium solutions.",
          ans: r`$P=0,\ 0.07,\ 9$`,
          sol: [r`3P(9-P)(P-0.07)=0`],
        },
        {
          label: "(ii)",
          q: "Perform phase-line analysis.",
          ans: r`$0$ and $9$ stable, $0.07$ unstable`,
          sol: [
            r`(0,0.07):\ -\quad(0.07,9):\ +\quad(9,\infty):\ -`,
            b(
              r`Arrows point toward $0$ and $9$, away from $0.07$.`,
              r`Стрелки направлены к $0$ и $9$ и от $0.07$.`,
            ),
          ],
        },
        {
          label: "(iii)",
          q: r`Currently $P=4.1$. Predict $\lim_{t\to\infty}P(t)$.`,
          ans: "$9$ (thousand)",
          sol: [
            b(
              r`$4.1\in(0.07,9)$ where $P'>0$: climbs to $9$.`,
              r`$4.1\in(0.07,9)$, где $P'>0$: растёт к $9$.`,
            ),
          ],
        },
        {
          label: "(iv)",
          q: "What if the university started with only 60 graduate students?",
          ans: "$0$",
          sol: [
            b(
              r`$0.06<0.07$: $P'<0$, decays to $0$ — below the threshold.`,
              r`$0.06<0.07$: $P'<0$, вымирание к $0$ — ниже порога.`,
            ),
          ],
        },
      ],
    },
  ],
};
