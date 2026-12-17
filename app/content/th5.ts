import { r } from "@/lib/tex";
import type { TheoremInput } from "./theorems";

export const ch5: TheoremInput[] = [
  {
    id: "riemann-sums",
    sec: "5.2",
    page: 194,
    kind: "definition",
    name: {
      en: "Riemann Sums & the Definite Integral",
      ru: "Суммы Римана и определённый интеграл",
    },
    hyp: {
      en: r`$f$ is defined on $[a,b]$; $P$ is a partition $a=x_0<x_1<\dots<x_n=b$, $\Delta x_k=x_k-x_{k-1}$, and $c_k\in[x_{k-1},x_k]$.`,
      ru: r`$f$ определена на $[a,b]$; $P$ — разбиение $a=x_0<x_1<\dots<x_n=b$, $\Delta x_k=x_k-x_{k-1}$, $c_k\in[x_{k-1},x_k]$.`,
    },
    concl: {
      en: r`$$\int_a^bf(x)\,dx=\lim_{\|P\|\to0}\sum_{k=1}^nf(c_k)\,\Delta x_k.$$
With equal widths $\Delta x=\frac{b-a}{n}$ and right endpoints $x_k=a+k\Delta x$:
$$\int_a^bf(x)\,dx=\lim_{n\to\infty}\frac{b-a}{n}\sum_{k=1}^nf\!\left(a+k\tfrac{b-a}{n}\right).$$
Every **continuous** $f$ on $[a,b]$ is integrable (also: finitely many jumps are fine).`,
      ru: r`$$\int_a^bf(x)\,dx=\lim_{\|P\|\to0}\sum_{k=1}^nf(c_k)\,\Delta x_k.$$
При равных шагах $\Delta x=\frac{b-a}{n}$ и правых концах $x_k=a+k\Delta x$:
$$\int_a^bf(x)\,dx=\lim_{n\to\infty}\frac{b-a}{n}\sum_{k=1}^nf\!\left(a+k\tfrac{b-a}{n}\right).$$
Любая **непрерывная** на $[a,b]$ функция интегрируема (конечное число скачков тоже не мешает).`,
    },
    proof: {
      en: r`For continuous $f$, upper and lower sums squeeze together as the mesh shrinks (uniform continuity), so every choice of $c_k$ gives the same limit. Sum formulas you need: $\sum k=\frac{n(n+1)}2$, $\sum k^2=\frac{n(n+1)(2n+1)}6$.`,
      ru: r`Для непрерывной $f$ верхние и нижние суммы сжимаются при измельчении (равномерная непрерывность), и выбор $c_k$ не важен. Формулы: $\sum k=\frac{n(n+1)}2$, $\sum k^2=\frac{n(n+1)(2n+1)}6$.`,
    },
    ex: {
      en: r`**2026 Midterm 10.** Area under $x^2$ on $[0,2]$: $\Delta x=\frac2n$, $x_k=\frac{2k}n$,
$$R_n=\sum_{k=1}^n\frac{4k^2}{n^2}\cdot\frac2n=\frac{8}{n^3}\cdot\frac{n(n+1)(2n+1)}6\to\frac{16}{6}=\frac83.$$
$R_n$ **overestimates** since $x^2$ is increasing on $[0,2]$.

**2024 Final 2(d)** reads a sum as an integral: $\lim\frac1n\sum_{k=1}^ne^{k/n}=\int_0^1e^x\,dx=e-1$.`,
      ru: r`**Мидтерм 2026, 10.** Площадь под $x^2$ на $[0,2]$: $\Delta x=\frac2n$, $x_k=\frac{2k}n$,
$$R_n=\sum_{k=1}^n\frac{4k^2}{n^2}\cdot\frac2n=\frac{8}{n^3}\cdot\frac{n(n+1)(2n+1)}6\to\frac{16}{6}=\frac83.$$
$R_n$ **завышает**, так как $x^2$ возрастает на $[0,2]$.

**Финал 2024, 2(d)** — сумма как интеграл: $\lim\frac1n\sum_{k=1}^ne^{k/n}=\int_0^1e^x\,dx=e-1$.`,
    },
    pit: {
      en: r`To spot $\int$ in a limit of sums, identify $\Delta x$ (usually $\frac1n$) **and** the variable $x_k$ (usually $\frac kn$). Left/right sum over/under-estimates depend on **monotonicity**, not concavity.`,
      ru: r`Чтобы увидеть $\int$ в пределе суммы, найдите $\Delta x$ (обычно $\frac1n$) **и** $x_k$ (обычно $\frac kn$). Завышение/занижение левых/правых сумм зависит от **монотонности**, а не выпуклости.`,
    },
    tldr: {
      en: "Area = sum of thin rectangles, in the limit of infinitely many infinitely thin ones.",
      ru: "Площадь = сумма тонких прямоугольников в пределе, когда их бесконечно много.",
    },
    vis: {
      x: [-0.1, 2.2],
      y: [0, 4.4],
      ticks: { x: [[2, "2"]] },
      items: [
        { k: "rects", f: (x) => x * x, from: 0, to: 2, n: 8, rule: "right" },
        { k: "fn", f: (x) => x * x, from: 0, to: 2.1, style: "bold" },
        { k: "txt", at: [0.25, 3.6], s: "R₈ > ∫ x² dx" },
      ],
    },
    visCap: {
      en: "Right-endpoint rectangles stick out above an increasing curve: R_n overestimates, shrinking to 8/3.",
      ru: "Прямоугольники по правым концам торчат над возрастающей кривой: R_n завышает и стремится к 8/3.",
    },
    drill: {
      q: {
        en: r`$\displaystyle\lim_{n\to\infty}\frac1n\sum_{k=1}^n\Big(\frac kn\Big)^2=\ ?$`,
        ru: r`$\displaystyle\lim_{n\to\infty}\frac1n\sum_{k=1}^n\Big(\frac kn\Big)^2=\ ?$`,
      },
      opts: [r`$\tfrac13$`, r`$\tfrac12$`, r`$1$`, r`$\infty$`],
      a: 0,
      why: {
        en: r`It is $\int_0^1x^2\,dx=\frac13$.`,
        ru: r`Это $\int_0^1x^2\,dx=\frac13$.`,
      },
    },
  },
  {
    id: "definite-integral",
    sec: "5.3",
    page: 204,
    name: {
      en: "Properties of the Integral & Mean Value Theorem for Integrals",
      ru: "Свойства интеграла и теорема о среднем",
    },
    hyp: {
      en: r`$f,g$ are integrable on the intervals involved (for the MVT: $f$ **continuous** on $[a,b]$).`,
      ru: r`$f,g$ интегрируемы на нужных отрезках (для теоремы о среднем $f$ **непрерывна** на $[a,b]$).`,
    },
    concl: {
      en: r`- $\int_b^a f=-\int_a^b f$, $\int_a^a f=0$, $\int_a^b(kf\pm g)=k\int f\pm\int g$.
- Additivity: $\int_a^b f+\int_b^c f=\int_a^c f$.
- Max–min: $(b-a)\min f\le\int_a^b f\le(b-a)\max f$; if $f\le g$ then $\int f\le\int g$.
- Average value: $\operatorname{av}(f)=\frac{1}{b-a}\int_a^bf$, and (MVT) $f(c)=\operatorname{av}(f)$ for some $c\in[a,b]$.`,
      ru: r`- $\int_b^a f=-\int_a^b f$, $\int_a^a f=0$, $\int_a^b(kf\pm g)=k\int f\pm\int g$.
- Аддитивность: $\int_a^b f+\int_b^c f=\int_a^c f$.
- Оценка: $(b-a)\min f\le\int_a^b f\le(b-a)\max f$; если $f\le g$, то $\int f\le\int g$.
- Среднее значение: $\operatorname{av}(f)=\frac{1}{b-a}\int_a^bf$, и $f(c)=\operatorname{av}(f)$ для некоторого $c$.`,
    },
    proof: {
      en: r`The rules hold for every Riemann sum, so they hold in the limit. For the MVT: by the max–min inequality $\min f\le\operatorname{av}(f)\le\max f$, and by the IVT the continuous $f$ takes every value between its min and max.`,
      ru: r`Правила верны для каждой суммы Римана, значит, и в пределе. Теорема о среднем: $\min f\le\operatorname{av}(f)\le\max f$, а по IVT непрерывная $f$ принимает все промежуточные значения.`,
    },
    ex: {
      en: r`**2020 Final 10(ii).** Split where $\sin x$ changes sign:
$$\int_{-\pi/4}^{\pi/2}|\sin x|\,dx=\int_{-\pi/4}^0(-\sin x)\,dx+\int_0^{\pi/2}\sin x\,dx=\Big(1-\tfrac{\sqrt2}2\Big)+1=2-\tfrac{\sqrt2}2.$$
**2020 Final 1(iv):** average of $f'$ on $[1,3]$ is $\frac{f(3)-f(1)}{2}=\frac{5-1}{2}=2$.`,
      ru: r`**Финал 2020, 10(ii).** Делим там, где $\sin x$ меняет знак:
$$\int_{-\pi/4}^{\pi/2}|\sin x|\,dx=\int_{-\pi/4}^0(-\sin x)\,dx+\int_0^{\pi/2}\sin x\,dx=\Big(1-\tfrac{\sqrt2}2\Big)+1=2-\tfrac{\sqrt2}2.$$
**Финал 2020, 1(iv):** среднее $f'$ на $[1,3]$ равно $\frac{f(3)-f(1)}{2}=\frac{5-1}{2}=2$.`,
    },
    pit: {
      en: r`$\int|f|\ne\left|\int f\right|$ in general; split at the zeros. $\int fg\ne\int f\cdot\int g$. 2025 Final 1(x): $\int_0^1f=4$ does **not** give $\int_0^1\sqrt f=2$.`,
      ru: r`В общем $\int|f|\ne\left|\int f\right|$ — делите по нулям. $\int fg\ne\int f\cdot\int g$. Финал 2025, 1(x): из $\int_0^1f=4$ **не** следует $\int_0^1\sqrt f=2$.`,
    },
    tldr: {
      en: "The integral is a signed area that adds up piece by piece; the average height times the width gives the area.",
      ru: "Интеграл — площадь со знаком, складывается по кускам; средняя высота × ширина = площадь.",
    },
    vis: {
      x: [-0.1, 3.3],
      y: [0, 2.6],
      items: [
        {
          k: "area",
          f: (x) => 1 + 0.8 * Math.sin(1.7 * x) + 0.2 * x,
          from: 0.2,
          to: 3.1,
          tone: "light",
        },
        {
          k: "fn",
          f: (x) => 1 + 0.8 * Math.sin(1.7 * x) + 0.2 * x,
          from: 0.2,
          to: 3.1,
          style: "bold",
        },
        { k: "hline", y: 1.35, style: "dash" },
        { k: "txt", at: [3.25, 1.45], s: "av(f)", anchor: "end", size: 10 },
      ],
    },
    visCap: {
      en: "Flatten the area into a rectangle of the same width: its height is the average value, and the curve hits that height somewhere.",
      ru: "«Разровняйте» площадь в прямоугольник той же ширины: его высота — среднее значение, и кривая где-то её достигает.",
    },
    drill: {
      q: {
        en: r`Average value of $f(x)=x^2$ on $[0,3]$?`,
        ru: r`Среднее значение $f(x)=x^2$ на $[0,3]$?`,
      },
      opts: [r`$3$`, r`$9$`, r`$\tfrac92$`, r`$1$`],
      a: 0,
      why: {
        en: r`$\frac13\int_0^3x^2\,dx=\frac13\cdot9=3$.`,
        ru: r`$\frac13\int_0^3x^2\,dx=\frac13\cdot9=3$.`,
      },
    },
  },
  {
    id: "ftc1",
    sec: "5.4",
    page: 216,
    name: {
      en: "Fundamental Theorem of Calculus, Part 1",
      ru: "Основная теорема анализа, часть 1",
    },
    hyp: {
      en: r`$f$ is **continuous** on $[a,b]$ and $F(x)=\displaystyle\int_a^xf(t)\,dt$.`,
      ru: r`$f$ **непрерывна** на $[a,b]$ и $F(x)=\displaystyle\int_a^xf(t)\,dt$.`,
    },
    concl: {
      en: r`$F$ is continuous on $[a,b]$, differentiable on $(a,b)$, and
$$\frac{d}{dx}\int_a^xf(t)\,dt=f(x).$$
With variable limits (chain rule): $\dfrac{d}{dx}\displaystyle\int_{v(x)}^{u(x)}f(t)\,dt=f(u(x))\,u'(x)-f(v(x))\,v'(x)$.`,
      ru: r`$F$ непрерывна на $[a,b]$, дифференцируема на $(a,b)$ и
$$\frac{d}{dx}\int_a^xf(t)\,dt=f(x).$$
С переменными пределами: $\dfrac{d}{dx}\displaystyle\int_{v(x)}^{u(x)}f(t)\,dt=f(u(x))\,u'(x)-f(v(x))\,v'(x)$.`,
    },
    proof: {
      en: r`$$\frac{F(x+h)-F(x)}{h}=\frac1h\int_x^{x+h}f(t)\,dt=f(c_h)$$
for some $c_h$ between $x$ and $x+h$ (MVT for integrals). As $h\to0$, $c_h\to x$ and, by continuity, $f(c_h)\to f(x)$. $\blacksquare$ (2020 Final Q9 asks for exactly this.)`,
      ru: r`$$\frac{F(x+h)-F(x)}{h}=\frac1h\int_x^{x+h}f(t)\,dt=f(c_h)$$
для некоторого $c_h$ между $x$ и $x+h$ (теорема о среднем). При $h\to0$ $c_h\to x$, и по непрерывности $f(c_h)\to f(x)$. $\blacksquare$ (Финал 2020, Q9 — ровно это.)`,
    },
    ex: {
      en: r`**2025 Final 4(ii).** $f(x)=\displaystyle\int_{x^2}^{\cos x}\sin(t^3)\,dt$:
$$f'(x)=\sin(\cos^3x)\cdot(-\sin x)-\sin(x^6)\cdot2x.$$`,
      ru: r`**Финал 2025, 4(ii).** $f(x)=\displaystyle\int_{x^2}^{\cos x}\sin(t^3)\,dt$:
$$f'(x)=\sin(\cos^3x)\cdot(-\sin x)-\sin(x^6)\cdot2x.$$`,
    },
    pit: {
      en: r`Plug the **limit** into $f$ and multiply by the limit’s derivative; the lower limit comes with a **minus**. The variable $t$ inside is a dummy — the answer is in $x$.`,
      ru: r`Подставьте **предел** в $f$ и умножьте на его производную; нижний предел — со **знаком минус**. $t$ — немая переменная, ответ через $x$.`,
    },
    tldr: {
      en: "The speed at which the area grows is the height of the curve at the moving edge.",
      ru: "Скорость роста площади равна высоте кривой на движущемся краю.",
    },
    vis: {
      x: [-0.1, 3.4],
      y: [0, 2.4],
      ticks: {
        x: [
          [0.3, "a"],
          [2, "x"],
          [2.3, "x+h"],
        ],
      },
      items: [
        {
          k: "area",
          f: (x) => 0.9 + 0.5 * Math.sin(x) + 0.15 * x,
          from: 0.3,
          to: 2,
          tone: "light",
        },
        {
          k: "area",
          f: (x) => 0.9 + 0.5 * Math.sin(x) + 0.15 * x,
          from: 2,
          to: 2.3,
          tone: "dark",
        },
        {
          k: "fn",
          f: (x) => 0.9 + 0.5 * Math.sin(x) + 0.15 * x,
          style: "bold",
        },
        { k: "txt", at: [1.15, 0.6], s: "F(x)", anchor: "middle" },
        { k: "txt", at: [2.45, 0.35], s: "≈ f(x)·h", size: 10 },
      ],
    },
    visCap: {
      en: "Push x by h: the extra strip is about f(x)·h, so F′(x) = f(x).",
      ru: "Сдвигаем x на h: добавочная полоска ≈ f(x)·h, значит F′(x) = f(x).",
    },
    drill: {
      q: {
        en: r`$\dfrac{d}{dx}\displaystyle\int_0^{x^2}\cos t\,dt=\ ?$`,
        ru: r`$\dfrac{d}{dx}\displaystyle\int_0^{x^2}\cos t\,dt=\ ?$`,
      },
      opts: [
        r`$2x\cos(x^2)$`,
        r`$\cos(x^2)$`,
        r`$\sin(x^2)$`,
        r`$2x\sin(x^2)$`,
      ],
      a: 0,
      why: {
        en: r`$f(u(x))\,u'(x)=\cos(x^2)\cdot2x$.`,
        ru: r`$f(u(x))\,u'(x)=\cos(x^2)\cdot2x$.`,
      },
    },
  },
  {
    id: "ftc2",
    sec: "5.4",
    page: 218,
    name: {
      en: "Fundamental Theorem of Calculus, Part 2 (Net Change)",
      ru: "Основная теорема анализа, часть 2 (формула Ньютона–Лейбница)",
    },
    hyp: {
      en: r`$f$ is continuous on $[a,b]$ and $F$ is **any** antiderivative of $f$ on $[a,b]$.`,
      ru: r`$f$ непрерывна на $[a,b]$, $F$ — **любая** её первообразная на $[a,b]$.`,
    },
    concl: {
      en: r`$$\int_a^bf(x)\,dx=F(b)-F(a).$$
Net change: $\int_a^bF'(x)\,dx=F(b)-F(a)$. For velocity $v$: **displacement** $=\int v\,dt$, **distance** $=\int|v|\,dt$.`,
      ru: r`$$\int_a^bf(x)\,dx=F(b)-F(a).$$
Чистое изменение: $\int_a^bF'(x)\,dx=F(b)-F(a)$. Для скорости $v$: **перемещение** $=\int v\,dt$, **путь** $=\int|v|\,dt$.`,
    },
    proof: {
      en: r`By Part 1, $G(x)=\int_a^xf$ is an antiderivative, so $F=G+C$. Then $F(b)-F(a)=G(b)-G(a)=\int_a^bf-0$.`,
      ru: r`По части 1 $G(x)=\int_a^xf$ — первообразная, значит $F=G+C$. Тогда $F(b)-F(a)=G(b)-G(a)=\int_a^bf$.`,
    },
    ex: {
      en: r`**2023 Final Q11.** $v(t)=2t-t^2$ on $[0,3]$ (sign changes at $t=2$):
$$\text{position at }3=\int_0^3(2t-t^2)\,dt=\Big[t^2-\tfrac{t^3}3\Big]_0^3=0,$$
$$\text{distance}=\int_0^2v\,dt-\int_2^3v\,dt=\tfrac43+\tfrac43=\tfrac83\text{ m}.$$`,
      ru: r`**Финал 2023, Q11.** $v(t)=2t-t^2$ на $[0,3]$ (смена знака при $t=2$):
$$\text{координата при }t=3:\ \int_0^3(2t-t^2)\,dt=\Big[t^2-\tfrac{t^3}3\Big]_0^3=0,$$
$$\text{путь}=\int_0^2v\,dt-\int_2^3v\,dt=\tfrac43+\tfrac43=\tfrac83\text{ м}.$$`,
    },
    pit: {
      en: r`$F$ must be an antiderivative on the **whole** interval: $\int_{-1}^1\frac{dx}{x^2}\ne\big[-\tfrac1x\big]_{-1}^1=-2$ (it diverges — the integrand blows up at $0$).`,
      ru: r`$F$ должна быть первообразной на **всём** отрезке: $\int_{-1}^1\frac{dx}{x^2}\ne\big[-\tfrac1x\big]_{-1}^1=-2$ (интеграл расходится — разрыв в $0$).`,
    },
    tldr: {
      en: "To total up a rate, just compare the antiderivative at the two ends.",
      ru: "Чтобы сложить скорость за отрезок, сравните первообразную на концах.",
    },
    vis: {
      x: [-0.1, 3.2],
      y: [-3.4, 1.4],
      ticks: {
        x: [
          [2, "2"],
          [3, "3"],
        ],
      },
      items: [
        { k: "area", f: (t) => 2 * t - t * t, from: 0, to: 2, tone: "light" },
        { k: "area", f: (t) => 2 * t - t * t, from: 2, to: 3, tone: "dark" },
        { k: "fn", f: (t) => 2 * t - t * t, from: 0, to: 3.1, style: "bold" },
        { k: "txt", at: [1, 0.25], s: "+4/3", anchor: "middle" },
        { k: "txt", at: [2.45, -0.75], s: "−4/3", anchor: "middle" },
      ],
    },
    visCap: {
      en: "v = 2t − t²: forward 4/3, then back 4/3. Displacement 0, distance 8/3.",
      ru: "v = 2t − t²: вперёд 4/3, затем назад 4/3. Перемещение 0, путь 8/3.",
    },
    drill: {
      q: {
        en: r`$\displaystyle\int_0^{\pi/2}\cos x\,dx=\ ?$`,
        ru: r`$\displaystyle\int_0^{\pi/2}\cos x\,dx=\ ?$`,
      },
      opts: [r`$1$`, r`$0$`, r`$-1$`, r`$\tfrac\pi2$`],
      a: 0,
      why: { en: r`$\sin\frac\pi2-\sin0=1$.`, ru: r`$\sin\frac\pi2-\sin0=1$.` },
    },
  },
  {
    id: "substitution",
    sec: "5.5",
    page: 227,
    kind: "method",
    name: { en: "The Substitution Method", ru: "Метод замены переменной" },
    hyp: {
      en: r`$u=g(x)$ is differentiable (with $g'$ continuous for definite integrals) and $f$ is continuous on the range of $g$.`,
      ru: r`$u=g(x)$ дифференцируема (для определённого интеграла $g'$ непрерывна), $f$ непрерывна на множестве значений $g$.`,
    },
    concl: {
      en: r`$$\int f(g(x))\,g'(x)\,dx=\int f(u)\,du,\qquad \int_a^bf(g(x))\,g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du.$$`,
      ru: r`$$\int f(g(x))\,g'(x)\,dx=\int f(u)\,du,\qquad \int_a^bf(g(x))\,g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du.$$`,
    },
    proof: {
      en: r`If $F'=f$, the chain rule gives $\frac{d}{dx}F(g(x))=f(g(x))g'(x)$. So $F(g(x))$ is an antiderivative of the left side — that is $F(u)$ with $u=g(x)$.`,
      ru: r`Если $F'=f$, по цепному правилу $\frac{d}{dx}F(g(x))=f(g(x))g'(x)$. Значит, $F(g(x))=F(u)$ — первообразная левой части.`,
    },
    ex: {
      en: r`**2025 Final 8(i).** $u=\sin x$, $du=\cos x\,dx$, limits $0\to1$:
$$\int_0^{\pi/2}\frac{\cos x}{1+\sin^2x}\,dx=\int_0^1\frac{du}{1+u^2}=\arctan1=\frac\pi4.$$
**2024 Final 8(i):** $u=\sin\sqrt x$ gives $\int\frac{\cos\sqrt x}{\sqrt x\sin\sqrt x}dx=2\ln|\sin\sqrt x|+C$.`,
      ru: r`**Финал 2025, 8(i).** $u=\sin x$, $du=\cos x\,dx$, пределы $0\to1$:
$$\int_0^{\pi/2}\frac{\cos x}{1+\sin^2x}\,dx=\int_0^1\frac{du}{1+u^2}=\arctan1=\frac\pi4.$$
**Финал 2024, 8(i):** $u=\sin\sqrt x$ даёт $\int\frac{\cos\sqrt x}{\sqrt x\sin\sqrt x}dx=2\ln|\sin\sqrt x|+C$.`,
    },
    pit: {
      en: r`In a definite integral **change the limits** (or substitute back before plugging in) — never mix $u$-limits with an $x$-antiderivative. The leftover must be exactly $du$ up to a constant.`,
      ru: r`В определённом интеграле **меняйте пределы** (или возвращайтесь к $x$ перед подстановкой) — не смешивайте пределы по $u$ с функцией от $x$. Остаток должен быть ровно $du$ с точностью до константы.`,
    },
    tldr: {
      en: "Spot a function and its derivative side by side — rename the inside u and the mess collapses.",
      ru: "Видите функцию и её производную рядом — назовите внутренность u, и всё упростится.",
    },
    vis: {
      x: [-0.1, 1.7],
      y: [0, 1.2],
      ticks: { x: [[Math.PI / 2, "π/2"]] },
      items: [
        {
          k: "area",
          f: (x) => Math.cos(x) / (1 + Math.sin(x) ** 2),
          from: 0,
          to: Math.PI / 2,
          tone: "light",
        },
        {
          k: "fn",
          f: (x) => Math.cos(x) / (1 + Math.sin(x) ** 2),
          from: 0,
          to: Math.PI / 2,
          style: "bold",
        },
        { k: "fn", f: (u) => 1 / (1 + u * u), from: 0, to: 1, style: "dash" },
        { k: "txt", at: [1.0, 0.62], s: "1/(1+u²)", size: 10 },
        { k: "txt", at: [0.35, 0.35], s: "π/4", anchor: "middle" },
      ],
    },
    visCap: {
      en: "Different shapes, same area: the x-region (solid) and the u-region on [0, 1] (dashed) both have area π/4.",
      ru: "Разные фигуры, одна площадь: область по x (сплошная) и по u на [0, 1] (пунктир) обе равны π/4.",
    },
    drill: {
      q: {
        en: r`$\displaystyle\int 2x\,e^{x^2}\,dx=\ ?$`,
        ru: r`$\displaystyle\int 2x\,e^{x^2}\,dx=\ ?$`,
      },
      opts: [
        r`$e^{x^2}+C$`,
        r`$x^2e^{x^2}+C$`,
        r`$2e^{x^2}+C$`,
        r`$\frac{e^{x^3}}{3}+C$`,
      ],
      a: 0,
      why: {
        en: r`$u=x^2$, $du=2x\,dx$: $\int e^u\,du=e^u$.`,
        ru: r`$u=x^2$, $du=2x\,dx$: $\int e^u\,du=e^u$.`,
      },
    },
  },
  {
    id: "area-between",
    sec: "5.6",
    page: 235,
    name: { en: "Area Between Curves", ru: "Площадь между кривыми" },
    hyp: {
      en: r`$f$ and $g$ are continuous with $f(x)\ge g(x)$ on $[a,b]$.`,
      ru: r`$f$ и $g$ непрерывны, $f(x)\ge g(x)$ на $[a,b]$.`,
    },
    concl: {
      en: r`$$A=\int_a^b\big[f(x)-g(x)\big]\,dx\quad(\text{top}-\text{bottom}).$$
If curves cross, split at the intersections; with respect to $y$: $A=\int_c^d(\text{right}-\text{left})\,dy$.`,
      ru: r`$$A=\int_a^b\big[f(x)-g(x)\big]\,dx\quad(\text{верх}-\text{низ}).$$
Если кривые пересекаются — делим по точкам пересечения; по $y$: $A=\int_c^d(\text{право}-\text{лево})\,dy$.`,
    },
    proof: {
      en: r`A vertical strip at $x$ has height $f(x)-g(x)\ge0$ and width $dx$; summing strips is a Riemann sum for the integral.`,
      ru: r`Вертикальная полоска в точке $x$ имеет высоту $f(x)-g(x)\ge0$ и ширину $dx$; сумма полосок — сумма Римана.`,
    },
    ex: {
      en: r`**2022 Final Q7.** $y=2x^2+x-9$ and $y=x-1$ meet where $2x^2=8$, $x=\pm2$. The line is on top:
$$A=\int_{-2}^2\big[(x-1)-(2x^2+x-9)\big]dx=\int_{-2}^2(8-2x^2)\,dx=\frac{64}3.$$
**2024 Final Q6:** $\int_0^{\pi/2}(e^x-\cos x)\,dx=e^{\pi/2}-2$.`,
      ru: r`**Финал 2022, Q7.** $y=2x^2+x-9$ и $y=x-1$ пересекаются при $2x^2=8$, $x=\pm2$. Прямая сверху:
$$A=\int_{-2}^2\big[(x-1)-(2x^2+x-9)\big]dx=\int_{-2}^2(8-2x^2)\,dx=\frac{64}3.$$
**Финал 2024, Q6:** $\int_0^{\pi/2}(e^x-\cos x)\,dx=e^{\pi/2}-2$.`,
    },
    pit: {
      en: r`Area is never negative: if you get a negative number you had top and bottom swapped. Find **all** intersection points first.`,
      ru: r`Площадь не бывает отрицательной: получили минус — перепутали верх и низ. Сначала найдите **все** точки пересечения.`,
    },
    tldr: {
      en: "Area = ∫ (top − bottom). Find where they meet, then subtract.",
      ru: "Площадь = ∫ (верх − низ). Найдите пересечения и вычитайте.",
    },
    vis: {
      x: [-2.6, 2.6],
      y: [-9.8, 2.4],
      ticks: {
        x: [
          [-2, "−2"],
          [2, "2"],
        ],
      },
      items: [
        {
          k: "area",
          f: (x) => x - 1,
          g: (x) => 2 * x * x + x - 9,
          from: -2,
          to: 2,
          tone: "light",
        },
        { k: "fn", f: (x) => x - 1, style: "bold" },
        { k: "fn", f: (x) => 2 * x * x + x - 9, style: "bold" },
        {
          k: "seg",
          a: [0.6, 0.6 - 1],
          b: [0.6, 2 * 0.36 + 0.6 - 9],
          style: "dash",
        },
        { k: "txt", at: [0.7, -4.2], s: "top − bottom", size: 10 },
      ],
    },
    visCap: {
      en: "Each vertical strip has height (line − parabola); add up all strips between x = −2 and 2.",
      ru: "Каждая вертикальная полоска высотой (прямая − парабола); складываем от x = −2 до 2.",
    },
    drill: {
      q: {
        en: r`Area between $y=x$ and $y=x^2$ on $[0,1]$?`,
        ru: r`Площадь между $y=x$ и $y=x^2$ на $[0,1]$?`,
      },
      opts: [r`$\tfrac16$`, r`$\tfrac13$`, r`$\tfrac12$`, r`$\tfrac56$`],
      a: 0,
      why: {
        en: r`$\int_0^1(x-x^2)\,dx=\frac12-\frac13=\frac16$.`,
        ru: r`$\int_0^1(x-x^2)\,dx=\frac12-\frac13=\frac16$.`,
      },
    },
  },
];
