import { type L, r } from "@/lib/tex";
import type { EocChapter } from "../eoc";

const b = (en: string, ru: string): L => ({ en, ru });

export const ch7: EocChapter = {
  ch: 7,
  parts: {
    q: [
      {
        n: 4,
        q: r`Under what circumstances can you be sure that the inverse of a function $f$ is differentiable? How are the derivatives of $f$ and $f^{-1}$ related?`,
        sol: [
          b(
            r`If $f$ is differentiable on an interval $I$ and $f'(x)\ne0$ there (so $f$ is one-to-one), then $f^{-1}$ is differentiable on $f(I)$, and at $b=f(a)$:`,
            r`Если $f$ дифференцируема на промежутке $I$ и $f'(x)\ne0$ на нём (значит $f$ взаимно однозначна), то $f^{-1}$ дифференцируема на $f(I)$, и в точке $b=f(a)$:`,
          ),
          r`\big(f^{-1}\big)'(b)=\frac{1}{f'(a)}=\frac{1}{f'\big(f^{-1}(b)\big)}`,
          b(
            r`Graphically the slopes are reciprocal because the graphs are mirror images in $y=x$.`,
            r`Графически наклоны обратны, так как графики симметричны относительно $y=x$.`,
          ),
          b(
            r`**Example:** $f(x)=x^3+x$, $f(1)=2$, $f'(1)=4$, so $(f^{-1})'(2)=\frac14$ — without ever solving for $f^{-1}$.`,
            r`**Пример:** $f(x)=x^3+x$, $f(1)=2$, $f'(1)=4$, значит $(f^{-1})'(2)=\frac14$ — даже не находя $f^{-1}$.`,
          ),
          b(
            r`Where $f'(a)=0$ the inverse has a vertical tangent: $x^3$ at $0$ gives $\sqrt[3]{x}$, not differentiable at $0$.`,
            r`Где $f'(a)=0$, у обратной вертикальная касательная: $x^3$ в $0$ даёт $\sqrt[3]{x}$, не дифференцируемую в $0$.`,
          ),
        ],
      },
      {
        n: 6,
        q: "What is logarithmic differentiation? Give an example.",
        sol: [
          b(
            r`Take $\ln$ of both sides, simplify with log rules (products → sums, powers → factors), differentiate implicitly, and solve for $y'$. It is the way to differentiate $f(x)^{g(x)}$ and messy products/quotients.`,
            r`Логарифмируем обе части, упрощаем по свойствам логарифма (произведения → суммы, степени → множители), дифференцируем неявно и выражаем $y'$. Так дифференцируют $f(x)^{g(x)}$ и громоздкие произведения/частные.`,
          ),
          r`y=x^x\;\Rightarrow\;\ln y=x\ln x\;\Rightarrow\;\frac{y'}{y}=\ln x+1\;\Rightarrow\;y'=x^x(\ln x+1)`,
          r`y=\frac{(x^2+1)\sqrt{x+3}}{x-1}:\quad \frac{y'}{y}=\frac{2x}{x^2+1}+\frac{1}{2(x+3)}-\frac{1}{x-1}`,
          b(
            r`**Pitfall:** neither the power rule nor the exponential rule applies to $x^x$.`,
            r`**Ловушка:** к $x^x$ не применимы ни степенное, ни показательное правило.`,
          ),
        ],
      },
      {
        n: 14,
        q: r`How can you sometimes handle limits that lead to indeterminate forms $1^\infty$, $0^0$, and $\infty^0$? Give examples.`,
        sol: [
          b(
            r`Take logs: if $y=f(x)^{g(x)}$ then $\ln y=g(x)\ln f(x)$, a $0\cdot\infty$ form. Rewrite it as a quotient, use l’Hôpital’s Rule, then exponentiate: $\lim y=e^{\lim\ln y}$.`,
            r`Логарифмируем: если $y=f(x)^{g(x)}$, то $\ln y=g(x)\ln f(x)$ — форма $0\cdot\infty$. Переписываем как дробь, применяем правило Лопиталя и потенцируем: $\lim y=e^{\lim\ln y}$.`,
          ),
          r`1^\infty:\ \lim_{x\to\infty}x\ln\!\left(1+\tfrac1x\right)=\lim\frac{\ln(1+1/x)}{1/x}=1\;\Rightarrow\;\lim_{x\to\infty}\left(1+\tfrac1x\right)^x=e`,
          r`0^0:\ \lim_{x\to0^+}x\ln x=\lim\frac{\ln x}{1/x}=\lim\frac{1/x}{-1/x^2}=0\;\Rightarrow\;\lim_{x\to0^+}x^x=1`,
          r`\infty^0:\ \lim_{x\to\infty}\frac{\ln x}{x}=0\;\Rightarrow\;\lim_{x\to\infty}x^{1/x}=1`,
          b(
            r`**Pitfall:** forgetting the last step — the limit of $\ln y$ is not the answer.`,
            r`**Ловушка:** забыть последний шаг — предел $\ln y$ ещё не ответ.`,
          ),
        ],
      },
    ],
    p: [
      {
        n: 13,
        q: r`Find the derivative of $y=(x+2)^{x+2}$.`,
        ans: r`$y'=(x+2)^{x+2}\big(\ln(x+2)+1\big)$`,
        sol: [
          b(
            r`Logarithmic differentiation ($x>-2$):`,
            r`Логарифмическое дифференцирование ($x>-2$):`,
          ),
          r`\ln y=(x+2)\ln(x+2)\;\Rightarrow\;\frac{y'}{y}=\ln(x+2)+(x+2)\cdot\frac{1}{x+2}=\ln(x+2)+1`,
          r`y'=(x+2)^{x+2}\big(\ln(x+2)+1\big)`,
        ],
      },
      {
        n: 65,
        q: r`Evaluate $\displaystyle\int_{-3/4}^{3/4}\frac{6\,dx}{\sqrt{9-4x^2}}$.`,
        ans: r`$\pi$`,
        sol: [
          b(
            r`Make it $\int\frac{du}{\sqrt{a^2-u^2}}=\sin^{-1}\frac ua$ with $u=2x$, $du=2\,dx$, $a=3$; the limits become $\mp\frac32$:`,
            r`Приведём к $\int\frac{du}{\sqrt{a^2-u^2}}=\arcsin\frac ua$ с $u=2x$, $du=2\,dx$, $a=3$; пределы станут $\mp\frac32$:`,
          ),
          r`\int_{-3/2}^{3/2}\frac{3\,du}{\sqrt{9-u^2}}=3\left[\sin^{-1}\frac u3\right]_{-3/2}^{3/2}=3\left(\frac\pi6+\frac\pi6\right)=\pi`,
        ],
      },
      {
        n: 95,
        q: r`Find $\displaystyle\lim_{x\to\infty}\left(\sqrt{x^2+x+1}-\sqrt{x^2-x}\right)$.`,
        ans: r`$1$`,
        sol: [
          b(
            r`$\infty-\infty$: multiply by the conjugate.`,
            r`$\infty-\infty$: умножаем на сопряжённое.`,
          ),
          r`\frac{(x^2+x+1)-(x^2-x)}{\sqrt{x^2+x+1}+\sqrt{x^2-x}}=\frac{2x+1}{\sqrt{x^2+x+1}+\sqrt{x^2-x}}`,
          b(
            r`Divide top and bottom by $x$ ($x>0$):`,
            r`Делим числитель и знаменатель на $x$ ($x>0$):`,
          ),
          r`\frac{2+\frac1x}{\sqrt{1+\frac1x+\frac1{x^2}}+\sqrt{1-\frac1x}}\;\longrightarrow\;\frac{2}{1+1}=1`,
        ],
      },
      {
        n: 108,
        q: r`Find $\displaystyle\lim_{x\to0^+}\left(1+\frac3x\right)^x$.`,
        ans: r`$1$`,
        sol: [
          b(
            r`Form $\infty^0$. Take logs and split the logarithm:`,
            r`Форма $\infty^0$. Логарифмируем и разбиваем логарифм:`,
          ),
          r`\ln y=x\ln\!\left(\frac{x+3}{x}\right)=x\ln(x+3)-x\ln x`,
          b(
            r`$x\ln(x+3)\to0\cdot\ln3=0$, and $x\ln x=\frac{\ln x}{1/x}\to0$ by l’Hôpital. So $\ln y\to0$:`,
            r`$x\ln(x+3)\to0\cdot\ln3=0$, а $x\ln x=\frac{\ln x}{1/x}\to0$ по Лопиталю. Значит, $\ln y\to0$:`,
          ),
          r`\lim_{x\to0^+}\left(1+\frac3x\right)^x=e^0=1`,
          b(
            r`Contrast with $x\to\infty$, where the same expression tends to $e^3$.`,
            r`Сравните: при $x\to\infty$ то же выражение стремится к $e^3$.`,
          ),
        ],
      },
      {
        n: 113,
        q: r`The function $f(x)=e^x+x$, being differentiable and one-to-one, has a differentiable inverse $f^{-1}(x)$. Find the value of $df^{-1}/dx$ at the point $f(\ln2)$.`,
        ans: r`$\frac13$`,
        sol: [
          r`\big(f^{-1}\big)'\big(f(a)\big)=\frac{1}{f'(a)},\qquad f'(x)=e^x+1`,
          r`f(\ln2)=2+\ln2,\qquad f'(\ln2)=2+1=3\;\Rightarrow\;\frac{df^{-1}}{dx}\Big|_{x=2+\ln2}=\frac13`,
        ],
      },
    ],
    a: [
      {
        n: 3,
        q: r`Find $\displaystyle\lim_{x\to0^+}\left(\cos\sqrt x\right)^{1/x}$.`,
        ans: r`$e^{-1/2}=\frac{1}{\sqrt e}$`,
        sol: [
          b(
            r`Form $1^\infty$. Take logs:`,
            r`Форма $1^\infty$. Логарифмируем:`,
          ),
          r`\ln y=\frac{\ln\cos\sqrt x}{x}\quad\left(\tfrac00\right)`,
          b(
            r`l’Hôpital (Chain Rule on top):`,
            r`Лопиталь (цепное правило в числителе):`,
          ),
          r`\lim_{x\to0^+}\frac{-\tan\sqrt x\cdot\frac{1}{2\sqrt x}}{1}=-\frac12\lim_{u\to0^+}\frac{\tan u}{u}=-\frac12`,
          r`\lim_{x\to0^+}\left(\cos\sqrt x\right)^{1/x}=e^{-1/2}`,
        ],
      },
      {
        n: 15,
        q: r`Find $f'(2)$ if $f(x)=e^{g(x)}$ and $g(x)=\displaystyle\int_2^x\frac{t}{1+t^4}\,dt$.`,
        ans: r`$\frac{2}{17}$`,
        sol: [
          b(
            r`Chain Rule, then FTC Part 1 for $g'$:`,
            r`Цепное правило, затем ОТА (часть 1) для $g'$:`,
          ),
          r`f'(x)=e^{g(x)}\,g'(x)=e^{g(x)}\cdot\frac{x}{1+x^4}`,
          b(
            r`At $x=2$ the integral runs from $2$ to $2$, so $g(2)=0$:`,
            r`При $x=2$ интеграл берётся от $2$ до $2$, так что $g(2)=0$:`,
          ),
          r`f'(2)=e^0\cdot\frac{2}{1+16}=\frac{2}{17}`,
        ],
      },
    ],
  },
};
