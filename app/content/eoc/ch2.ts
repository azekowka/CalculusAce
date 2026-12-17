import { type L, r } from "@/lib/tex";
import type { EocChapter } from "../eoc";

const b = (en: string, ru: string): L => ({ en, ru });

export const ch2: EocChapter = {
  ch: 2,
  parts: {
    q: [
      {
        n: 8,
        q: r`What is the value of $\lim_{\theta\to0}\dfrac{\sin\theta}{\theta}$? Does it matter whether $\theta$ is measured in degrees or radians? Explain.`,
        ans: b(
          r`$1$ in radians; $\pi/180$ in degrees.`,
          r`$1$ в радианах; $\pi/180$ в градусах.`,
        ),
        sol: [
          b(
            r`In **radians** the squeeze argument (areas of the triangle, sector and big triangle in the unit circle) gives $\cos\theta<\dfrac{\sin\theta}{\theta}<1$, so the limit is $1$.`,
            r`В **радианах** лемма о двух милиционерах (площади треугольника, сектора и большого треугольника в единичном круге) даёт $\cos\theta<\dfrac{\sin\theta}{\theta}<1$, значит предел равен $1$.`,
          ),
          b(
            r`In **degrees** $\sin(\theta^\circ)=\sin\!\left(\frac{\pi\theta}{180}\right)$, so with $u=\pi\theta/180$:`,
            r`В **градусах** $\sin(\theta^\circ)=\sin\!\left(\frac{\pi\theta}{180}\right)$, и при $u=\pi\theta/180$:`,
          ),
          r`\lim_{\theta\to0}\frac{\sin(\pi\theta/180)}{\theta}=\frac{\pi}{180}\lim_{u\to0}\frac{\sin u}{u}=\frac{\pi}{180}`,
          b(
            r`So it matters: this is exactly why calculus uses radians — only then is $(\sin x)'=\cos x$ with no extra factor.`,
            r`Значит, важно: именно поэтому в анализе используют радианы — только тогда $(\sin x)'=\cos x$ без лишнего множителя.`,
          ),
        ],
      },
      {
        n: 16,
        q: r`What does it mean for a function to have the Intermediate Value Property? What conditions guarantee that a function has this property over an interval? What are the consequences for graphing and solving the equation $f(x)=0$?`,
        sol: [
          b(
            r`**Property:** $f$ takes every value between $f(a)$ and $f(b)$ — for each $y_0$ between them there is $c\in[a,b]$ with $f(c)=y_0$.`,
            r`**Свойство:** $f$ принимает каждое значение между $f(a)$ и $f(b)$ — для любого $y_0$ между ними найдётся $c\in[a,b]$ с $f(c)=y_0$.`,
          ),
          b(
            r`**Guarantee:** continuity on the closed interval $[a,b]$ (Intermediate Value Theorem). Without continuity it can fail: a jump skips values.`,
            r`**Гарантия:** непрерывность на отрезке $[a,b]$ (теорема о промежуточном значении). Без непрерывности может не выполняться: скачок пропускает значения.`,
          ),
          b(
            r`**Graphing:** the graph of a continuous function on an interval has no breaks — you can draw it without lifting the pen.`,
            r`**Графики:** график непрерывной на промежутке функции не имеет разрывов — его можно нарисовать, не отрывая карандаша.`,
          ),
          b(
            r`**Roots:** if $f$ is continuous and $f(a)$, $f(b)$ have opposite signs, then $f(x)=0$ has a root in $(a,b)$. Halving the interval and keeping the half with a sign change (bisection) traps the root as tightly as you like.`,
            r`**Корни:** если $f$ непрерывна и $f(a)$, $f(b)$ разных знаков, то у $f(x)=0$ есть корень в $(a,b)$. Деля отрезок пополам и оставляя половину со сменой знака (бисекция), корень можно зажать сколь угодно точно.`,
          ),
        ],
      },
      {
        n: 21,
        q: "What are horizontal and vertical asymptotes? Give examples.",
        sol: [
          b(
            r`$y=b$ is a **horizontal asymptote** if $\lim_{x\to\infty}f(x)=b$ or $\lim_{x\to-\infty}f(x)=b$.`,
            r`$y=b$ — **горизонтальная асимптота**, если $\lim_{x\to\infty}f(x)=b$ или $\lim_{x\to-\infty}f(x)=b$.`,
          ),
          b(
            r`$x=a$ is a **vertical asymptote** if $f(x)\to\pm\infty$ as $x\to a^+$ or $x\to a^-$.`,
            r`$x=a$ — **вертикальная асимптота**, если $f(x)\to\pm\infty$ при $x\to a^+$ или $x\to a^-$.`,
          ),
          b(
            r`**Example:** $y=\dfrac{2x+1}{x-3}$. Dividing by $x$: $y\to2$ as $x\to\pm\infty$, so $y=2$ is horizontal; the denominator vanishes at $x=3$ while the numerator is $7\ne0$, so $x=3$ is vertical.`,
            r`**Пример:** $y=\dfrac{2x+1}{x-3}$. Делим на $x$: $y\to2$ при $x\to\pm\infty$, значит $y=2$ — горизонтальная; знаменатель обнуляется при $x=3$, а числитель равен $7\ne0$, значит $x=3$ — вертикальная.`,
          ),
          b(
            r`More: $y=e^x$ has $y=0$ only as $x\to-\infty$; $y=\tan x$ has vertical asymptotes $x=\frac\pi2+k\pi$.`,
            r`Ещё: у $y=e^x$ асимптота $y=0$ только при $x\to-\infty$; у $y=\tan x$ вертикальные асимптоты $x=\frac\pi2+k\pi$.`,
          ),
        ],
      },
    ],
    p: [
      {
        n: 9,
        q: r`Find the limit or explain why it does not exist: $\displaystyle\lim\frac{x^2-4x+4}{x^3+5x^2-14x}$ **a.** as $x\to0$; **b.** as $x\to2$.`,
        ans: b(
          r`a. does not exist ($\pm\infty$); b. $0$.`,
          r`a. не существует ($\pm\infty$); b. $0$.`,
        ),
        sol: [
          r`\frac{x^2-4x+4}{x^3+5x^2-14x}=\frac{(x-2)^2}{x(x+7)(x-2)}=\frac{x-2}{x(x+7)},\quad x\ne2`,
          b(
            r`**a.** As $x\to0$ the numerator $\to-2$ and the denominator $x(x+7)\to0$. For $x\to0^+$ the denominator is small positive, so the quotient $\to-\infty$; for $x\to0^-$ it is small negative, so $\to+\infty$. The limit does not exist.`,
            r`**a.** При $x\to0$ числитель $\to-2$, знаменатель $x(x+7)\to0$. При $x\to0^+$ знаменатель мал и положителен — дробь $\to-\infty$; при $x\to0^-$ мал и отрицателен — $\to+\infty$. Предела нет.`,
          ),
          b(
            r`**b.** The simplified form is continuous at $x=2$:`,
            r`**b.** Упрощённая дробь непрерывна в $x=2$:`,
          ),
          r`\lim_{x\to2}\frac{x-2}{x(x+7)}=\frac{0}{18}=0`,
        ],
      },
      {
        n: 17,
        q: r`Find $\displaystyle\lim_{x\to1}\frac{x^{1/3}-1}{\sqrt{x}-1}$.`,
        ans: r`$2/3$`,
        sol: [
          b(
            r`Both roots become powers of one variable if $x=u^6$ ($u\to1$ as $x\to1$): $x^{1/3}=u^2$, $\sqrt x=u^3$.`,
            r`Оба корня станут степенями одной переменной, если $x=u^6$ ($u\to1$ при $x\to1$): $x^{1/3}=u^2$, $\sqrt x=u^3$.`,
          ),
          r`\lim_{u\to1}\frac{u^2-1}{u^3-1}=\lim_{u\to1}\frac{(u-1)(u+1)}{(u-1)(u^2+u+1)}=\frac{2}{3}`,
        ],
      },
      {
        n: 19,
        q: r`Find $\displaystyle\lim_{x\to0}\frac{\tan(2x)}{\tan(\pi x)}$.`,
        ans: r`$2/\pi$`,
        sol: [
          b(
            r`Write $\tan=\sin/\cos$ and build the standard limit $\frac{\sin u}{u}\to1$:`,
            r`Запишем $\tan=\sin/\cos$ и соберём стандартный предел $\frac{\sin u}{u}\to1$:`,
          ),
          r`\frac{\tan 2x}{\tan\pi x}=\frac{\sin 2x}{2x}\cdot\frac{\pi x}{\sin\pi x}\cdot\frac{\cos\pi x}{\cos 2x}\cdot\frac{2x}{\pi x}\;\longrightarrow\;1\cdot1\cdot1\cdot\frac{2}{\pi}`,
        ],
      },
      {
        n: 45,
        q: r`Find $\displaystyle\lim_{x\to\infty}\frac{x+\sin x+2\sqrt{x}}{x+\sin x}$.`,
        ans: r`$1$`,
        sol: [
          b(
            r`Divide numerator and denominator by $x$. Since $|\sin x|\le1$, $\frac{\sin x}{x}\to0$ (squeeze), and $\frac{2\sqrt x}{x}=\frac{2}{\sqrt x}\to0$:`,
            r`Делим числитель и знаменатель на $x$. Так как $|\sin x|\le1$, то $\frac{\sin x}{x}\to0$ (милиционеры), и $\frac{2\sqrt x}{x}=\frac{2}{\sqrt x}\to0$:`,
          ),
          r`\lim_{x\to\infty}\frac{1+\frac{\sin x}{x}+\frac{2}{\sqrt x}}{1+\frac{\sin x}{x}}=\frac{1+0+0}{1+0}=1`,
          b(
            r`Note: $\lim\sin x$ does not exist, so you cannot just "plug in" — divide first.`,
            r`Замечание: $\lim\sin x$ не существует, «подставить» нельзя — сначала делим.`,
          ),
        ],
      },
      {
        n: 50,
        q: r`Assume that constants $a$ and $b$ are positive. Find equations for all horizontal and vertical asymptotes for the graph of $y=\dfrac{\sqrt{ax^2+4}}{x-b}$.`,
        ans: r`$x=b$; $y=\sqrt a$ (as $x\to\infty$), $y=-\sqrt a$ (as $x\to-\infty$).`,
        sol: [
          b(
            r`**Vertical:** the denominator is $0$ at $x=b$, where the numerator is $\sqrt{ab^2+4}>0$; so $y\to\pm\infty$ and $x=b$ is the only vertical asymptote.`,
            r`**Вертикальная:** знаменатель равен $0$ при $x=b$, а числитель там $\sqrt{ab^2+4}>0$; значит $y\to\pm\infty$, и $x=b$ — единственная вертикальная асимптота.`,
          ),
          b(
            r`**Horizontal:** $\sqrt{ax^2+4}=|x|\sqrt{a+4/x^2}$, and $|x|=x$ for $x>0$, $|x|=-x$ for $x<0$:`,
            r`**Горизонтальные:** $\sqrt{ax^2+4}=|x|\sqrt{a+4/x^2}$, причём $|x|=x$ при $x>0$ и $|x|=-x$ при $x<0$:`,
          ),
          r`\lim_{x\to\infty}\frac{x\sqrt{a+4/x^2}}{x(1-b/x)}=\sqrt a,\qquad \lim_{x\to-\infty}\frac{-x\sqrt{a+4/x^2}}{x(1-b/x)}=-\sqrt a`,
          b(
            r`**Pitfall:** forgetting $\sqrt{x^2}=|x|$ loses the asymptote $y=-\sqrt a$.`,
            r`**Ловушка:** забыв $\sqrt{x^2}=|x|$, потеряете асимптоту $y=-\sqrt a$.`,
          ),
        ],
      },
    ],
    a: [
      {
        n: 12,
        q: r`**Limits and continuity** Which of the following statements are true, and which are false? If true, say why; if false, give a counterexample.
- **a.** If $\lim_{x\to c}f(x)$ exists but $\lim_{x\to c}g(x)$ does not exist, then $\lim_{x\to c}(f(x)+g(x))$ does not exist.
- **b.** If neither $\lim_{x\to c}f(x)$ nor $\lim_{x\to c}g(x)$ exists, then $\lim_{x\to c}(f(x)+g(x))$ does not exist.
- **c.** If $f$ is continuous at $x$, then so is $|f|$.
- **d.** If $|f|$ is continuous at $c$, then so is $f$.`,
        ans: b(
          "a. True; b. False; c. True; d. False.",
          "a. Верно; b. Неверно; c. Верно; d. Неверно.",
        ),
        sol: [
          b(
            r`**a. True.** If $\lim(f+g)$ existed, then $g=(f+g)-f$ would have a limit by the difference rule — contradiction.`,
            r`**a. Верно.** Если бы $\lim(f+g)$ существовал, то $g=(f+g)-f$ имела бы предел по правилу разности — противоречие.`,
          ),
          b(
            r`**b. False.** $f(x)=\frac1x$, $g(x)=-\frac1x$ at $c=0$: neither has a limit, but $f+g\equiv0$ has limit $0$.`,
            r`**b. Неверно.** $f(x)=\frac1x$, $g(x)=-\frac1x$ при $c=0$: пределов нет, но $f+g\equiv0$ имеет предел $0$.`,
          ),
          b(
            r`**c. True.** $|f|$ is the composition of $f$ with the continuous function $|\cdot|$; directly, $\big||f(x)|-|f(c)|\big|\le|f(x)-f(c)|\to0$.`,
            r`**c. Верно.** $|f|$ — композиция $f$ с непрерывной функцией $|\cdot|$; напрямую: $\big||f(x)|-|f(c)|\big|\le|f(x)-f(c)|\to0$.`,
          ),
          b(
            r`**d. False.** $f(x)=1$ for $x\ge0$, $f(x)=-1$ for $x<0$: $|f|\equiv1$ is continuous at $0$, but $f$ jumps there.`,
            r`**d. Неверно.** $f(x)=1$ при $x\ge0$, $f(x)=-1$ при $x<0$: $|f|\equiv1$ непрерывна в $0$, а $f$ там скачет.`,
          ),
        ],
      },
      {
        n: 20,
        q: r`Show that the equation $x+2\cos x=0$ has at least one solution.`,
        sol: [
          b(
            r`Let $g(x)=x+2\cos x$. It is a sum of continuous functions, so it is continuous everywhere.`,
            r`Пусть $g(x)=x+2\cos x$. Это сумма непрерывных функций, значит она непрерывна всюду.`,
          ),
          r`g(0)=2>0,\qquad g\!\left(-\tfrac{\pi}{2}\right)=-\tfrac{\pi}{2}+0<0`,
          b(
            r`By the Intermediate Value Theorem on $[-\frac\pi2,0]$, $g(c)=0$ for some $c\in(-\frac\pi2,0)$. (Numerically $c\approx-1.03$.)`,
            r`По теореме о промежуточном значении на $[-\frac\pi2,0]$ найдётся $c\in(-\frac\pi2,0)$ с $g(c)=0$. (Численно $c\approx-1{,}03$.)`,
          ),
        ],
      },
    ],
  },
};
