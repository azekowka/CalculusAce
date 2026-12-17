import { r } from "@/lib/tex";
import type { TheoremInput } from "./theorems";

export const ch2: TheoremInput[] = [
  {
    id: "limit-laws",
    sec: "2.2",
    page: 11,
    name: { en: "Limit Laws", ru: "Законы пределов (Limit Laws)" },
    hyp: {
      en: r`$L, M, c, k$ are real numbers and both limits exist and are **finite**:
$$\lim_{x\to c} f(x)=L,\qquad \lim_{x\to c} g(x)=M.$$
For the Quotient Rule we also need $M\neq 0$. For the Root Rule $n$ is a positive integer, and if $n$ is even we assume $f(x)\ge 0$ near $c$.`,
      ru: r`$L, M, c, k$ — действительные числа, оба предела существуют и **конечны**:
$$\lim_{x\to c} f(x)=L,\qquad \lim_{x\to c} g(x)=M.$$
Для Quotient Rule дополнительно нужно $M\neq 0$. Для Root Rule $n$ — натуральное; при чётном $n$ требуется $f(x)\ge 0$ вблизи $c$.`,
    },
    concl: {
      en: r`$$\lim(f\pm g)=L\pm M,\quad \lim kf=kL,\quad \lim fg=LM,$$
$$\lim\frac fg=\frac LM\ (M\ne0),\quad \lim f^n=L^n,\quad \lim\sqrt[n]{f}=\sqrt[n]{L}.$$
Consequence: polynomials and rational functions (denominator $\ne 0$) can be evaluated by **direct substitution**.`,
      ru: r`$$\lim(f\pm g)=L\pm M,\quad \lim kf=kL,\quad \lim fg=LM,$$
$$\lim\frac fg=\frac LM\ (M\ne0),\quad \lim f^n=L^n,\quad \lim\sqrt[n]{f}=\sqrt[n]{L}.$$
Следствие: предел многочлена и рациональной функции (знаменатель $\ne 0$) находится **прямой подстановкой**.`,
    },
    proof: {
      en: r`**Sum:** by the triangle inequality
$$|(f+g)-(L+M)|\le |f-L|+|g-M|,$$
and each term can be made $<\varepsilon/2$ by taking $x$ close enough to $c$.

**Product:** write $fg-LM=f\,(g-M)+M\,(f-L)$; $f$ is bounded near $c$, so both terms $\to 0$.

**Quotient:** if $M\ne0$, then $|g(x)|\ge |M|/2$ for $x$ near $c$, which bounds $\left|\tfrac1g-\tfrac1M\right|=\tfrac{|g-M|}{|g||M|}\le\tfrac{2|g-M|}{M^2}$. Power Rule = repeated Product Rule; Root Rule uses continuity of $\sqrt[n]{\cdot}$ (details: Thomas, Appendix 4).`,
      ru: r`**Сумма:** по неравенству треугольника
$$|(f+g)-(L+M)|\le |f-L|+|g-M|,$$
и каждое слагаемое делаем $<\varepsilon/2$, беря $x$ достаточно близко к $c$.

**Произведение:** $fg-LM=f\,(g-M)+M\,(f-L)$; $f$ ограничена вблизи $c$, оба слагаемых $\to0$.

**Частное:** при $M\ne0$ для $x$ рядом с $c$ имеем $|g(x)|\ge |M|/2$, откуда $\left|\tfrac1g-\tfrac1M\right|=\tfrac{|g-M|}{|g||M|}\le\tfrac{2|g-M|}{M^2}$. Power Rule — повтор Product Rule; Root Rule — непрерывность корня (подробно: Thomas, Appendix 4).`,
    },
    ex: {
      en: r`If $f\to 2$ and $g\to -3$ as $x\to c$, then
$$\lim_{x\to c}\frac{2f-g}{f+g}=\frac{2\cdot 2-(-3)}{2+(-3)}=\frac{7}{-1}=-7.$$
The denominator has the **nonzero** limit $-1$, so the Quotient Rule applies.`,
      ru: r`Если $f\to 2$ и $g\to -3$ при $x\to c$, то
$$\lim_{x\to c}\frac{2f-g}{f+g}=\frac{2\cdot 2-(-3)}{2+(-3)}=\frac{7}{-1}=-7.$$
Предел знаменателя $-1$ **ненулевой**, поэтому Quotient Rule применим.`,
    },
    pit: {
      en: r`If $g\to 0$ the Quotient Rule says **nothing**. Forms $\tfrac00$ and $\tfrac\infty\infty$ do not determine the limit by themselves — you must simplify (factor, conjugate, $\tfrac{\sin x}{x}$, L’Hôpital). These laws are for finite $L,M$; they are not arithmetic with the symbol $\infty$.`,
      ru: r`Если $g\to 0$, Quotient Rule **ничего не говорит**. Формы $\tfrac00$ и $\tfrac\infty\infty$ сами по себе не определяют результат — нужно упрощать (разложение, сопряжённое, $\tfrac{\sin x}{x}$, Лопиталь). Законы — для конечных $L,M$, а не арифметика с символом $\infty$.`,
    },
    tldr: {
      en: "Limits respect + − × ÷ — as long as everything is finite and you never divide by a zero limit.",
      ru: "Пределы уважают + − × ÷ — пока всё конечно и вы не делите на нулевой предел.",
    },
    vis: {
      x: [0, 4],
      y: [0, 3],
      ticks: { x: [[2, "c"]] },
      items: [
        {
          k: "fn",
          f: (x) => 0.8 + 0.2 * (x - 2) + 0.12 * (x - 2) ** 2,
          style: "dash",
        },
        { k: "fn", f: (x) => 1.3 - 0.25 * (x - 2), style: "dash" },
        {
          k: "fn",
          f: (x) => 2.1 - 0.05 * (x - 2) + 0.12 * (x - 2) ** 2,
          style: "bold",
        },
        { k: "vline", x: 2, style: "faint" },
        { k: "pt", at: [2, 0.8], open: true },
        { k: "pt", at: [2, 1.3], open: true },
        { k: "pt", at: [2, 2.1], open: true },
        { k: "txt", at: [3.55, 1.05], s: "f → L" },
        { k: "txt", at: [3.4, 0.72], s: "g → M" },
        { k: "txt", at: [3.1, 2.45], s: "f+g → L+M" },
      ],
    },
    visCap: {
      en: "Heights add: if f heads to L and g heads to M, then f+g heads to L+M.",
      ru: "Высоты складываются: если f → L и g → M, то f+g → L+M.",
    },
    drill: {
      q: {
        en: r`$\lim_{x\to1}f(x)=3$ and $\lim_{x\to1}g(x)=0$. Which limit is **guaranteed**?`,
        ru: r`$\lim_{x\to1}f(x)=3$ и $\lim_{x\to1}g(x)=0$. Какой предел **гарантирован**?`,
      },
      opts: [
        r`$\lim fg=0$`,
        r`$\lim \frac fg=\infty$`,
        r`$\lim\frac fg$ does not exist`,
        r`$\lim (f^2-g)=6$`,
      ],
      a: 0,
      why: {
        en: r`Product Rule: $3\cdot 0=0$. For $f/g$ the denominator’s limit is $0$, so the Quotient Rule is silent (it could be $\pm\infty$ or DNE). $f^2-g\to 9$.`,
        ru: r`Product Rule: $3\cdot 0=0$. Для $f/g$ предел знаменателя равен $0$ — Quotient Rule молчит ($\pm\infty$ или не существует). $f^2-g\to 9$.`,
      },
    },
  },
  {
    id: "sandwich",
    sec: "2.2",
    page: 15,
    name: {
      en: "The Sandwich Theorem",
      ru: "Теорема о двух милиционерах (Sandwich)",
    },
    hyp: {
      en: r`$g(x)\le f(x)\le h(x)$ for all $x$ in some open interval containing $c$, except possibly at $x=c$, and
$$\lim_{x\to c}g(x)=\lim_{x\to c}h(x)=L.$$`,
      ru: r`$g(x)\le f(x)\le h(x)$ для всех $x$ из некоторого открытого интервала, содержащего $c$ (кроме, возможно, $x=c$), и
$$\lim_{x\to c}g(x)=\lim_{x\to c}h(x)=L.$$`,
    },
    concl: { en: r`$$\lim_{x\to c}f(x)=L.$$`, ru: r`$$\lim_{x\to c}f(x)=L.$$` },
    proof: {
      en: r`Given $\varepsilon>0$, pick $\delta$ so small that for $0<|x-c|<\delta$ both $g$ and $h$ lie within $\varepsilon$ of $L$. Then
$$L-\varepsilon<g(x)\le f(x)\le h(x)<L+\varepsilon,$$
so $|f(x)-L|<\varepsilon$.`,
      ru: r`Для $\varepsilon>0$ выберем $\delta$ так, чтобы при $0<|x-c|<\delta$ и $g$, и $h$ отличались от $L$ меньше чем на $\varepsilon$. Тогда
$$L-\varepsilon<g(x)\le f(x)\le h(x)<L+\varepsilon,$$
т.е. $|f(x)-L|<\varepsilon$.`,
    },
    ex: {
      en: r`**2025 Final 3(i).** Since $\left|\sin\frac{1}{x-2025}\right|\le 1$,
$$0\le\left|\sqrt{x-2025}\,\sin\tfrac{1}{x-2025}\right|\le\sqrt{x-2025}\xrightarrow[x\to2025^+]{}0,$$
so the limit is $0$.`,
      ru: r`**Финал 2025, 3(i).** Так как $\left|\sin\frac{1}{x-2025}\right|\le 1$,
$$0\le\left|\sqrt{x-2025}\,\sin\tfrac{1}{x-2025}\right|\le\sqrt{x-2025}\xrightarrow[x\to2025^+]{}0,$$
значит, предел равен $0$.`,
    },
    pit: {
      en: r`Both bounds must have the **same** limit. “$-1\le\sin(1/x)\le1$” alone proves nothing about $\lim\sin(1/x)$ (it does not exist) — you need a factor that kills the oscillation.`,
      ru: r`Оба ограничения должны иметь **один и тот же** предел. Одно лишь «$-1\le\sin(1/x)\le1$» ничего не доказывает про $\lim\sin(1/x)$ (его нет) — нужен множитель, гасящий колебания.`,
    },
    tldr: {
      en: "Trap f between two functions heading to the same place — f has nowhere else to go.",
      ru: "Зажми f между двумя функциями с одинаковым пределом — деваться ей некуда.",
    },
    vis: {
      x: [-1, 1],
      y: [-1, 1],
      items: [
        { k: "fn", f: (x) => x * x, style: "dash" },
        { k: "fn", f: (x) => -x * x, style: "dash" },
        { k: "fn", f: (x) => x * x * Math.sin(1 / x), style: "solid" },
        { k: "pt", at: [0, 0] },
        { k: "txt", at: [0.55, 0.55], s: "h = x²" },
        { k: "txt", at: [0.5, -0.6], s: "g = −x²" },
        { k: "txt", at: [-0.95, 0.15], s: "f = x² sin(1/x)" },
      ],
    },
    visCap: {
      en: "f wiggles, but the two “walls” squeeze it to 0.",
      ru: "f колеблется, но две «стенки» сжимают её к 0.",
    },
    drill: {
      q: {
        en: r`Which inequality proves $\lim_{x\to0}x\cos(1/x)=0$?`,
        ru: r`Какое неравенство доказывает $\lim_{x\to0}x\cos(1/x)=0$?`,
      },
      opts: [
        r`$-|x|\le x\cos(1/x)\le|x|$`,
        r`$-1\le x\cos(1/x)\le1$`,
        r`$0\le x\cos(1/x)\le x$`,
        r`$-x^2\le x\cos(1/x)\le x^2$`,
      ],
      a: 0,
      why: {
        en: r`$|x\cos(1/x)|\le|x|$ and $\pm|x|\to0$. The bounds $\pm1$ don’t share the limit; the other two inequalities are false for some $x$.`,
        ru: r`$|x\cos(1/x)|\le|x|$ и $\pm|x|\to0$. Границы $\pm1$ имеют разные пределы; два других неравенства неверны при некоторых $x$.`,
      },
    },
  },
  {
    id: "one-sided",
    sec: "2.4",
    page: 21,
    name: { en: "One-Sided Limits", ru: "Односторонние пределы" },
    hyp: {
      en: r`$f$ is defined on an open interval containing $c$, except possibly at $c$ itself.`,
      ru: r`$f$ определена на открытом интервале, содержащем $c$, кроме, возможно, самой точки $c$.`,
    },
    concl: {
      en: r`$$\lim_{x\to c}f(x)=L\iff \lim_{x\to c^-}f(x)=L\ \text{ and }\ \lim_{x\to c^+}f(x)=L.$$`,
      ru: r`$$\lim_{x\to c}f(x)=L\iff \lim_{x\to c^-}f(x)=L\ \text{ и }\ \lim_{x\to c^+}f(x)=L.$$`,
    },
    proof: {
      en: r`($\Rightarrow$) A $\delta$ that works for $0<|x-c|<\delta$ works on each side.
($\Leftarrow$) If $\delta_1$ works on the left and $\delta_2$ on the right, $\delta=\min(\delta_1,\delta_2)$ works for both sides at once.`,
      ru: r`($\Rightarrow$) $\delta$ для $0<|x-c|<\delta$ годится и для каждой стороны.
($\Leftarrow$) Если $\delta_1$ годится слева, а $\delta_2$ справа, то $\delta=\min(\delta_1,\delta_2)$ годится сразу для обеих сторон.`,
    },
    ex: {
      en: r`**2024 Final 1(iii).** $h(x)=\frac{|x|}{x}$ equals $-1$ for $x<0$ and $1$ for $x>0$:
$$\lim_{x\to0^-}h=-1\ne 1=\lim_{x\to0^+}h.$$
No choice of $h(0)$ makes $h$ continuous on $(-\infty,\infty)$ — **False**.`,
      ru: r`**Финал 2024, 1(iii).** $h(x)=\frac{|x|}{x}$ равна $-1$ при $x<0$ и $1$ при $x>0$:
$$\lim_{x\to0^-}h=-1\ne 1=\lim_{x\to0^+}h.$$
Никакое значение $h(0)$ не сделает $h$ непрерывной на $(-\infty,\infty)$ — **False**.`,
    },
    pit: {
      en: r`The value $f(c)$ plays **no role** in the limit. At an endpoint of the domain (e.g. $\sqrt x$ at $0$) only a one-sided limit makes sense — that is fine.`,
      ru: r`Значение $f(c)$ **не влияет** на предел. На краю области определения (например, $\sqrt x$ в $0$) имеет смысл только односторонний предел — это нормально.`,
    },
    tldr: {
      en: "The limit exists exactly when the left road and the right road arrive at the same point.",
      ru: "Предел существует ровно тогда, когда дорога слева и дорога справа приходят в одну точку.",
    },
    vis: {
      x: [-2, 2],
      y: [-1.6, 1.6],
      items: [
        { k: "fn", f: () => -1, from: -2, to: -0.02, style: "bold" },
        { k: "fn", f: () => 1, from: 0.02, to: 2, style: "bold" },
        { k: "pt", at: [0, -1], open: true },
        { k: "pt", at: [0, 1], open: true },
        { k: "txt", at: [-1.9, -0.7], s: "lim₋ = −1" },
        { k: "txt", at: [0.9, 1.3], s: "lim₊ = 1" },
      ],
    },
    visCap: {
      en: "|x|/x: two different arrivals — no two-sided limit.",
      ru: "|x|/x: две разные точки прибытия — двустороннего предела нет.",
    },
    drill: {
      q: {
        en: r`For $f(x)=\lfloor x\rfloor$ (floor), the pair $\left(\lim_{x\to2^-}f,\ \lim_{x\to2^+}f\right)$ is`,
        ru: r`Для $f(x)=\lfloor x\rfloor$ (целая часть) пара $\left(\lim_{x\to2^-}f,\ \lim_{x\to2^+}f\right)$ равна`,
      },
      opts: ["$(1,\\,2)$", "$(2,\\,2)$", "$(2,\\,1)$", "$(1,\\,1)$"],
      a: 0,
      why: {
        en: r`Just left of $2$ the floor is $1$; from the right it is $2$. One-sided limits differ, so $\lim_{x\to2}\lfloor x\rfloor$ does not exist.`,
        ru: r`Чуть левее $2$ целая часть равна $1$, правее — $2$. Односторонние пределы различны, $\lim_{x\to2}\lfloor x\rfloor$ не существует.`,
      },
    },
  },
  {
    id: "sin-x-over-x",
    sec: "2.4",
    page: 23,
    name: {
      en: r`The Limit $\frac{\sin\theta}{\theta}\to 1$`,
      ru: r`Замечательный предел $\frac{\sin\theta}{\theta}\to 1$`,
    },
    hyp: {
      en: r`$\theta$ is measured in **radians**.`,
      ru: r`$\theta$ измеряется в **радианах**.`,
    },
    concl: {
      en: r`$$\lim_{\theta\to0}\frac{\sin\theta}{\theta}=1,\qquad \lim_{h\to0}\frac{\cos h-1}{h}=0,\qquad \lim_{h\to0}\frac{1-\cos h}{h^2}=\frac12.$$`,
      ru: r`$$\lim_{\theta\to0}\frac{\sin\theta}{\theta}=1,\qquad \lim_{h\to0}\frac{\cos h-1}{h}=0,\qquad \lim_{h\to0}\frac{1-\cos h}{h^2}=\frac12.$$`,
    },
    proof: {
      en: r`For $0<\theta<\frac\pi2$ compare areas in the unit circle: triangle $\subset$ sector $\subset$ big triangle,
$$\tfrac12\sin\theta<\tfrac12\theta<\tfrac12\tan\theta\ \Longrightarrow\ \cos\theta<\frac{\sin\theta}{\theta}<1.$$
Sandwich: $\cos\theta\to1$. Since $\frac{\sin\theta}\theta$ is even, the left limit is the same. Then $\frac{1-\cos h}{h^2}=\frac{\sin^2h}{h^2(1+\cos h)}\to\frac12$.`,
      ru: r`При $0<\theta<\frac\pi2$ сравним площади в единичной окружности: треугольник $\subset$ сектор $\subset$ большой треугольник,
$$\tfrac12\sin\theta<\tfrac12\theta<\tfrac12\operatorname{tg}\theta\ \Longrightarrow\ \cos\theta<\frac{\sin\theta}{\theta}<1.$$
По теореме Sandwich ($\cos\theta\to1$). Функция чётная, поэтому слева то же. Далее $\frac{1-\cos h}{h^2}=\frac{\sin^2h}{h^2(1+\cos h)}\to\frac12$.`,
    },
    ex: {
      en: r`$$\lim_{x\to0}\frac{\sin 5x}{\sin 3x}=\lim_{x\to0}\frac{\sin5x}{5x}\cdot\frac{3x}{\sin 3x}\cdot\frac53=1\cdot1\cdot\frac53=\frac53.$$
**2026 Midterm 2(i)** (no L’Hôpital allowed!): put $t=x-\pi$, then $\tan3x=\tan3t$, $\sin2x=\sin2t$, so $\lim\frac{\tan3x}{\sin2x}=\frac32$.`,
      ru: r`$$\lim_{x\to0}\frac{\sin 5x}{\sin 3x}=\lim_{x\to0}\frac{\sin5x}{5x}\cdot\frac{3x}{\sin 3x}\cdot\frac53=\frac53.$$
**Мидтерм 2026, 2(i)** (Лопиталь запрещён!): $t=x-\pi$, тогда $\tan3x=\tan3t$, $\sin2x=\sin2t$, и $\lim\frac{\tan3x}{\sin2x}=\frac32$.`,
    },
    pit: {
      en: r`The argument must **match**: $\frac{\sin 7x}{x}\to7$, not $1$. And $\lim_{x\to\infty}\frac{\sin x}{x}=0$ (Sandwich), not $1$. In degrees the limit is $\frac{\pi}{180}$.`,
      ru: r`Аргументы должны **совпадать**: $\frac{\sin 7x}{x}\to7$, а не $1$. А $\lim_{x\to\infty}\frac{\sin x}{x}=0$ (Sandwich), не $1$. В градусах предел равен $\frac{\pi}{180}$.`,
    },
    tldr: {
      en: "Near zero, sin θ is basically θ — as long as θ is in radians.",
      ru: "Около нуля sin θ — это почти θ (только в радианах).",
    },
    vis: {
      x: [-9, 9],
      y: [-0.4, 1.3],
      items: [
        { k: "hline", y: 1, style: "dash" },
        {
          k: "fn",
          f: (x) => (Math.abs(x) < 1e-9 ? Number.NaN : Math.sin(x) / x),
          style: "bold",
        },
        { k: "pt", at: [0, 1], open: true },
        { k: "txt", at: [1.2, 1.1], s: "y = 1" },
        { k: "txt", at: [3.5, 0.35], s: "sin θ / θ" },
      ],
      labels: { x: "θ" },
    },
    visCap: {
      en: "A hole at θ = 0, but the curve is heading straight to 1.",
      ru: "В θ = 0 «дырка», но кривая идёт ровно к 1.",
    },
    drill: {
      q: {
        en: r`$\lim_{x\to0}\dfrac{\sin 7x}{2x}=$`,
        ru: r`$\lim_{x\to0}\dfrac{\sin 7x}{2x}=$`,
      },
      opts: ["$\\frac72$", "$1$", "$\\frac27$", "$0$"],
      a: 0,
      why: {
        en: r`$\frac{\sin7x}{2x}=\frac72\cdot\frac{\sin7x}{7x}\to\frac72$.`,
        ru: r`$\frac{\sin7x}{2x}=\frac72\cdot\frac{\sin7x}{7x}\to\frac72$.`,
      },
    },
  },
  {
    id: "continuity",
    sec: "2.5",
    page: 28,
    name: {
      en: "Continuity Test & Algebra of Continuous Functions",
      ru: "Непрерывность: тест и свойства",
    },
    hyp: {
      en: r`**Test.** $f$ is continuous at an interior point $c$ iff (1) $f(c)$ exists, (2) $\lim_{x\to c}f(x)$ exists, (3) $\lim_{x\to c}f(x)=f(c)$.
**Algebra.** $f,g$ continuous at $c$; for compositions $f$ continuous at $c$ and $g$ continuous at $f(c)$.`,
      ru: r`**Тест.** $f$ непрерывна во внутренней точке $c$ $\iff$ (1) $f(c)$ определена, (2) $\lim_{x\to c}f(x)$ существует, (3) $\lim_{x\to c}f(x)=f(c)$.
**Свойства.** $f,g$ непрерывны в $c$; для композиции $f$ непрерывна в $c$, а $g$ — в $f(c)$.`,
    },
    concl: {
      en: r`$f\pm g,\ kf,\ fg,\ f/g\ (g(c)\ne0),\ f^n,\ \sqrt[n]f$ and $g\circ f$ are continuous at $c$. Moreover, if $g$ is continuous at $b=\lim_{x\to c} f(x)$:
$$\lim_{x\to c}g(f(x))=g\Big(\lim_{x\to c}f(x)\Big).$$`,
      ru: r`$f\pm g,\ kf,\ fg,\ f/g\ (g(c)\ne0),\ f^n,\ \sqrt[n]f$ и $g\circ f$ непрерывны в $c$. Кроме того, если $g$ непрерывна в $b=\lim_{x\to c} f(x)$:
$$\lim_{x\to c}g(f(x))=g\Big(\lim_{x\to c}f(x)\Big).$$`,
    },
    proof: {
      en: r`Each statement is a Limit Law applied at $c$, e.g. $\lim(f+g)=f(c)+g(c)=(f+g)(c)$. For compositions: given $\varepsilon$, continuity of $g$ gives $\eta$ with $|u-b|<\eta\Rightarrow|g(u)-g(b)|<\varepsilon$; then choose $\delta$ so that $|f(x)-b|<\eta$.`,
      ru: r`Каждое утверждение — Limit Law в точке $c$, напр. $\lim(f+g)=f(c)+g(c)=(f+g)(c)$. Для композиции: по $\varepsilon$ непрерывность $g$ даёт $\eta$: $|u-b|<\eta\Rightarrow|g(u)-g(b)|<\varepsilon$; затем выбираем $\delta$, чтобы $|f(x)-b|<\eta$.`,
    },
    ex: {
      en: r`**2026 Midterm 1(iii).** $H(x)=\frac{\sin2x}{x}$ for $x<0$, $H(0)=5$, $H(x)=\frac{1-\cos2x}{x^2}$ for $x>0$.
$$\lim_{x\to0^-}H=2,\qquad \lim_{x\to0^+}H=\lim\frac{2\sin^2x}{x^2}=2.$$
The limit exists ($=2$) but $\ne H(0)=5$: a **removable** discontinuity — **True**.`,
      ru: r`**Мидтерм 2026, 1(iii).** $H(x)=\frac{\sin2x}{x}$ при $x<0$, $H(0)=5$, $H(x)=\frac{1-\cos2x}{x^2}$ при $x>0$.
$$\lim_{x\to0^-}H=2,\qquad \lim_{x\to0^+}H=\lim\frac{2\sin^2x}{x^2}=2.$$
Предел существует ($=2$), но $\ne H(0)=5$: **устранимый** разрыв — **True**.`,
    },
    pit: {
      en: r`“Defined at $c$” is not enough — all three conditions are needed. Removable (limit exists) vs jump (one-sided limits differ) vs infinite (vertical asymptote). $\frac1x$ **is** continuous on its domain.`,
      ru: r`«Определена в $c$» недостаточно — нужны все три условия. Устранимый (предел есть) vs скачок (односторонние различны) vs бесконечный (вертикальная асимптота). $\frac1x$ **непрерывна** на своей области.`,
    },
    tldr: {
      en: "Continuous means no surprises: the value you land on equals the value you were heading to.",
      ru: "Непрерывность — без сюрпризов: значение совпадает с тем, куда ты шёл.",
    },
    vis: {
      x: [-2, 2],
      y: [0, 6],
      items: [
        {
          k: "fn",
          f: (x) =>
            x < 0
              ? Math.abs(x) < 1e-6
                ? 2
                : Math.sin(2 * x) / x
              : Math.abs(x) < 1e-6
                ? 2
                : (1 - Math.cos(2 * x)) / (x * x),
          from: -2,
          to: 2,
          style: "bold",
        },
        { k: "pt", at: [0, 2], open: true },
        { k: "pt", at: [0, 5] },
        { k: "seg", a: [0, 4.75], b: [0, 2.3], style: "dash", arrow: true },
        { k: "txt", at: [0.12, 5.1], s: "H(0) = 5" },
        { k: "txt", at: [0.18, 1.6], s: "lim = 2" },
      ],
    },
    visCap: {
      en: "Removable discontinuity: move one point and the hole is fixed.",
      ru: "Устранимый разрыв: переставь одну точку — и дыра закрыта.",
    },
    drill: {
      q: {
        en: r`For which $k$ is $f(x)=\begin{cases}x^2-1,&x<3\\ 2kx,&x\ge3\end{cases}$ continuous?`,
        ru: r`При каком $k$ функция $f(x)=\begin{cases}x^2-1,&x<3\\ 2kx,&x\ge3\end{cases}$ непрерывна?`,
      },
      opts: [
        "$k=\\frac43$",
        "$k=8$",
        "$k=\\frac34$",
        { en: "no such k", ru: "такого k нет" },
      ],
      a: 0,
      why: {
        en: r`Match at $x=3$: $3^2-1=8=6k\Rightarrow k=\frac43$.`,
        ru: r`Склеиваем в $x=3$: $3^2-1=8=6k\Rightarrow k=\frac43$.`,
      },
    },
  },
  {
    id: "ivt",
    sec: "2.5",
    page: 33,
    name: {
      en: "Intermediate Value Theorem",
      ru: "Теорема о промежуточном значении (IVT)",
    },
    hyp: {
      en: r`$f$ is continuous on the **closed** interval $[a,b]$, and $y_0$ is any value between $f(a)$ and $f(b)$.`,
      ru: r`$f$ непрерывна на **отрезке** $[a,b]$, а $y_0$ — любое число между $f(a)$ и $f(b)$.`,
    },
    concl: {
      en: r`$y_0=f(c)$ for some $c\in[a,b]$. In particular, if $f(a)$ and $f(b)$ have opposite signs, $f$ has a zero in $(a,b)$.`,
      ru: r`$y_0=f(c)$ для некоторого $c\in[a,b]$. В частности, если $f(a)$ и $f(b)$ разных знаков, у $f$ есть корень в $(a,b)$.`,
    },
    proof: {
      en: r`(Sketch; uses completeness of $\mathbb R$.) Say $f(a)<y_0<f(b)$. Let $c=\sup\{x\in[a,b]:f(x)<y_0\}$. If $f(c)<y_0$, continuity keeps $f<y_0$ slightly to the right of $c$ — contradicting “sup”. If $f(c)>y_0$, then $f>y_0$ slightly to the left of $c$, so a smaller upper bound exists — contradiction. Hence $f(c)=y_0$.`,
      ru: r`(Набросок; используется полнота $\mathbb R$.) Пусть $f(a)<y_0<f(b)$, $c=\sup\{x\in[a,b]:f(x)<y_0\}$. Если $f(c)<y_0$, по непрерывности $f<y_0$ и чуть правее $c$ — противоречие с «sup». Если $f(c)>y_0$, то $f>y_0$ и чуть левее $c$ — нашлась меньшая верхняя граница. Значит, $f(c)=y_0$.`,
    },
    ex: {
      en: r`**2026 Midterm 7(i).** $F(x)=x^3+x-1$ is continuous;
$$F\!\left(\tfrac23\right)=\tfrac{8}{27}-\tfrac13=-\tfrac1{27}<0,\qquad F\!\left(\tfrac34\right)=\tfrac{27}{64}-\tfrac14=\tfrac{11}{64}>0,$$
so a zero $\alpha\in(\frac23,\frac34)$ exists. It is the **only** real zero: $F'(x)=3x^2+1>0$, so $F$ is strictly increasing.`,
      ru: r`**Мидтерм 2026, 7(i).** $F(x)=x^3+x-1$ непрерывна;
$$F\!\left(\tfrac23\right)=\tfrac{8}{27}-\tfrac13=-\tfrac1{27}<0,\qquad F\!\left(\tfrac34\right)=\tfrac{27}{64}-\tfrac14=\tfrac{11}{64}>0,$$
значит, корень $\alpha\in(\frac23,\frac34)$ есть. Он **единственный**: $F'(x)=3x^2+1>0$, $F$ строго возрастает.`,
    },
    pit: {
      en: r`Continuity on the **whole closed** interval is essential: $\frac1x$ on $[-1,1]$ changes sign but never hits $0$. IVT allows $c$ to be an endpoint and says nothing about **how many** $c$ — **2024 Final 1(vi)** is False: $f(x)=x(1-x)$ on $[0,1]$ never equals $0$ strictly inside.`,
      ru: r`Непрерывность на **всём отрезке** обязательна: $\frac1x$ на $[-1,1]$ меняет знак, но нулём не становится. IVT допускает $c$ на конце и ничего не говорит о **количестве** таких $c$ — **финал 2024, 1(vi)**: False, $f(x)=x(1-x)$ на $[0,1]$ внутри нулём не бывает.`,
    },
    tldr: {
      en: "A continuous graph can’t teleport: going from f(a) to f(b) it crosses every height in between.",
      ru: "Непрерывный график не телепортируется: от f(a) к f(b) он пересечёт каждую промежуточную высоту.",
    },
    vis: (() => {
      const f = (x: number) =>
        0.5 + 0.7 * (x - 0.5) + 0.35 * Math.sin(2.5 * (x - 0.5));
      const y0 = 1.8;
      let lo = 0.5;
      let hi = 3.5;
      for (let i = 0; i < 60; i++) {
        const mid = (lo + hi) / 2;
        if (f(mid) < y0) lo = mid;
        else hi = mid;
      }
      const c = lo;
      return {
        x: [0, 4] as [number, number],
        y: [0, 3.2] as [number, number],
        ticks: {
          x: [
            [0.5, "a"],
            [3.5, "b"],
            [c, "c"],
          ] as [number, string][],
        },
        items: [
          { k: "fn" as const, f, from: 0.5, to: 3.5, style: "bold" as const },
          { k: "hline" as const, y: y0, style: "dash" as const },
          { k: "pt" as const, at: [0.5, f(0.5)] as [number, number] },
          { k: "pt" as const, at: [3.5, f(3.5)] as [number, number] },
          { k: "pt" as const, at: [c, y0] as [number, number] },
          { k: "vline" as const, x: c, style: "faint" as const },
          { k: "txt" as const, at: [0.05, 1.9] as [number, number], s: "y₀" },
          {
            k: "txt" as const,
            at: [0.55, 0.25] as [number, number],
            s: "f(a)",
          },
          { k: "txt" as const, at: [3.0, 3.05] as [number, number], s: "f(b)" },
        ],
      };
    })(),
    visCap: {
      en: "Any level between the endpoint heights is hit at least once.",
      ru: "Любой уровень между высотами концов достигается хотя бы раз.",
    },
    drill: {
      q: {
        en: "Which function MUST take the value 0 on [0, 2]?",
        ru: "Какая функция ОБЯЗАНА принять значение 0 на [0, 2]?",
      },
      opts: [
        "$x^2-1$",
        "$\\dfrac{1}{x-1}$",
        "$x^2+1$",
        "$\\dfrac{|x-1|}{x-1}$",
      ],
      a: 0,
      why: {
        en: r`$x^2-1$ is continuous with $f(0)=-1<0<3=f(2)$. The last two never vanish; $\frac1{x-1}$ is not continuous on $[0,2]$.`,
        ru: r`$x^2-1$ непрерывна, $f(0)=-1<0<3=f(2)$. Две последние нулём не бывают; $\frac1{x-1}$ разрывна на $[0,2]$.`,
      },
    },
  },
  {
    id: "asymptotes",
    sec: "2.6",
    page: 41,
    name: {
      en: "Limits at Infinity & Asymptotes",
      ru: "Пределы на бесконечности и асимптоты",
    },
    hyp: {
      en: r`$f=\frac{P}{Q}$ is rational, $\deg P=n$, $\deg Q=m$, leading coefficients $a_n, b_m$.`,
      ru: r`$f=\frac{P}{Q}$ — рациональная функция, $\deg P=n$, $\deg Q=m$, старшие коэффициенты $a_n, b_m$.`,
    },
    concl: {
      en: r`- $n<m$: $f\to0$, horizontal asymptote $y=0$.
- $n=m$: $f\to \frac{a_n}{b_m}$, horizontal asymptote $y=\frac{a_n}{b_m}$.
- $n=m+1$: **oblique** asymptote $y=$ quotient of the long division $P\div Q$.
- Vertical asymptote $x=a$ where $Q(a)=0$ but (after cancelling) $P(a)\ne0$.`,
      ru: r`- $n<m$: $f\to0$, горизонтальная асимптота $y=0$.
- $n=m$: $f\to \frac{a_n}{b_m}$, горизонтальная асимптота $y=\frac{a_n}{b_m}$.
- $n=m+1$: **наклонная** асимптота $y=$ частное от деления $P$ на $Q$.
- Вертикальная $x=a$, где $Q(a)=0$, но (после сокращения) $P(a)\ne0$.`,
    },
    proof: {
      en: r`Divide numerator and denominator by $x^m$ and use $\lim_{x\to\pm\infty}\frac{1}{x^k}=0$. For $n=m+1$: $P=Q\cdot(ax+b)+R$ with $\deg R<m$, so $f-(ax+b)=\frac RQ\to0$.`,
      ru: r`Делим числитель и знаменатель на $x^m$ и используем $\lim_{x\to\pm\infty}\frac{1}{x^k}=0$. При $n=m+1$: $P=Q\cdot(ax+b)+R$, $\deg R<m$, значит $f-(ax+b)=\frac RQ\to0$.`,
    },
    ex: {
      en: r`**2026 Midterm 1(ii).** $f(x)=\frac{x^2-1}{x^2-x}=\frac{(x-1)(x+1)}{x(x-1)}$: the factor $x-1$ cancels — a **hole** at $x=1$; $x=0$ is a vertical asymptote. Answer **C**. (Also $y=1$ is horizontal.)

**2024 Final 2(a).** $\sqrt{x^2+2024}+x=\frac{2024}{\sqrt{x^2+2024}-x}\to0$ as $x\to-\infty$.`,
      ru: r`**Мидтерм 2026, 1(ii).** $f(x)=\frac{x^2-1}{x^2-x}=\frac{(x-1)(x+1)}{x(x-1)}$: множитель $x-1$ сокращается — **дырка** в $x=1$; $x=0$ — вертикальная асимптота. Ответ **C**. ($y=1$ — горизонтальная.)

**Финал 2024, 2(a).** $\sqrt{x^2+2024}+x=\frac{2024}{\sqrt{x^2+2024}-x}\to0$ при $x\to-\infty$.`,
    },
    pit: {
      en: r`$\sqrt{x^2}=|x|$: for $x\to-\infty$, $\frac{\sqrt{x^2+1}}{x}\to-1$. Cancel common factors **before** declaring a vertical asymptote. A graph may cross its horizontal asymptote.`,
      ru: r`$\sqrt{x^2}=|x|$: при $x\to-\infty$ $\frac{\sqrt{x^2+1}}{x}\to-1$. Сокращайте общие множители **до** объявления вертикальной асимптоты. График может пересекать горизонтальную асимптоту.`,
    },
    tldr: {
      en: "At infinity only the leading terms matter; at a vertical asymptote the bottom dies but the top doesn’t.",
      ru: "На бесконечности важны только старшие члены; у вертикальной асимптоты знаменатель умирает, а числитель — нет.",
    },
    vis: {
      x: [-4, 5],
      y: [-6, 8],
      items: [
        { k: "fn", f: (x) => x + 1, style: "dash" },
        { k: "vline", x: 1, style: "dash" },
        { k: "fn", f: (x) => (x * x + 1) / (x - 1), style: "bold" },
        { k: "txt", at: [3.1, 3.2], s: "y = x + 1" },
        { k: "txt", at: [1.15, -5.2], s: "x = 1" },
      ],
    },
    visCap: {
      en: "y = (x²+1)/(x−1): oblique asymptote y = x+1 and vertical x = 1.",
      ru: "y = (x²+1)/(x−1): наклонная y = x+1 и вертикальная x = 1.",
    },
    drill: {
      q: {
        en: r`Horizontal asymptote of $y=\dfrac{3x^2-x}{1-2x^2}$:`,
        ru: r`Горизонтальная асимптота $y=\dfrac{3x^2-x}{1-2x^2}$:`,
      },
      opts: ["$y=-\\frac32$", "$y=3$", "$y=0$", { en: "none", ru: "нет" }],
      a: 0,
      why: {
        en: r`Equal degrees: ratio of leading coefficients $\frac{3}{-2}$.`,
        ru: r`Степени равны: отношение старших коэффициентов $\frac{3}{-2}$.`,
      },
    },
  },
];
