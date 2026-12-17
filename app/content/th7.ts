import { r } from "@/lib/tex";
import type { TheoremInput } from "./theorems";

export const ch7: TheoremInput[] = [
  {
    id: "inverse-derivative",
    sec: "7.1",
    page: 278,
    name: {
      en: "Derivative of an Inverse Function",
      ru: "Производная обратной функции",
    },
    hyp: {
      en: r`$f$ is differentiable and one-to-one on an interval $I$ (e.g. $f'>0$ or $f'<0$ there), $b=f(a)$, and $f'(a)\ne0$.`,
      ru: r`$f$ дифференцируема и взаимно однозначна на интервале $I$ (например, $f'>0$ или $f'<0$), $b=f(a)$ и $f'(a)\ne0$.`,
    },
    concl: {
      en: r`$f^{-1}$ is differentiable at $b$ and
$$\big(f^{-1}\big)'(b)=\frac{1}{f'(a)}=\frac{1}{f'\big(f^{-1}(b)\big)}.$$`,
      ru: r`$f^{-1}$ дифференцируема в $b$ и
$$\big(f^{-1}\big)'(b)=\frac{1}{f'(a)}=\frac{1}{f'\big(f^{-1}(b)\big)}.$$`,
    },
    proof: {
      en: r`Differentiate $f\big(f^{-1}(x)\big)=x$ with the chain rule: $f'\big(f^{-1}(x)\big)\cdot\big(f^{-1}\big)'(x)=1$. Solve for $\big(f^{-1}\big)'$.`,
      ru: r`Дифференцируем $f\big(f^{-1}(x)\big)=x$ по цепному правилу: $f'\big(f^{-1}(x)\big)\cdot\big(f^{-1}\big)'(x)=1$, откуда и формула.`,
    },
    ex: {
      en: r`**2025 Final 1(xv).** $f(x)=e^x+x^3+x$, $f(0)=1$, $f'(x)=e^x+3x^2+1$, $f'(0)=2$:
$$\big(f^{-1}\big)'(1)=\frac1{f'(0)}=\frac12.$$
**2024 Final 1(viii):** $f=x^3-3x^2-1$, $x\ge2$: $f(3)=-1$, $f'(3)=9$, so $\big(f^{-1}\big)'(-1)=\frac19$.`,
      ru: r`**Финал 2025, 1(xv).** $f(x)=e^x+x^3+x$, $f(0)=1$, $f'(x)=e^x+3x^2+1$, $f'(0)=2$:
$$\big(f^{-1}\big)'(1)=\frac1{f'(0)}=\frac12.$$
**Финал 2024, 1(viii):** $f=x^3-3x^2-1$, $x\ge2$: $f(3)=-1$, $f'(3)=9$, значит $\big(f^{-1}\big)'(-1)=\frac19$.`,
    },
    pit: {
      en: r`Evaluate $f'$ at $a=f^{-1}(b)$, **not** at $b$. You almost never need a formula for $f^{-1}$: just find which $a$ gives $f(a)=b$ (try $0$, $1$, small integers).`,
      ru: r`$f'$ считается в $a=f^{-1}(b)$, **а не** в $b$. Формула $f^{-1}$ обычно не нужна: найдите $a$ с $f(a)=b$ (пробуйте $0$, $1$, маленькие целые).`,
    },
    tldr: {
      en: "Mirror the graph in y = x and the slope flips to its reciprocal.",
      ru: "Отразите график относительно y = x — наклон станет обратным числом.",
    },
    vis: {
      x: [-0.4, 3.6],
      y: [-0.4, 2.0],
      w: 320,
      h: 140,
      items: [
        { k: "fn", f: (x) => x, style: "faint" },
        {
          k: "fn",
          f: (x) => Math.exp(x / 2) - 1,
          from: -0.4,
          to: 2.1,
          style: "bold",
        },
        {
          k: "fn",
          f: (x) => 2 * Math.log(x + 1),
          from: -0.35,
          to: 3.6,
          style: "dash",
        },
        { k: "pt", at: [1, Math.exp(0.5) - 1] },
        { k: "pt", at: [Math.exp(0.5) - 1, 1] },
        { k: "txt", at: [2.1, 1.85], s: "f", italic: true },
        { k: "txt", at: [3.5, 1.55], s: "f⁻¹", anchor: "end", italic: true },
      ],
    },
    visCap: {
      en: "(a, b) on f mirrors to (b, a) on f⁻¹; rise and run swap, so slope m becomes 1/m.",
      ru: "(a, b) на f отражается в (b, a) на f⁻¹; подъём и шаг меняются местами — наклон m становится 1/m.",
    },
    drill: {
      q: {
        en: r`$f(x)=x^3+x$. $\big(f^{-1}\big)'(2)=\ ?$`,
        ru: r`$f(x)=x^3+x$. $\big(f^{-1}\big)'(2)=\ ?$`,
      },
      opts: [r`$\tfrac14$`, r`$\tfrac1{13}$`, r`$4$`, r`$\tfrac12$`],
      a: 0,
      why: {
        en: r`$f(1)=2$, $f'(1)=3+1=4$, so $\frac14$.`,
        ru: r`$f(1)=2$, $f'(1)=3+1=4$, ответ $\frac14$.`,
      },
    },
  },
  {
    id: "ln-exp",
    sec: "7.2",
    page: 282,
    name: {
      en: "ln, eˣ, aˣ & Logarithmic Differentiation",
      ru: "ln, eˣ, aˣ и логарифмическое дифференцирование",
    },
    hyp: {
      en: r`$x>0$ for $\ln x$; $a>0$, $a\ne1$; $u=u(x)$ differentiable.`,
      ru: r`$x>0$ для $\ln x$; $a>0$, $a\ne1$; $u=u(x)$ дифференцируема.`,
    },
    concl: {
      en: r`$$\frac{d}{dx}\ln|u|=\frac{u'}{u},\quad \frac{d}{dx}e^u=e^uu',\quad \frac{d}{dx}a^u=a^u\ln a\,u',\quad \frac{d}{dx}\log_au=\frac{u'}{u\ln a}.$$
**Log differentiation** for $y=f(x)^{g(x)}$: take $\ln y=g\ln f$, differentiate, multiply by $y$.`,
      ru: r`$$\frac{d}{dx}\ln|u|=\frac{u'}{u},\quad \frac{d}{dx}e^u=e^uu',\quad \frac{d}{dx}a^u=a^u\ln a\,u',\quad \frac{d}{dx}\log_au=\frac{u'}{u\ln a}.$$
**Лог. дифференцирование** для $y=f(x)^{g(x)}$: $\ln y=g\ln f$, дифференцируем, умножаем на $y$.`,
    },
    proof: {
      en: r`Thomas defines $\ln x=\int_1^x\frac{dt}t$, so $(\ln x)'=\frac1x$ by FTC 1. $e^x$ is the inverse of $\ln$, so $(e^x)'=\frac{1}{1/e^x}=e^x$. And $a^x=e^{x\ln a}$.`,
      ru: r`В Томасе $\ln x=\int_1^x\frac{dt}t$, поэтому $(\ln x)'=\frac1x$ по ОТА-1. $e^x$ — обратная к $\ln$: $(e^x)'=\frac{1}{1/e^x}=e^x$. И $a^x=e^{x\ln a}$.`,
    },
    ex: {
      en: r`**2024 Final 3(a).** $y=x^{\sin x}$: $\ln y=\sin x\ln x$, so
$$\frac{y'}{y}=\cos x\ln x+\frac{\sin x}{x}\ \Rightarrow\ y'=x^{\sin x}\Big(\cos x\ln x+\frac{\sin x}{x}\Big).$$
**2025 Final 4(i)** the same way: $\frac{d}{dx}(e^x-1)^x=(e^x-1)^x\Big[\ln(e^x-1)+\frac{xe^x}{e^x-1}\Big]$.`,
      ru: r`**Финал 2024, 3(a).** $y=x^{\sin x}$: $\ln y=\sin x\ln x$, поэтому
$$\frac{y'}{y}=\cos x\ln x+\frac{\sin x}{x}\ \Rightarrow\ y'=x^{\sin x}\Big(\cos x\ln x+\frac{\sin x}{x}\Big).$$
**Финал 2025, 4(i)** так же: $\frac{d}{dx}(e^x-1)^x=(e^x-1)^x\Big[\ln(e^x-1)+\frac{xe^x}{e^x-1}\Big]$.`,
    },
    pit: {
      en: r`$(x^x)'\ne x\cdot x^{x-1}$ (power rule needs a constant exponent) and $\ne x^x\ln x$ (exponential rule needs a constant base). Variable base **and** exponent ⇒ take logs.`,
      ru: r`$(x^x)'\ne x\cdot x^{x-1}$ (степенное правило — для постоянного показателя) и $\ne x^x\ln x$ (показательное — для постоянного основания). И основание, и показатель переменные ⇒ логарифмируем.`,
    },
    tldr: {
      en: "When the exponent moves, take ln to bring it down to earth.",
      ru: "Когда показатель «гуляет», возьмите ln — и он спустится вниз.",
    },
    vis: {
      x: [-2.2, 3.2],
      y: [-2.2, 3.2],
      w: 260,
      h: 260,
      items: [
        { k: "fn", f: (x) => x, style: "faint" },
        { k: "fn", f: Math.exp, style: "bold" },
        { k: "fn", f: Math.log, from: 0.01, style: "dash" },
        { k: "pt", at: [0, 1] },
        { k: "pt", at: [1, 0] },
        { k: "txt", at: [1.05, 3.0], s: "eˣ", italic: true },
        { k: "txt", at: [3.1, 0.85], s: "ln x", anchor: "end", italic: true },
      ],
    },
    visCap: {
      en: "eˣ is its own slope (slope 1 at (0, 1)); ln x is its mirror image with slope 1/x.",
      ru: "eˣ — сама себе наклон (наклон 1 в (0, 1)); ln x — её отражение с наклоном 1/x.",
    },
    drill: {
      q: { en: r`$\dfrac{d}{dx}x^x=\ ?$`, ru: r`$\dfrac{d}{dx}x^x=\ ?$` },
      opts: [r`$x^x(\ln x+1)$`, r`$x\cdot x^{x-1}$`, r`$x^x\ln x$`, r`$x^x$`],
      a: 0,
      why: {
        en: r`$\ln y=x\ln x\Rightarrow y'/y=\ln x+1$.`,
        ru: r`$\ln y=x\ln x\Rightarrow y'/y=\ln x+1$.`,
      },
    },
  },
  {
    id: "separable",
    sec: "7.4",
    page: 301,
    kind: "method",
    name: {
      en: "Separable Differential Equations",
      ru: "Дифференциальные уравнения с разделяющимися переменными",
    },
    hyp: {
      en: r`$\dfrac{dy}{dx}=g(x)\,H(y)$ with $g,H$ continuous.`,
      ru: r`$\dfrac{dy}{dx}=g(x)\,H(y)$, $g,H$ непрерывны.`,
    },
    concl: {
      en: r`Where $H(y)\ne0$:
$$\int\frac{dy}{H(y)}=\int g(x)\,dx+C.$$
Constant solutions $y=y_0$ with $H(y_0)=0$ may also exist. Exponential change $y'=ky$ gives $y=y_0e^{kt}$.`,
      ru: r`Там, где $H(y)\ne0$:
$$\int\frac{dy}{H(y)}=\int g(x)\,dx+C.$$
Также возможны постоянные решения $y=y_0$, где $H(y_0)=0$. Экспонента: $y'=ky\Rightarrow y=y_0e^{kt}$.`,
    },
    proof: {
      en: r`Divide by $H(y)$: $\frac{1}{H(y)}\frac{dy}{dx}=g(x)$. If $G'=\frac1H$, the left side is $\frac{d}{dx}G(y(x))$ (chain rule), so $G(y)=\int g\,dx+C$.`,
      ru: r`Делим на $H(y)$: $\frac{1}{H(y)}\frac{dy}{dx}=g(x)$. Если $G'=\frac1H$, слева $\frac{d}{dx}G(y(x))$ (цепное правило), значит $G(y)=\int g\,dx+C$.`,
    },
    ex: {
      en: r`**2025 Final Q11.** $\frac{dy}{dt}=-t(y-2)^2$, $y(2)=3$:
$$\int\frac{dy}{(y-2)^2}=-\int t\,dt\Rightarrow-\frac1{y-2}=-\frac{t^2}2+C.$$
At $t=2$, $y=3$: $C=1$. So $\frac1{y-2}=\frac{t^2-2}{2}$ and $y=2+\dfrac{2}{t^2-2}$ for $t>\sqrt2$.`,
      ru: r`**Финал 2025, Q11.** $\frac{dy}{dt}=-t(y-2)^2$, $y(2)=3$:
$$\int\frac{dy}{(y-2)^2}=-\int t\,dt\Rightarrow-\frac1{y-2}=-\frac{t^2}2+C.$$
При $t=2$, $y=3$: $C=1$. Тогда $\frac1{y-2}=\frac{t^2-2}{2}$ и $y=2+\dfrac{2}{t^2-2}$ при $t>\sqrt2$.`,
    },
    pit: {
      en: r`Put $+C$ **right after integrating**, before solving for $y$ (e.g. $\ln|y|=x^2+C\Rightarrow y=Ae^{x^2}$, not $e^{x^2}+C$). Don’t lose constant solutions when dividing by $H(y)$.`,
      ru: r`Ставьте $+C$ **сразу после интегрирования**, до выражения $y$ ($\ln|y|=x^2+C\Rightarrow y=Ae^{x^2}$, а не $e^{x^2}+C$). Не теряйте постоянные решения при делении на $H(y)$.`,
    },
    tldr: {
      en: "All the y’s to one side, all the x’s to the other, integrate both.",
      ru: "Все y — в одну сторону, все x — в другую, интегрируем обе части.",
    },
    vis: {
      x: [-2, 2],
      y: [-2.4, 2.4],
      items: [
        { k: "field", slope: (x, y) => x * y, nx: 13, ny: 9 },
        { k: "fn", f: (x) => 0.5 * Math.exp((x * x) / 2), style: "bold" },
        { k: "fn", f: (x) => -0.3 * Math.exp((x * x) / 2), style: "bold" },
        { k: "hline", y: 0, style: "solid" },
      ],
    },
    visCap: {
      en: "Slope field of y′ = xy with solutions y = Ce^{x²/2}; y = 0 is the constant solution.",
      ru: "Поле направлений y′ = xy и решения y = Ce^{x²/2}; y = 0 — постоянное решение.",
    },
    drill: {
      q: { en: r`General solution of $y'=xy$?`, ru: r`Общее решение $y'=xy$?` },
      opts: [r`$y=Ce^{x^2/2}$`, r`$y=e^{x^2/2}+C$`, r`$y=Cx^2$`, r`$y=Ce^{x}$`],
      a: 0,
      why: {
        en: r`$\ln|y|=\frac{x^2}2+C\Rightarrow y=Ae^{x^2/2}$.`,
        ru: r`$\ln|y|=\frac{x^2}2+C\Rightarrow y=Ae^{x^2/2}$.`,
      },
    },
  },
  {
    id: "lhopital",
    sec: "7.5",
    page: 312,
    name: { en: "L’Hôpital’s Rule", ru: "Правило Лопиталя" },
    hyp: {
      en: r`$f,g$ are differentiable near $a$, $g'(x)\ne0$ near $a$ ($x\ne a$), and $\frac fg$ is of the form $\frac00$ or $\frac\infty\infty$ at $a$ ($a$ may be $\pm\infty$).`,
      ru: r`$f,g$ дифференцируемы вблизи $a$, $g'(x)\ne0$ вблизи $a$ ($x\ne a$), и $\frac fg$ имеет вид $\frac00$ или $\frac\infty\infty$ ($a$ может быть $\pm\infty$).`,
    },
    concl: {
      en: r`$$\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}$$
provided the right-hand limit exists (or is $\pm\infty$). Other forms ($0\cdot\infty$, $\infty-\infty$, $1^\infty$, $0^0$, $\infty^0$) must first be rewritten as a quotient (use $\ln$ for powers).`,
      ru: r`$$\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)},$$
если правый предел существует (или $\pm\infty$). Остальные формы ($0\cdot\infty$, $\infty-\infty$, $1^\infty$, $0^0$, $\infty^0$) сначала приводим к дроби (для степеней — через $\ln$).`,
    },
    proof: {
      en: r`Uses **Cauchy’s MVT**: $\frac{f(x)-f(a)}{g(x)-g(a)}=\frac{f'(c)}{g'(c)}$ for some $c$ between $a$ and $x$. With $f(a)=g(a)=0$ this is $\frac{f(x)}{g(x)}=\frac{f'(c)}{g'(c)}$, and $c\to a$ as $x\to a$.`,
      ru: r`Через **теорему Коши**: $\frac{f(x)-f(a)}{g(x)-g(a)}=\frac{f'(c)}{g'(c)}$ для $c$ между $a$ и $x$. При $f(a)=g(a)=0$ это $\frac{f(x)}{g(x)}=\frac{f'(c)}{g'(c)}$, а $c\to a$.`,
    },
    ex: {
      en: r`**2025 Final 3(ii).** $\frac00$ three times:
$$\lim_{x\to0}\frac{2x-\sin2x}{\tan3x-3x}=\lim\frac{2-2\cos2x}{3\sec^23x-3}=\dots=\frac{4}{27}.$$
(Shortcut: $2x-\sin2x\sim\frac{(2x)^3}6$, $\tan3x-3x\sim\frac{(3x)^3}3$, ratio $\frac{8/6}{27/3}=\frac4{27}$.)

**2024 Final 2(c)** ($1^\infty$): $\ln L=\lim\frac{\ln\cos\sqrt x}{\sin x}=-\frac12$, so $L=e^{-1/2}$.`,
      ru: r`**Финал 2025, 3(ii).** Трижды $\frac00$:
$$\lim_{x\to0}\frac{2x-\sin2x}{\tan3x-3x}=\lim\frac{2-2\cos2x}{3\sec^23x-3}=\dots=\frac{4}{27}.$$
(Короче: $2x-\sin2x\sim\frac{(2x)^3}6$, $\tan3x-3x\sim\frac{(3x)^3}3$, отношение $\frac{8/6}{27/3}=\frac4{27}$.)

**Финал 2024, 2(c)** ($1^\infty$): $\ln L=\lim\frac{\ln\cos\sqrt x}{\sin x}=-\frac12$, значит $L=e^{-1/2}$.`,
    },
    pit: {
      en: r`Differentiate top and bottom **separately** — not the quotient rule! Check the form **every time** before reapplying. Some exams (midterm Q2) forbid it — know the algebraic tricks too.`,
      ru: r`Дифференцируйте числитель и знаменатель **отдельно** — не по правилу частного! Проверяйте вид неопределённости **каждый раз**. На мидтерме (Q2) Лопиталь запрещён — знайте и алгебраические приёмы.`,
    },
    tldr: {
      en: "In a 0/0 or ∞/∞ race, the winner is decided by the speeds f′ and g′.",
      ru: "В гонке 0/0 или ∞/∞ победителя определяют скорости f′ и g′.",
    },
    vis: {
      x: [-0.2, 1.6],
      y: [-0.3, 1.6],
      w: 300,
      h: 260,
      ticks: { x: [[0, "a"]] },
      items: [
        { k: "fn", f: (x) => Math.sin(2 * x), style: "bold" },
        { k: "fn", f: (x) => Math.tan(x), from: -0.2, to: 1.0, style: "dash" },
        { k: "fn", f: (x) => 2 * x, from: -0.1, to: 0.6, style: "faint" },
        { k: "fn", f: (x) => x, from: -0.1, to: 1.2, style: "faint" },
        { k: "pt", at: [0, 0] },
        { k: "txt", at: [0.82, 1.15], s: "f", italic: true },
        { k: "txt", at: [1.1, 1.55], s: "g", italic: true },
      ],
    },
    visCap: {
      en: "Both curves hit 0 at a. Near a they look like their tangent lines, so f/g ≈ f′(a)/g′(a) = 2/1.",
      ru: "Обе кривые проходят через 0 в a. Вблизи они как касательные, поэтому f/g ≈ f′(a)/g′(a) = 2/1.",
    },
    drill: {
      q: {
        en: r`$\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}=\ ?$`,
        ru: r`$\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}=\ ?$`,
      },
      opts: [r`$\tfrac12$`, r`$0$`, r`$1$`, r`$\infty$`],
      a: 0,
      why: {
        en: r`$\frac{\sin x}{2x}\to\frac12$.`,
        ru: r`$\frac{\sin x}{2x}\to\frac12$.`,
      },
    },
  },
  {
    id: "inverse-trig",
    sec: "7.6",
    page: 323,
    name: {
      en: "Inverse Trigonometric Functions",
      ru: "Обратные тригонометрические функции",
    },
    hyp: {
      en: r`Restricted domains: $\arcsin:[-1,1]\to[-\frac\pi2,\frac\pi2]$, $\arccos:[-1,1]\to[0,\pi]$, $\arctan:\mathbb R\to(-\frac\pi2,\frac\pi2)$.`,
      ru: r`Сужения: $\arcsin:[-1,1]\to[-\frac\pi2,\frac\pi2]$, $\arccos:[-1,1]\to[0,\pi]$, $\arctan:\mathbb R\to(-\frac\pi2,\frac\pi2)$.`,
    },
    concl: {
      en: r`$$(\arcsin u)'=\frac{u'}{\sqrt{1-u^2}},\quad(\arccos u)'=-\frac{u'}{\sqrt{1-u^2}},\quad(\arctan u)'=\frac{u'}{1+u^2},$$
$$(\operatorname{arcsec}u)'=\frac{u'}{|u|\sqrt{u^2-1}},\qquad \arcsin x+\arccos x=\frac\pi2,\qquad \arctan x+\operatorname{arccot}x=\frac\pi2.$$`,
      ru: r`$$(\arcsin u)'=\frac{u'}{\sqrt{1-u^2}},\quad(\arccos u)'=-\frac{u'}{\sqrt{1-u^2}},\quad(\arctan u)'=\frac{u'}{1+u^2},$$
$$(\operatorname{arcsec}u)'=\frac{u'}{|u|\sqrt{u^2-1}},\qquad \arcsin x+\arccos x=\frac\pi2,\qquad \arctan x+\operatorname{arccot}x=\frac\pi2.$$`,
    },
    proof: {
      en: r`If $y=\arcsin x$ then $\sin y=x$, so $\cos y\cdot y'=1$ and $y'=\frac1{\cos y}=\frac1{\sqrt{1-x^2}}$ (we take $\cos y\ge0$ because $y\in[-\frac\pi2,\frac\pi2]$).`,
      ru: r`Если $y=\arcsin x$, то $\sin y=x$, $\cos y\cdot y'=1$, $y'=\frac1{\cos y}=\frac1{\sqrt{1-x^2}}$ ($\cos y\ge0$, так как $y\in[-\frac\pi2,\frac\pi2]$).`,
    },
    ex: {
      en: r`**2025 Final 1(xiv).** For $x>1$ draw a right triangle with legs $2x$ and $x^2-1$, hypotenuse $x^2+1$. Then $\arcsin\frac{2x}{x^2+1}$ and $\arctan\frac{x^2-1}{2x}$ are the **two acute angles**:
$$\arcsin\frac{2x}{x^2+1}+\arctan\frac{x^2-1}{2x}=\frac\pi2.$$`,
      ru: r`**Финал 2025, 1(xiv).** При $x>1$ рисуем прямоугольный треугольник с катетами $2x$ и $x^2-1$, гипотенузой $x^2+1$. Тогда $\arcsin\frac{2x}{x^2+1}$ и $\arctan\frac{x^2-1}{2x}$ — **два острых угла**:
$$\arcsin\frac{2x}{x^2+1}+\arctan\frac{x^2-1}{2x}=\frac\pi2.$$`,
    },
    pit: {
      en: r`$\sin^{-1}x$ means $\arcsin x$, **not** $\frac1{\sin x}$. $\arcsin(\sin x)=x$ only for $x\in[-\frac\pi2,\frac\pi2]$. Note $(\operatorname{arccot}x)'=-\frac1{1+x^2}$ (2022 Final 2(ii)).`,
      ru: r`$\sin^{-1}x$ — это $\arcsin x$, **а не** $\frac1{\sin x}$. $\arcsin(\sin x)=x$ только при $x\in[-\frac\pi2,\frac\pi2]$. $(\operatorname{arccot}x)'=-\frac1{1+x^2}$ (финал 2022, 2(ii)).`,
    },
    tldr: {
      en: "An inverse trig function returns an angle — draw the triangle and read everything off it.",
      ru: "Обратная тригонометрическая функция возвращает угол — нарисуйте треугольник и читайте всё с него.",
    },
    vis: {
      x: [0, 4],
      y: [0, 3],
      axes: false,
      items: [
        {
          k: "poly",
          pts: [
            [0.5, 0.4],
            [3.3, 0.4],
            [3.3, 2.6],
          ],
          closed: true,
          style: "bold",
        },
        {
          k: "poly",
          pts: [
            [3.1, 0.4],
            [3.1, 0.6],
            [3.3, 0.6],
          ],
          style: "faint",
        },
        { k: "txt", at: [1.9, 0.15], s: "x² − 1", anchor: "middle" },
        { k: "txt", at: [3.4, 1.5], s: "2x" },
        { k: "txt", at: [1.75, 1.75], s: "x² + 1", anchor: "end" },
        { k: "txt", at: [0.95, 0.5], s: "θ", italic: true },
        { k: "txt", at: [3.05, 2.05], s: "φ", italic: true, anchor: "end" },
      ],
    },
    visCap: {
      en: "θ = arcsin(2x/(x²+1)) and φ = arctan((x²−1)/2x) are the two acute angles: θ + φ = π/2.",
      ru: "θ = arcsin(2x/(x²+1)) и φ = arctan((x²−1)/2x) — два острых угла: θ + φ = π/2.",
    },
    drill: {
      q: {
        en: r`$\dfrac{d}{dx}\arctan(2x)=\ ?$`,
        ru: r`$\dfrac{d}{dx}\arctan(2x)=\ ?$`,
      },
      opts: [
        r`$\dfrac{2}{1+4x^2}$`,
        r`$\dfrac{1}{1+4x^2}$`,
        r`$\dfrac{2}{1+2x^2}$`,
        r`$\dfrac{2}{\sqrt{1-4x^2}}$`,
      ],
      a: 0,
      why: {
        en: r`$\frac{u'}{1+u^2}$ with $u=2x$.`,
        ru: r`$\frac{u'}{1+u^2}$ при $u=2x$.`,
      },
    },
  },
  {
    id: "growth-rates",
    sec: "7.8",
    page: 335,
    kind: "definition",
    name: {
      en: "Relative Rates of Growth: o and O",
      ru: "Скорости роста: o и O",
    },
    hyp: {
      en: r`$f(x),g(x)>0$ for large $x$; consider $x\to\infty$.`,
      ru: r`$f(x),g(x)>0$ при больших $x$; рассматриваем $x\to\infty$.`,
    },
    concl: {
      en: r`- $f$ grows **faster** than $g$ if $\frac fg\to\infty$; the **same rate** if $\frac fg\to L\in(0,\infty)$.
- $f=o(g)$ if $\frac fg\to0$; $f=O(g)$ if $\frac fg\le M$ for large $x$.
- Ladder: $\ln x\ll x^p\ll a^x\ll x^x$ (for $p>0$, $a>1$); $e^{x^2}\gg e^x$.
- $f=o(g)\Rightarrow f=O(g)$; same rate $\Rightarrow f=O(g)$ and $g=O(f)$.`,
      ru: r`- $f$ растёт **быстрее** $g$, если $\frac fg\to\infty$; **с той же скоростью**, если $\frac fg\to L\in(0,\infty)$.
- $f=o(g)$, если $\frac fg\to0$; $f=O(g)$, если $\frac fg\le M$ при больших $x$.
- Лестница: $\ln x\ll x^p\ll a^x\ll x^x$ ($p>0$, $a>1$); $e^{x^2}\gg e^x$.
- $f=o(g)\Rightarrow f=O(g)$; одна скорость $\Rightarrow f=O(g)$ и $g=O(f)$.`,
    },
    proof: {
      en: r`Compare via limits, usually with L’Hôpital: $\frac{x^n}{e^x}\to\frac{n!}{e^x}\to0$; $\frac{\ln x}{x^p}\to\frac{1/x}{px^{p-1}}=\frac1{px^p}\to0$.`,
      ru: r`Сравниваем пределы, обычно по Лопиталю: $\frac{x^n}{e^x}\to\frac{n!}{e^x}\to0$; $\frac{\ln x}{x^p}\to\frac{1/x}{px^{p-1}}=\frac1{px^p}\to0$.`,
    },
    ex: {
      en: r`**2024 Final 1(x).** Fastest of $(1314x)^{\pi+2024}$, $e^x+48$, $e^{x^2}$, $x^x/3$: **(c)** $e^{x^2}$, since $x^x=e^{x\ln x}$ and $x\ln x=o(x^2)$.

**2024 Final 1(xi).** True: (a) $\arctan x=O(1)$, (b) $\ln\ln x=O(\ln x)$. False: (c), (d) ($x$ and $x+\ln x$ grow at the same rate, so not $o$).`,
      ru: r`**Финал 2024, 1(x).** Быстрее всех из $(1314x)^{\pi+2024}$, $e^x+48$, $e^{x^2}$, $x^x/3$: **(c)** $e^{x^2}$, так как $x^x=e^{x\ln x}$ и $x\ln x=o(x^2)$.

**Финал 2024, 1(xi).** Верно: (a) $\arctan x=O(1)$, (b) $\ln\ln x=O(\ln x)$. Неверно: (c), (d) ($x$ и $x+\ln x$ растут одинаково, значит не $o$).`,
    },
    pit: {
      en: r`Constants and lower-order terms don’t matter: $\log_2x$ and $\log_{10}x$ grow at the **same** rate. Careful with negative powers: $x^{-4}=o(x^{-2})$, so $x^{-2}+x^{-4}$ is **not** $O(x^{-4})$.`,
      ru: r`Константы и младшие члены не важны: $\log_2x$ и $\log_{10}x$ растут **одинаково**. При $x\to\infty$ $x^{-4}=o(x^{-2})$, поэтому $x^{-2}+x^{-4}\ne O(x^{-4})$.`,
    },
    tldr: {
      en: "log < power < exponential < xˣ — the race order never changes in the long run.",
      ru: "log < степень < экспонента < xˣ — в долгой гонке порядок не меняется.",
    },
    vis: {
      x: [0, 6],
      y: [0, 30],
      items: [
        { k: "fn", f: (x) => 3 * Math.log(x + 1), style: "faint" },
        { k: "fn", f: (x) => x * x, style: "dash" },
        { k: "fn", f: (x) => Math.exp(x) / 4, style: "bold" },
        { k: "txt", at: [5.9, 6.4], s: "ln", anchor: "end", size: 10 },
        { k: "txt", at: [5.4, 26], s: "x²", anchor: "end", size: 10 },
        { k: "txt", at: [4.5, 27], s: "eˣ", anchor: "end", size: 10 },
      ],
    },
    visCap: {
      en: "Early on x² beats eˣ/4, but the exponential always wins eventually; ln x is left far behind.",
      ru: "Вначале x² обгоняет eˣ/4, но экспонента в итоге всегда побеждает; ln x далеко позади.",
    },
    drill: {
      q: {
        en: r`As $x\to\infty$, which is true?`,
        ru: r`При $x\to\infty$ верно:`,
      },
      opts: [
        r`$x^{100}=o(e^x)$`,
        r`$e^x=o(x^{100})$`,
        r`$\ln x=O(1)$`,
        r`$x=o(2x)$`,
      ],
      a: 0,
      why: {
        en: r`$\frac{x^{100}}{e^x}\to0$ (L’Hôpital 100 times). $\ln x$ is unbounded; $x/(2x)\to\frac12\ne0$.`,
        ru: r`$\frac{x^{100}}{e^x}\to0$ (Лопиталь 100 раз). $\ln x$ не ограничен; $x/(2x)\to\frac12\ne0$.`,
      },
    },
  },
];
