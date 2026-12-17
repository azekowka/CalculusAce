import { r } from "@/lib/tex";
import type { TheoremInput } from "./theorems";

const bump = (x: number) => 1 / (1 + x * x);

export const ch8: TheoremInput[] = [
  {
    id: "parts",
    sec: "8.2",
    page: 338,
    kind: "method",
    name: { en: "Integration by Parts", ru: "Интегрирование по частям" },
    hyp: {
      en: r`$u$ and $v$ are differentiable with continuous derivatives.`,
      ru: r`$u$ и $v$ дифференцируемы, производные непрерывны.`,
    },
    concl: {
      en: r`$$\int u\,dv=uv-\int v\,du,\qquad \int_a^bu\,dv=\big[uv\big]_a^b-\int_a^bv\,du.$$
Choose $u$ by **LIATE**: Log, Inverse trig, Algebraic, Trig, Exponential (first in the list = $u$).`,
      ru: r`$$\int u\,dv=uv-\int v\,du,\qquad \int_a^bu\,dv=\big[uv\big]_a^b-\int_a^bv\,du.$$
$u$ выбираем по **LIATE**: Log, Inverse trig, Algebraic, Trig, Exponential (кто раньше — тот $u$).`,
    },
    proof: {
      en: r`Integrate the product rule $(uv)'=u'v+uv'$: $uv=\int v\,du+\int u\,dv$. Rearrange.`,
      ru: r`Проинтегрируем $(uv)'=u'v+uv'$: $uv=\int v\,du+\int u\,dv$, и перенесём.`,
    },
    ex: {
      en: r`**2025 Final 8(ii).** $I=\int e^{-x}\sin x\,dx$. Parts twice brings $I$ back:
$$I=-e^{-x}\sin x+\int e^{-x}\cos x\,dx=-e^{-x}\sin x-e^{-x}\cos x-I,$$
so $I=-\tfrac12e^{-x}(\sin x+\cos x)+C$.

**2024 Final 8(iv):** $\int x\ln(x+1)\,dx=\frac{x^2-1}2\ln(x+1)-\frac{x^2}4+\frac x2+C$ ($u=\ln(x+1)$).`,
      ru: r`**Финал 2025, 8(ii).** $I=\int e^{-x}\sin x\,dx$. Дважды по частям — и $I$ возвращается:
$$I=-e^{-x}\sin x+\int e^{-x}\cos x\,dx=-e^{-x}\sin x-e^{-x}\cos x-I,$$
откуда $I=-\tfrac12e^{-x}(\sin x+\cos x)+C$.

**Финал 2024, 8(iv):** $\int x\ln(x+1)\,dx=\frac{x^2-1}2\ln(x+1)-\frac{x^2}4+\frac x2+C$ ($u=\ln(x+1)$).`,
    },
    pit: {
      en: r`Bad choice of $u$ makes it worse ($u=e^x$, $dv=x\,dx$ raises the power). In the “boomerang” case keep the **same type** of choice both times, or you undo the first step.`,
      ru: r`Неудачный $u$ ухудшает интеграл ($u=e^x$, $dv=x\,dx$ повышает степень). В «бумеранге» оба раза выбирайте $u$ **одного типа**, иначе отмените первый шаг.`,
    },
    tldr: {
      en: "Trade ∫u dv for ∫v du — differentiate the part that gets simpler, integrate the part that doesn’t get worse.",
      ru: "Меняем ∫u dv на ∫v du: дифференцируем то, что упрощается, интегрируем то, что не усложняется.",
    },
    vis: {
      x: [0, 3.2],
      y: [0, 2.4],
      axes: false,
      items: [
        {
          k: "fn",
          f: (x) => 0.3 + 0.25 * x * x,
          from: 0.6,
          to: 2.6,
          style: "bold",
        },
        {
          k: "area",
          f: (x) => 0.3 + 0.25 * x * x,
          from: 0.6,
          to: 2.6,
          tone: "light",
        },
        {
          k: "poly",
          pts: [
            [0, 0],
            [2.6, 0],
            [2.6, 0.3 + 0.25 * 6.76],
            [0, 0.3 + 0.25 * 6.76],
          ],
          closed: true,
          style: "faint",
        },
        { k: "seg", a: [0, 0.39], b: [0.6, 0.39], style: "dash" },
        { k: "seg", a: [0.6, 0], b: [0.6, 0.39], style: "dash" },
        { k: "txt", at: [1.75, 0.35], s: "∫v du", anchor: "middle" },
        { k: "txt", at: [0.75, 1.4], s: "∫u dv", anchor: "middle" },
        { k: "txt", at: [2.75, 1.0], s: "u", italic: true },
        { k: "txt", at: [1.3, 2.2], s: "v", italic: true },
      ],
    },
    visCap: {
      en: "The two areas, one under the curve and one beside it, fill the big rectangle minus the small one: ∫u dv + ∫v du = [uv].",
      ru: "Две площади — под кривой и сбоку от неё — заполняют большой прямоугольник минус маленький: ∫u dv + ∫v du = [uv].",
    },
    drill: {
      q: {
        en: r`$\displaystyle\int xe^x\,dx=\ ?$`,
        ru: r`$\displaystyle\int xe^x\,dx=\ ?$`,
      },
      opts: [
        r`$(x-1)e^x+C$`,
        r`$xe^x+C$`,
        r`$\frac{x^2}2e^x+C$`,
        r`$(x+1)e^x+C$`,
      ],
      a: 0,
      why: {
        en: r`$u=x$, $dv=e^x\,dx$: $xe^x-\int e^x\,dx$.`,
        ru: r`$u=x$, $dv=e^x\,dx$: $xe^x-\int e^x\,dx$.`,
      },
    },
  },
  {
    id: "trig-integrals",
    sec: "8.3",
    page: 346,
    kind: "method",
    name: { en: "Trigonometric Integrals", ru: "Тригонометрические интегралы" },
    hyp: {
      en: r`Integrand is a product of powers of $\sin,\cos$ (or $\tan,\sec$), or a product $\sin mx\cos nx$ etc.`,
      ru: r`Подынтегральное выражение — произведение степеней $\sin,\cos$ (или $\tan,\sec$), либо $\sin mx\cos nx$ и т.п.`,
    },
    concl: {
      en: r`- $\int\sin^mx\cos^nx$: **odd** power → save one factor, convert the rest with $\sin^2+\cos^2=1$, substitute $u=$ the other function. Both even → $\sin^2x=\frac{1-\cos2x}2$, $\cos^2x=\frac{1+\cos2x}2$.
- $\tan^m\sec^n$: $n$ even → $u=\tan x$; $m$ odd → $u=\sec x$.
- Products: $\sin A\sin B=\tfrac12[\cos(A-B)-\cos(A+B)]$, $\sin A\cos B=\tfrac12[\sin(A-B)+\sin(A+B)]$, $\cos A\cos B=\tfrac12[\cos(A-B)+\cos(A+B)]$.`,
      ru: r`- $\int\sin^mx\cos^nx$: **нечётная** степень → оставляем один множитель, остальное через $\sin^2+\cos^2=1$, $u=$ другая функция. Обе чётные → $\sin^2x=\frac{1-\cos2x}2$, $\cos^2x=\frac{1+\cos2x}2$.
- $\tan^m\sec^n$: $n$ чётное → $u=\tan x$; $m$ нечётное → $u=\sec x$.
- Произведения: $\sin A\sin B=\tfrac12[\cos(A-B)-\cos(A+B)]$, $\sin A\cos B=\tfrac12[\sin(A-B)+\sin(A+B)]$, $\cos A\cos B=\tfrac12[\cos(A-B)+\cos(A+B)]$.`,
    },
    proof: {
      en: r`Each identity comes from adding/subtracting $\cos(A\pm B)=\cos A\cos B\mp\sin A\sin B$. The odd-power trick makes the leftover factor exactly $du$.`,
      ru: r`Все тождества — сложение/вычитание $\cos(A\pm B)=\cos A\cos B\mp\sin A\sin B$. Нечётная степень даёт ровно $du$.`,
    },
    ex: {
      en: r`**2024 Final 8(vi).**
$$\int\sin2x\sin6x\,dx=\frac12\int(\cos4x-\cos8x)\,dx=\frac{\sin4x}8-\frac{\sin8x}{16}+C.$$
**2024 Final 1(xv):** $\int\sec^4\theta\,d\theta=\int(1+\tan^2\theta)\sec^2\theta\,d\theta$, $u=\tan\theta$ ⇒ $\tan\theta+\frac{\tan^3\theta}3+C$.`,
      ru: r`**Финал 2024, 8(vi).**
$$\int\sin2x\sin6x\,dx=\frac12\int(\cos4x-\cos8x)\,dx=\frac{\sin4x}8-\frac{\sin8x}{16}+C.$$
**Финал 2024, 1(xv):** $\int\sec^4\theta\,d\theta=\int(1+\tan^2\theta)\sec^2\theta\,d\theta$, $u=\tan\theta$ ⇒ $\tan\theta+\frac{\tan^3\theta}3+C$.`,
    },
    pit: {
      en: r`Sign slips in product-to-sum formulas: check by plugging $A=B$. $\int\cos kx\,dx=\frac{\sin kx}{k}$ — don’t lose the $\frac1k$.`,
      ru: r`Знаки в формулах произведения легко перепутать — проверьте при $A=B$. $\int\cos kx\,dx=\frac{\sin kx}{k}$ — не теряйте $\frac1k$.`,
    },
    tldr: {
      en: "Odd power? Peel one off and substitute. All even? Halve the angle.",
      ru: "Нечётная степень? Отщипните один множитель и замените. Все чётные? Понижайте степень.",
    },
    vis: {
      x: [-0.2, 6.6],
      y: [-0.2, 1.2],
      ticks: {
        x: [
          [Math.PI, "π"],
          [2 * Math.PI, "2π"],
        ],
      },
      items: [
        { k: "fn", f: (x) => Math.sin(x) ** 2, style: "bold" },
        { k: "hline", y: 0.5, style: "dash" },
        { k: "txt", at: [6.5, 0.58], s: "1/2", anchor: "end", size: 10 },
        {
          k: "txt",
          at: [1.57, 1.08],
          s: "sin²x = (1 − cos 2x)/2",
          anchor: "middle",
          size: 10,
        },
      ],
    },
    visCap: {
      en: "sin²x is a cosine wave of double frequency wobbling around ½ — that’s the half-angle formula.",
      ru: "sin²x — косинусоида двойной частоты вокруг ½: это и есть формула понижения степени.",
    },
    drill: {
      q: {
        en: r`Best substitution for $\int\sin^3x\cos^2x\,dx$?`,
        ru: r`Лучшая замена для $\int\sin^3x\cos^2x\,dx$?`,
      },
      opts: [r`$u=\cos x$`, r`$u=\sin x$`, r`$u=\tan x$`, r`half-angle`],
      a: 0,
      why: {
        en: r`$\sin$ has the odd power: $\sin^3x=(1-\cos^2x)\sin x$, and $\sin x\,dx=-du$.`,
        ru: r`Нечётная степень у $\sin$: $\sin^3x=(1-\cos^2x)\sin x$, а $\sin x\,dx=-du$.`,
      },
    },
  },
  {
    id: "trig-sub",
    sec: "8.4",
    page: 352,
    kind: "method",
    name: {
      en: "Trigonometric Substitutions",
      ru: "Тригонометрические подстановки",
    },
    hyp: {
      en: r`The integrand contains $\sqrt{a^2-x^2}$, $\sqrt{a^2+x^2}$ or $\sqrt{x^2-a^2}$ (possibly after completing the square).`,
      ru: r`В интеграле есть $\sqrt{a^2-x^2}$, $\sqrt{a^2+x^2}$ или $\sqrt{x^2-a^2}$ (возможно, после выделения полного квадрата).`,
    },
    concl: {
      en: r`- $\sqrt{a^2-x^2}$: $x=a\sin\theta$, $1-\sin^2=\cos^2$
- $\sqrt{a^2+x^2}$: $x=a\tan\theta$, $1+\tan^2=\sec^2$
- $\sqrt{x^2-a^2}$: $x=a\sec\theta$, $\sec^2-1=\tan^2$

Convert back with a **reference triangle**.`,
      ru: r`- $\sqrt{a^2-x^2}$: $x=a\sin\theta$, $1-\sin^2=\cos^2$
- $\sqrt{a^2+x^2}$: $x=a\tan\theta$, $1+\tan^2=\sec^2$
- $\sqrt{x^2-a^2}$: $x=a\sec\theta$, $\sec^2-1=\tan^2$

Обратно к $x$ — через **опорный треугольник**.`,
    },
    proof: {
      en: r`The Pythagorean identity turns the radical into a perfect square, e.g. $\sqrt{a^2-a^2\sin^2\theta}=a\cos\theta$ (with $\theta$ in the restricted range so $\cos\theta\ge0$).`,
      ru: r`Тождество Пифагора превращает подкоренное выражение в квадрат: $\sqrt{a^2-a^2\sin^2\theta}=a\cos\theta$ ($\theta$ в суженной области, $\cos\theta\ge0$).`,
    },
    ex: {
      en: r`**2025 Final 8(iii).** $x=\tan\theta$, $dx=\sec^2\theta\,d\theta$, $\sqrt{1+x^2}=\sec\theta$:
$$\int\frac{dx}{\sqrt{1+x^2}}=\int\sec\theta\,d\theta=\ln|\sec\theta+\tan\theta|+C=\ln\big(x+\sqrt{1+x^2}\big)+C.$$
**2024 Final 8(iii):** complete the square, $4x-x^2=4-(x-2)^2$, so $\int\frac{dx}{\sqrt{4x-x^2}}=\arcsin\frac{x-2}2+C$.`,
      ru: r`**Финал 2025, 8(iii).** $x=\tan\theta$, $dx=\sec^2\theta\,d\theta$, $\sqrt{1+x^2}=\sec\theta$:
$$\int\frac{dx}{\sqrt{1+x^2}}=\int\sec\theta\,d\theta=\ln|\sec\theta+\tan\theta|+C=\ln\big(x+\sqrt{1+x^2}\big)+C.$$
**Финал 2024, 8(iii):** полный квадрат $4x-x^2=4-(x-2)^2$, поэтому $\int\frac{dx}{\sqrt{4x-x^2}}=\arcsin\frac{x-2}2+C$.`,
    },
    pit: {
      en: r`Forgetting to replace $dx$ (it’s $a\cos\theta\,d\theta$, $a\sec^2\theta\,d\theta$, …). For definite integrals change the limits to $\theta$. Memorize $\int\sec\theta\,d\theta=\ln|\sec\theta+\tan\theta|$.`,
      ru: r`Забыть заменить $dx$ ($a\cos\theta\,d\theta$, $a\sec^2\theta\,d\theta$, …). В определённом интеграле пересчитайте пределы. Выучите $\int\sec\theta\,d\theta=\ln|\sec\theta+\tan\theta|$.`,
    },
    tldr: {
      en: "A square root of a sum/difference of squares is a side of a right triangle — let an angle do the work.",
      ru: "Корень из суммы/разности квадратов — сторона прямоугольного треугольника; пусть работает угол.",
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
            [3.2, 0.4],
            [3.2, 2.6],
          ],
          closed: true,
          style: "bold",
        },
        {
          k: "poly",
          pts: [
            [3.0, 0.4],
            [3.0, 0.6],
            [3.2, 0.6],
          ],
          style: "faint",
        },
        { k: "txt", at: [1.85, 0.15], s: "1", anchor: "middle" },
        { k: "txt", at: [3.3, 1.5], s: "x" },
        { k: "txt", at: [1.75, 1.75], s: "√(1 + x²)", anchor: "end" },
        { k: "txt", at: [0.95, 0.5], s: "θ", italic: true },
      ],
    },
    visCap: {
      en: "x = tan θ: opposite x, adjacent 1, hypotenuse √(1+x²). So sec θ = √(1+x²), read straight off the picture.",
      ru: "x = tan θ: противолежащий x, прилежащий 1, гипотенуза √(1+x²). Значит sec θ = √(1+x²) — прямо с рисунка.",
    },
    drill: {
      q: {
        en: r`Which substitution for $\int\sqrt{9-x^2}\,dx$?`,
        ru: r`Какая замена для $\int\sqrt{9-x^2}\,dx$?`,
      },
      opts: [
        r`$x=3\sin\theta$`,
        r`$x=3\tan\theta$`,
        r`$x=3\sec\theta$`,
        r`$x=9\sin\theta$`,
      ],
      a: 0,
      why: {
        en: r`$a^2-x^2$ with $a=3$: $9-9\sin^2\theta=9\cos^2\theta$.`,
        ru: r`$a^2-x^2$, $a=3$: $9-9\sin^2\theta=9\cos^2\theta$.`,
      },
    },
  },
  {
    id: "partial-fractions",
    sec: "8.5",
    page: 357,
    kind: "method",
    name: { en: "Partial Fractions", ru: "Разложение на простейшие дроби" },
    hyp: {
      en: r`$\frac{P(x)}{Q(x)}$ is rational with $\deg P<\deg Q$ (otherwise long-divide first) and $Q$ is factored into linear and irreducible quadratic factors.`,
      ru: r`$\frac{P(x)}{Q(x)}$ — рациональная, $\deg P<\deg Q$ (иначе сначала делим), $Q$ разложен на линейные и неприводимые квадратичные множители.`,
    },
    concl: {
      en: r`Each factor contributes:
- $(x-r)^m$: $\frac{A_1}{x-r}+\frac{A_2}{(x-r)^2}+\dots+\frac{A_m}{(x-r)^m}$;
- $(x^2+px+q)^n$: $\frac{B_1x+C_1}{x^2+px+q}+\dots$

Find constants by plugging in roots (“cover-up”) and comparing coefficients; then integrate term by term ($\ln$, powers, $\arctan$).`,
      ru: r`Каждый множитель даёт:
- $(x-r)^m$: $\frac{A_1}{x-r}+\frac{A_2}{(x-r)^2}+\dots+\frac{A_m}{(x-r)^m}$;
- $(x^2+px+q)^n$: $\frac{B_1x+C_1}{x^2+px+q}+\dots$

Константы — подстановкой корней («закрывание») и сравнением коэффициентов; затем интегрируем почленно ($\ln$, степени, $\arctan$).`,
    },
    proof: {
      en: r`A theorem of algebra guarantees that such a decomposition exists and is unique; multiplying through by $Q$ gives a polynomial identity, which holds for every $x$.`,
      ru: r`Теорема алгебры гарантирует существование и единственность разложения; умножив на $Q$, получаем тождество многочленов, верное при всех $x$.`,
    },
    ex: {
      en: r`**2025 Final 8(iv).**
$$\frac{9x^2-3x+1}{x^2(x-1)}=\frac Ax+\frac B{x^2}+\frac C{x-1}.$$
$x=1$: $C=7$. $x=0$: $B=-1$. $x^2$-coefficients: $A+C=9\Rightarrow A=2$. So
$$\int=2\ln|x|+\frac1x+7\ln|x-1|+C.$$`,
      ru: r`**Финал 2025, 8(iv).**
$$\frac{9x^2-3x+1}{x^2(x-1)}=\frac Ax+\frac B{x^2}+\frac C{x-1}.$$
$x=1$: $C=7$. $x=0$: $B=-1$. Коэффициенты при $x^2$: $A+C=9\Rightarrow A=2$. Итого
$$\int=2\ln|x|+\frac1x+7\ln|x-1|+C.$$`,
    },
    pit: {
      en: r`A repeated factor $(x-r)^2$ needs **both** $\frac A{x-r}$ and $\frac B{(x-r)^2}$. A quadratic factor needs a **linear** numerator $Bx+C$. Improper fraction? Divide first.`,
      ru: r`Кратный множитель $(x-r)^2$ требует **оба** слагаемых $\frac A{x-r}$ и $\frac B{(x-r)^2}$. Квадратичный — **линейный** числитель $Bx+C$. Неправильная дробь? Сначала делим.`,
    },
    tldr: {
      en: "Break one scary fraction into simple ones you can integrate in your sleep.",
      ru: "Разбейте одну страшную дробь на простые, которые интегрируются во сне.",
    },
    vis: {
      x: [-1.5, 2.5],
      y: [-6, 6],
      ticks: { x: [[1, "1"]] },
      items: [
        { k: "vline", x: 0, style: "faint" },
        { k: "vline", x: 1, style: "faint" },
        { k: "fn", f: (x) => 1 / (x * (x - 1)), style: "bold" },
        { k: "fn", f: (x) => -1 / x, style: "dash" },
        { k: "fn", f: (x) => 1 / (x - 1), style: "dash" },
        {
          k: "txt",
          at: [2.4, 4.8],
          s: "1/(x(x−1)) = 1/(x−1) − 1/x",
          anchor: "end",
          size: 10,
        },
      ],
    },
    visCap: {
      en: "The bold curve is the sum of two simple hyperbolas (dashed), one blowing up at each root of the denominator.",
      ru: "Жирная кривая — сумма двух простых гипербол (пунктир), каждая «взрывается» в своём корне знаменателя.",
    },
    drill: {
      q: {
        en: r`Correct form for $\dfrac{1}{(x-1)^2(x-2)}$ (2022 Final 2(v))?`,
        ru: r`Правильный вид для $\dfrac{1}{(x-1)^2(x-2)}$ (финал 2022, 2(v))?`,
      },
      opts: [
        r`$\frac A{x-1}+\frac B{(x-1)^2}+\frac C{x-2}$`,
        r`$\frac A{(x-1)^2}+\frac B{x-2}$`,
        r`$\frac{Ax+B}{(x-1)^2}$`,
        r`$\frac A{x-1}+\frac B{x-2}$`,
      ],
      a: 0,
      why: {
        en: r`Repeated root gives two terms. (Here $A=-1$, $B=-1$, $C=1$.)`,
        ru: r`Кратный корень даёт два слагаемых. (Здесь $A=-1$, $B=-1$, $C=1$.)`,
      },
    },
  },
  {
    id: "numerical",
    sec: "8.7",
    page: 369,
    kind: "method",
    name: {
      en: "Numerical Integration: Trapezoidal & Simpson’s Rules",
      ru: "Численное интегрирование: трапеции и Симпсон",
    },
    hyp: {
      en: r`$[a,b]$ split into $n$ equal pieces, $h=\frac{b-a}n$, $y_k=f(a+kh)$; for Simpson $n$ is **even**.`,
      ru: r`$[a,b]$ разбит на $n$ равных частей, $h=\frac{b-a}n$, $y_k=f(a+kh)$; для Симпсона $n$ **чётное**.`,
    },
    concl: {
      en: r`$$T=\frac h2\big(y_0+2y_1+2y_2+\dots+2y_{n-1}+y_n\big),$$
$$S=\frac h3\big(y_0+4y_1+2y_2+4y_3+\dots+4y_{n-1}+y_n\big).$$
Errors: $|E_T|\le\frac{M(b-a)}{12}h^2$ ($M\ge|f''|$), $|E_S|\le\frac{M(b-a)}{180}h^4$ ($M\ge|f^{(4)}|$). Simpson is exact for cubics. Concave up ⇒ $T$ **over**-, midpoint **under**-estimates.`,
      ru: r`$$T=\frac h2\big(y_0+2y_1+2y_2+\dots+2y_{n-1}+y_n\big),$$
$$S=\frac h3\big(y_0+4y_1+2y_2+4y_3+\dots+4y_{n-1}+y_n\big).$$
Ошибки: $|E_T|\le\frac{M(b-a)}{12}h^2$ ($M\ge|f''|$), $|E_S|\le\frac{M(b-a)}{180}h^4$ ($M\ge|f^{(4)}|$). Симпсон точен для кубических. Выпукла вниз ⇒ $T$ **завышает**, середины **занижают**.`,
    },
    proof: {
      en: r`Trapezoid: replace $f$ on each piece by the chord (area $\frac h2(y_{k-1}+y_k)$). Simpson: replace $f$ on each pair of pieces by the parabola through three points (area $\frac h3(y_0+4y_1+y_2)$).`,
      ru: r`Трапеции: на каждом куске $f$ заменяем хордой (площадь $\frac h2(y_{k-1}+y_k)$). Симпсон: на каждой паре кусков — параболой через три точки (площадь $\frac h3(y_0+4y_1+y_2)$).`,
    },
    ex: {
      en: r`**2024 Final 1(xvi).** $\int_0^1\frac{dx}{1+x^2}$, Simpson $n=2$, $h=\frac12$:
$$S=\frac16\Big(1+4\cdot\frac45+\frac12\Big)=\frac{47}{60}\approx0.783\ (\text{true }\tfrac\pi4\approx0.785).$$
**2020 Final Q15.** Trapezoid, $h=1$: $\frac12(1+2\cdot2+2\cdot2+2\cdot1+3)=7$.`,
      ru: r`**Финал 2024, 1(xvi).** $\int_0^1\frac{dx}{1+x^2}$, Симпсон $n=2$, $h=\frac12$:
$$S=\frac16\Big(1+4\cdot\frac45+\frac12\Big)=\frac{47}{60}\approx0.783\ (\text{точно }\tfrac\pi4\approx0.785).$$
**Финал 2020, Q15.** Трапеции, $h=1$: $\frac12(1+2\cdot2+2\cdot2+2\cdot1+3)=7$.`,
    },
    pit: {
      en: r`Simpson’s factor is $\frac h3$ (not $\frac h2$) and the pattern is $1,4,2,4,\dots,4,1$. Simpson is not **always** better for every $n$ and $f$ (2023 Final 1(v) is False).`,
      ru: r`У Симпсона множитель $\frac h3$ (не $\frac h2$), коэффициенты $1,4,2,4,\dots,4,1$. Симпсон не **всегда** лучше трапеций (финал 2023, 1(v) — False).`,
    },
    tldr: {
      en: "Trapezoids join the dots with straight lines; Simpson joins them with parabolas.",
      ru: "Трапеции соединяют точки прямыми, Симпсон — параболами.",
    },
    vis: {
      x: [-0.1, 2.1],
      y: [0, 1.15],
      ticks: {
        x: [
          [0, "0"],
          [1, "1"],
          [2, "2"],
        ],
      },
      items: [
        {
          k: "poly",
          pts: [
            [0, 0],
            [0, bump(0)],
            [0.5, bump(0.5)],
            [0.5, 0],
          ],
          closed: true,
          fill: true,
        },
        {
          k: "poly",
          pts: [
            [0.5, 0],
            [0.5, bump(0.5)],
            [1, bump(1)],
            [1, 0],
          ],
          closed: true,
          fill: true,
        },
        {
          k: "poly",
          pts: [
            [1, 0],
            [1, bump(1)],
            [1.5, bump(1.5)],
            [1.5, 0],
          ],
          closed: true,
          fill: true,
        },
        {
          k: "poly",
          pts: [
            [1.5, 0],
            [1.5, bump(1.5)],
            [2, bump(2)],
            [2, 0],
          ],
          closed: true,
          fill: true,
        },
        { k: "fn", f: bump, from: 0, to: 2, style: "bold" },
      ],
    },
    visCap: {
      en: "Trapezoids under 1/(1+x²): where the curve bends down they miss a sliver, where it bends up they overshoot.",
      ru: "Трапеции под 1/(1+x²): где кривая выпукла вверх — недобор, где вниз — перебор.",
    },
    drill: {
      q: {
        en: r`Simpson, $n=2$, for $\int_0^2x^3\,dx$ gives…`,
        ru: r`Симпсон, $n=2$, для $\int_0^2x^3\,dx$ даёт…`,
      },
      opts: [r`$4$`, r`$5$`, r`$3.5$`, r`$6$`],
      a: 0,
      why: {
        en: r`$\frac13(0+4\cdot1+8)=4$ — exact, Simpson is exact for cubics.`,
        ru: r`$\frac13(0+4\cdot1+8)=4$ — точно: Симпсон точен для кубических.`,
      },
    },
  },
  {
    id: "improper",
    sec: "8.8",
    page: 375,
    name: {
      en: "Improper Integrals & Comparison Tests",
      ru: "Несобственные интегралы и признаки сравнения",
    },
    hyp: {
      en: r`Infinite limit ($\int_a^\infty$) or integrand unbounded at a point. For comparison: $0\le f\le g$ on $[a,\infty)$ (direct) or $f,g>0$ with $\frac fg\to L\in(0,\infty)$ (limit comparison).`,
      ru: r`Бесконечный предел ($\int_a^\infty$) или неограниченная функция в точке. Для сравнения: $0\le f\le g$ на $[a,\infty)$ (прямое) или $f,g>0$, $\frac fg\to L\in(0,\infty)$ (предельное).`,
    },
    concl: {
      en: r`$$\int_a^\infty f=\lim_{b\to\infty}\int_a^bf,\qquad \int_1^\infty\frac{dx}{x^p}\ \text{conv.}\iff p>1,\qquad \int_0^1\frac{dx}{x^p}\ \text{conv.}\iff p<1.$$
- Direct comparison: $\int g$ conv. ⇒ $\int f$ conv.; $\int f$ div. ⇒ $\int g$ div.
- Limit comparison: both converge or both diverge.
- $\int_{-\infty}^\infty$ must be split; **both** halves must converge.`,
      ru: r`$$\int_a^\infty f=\lim_{b\to\infty}\int_a^bf,\qquad \int_1^\infty\frac{dx}{x^p}\ \text{сх.}\iff p>1,\qquad \int_0^1\frac{dx}{x^p}\ \text{сх.}\iff p<1.$$
- Прямое сравнение: $\int g$ сх. ⇒ $\int f$ сх.; $\int f$ расх. ⇒ $\int g$ расх.
- Предельное: оба сходятся или оба расходятся.
- $\int_{-\infty}^\infty$ разбиваем; сходиться должны **обе** половины.`,
    },
    proof: {
      en: r`$\int_1^b x^{-p}\,dx=\frac{b^{1-p}-1}{1-p}$ has a finite limit iff $p>1$ (for $p=1$ it is $\ln b\to\infty$). Comparison: $F(b)=\int_a^bf$ is increasing and bounded by $\int_a^\infty g$, so it converges.`,
      ru: r`$\int_1^b x^{-p}\,dx=\frac{b^{1-p}-1}{1-p}$ имеет конечный предел только при $p>1$ (при $p=1$ это $\ln b\to\infty$). Сравнение: $F(b)=\int_a^bf$ возрастает и ограничена $\int_a^\infty g$, значит сходится.`,
    },
    ex: {
      en: r`**2024 Final Q10.** (i) $\frac{2+\sin x}x\ge\frac1x$ and $\int_1^\infty\frac{dx}x$ diverges ⇒ **diverges**. (ii) Near $0$, $\sin\sqrt x\sim\sqrt x$, and $\int_0^1\frac{dx}{\sqrt x}$ converges ⇒ **converges** (limit comparison).

**2025 Final 8(vi).** $\int_2^\infty\frac{dx}{x\sqrt{x^2-1}}=\lim_{b\to\infty}\big[\operatorname{arcsec}x\big]_2^b=\frac\pi2-\frac\pi3=\frac\pi6$.`,
      ru: r`**Финал 2024, Q10.** (i) $\frac{2+\sin x}x\ge\frac1x$, а $\int_1^\infty\frac{dx}x$ расходится ⇒ **расходится**. (ii) Вблизи $0$ $\sin\sqrt x\sim\sqrt x$, а $\int_0^1\frac{dx}{\sqrt x}$ сходится ⇒ **сходится** (предельное сравнение).

**Финал 2025, 8(vi).** $\int_2^\infty\frac{dx}{x\sqrt{x^2-1}}=\lim_{b\to\infty}\big[\operatorname{arcsec}x\big]_2^b=\frac\pi2-\frac\pi3=\frac\pi6$.`,
    },
    pit: {
      en: r`$\int_{-\infty}^\infty\sin x\,dx$ and $\int_{-\infty}^\infty x\,dx$ **diverge** even though the integrand is odd (2020 1(v), 2023 1(iv): False). Comparison goes the right way only: bigger diverges ⇏ smaller diverges (2025 1(xvii): False).`,
      ru: r`$\int_{-\infty}^\infty\sin x\,dx$ и $\int_{-\infty}^\infty x\,dx$ **расходятся**, хотя функция нечётная (2020 1(v), 2023 1(iv): False). Сравнение работает в одну сторону: из расходимости большего не следует расходимость меньшего (2025 1(xvii): False).`,
    },
    tldr: {
      en: "An infinite region can have finite area — if the tail thins out faster than 1/x.",
      ru: "Бесконечная область может иметь конечную площадь — если хвост тоньше, чем 1/x.",
    },
    vis: {
      x: [0, 6],
      y: [0, 1.2],
      ticks: { x: [[1, "1"]] },
      items: [
        { k: "area", f: (x) => 1 / (x * x), from: 1, to: 6, tone: "light" },
        { k: "fn", f: (x) => 1 / (x * x), from: 0.9, style: "bold" },
        { k: "fn", f: (x) => 1 / x, from: 0.85, style: "dash" },
        { k: "txt", at: [3.0, 0.42], s: "1/x  (area ∞)", size: 10 },
        { k: "txt", at: [3.0, 0.03], s: "1/x²  (area 1)", size: 10 },
      ],
    },
    visCap: {
      en: "1/x and 1/x² look alike, but only 1/x² thins fast enough: ∫₁^∞ 1/x² = 1 while ∫₁^∞ 1/x = ∞.",
      ru: "1/x и 1/x² похожи, но достаточно быстро убывает только 1/x²: ∫₁^∞ 1/x² = 1, а ∫₁^∞ 1/x = ∞.",
    },
    drill: {
      q: {
        en: r`$\displaystyle\int_0^1\frac{dx}{\sqrt x}$`,
        ru: r`$\displaystyle\int_0^1\frac{dx}{\sqrt x}$`,
      },
      opts: [
        { en: "converges to 2", ru: "сходится к 2" },
        { en: "diverges", ru: "расходится" },
        { en: "converges to 1/2", ru: "сходится к 1/2" },
        { en: "converges to 1", ru: "сходится к 1" },
      ],
      a: 0,
      why: {
        en: r`$p=\frac12<1$: $\big[2\sqrt x\big]_0^1=2$.`,
        ru: r`$p=\frac12<1$: $\big[2\sqrt x\big]_0^1=2$.`,
      },
    },
  },
];
