import { type L, r } from "@/lib/tex";
import type { EocChapter } from "../eoc";

const b = (en: string, ru: string): L => ({ en, ru });

export const ch8: EocChapter = {
  ch: 8,
  parts: {
    q: [
      {
        n: 1,
        q: "What is the formula for integration by parts? Where does it come from? Why might you want to use it?",
        sol: [
          r`\int u\,dv=uv-\int v\,du`,
          b(
            r`**Origin:** integrate the Product Rule $(uv)'=u'v+uv'$, i.e. $\int uv'\,dx=uv-\int u'v\,dx$.`,
            r`**Откуда:** проинтегрируйте правило произведения $(uv)'=u'v+uv'$, т. е. $\int uv'\,dx=uv-\int u'v\,dx$.`,
          ),
          b(
            r`**Why:** it trades an integral for one that is (hopefully) simpler — choose $u$ to get simpler when differentiated (polynomials, $\ln x$, inverse trig) and $dv$ easy to integrate ($e^x$, $\sin x$, $\cos x$).`,
            r`**Зачем:** меняет интеграл на (надеемся) более простой — $u$ выбирают так, чтобы она упрощалась при дифференцировании (многочлены, $\ln x$, обратные тригонометрические), а $dv$ легко интегрировалось ($e^x$, $\sin x$, $\cos x$).`,
          ),
          r`\int xe^x\,dx=xe^x-\int e^x\,dx=xe^x-e^x+C,\qquad \int\ln x\,dx=x\ln x-x+C`,
        ],
      },
      {
        n: 8,
        q: r`When the degree of a polynomial $f(x)$ is less than the degree of a polynomial $g(x)$, how do you write $f(x)/g(x)$ as a sum of partial fractions if $g(x)$ **a.** is a product of distinct linear factors? **b.** consists of a repeated linear factor? **c.** contains an irreducible quadratic factor? What do you do if the degree of $f$ is *not* less than the degree of $g$?`,
        sol: [
          b(
            r`- **a.** One term per factor: $\dfrac{A_1}{x-r_1}+\dfrac{A_2}{x-r_2}+\cdots$
- **b.** For $(x-r)^m$: $\dfrac{A_1}{x-r}+\dfrac{A_2}{(x-r)^2}+\cdots+\dfrac{A_m}{(x-r)^m}$
- **c.** For $x^2+px+q$ (no real roots): $\dfrac{Bx+C}{x^2+px+q}$ (and one such term per power if repeated)
- **deg $f\ge$ deg $g$:** long-divide first, $f/g=$ polynomial $+$ proper fraction.`,
            r`- **a.** По одному слагаемому на множитель: $\dfrac{A_1}{x-r_1}+\dfrac{A_2}{x-r_2}+\cdots$
- **b.** Для $(x-r)^m$: $\dfrac{A_1}{x-r}+\dfrac{A_2}{(x-r)^2}+\cdots+\dfrac{A_m}{(x-r)^m}$
- **c.** Для $x^2+px+q$ (без вещественных корней): $\dfrac{Bx+C}{x^2+px+q}$ (по такому слагаемому на каждую степень, если повторяется)
- **deg $f\ge$ deg $g$:** сначала деление уголком: $f/g=$ многочлен $+$ правильная дробь.`,
          ),
          b(
            r`**Example** (repeated factor):`,
            r`**Пример** (повторяющийся множитель):`,
          ),
          r`\frac{x+1}{x^2(x-1)}=\frac Ax+\frac B{x^2}+\frac C{x-1}:\quad x+1=Ax(x-1)+B(x-1)+Cx^2`,
          r`x=0:\ B=-1;\quad x=1:\ C=2;\quad x^2\text{-coeff.}:\ A+C=0\Rightarrow A=-2`,
        ],
      },
      {
        n: 12,
        q: "What is an improper integral of Type I? Type II? How are the values of various types of improper integrals defined? Give examples.",
        sol: [
          b(
            r`**Type I** — infinite limit of integration: $\displaystyle\int_a^\infty f\,dx=\lim_{b\to\infty}\int_a^b f\,dx$ (similarly at $-\infty$; for $(-\infty,\infty)$ split at any point and both halves must converge).`,
            r`**Тип I** — бесконечный предел интегрирования: $\displaystyle\int_a^\infty f\,dx=\lim_{b\to\infty}\int_a^b f\,dx$ (аналогично у $-\infty$; для $(-\infty,\infty)$ разбиваем в любой точке, и обе половины должны сходиться).`,
          ),
          b(
            r`**Type II** — the integrand is unbounded at a point: if $f\to\infty$ at $a$, $\displaystyle\int_a^b f\,dx=\lim_{c\to a^+}\int_c^b f\,dx$; at an interior point, split there.`,
            r`**Тип II** — подынтегральная функция неограничена в точке: если $f\to\infty$ в $a$, то $\displaystyle\int_a^b f\,dx=\lim_{c\to a^+}\int_c^b f\,dx$; если точка внутри — разбиваем по ней.`,
          ),
          b(
            r`It **converges** if the limit is finite, otherwise **diverges**.`,
            r`Интеграл **сходится**, если предел конечен, иначе **расходится**.`,
          ),
          r`\int_1^\infty\frac{dx}{x^2}=\lim_{b\to\infty}\left(1-\frac1b\right)=1,\qquad \int_0^1\frac{dx}{\sqrt x}=\lim_{c\to0^+}\big(2-2\sqrt c\big)=2,\qquad \int_1^\infty\frac{dx}{x}=\infty`,
          b(
            r`Benchmark: $\int_1^\infty x^{-p}dx$ converges iff $p>1$; $\int_0^1x^{-p}dx$ converges iff $p<1$.`,
            r`Эталон: $\int_1^\infty x^{-p}dx$ сходится тогда и только тогда, когда $p>1$; $\int_0^1x^{-p}dx$ — когда $p<1$.`,
          ),
        ],
      },
    ],
    p: [
      {
        n: 7,
        q: r`Evaluate $\displaystyle\int e^x\cos2x\,dx$ using integration by parts.`,
        ans: r`$\frac{e^x}{5}(\cos2x+2\sin2x)+C$`,
        sol: [
          b(
            r`Integrate by parts twice with $dv=e^x\,dx$ both times; the original integral $I$ comes back:`,
            r`Дважды по частям с $dv=e^x\,dx$; исходный интеграл $I$ возвращается:`,
          ),
          r`I=e^x\cos2x+2\int e^x\sin2x\,dx=e^x\cos2x+2\Big(e^x\sin2x-2I\Big)`,
          r`5I=e^x(\cos2x+2\sin2x)\;\Rightarrow\;I=\frac{e^x}{5}(\cos2x+2\sin2x)+C`,
          b(
            r`**Pitfall:** switching the roles of $u$ and $dv$ in the second step just undoes the first.`,
            r`**Ловушка:** если во втором шаге поменять роли $u$ и $dv$, он просто отменит первый.`,
          ),
        ],
      },
      {
        n: 15,
        q: r`Evaluate $\displaystyle\int\frac{3x^2+4x+4}{x^3+x}\,dx$.`,
        ans: r`$4\ln|x|-\frac12\ln(x^2+1)+4\tan^{-1}x+C$`,
        sol: [
          r`\frac{3x^2+4x+4}{x(x^2+1)}=\frac Ax+\frac{Bx+C}{x^2+1}`,
          r`x=0:\ A=4;\qquad 3x^2+4x+4=4(x^2+1)+(Bx+C)x\Rightarrow B=-1,\ C=4`,
          r`\int\left(\frac4x-\frac{x}{x^2+1}+\frac{4}{x^2+1}\right)dx=4\ln|x|-\tfrac12\ln(x^2+1)+4\tan^{-1}x+C`,
        ],
      },
      {
        n: 37,
        q: r`Evaluate $\displaystyle\int\sin^3x\cos^4x\,dx$.`,
        ans: r`$\frac{\cos^7x}{7}-\frac{\cos^5x}{5}+C$`,
        sol: [
          b(
            r`The power of $\sin$ is odd: save one $\sin x$, turn the rest into cosines and put $u=\cos x$, $du=-\sin x\,dx$:`,
            r`Степень синуса нечётна: оставляем один $\sin x$, остальное переводим в косинусы, $u=\cos x$, $du=-\sin x\,dx$:`,
          ),
          r`\int(1-\cos^2x)\cos^4x\sin x\,dx=-\int(u^4-u^6)\,du=-\frac{u^5}{5}+\frac{u^7}{7}+C`,
          r`=\frac{\cos^7x}{7}-\frac{\cos^5x}{5}+C`,
        ],
      },
      {
        n: 57,
        q: r`Evaluate the improper integral $\displaystyle\int_3^\infty\frac{2\,du}{u^2-2u}$.`,
        ans: r`$\ln3$`,
        sol: [
          r`\frac{2}{u(u-2)}=\frac{1}{u-2}-\frac1u`,
          r`\int_3^b\left(\frac{1}{u-2}-\frac1u\right)du=\left[\ln\frac{u-2}{u}\right]_3^b=\ln\frac{b-2}{b}-\ln\frac13`,
          r`\lim_{b\to\infty}\left(\ln\frac{b-2}{b}+\ln3\right)=0+\ln3=\ln3`,
          b(
            r`**Pitfall:** $\int_3^\infty\frac{du}{u-2}$ and $\int_3^\infty\frac{du}{u}$ both diverge — combine them *before* taking the limit.`,
            r`**Ловушка:** $\int_3^\infty\frac{du}{u-2}$ и $\int_3^\infty\frac{du}{u}$ по отдельности расходятся — объединяйте их *до* перехода к пределу.`,
          ),
        ],
      },
      {
        n: 63,
        q: r`Does $\displaystyle\int_6^\infty\frac{d\theta}{\sqrt{\theta^2+1}}$ converge or diverge?`,
        ans: b("Diverges.", "Расходится."),
        sol: [
          b(
            r`For large $\theta$ the integrand behaves like $\frac1\theta$. **Limit Comparison** with $g(\theta)=\frac1\theta$:`,
            r`При больших $\theta$ подынтегральная функция ведёт себя как $\frac1\theta$. **Предельный признак сравнения** с $g(\theta)=\frac1\theta$:`,
          ),
          r`\lim_{\theta\to\infty}\frac{1/\sqrt{\theta^2+1}}{1/\theta}=\lim_{\theta\to\infty}\frac{1}{\sqrt{1+1/\theta^2}}=1\in(0,\infty)`,
          b(
            r`Since $\int_6^\infty\frac{d\theta}{\theta}$ diverges ($p=1$), so does the given integral. (Directly: it equals $\lim_{b\to\infty}\big[\ln(\theta+\sqrt{\theta^2+1})\big]_6^b=\infty$.)`,
            r`Так как $\int_6^\infty\frac{d\theta}{\theta}$ расходится ($p=1$), расходится и данный интеграл. (Напрямую: он равен $\lim_{b\to\infty}\big[\ln(\theta+\sqrt{\theta^2+1})\big]_6^b=\infty$.)`,
          ),
        ],
      },
    ],
    a: [
      {
        n: 3,
        q: r`Evaluate $\displaystyle\int x\sin^{-1}x\,dx$.`,
        ans: r`$\frac{x^2}{2}\sin^{-1}x-\frac14\sin^{-1}x+\frac{x}{4}\sqrt{1-x^2}+C$`,
        sol: [
          b(
            r`By parts with $u=\sin^{-1}x$, $dv=x\,dx$, $v=\frac{x^2}{2}$:`,
            r`По частям: $u=\arcsin x$, $dv=x\,dx$, $v=\frac{x^2}{2}$:`,
          ),
          r`\int x\sin^{-1}x\,dx=\frac{x^2}{2}\sin^{-1}x-\frac12\int\frac{x^2}{\sqrt{1-x^2}}\,dx`,
          b(
            r`Trig substitution $x=\sin\theta$, $dx=\cos\theta\,d\theta$:`,
            r`Тригонометрическая подстановка $x=\sin\theta$, $dx=\cos\theta\,d\theta$:`,
          ),
          r`\int\frac{x^2\,dx}{\sqrt{1-x^2}}=\int\sin^2\theta\,d\theta=\frac\theta2-\frac{\sin\theta\cos\theta}{2}=\frac12\sin^{-1}x-\frac12x\sqrt{1-x^2}`,
          r`\int x\sin^{-1}x\,dx=\frac{x^2}{2}\sin^{-1}x-\frac14\sin^{-1}x+\frac x4\sqrt{1-x^2}+C`,
        ],
      },
      {
        n: 9,
        q: r`Evaluate the limit by identifying it with a definite integral and evaluating the integral: $\displaystyle\lim_{n\to\infty}\sum_{k=1}^n\ln\sqrt[n]{1+\frac kn}$.`,
        ans: r`$2\ln2-1$`,
        sol: [
          b(
            r`$\ln\sqrt[n]{1+\frac kn}=\frac1n\ln\left(1+\frac kn\right)$, so this is a right Riemann sum for $\ln(1+x)$ on $[0,1]$ with $\Delta x=\frac1n$:`,
            r`$\ln\sqrt[n]{1+\frac kn}=\frac1n\ln\left(1+\frac kn\right)$, т. е. это правая сумма Римана для $\ln(1+x)$ на $[0,1]$ с $\Delta x=\frac1n$:`,
          ),
          r`\lim_{n\to\infty}\sum_{k=1}^n\ln\!\left(1+\tfrac kn\right)\frac1n=\int_0^1\ln(1+x)\,dx`,
          r`=\Big[(1+x)\ln(1+x)-(1+x)\Big]_0^1=(2\ln2-2)-(0-1)=2\ln2-1`,
        ],
      },
    ],
  },
};
