import { r } from "@/lib/tex";
import type { TheoremInput } from "./theorems";

export const ch3: TheoremInput[] = [
  {
    id: "derivative-def",
    sec: "3.2",
    page: 61,
    name: {
      en: "Derivative & “Differentiable ⇒ Continuous”",
      ru: "Производная и «дифференцируема ⇒ непрерывна»",
    },
    hyp: {
      en: r`$f$ is defined near $c$ and the limit
$$f'(c)=\lim_{h\to0}\frac{f(c+h)-f(c)}{h}$$
exists (as a finite number). Then $f$ is **differentiable** at $c$. At an endpoint use the one-sided limit.`,
      ru: r`$f$ определена вблизи $c$ и существует конечный предел
$$f'(c)=\lim_{h\to0}\frac{f(c+h)-f(c)}{h}.$$
Тогда $f$ **дифференцируема** в $c$. На конце отрезка — односторонний предел.`,
    },
    concl: {
      en: r`If $f$ has a derivative at $x=c$, then $f$ is **continuous** at $x=c$. Equivalently (contrapositive): a jump, hole or other discontinuity at $c$ kills differentiability there.`,
      ru: r`Если у $f$ есть производная в точке $c$, то $f$ **непрерывна** в $c$. Контрапозиция: разрыв в $c$ ⇒ производной там нет.`,
    },
    proof: {
      en: r`For $h\ne0$,
$$f(c+h)=f(c)+\frac{f(c+h)-f(c)}{h}\cdot h.$$
Let $h\to0$: the fraction tends to $f'(c)$ and $h\to0$, so $f(c+h)\to f(c)+f'(c)\cdot0=f(c)$. $\blacksquare$`,
      ru: r`При $h\ne0$
$$f(c+h)=f(c)+\frac{f(c+h)-f(c)}{h}\cdot h.$$
При $h\to0$ дробь $\to f'(c)$, а $h\to0$, поэтому $f(c+h)\to f(c)$. $\blacksquare$`,
    },
    ex: {
      en: r`**2026 Midterm 1(iv).** Find $(a,b)$ so that $f(x)=x^2$ for $x\le a$, $f(x)=-x^2+bx-2$ for $x>a$ is differentiable everywhere.

- Continuity at $a$ (needed first!): $a^2=-a^2+ab-2$.
- Equal one-sided slopes: $2a=-2a+b\Rightarrow b=4a$.

Substitute: $2a^2-4a^2+2=0\Rightarrow a^2=1$, so $(a,b)=(1,4)$ or $(-1,-4)$.`,
      ru: r`**Мидтерм 2026, 1(iv).** Найти $(a,b)$, чтобы $f(x)=x^2$ при $x\le a$ и $f(x)=-x^2+bx-2$ при $x>a$ была дифференцируема всюду.

- Сначала непрерывность в $a$: $a^2=-a^2+ab-2$.
- Равенство односторонних наклонов: $2a=-2a+b\Rightarrow b=4a$.

Подставляем: $2a^2-4a^2+2=0\Rightarrow a^2=1$, ответ $(a,b)=(1,4)$ или $(-1,-4)$.`,
    },
    pit: {
      en: r`The converse is **false**: $|x|$ is continuous at $0$ but has a corner (one-sided slopes $-1$ and $1$). Matching the slopes of two pieces is not enough — the pieces must also **meet** (2024 Final 3(c): one-sided derivatives $-2$ and $2$ ⇒ $f'(0)$ does not exist).`,
      ru: r`Обратное **неверно**: $|x|$ непрерывна в $0$, но там излом (наклоны $-1$ и $1$). Совпадения наклонов кусков мало — куски должны ещё **стыковаться** (финал 2024, 3(c): односторонние производные $-2$ и $2$ ⇒ $f'(0)$ нет).`,
    },
    tldr: {
      en: "Smooth implies connected; connected does not imply smooth — a corner is continuous but not differentiable.",
      ru: "Гладкая ⇒ без разрывов; но без разрывов ≠ гладкая: у излома производной нет.",
    },
    vis: {
      x: [-2, 2],
      y: [-0.4, 2],
      ticks: { x: [[0, "0"]] },
      items: [
        { k: "fn", f: (x) => Math.abs(x), style: "bold" },
        { k: "seg", a: [-1.8, 1.8], b: [-0.6, 0.6], style: "dash" },
        { k: "seg", a: [0.6, 0.6], b: [1.8, 1.8], style: "dash" },
        { k: "pt", at: [0, 0] },
        { k: "txt", at: [-1.3, 0.75], s: "slope −1" },
        { k: "txt", at: [1.3, 0.75], s: "slope +1" },
      ],
    },
    visCap: {
      en: "y = |x|: unbroken, but the left and right slopes disagree at 0 — no tangent line, no derivative.",
      ru: "y = |x|: без разрыва, но наклоны слева и справа в 0 разные — касательной нет, производной нет.",
    },
    drill: {
      q: {
        en: "Which function is continuous at 0 but NOT differentiable at 0?",
        ru: "Какая функция непрерывна в 0, но НЕ дифференцируема в 0?",
      },
      opts: [r`$|x|$`, r`$x^2$`, r`$\sin x$`, r`$\lfloor x\rfloor$`],
      a: 0,
      why: {
        en: r`$|x|$ has one-sided slopes $\pm1$. $x^2$ and $\sin x$ are smooth; $\lfloor x\rfloor$ is not even continuous at $0$.`,
        ru: r`У $|x|$ наклоны $\pm1$ слева и справа. $x^2$ и $\sin x$ гладкие; $\lfloor x\rfloor$ даже не непрерывна в $0$.`,
      },
    },
  },
  {
    id: "diff-rules",
    sec: "3.3",
    page: 65,
    kind: "rule",
    name: {
      en: "Product & Quotient Rules",
      ru: "Производная произведения и частного",
    },
    hyp: {
      en: r`$u$ and $v$ are differentiable at $x$ (for the quotient also $v(x)\ne0$).`,
      ru: r`$u$ и $v$ дифференцируемы в $x$ (для частного ещё $v(x)\ne0$).`,
    },
    concl: {
      en: r`$$(uv)'=u'v+uv',\qquad \left(\frac uv\right)'=\frac{u'v-uv'}{v^2}.$$
Also $(x^n)'=nx^{n-1}$, $(cu)'=cu'$, $(u\pm v)'=u'\pm v'$.`,
      ru: r`$$(uv)'=u'v+uv',\qquad \left(\frac uv\right)'=\frac{u'v-uv'}{v^2}.$$
А также $(x^n)'=nx^{n-1}$, $(cu)'=cu'$, $(u\pm v)'=u'\pm v'$.`,
    },
    proof: {
      en: r`Add and subtract $u(x+h)v(x)$:
$$\frac{u(x+h)v(x+h)-u(x)v(x)}{h}=u(x+h)\frac{v(x+h)-v(x)}{h}+v(x)\frac{u(x+h)-u(x)}{h}.$$
As $h\to0$, $u(x+h)\to u(x)$ (differentiable ⇒ continuous), giving $uv'+vu'$. The quotient rule follows by applying the product rule to $u=\frac uv\cdot v$.`,
      ru: r`Добавим и вычтем $u(x+h)v(x)$:
$$\frac{u(x+h)v(x+h)-u(x)v(x)}{h}=u(x+h)\frac{v(x+h)-v(x)}{h}+v(x)\frac{u(x+h)-u(x)}{h}.$$
При $h\to0$ $u(x+h)\to u(x)$ (дифференцируема ⇒ непрерывна), получаем $uv'+vu'$. Частное — из правила произведения для $u=\frac uv\cdot v$.`,
    },
    ex: {
      en: r`**2026 Midterm 4(iv).** Tangent to $f$ at $x=1$ is $y=3x-1$, so $f(1)=2$, $f'(1)=3$. For $g(x)=\dfrac{f(x^2)}{1+x}$:
$$g'(x)=\frac{2x\,f'(x^2)(1+x)-f(x^2)}{(1+x)^2},\qquad g'(1)=\frac{2\cdot3\cdot2-2}{4}=\frac52.$$`,
      ru: r`**Мидтерм 2026, 4(iv).** Касательная к $f$ в $x=1$: $y=3x-1$, значит $f(1)=2$, $f'(1)=3$. Для $g(x)=\dfrac{f(x^2)}{1+x}$:
$$g'(x)=\frac{2x\,f'(x^2)(1+x)-f(x^2)}{(1+x)^2},\qquad g'(1)=\frac{2\cdot3\cdot2-2}{4}=\frac52.$$`,
    },
    pit: {
      en: r`$(uv)'\ne u'v'$ and $(u/v)'\ne u'/v'$. In the quotient rule the **order matters**: “low d-high minus high d-low, over low squared”.`,
      ru: r`$(uv)'\ne u'v'$ и $(u/v)'\ne u'/v'$. В частном **порядок важен**: «низ·d(верх) минус верх·d(низ), делить на низ в квадрате».`,
    },
    tldr: {
      en: "Product: each factor takes a turn being differentiated. Quotient: low d-high minus high d-low, over low².",
      ru: "Произведение: каждый множитель по очереди дифференцируется. Частное: низ·d(верх) − верх·d(низ), всё на низ².",
    },
    vis: {
      x: [0, 4],
      y: [0, 3],
      items: [
        {
          k: "poly",
          pts: [
            [0.3, 0.3],
            [2.8, 0.3],
            [2.8, 2.1],
            [0.3, 2.1],
          ],
          closed: true,
          style: "bold",
        },
        {
          k: "poly",
          pts: [
            [2.8, 0.3],
            [3.4, 0.3],
            [3.4, 2.1],
            [2.8, 2.1],
          ],
          closed: true,
          fill: true,
        },
        {
          k: "poly",
          pts: [
            [0.3, 2.1],
            [2.8, 2.1],
            [2.8, 2.6],
            [0.3, 2.6],
          ],
          closed: true,
          fill: true,
        },
        {
          k: "poly",
          pts: [
            [2.8, 2.1],
            [3.4, 2.1],
            [3.4, 2.6],
            [2.8, 2.6],
          ],
          closed: true,
          style: "dash",
        },
        { k: "txt", at: [1.55, 1.2], s: "u·v", anchor: "middle" },
        { k: "txt", at: [3.1, 1.2], s: "v·Δu", anchor: "middle", size: 10 },
        { k: "txt", at: [1.55, 2.35], s: "u·Δv", anchor: "middle", size: 10 },
        { k: "txt", at: [1.55, 0.05], s: "u", anchor: "middle" },
        { k: "txt", at: [0.12, 1.2], s: "v", anchor: "middle" },
      ],
      axes: false,
    },
    visCap: {
      en: "Grow a u×v rectangle: new area = v·Δu + u·Δv + (tiny corner ΔuΔv, negligible). Divide by Δx → u′v + uv′.",
      ru: "Растим прямоугольник u×v: прирост = v·Δu + u·Δv + (крошечный угол ΔuΔv). Делим на Δx → u′v + uv′.",
    },
    drill: {
      q: {
        en: r`$\dfrac{d}{dx}\dfrac{x}{1+x}=\ ?$`,
        ru: r`$\dfrac{d}{dx}\dfrac{x}{1+x}=\ ?$`,
      },
      opts: [
        r`$\dfrac{1}{(1+x)^2}$`,
        r`$\dfrac{-1}{(1+x)^2}$`,
        r`$1$`,
        r`$\dfrac{2x+1}{(1+x)^2}$`,
      ],
      a: 0,
      why: {
        en: r`$\dfrac{1\cdot(1+x)-x\cdot1}{(1+x)^2}=\dfrac{1}{(1+x)^2}$.`,
        ru: r`$\dfrac{1\cdot(1+x)-x\cdot1}{(1+x)^2}=\dfrac{1}{(1+x)^2}$.`,
      },
    },
  },
  {
    id: "trig-derivatives",
    sec: "3.5",
    page: 84,
    kind: "rule",
    name: {
      en: "Derivatives of Trigonometric Functions",
      ru: "Производные тригонометрических функций",
    },
    hyp: {
      en: r`$x$ is measured in **radians**.`,
      ru: r`$x$ измеряется в **радианах**.`,
    },
    concl: {
      en: r`$$(\sin x)'=\cos x,\quad (\cos x)'=-\sin x,\quad (\tan x)'=\sec^2x,$$
$$(\cot x)'=-\csc^2x,\quad (\sec x)'=\sec x\tan x,\quad (\csc x)'=-\csc x\cot x.$$`,
      ru: r`$$(\sin x)'=\cos x,\quad (\cos x)'=-\sin x,\quad (\tan x)'=\sec^2x,$$
$$(\cot x)'=-\csc^2x,\quad (\sec x)'=\sec x\tan x,\quad (\csc x)'=-\csc x\cot x.$$`,
    },
    proof: {
      en: r`$$\frac{\sin(x+h)-\sin x}{h}=\sin x\cdot\frac{\cos h-1}{h}+\cos x\cdot\frac{\sin h}{h}\to \sin x\cdot0+\cos x\cdot1.$$
The two special limits ($\frac{\sin h}{h}\to1$, $\frac{\cos h-1}{h}\to0$) hold only in radians. The rest follow from the quotient rule, e.g. $\tan=\frac{\sin}{\cos}$ gives $\frac{\cos^2+\sin^2}{\cos^2}=\sec^2$.`,
      ru: r`$$\frac{\sin(x+h)-\sin x}{h}=\sin x\cdot\frac{\cos h-1}{h}+\cos x\cdot\frac{\sin h}{h}\to \sin x\cdot0+\cos x\cdot1.$$
Два замечательных предела верны только в радианах. Остальное — по правилу частного, например $\tan=\frac{\sin}{\cos}$ даёт $\frac{\cos^2+\sin^2}{\cos^2}=\sec^2$.`,
    },
    ex: {
      en: r`**2026 Midterm 4(i).** $f(x)=x^2\sin^4x+x(\cos x)^{-2}$:
$$f'(x)=2x\sin^4x+4x^2\sin^3x\cos x+(\cos x)^{-2}+2x(\cos x)^{-3}\sin x.$$`,
      ru: r`**Мидтерм 2026, 4(i).** $f(x)=x^2\sin^4x+x(\cos x)^{-2}$:
$$f'(x)=2x\sin^4x+4x^2\sin^3x\cos x+(\cos x)^{-2}+2x(\cos x)^{-3}\sin x.$$`,
    },
    pit: {
      en: r`Every “co-” function (cos, cot, csc) gets a **minus** sign. In degrees there is an extra factor $\pi/180$.`,
      ru: r`У всех «ко-» функций (cos, cot, csc) производная со **знаком минус**. В градусах появляется лишний множитель $\pi/180$.`,
    },
    tldr: {
      en: "sin → cos → −sin → −cos → sin: the derivative is a quarter turn ahead.",
      ru: "sin → cos → −sin → −cos → sin: производная — сдвиг на четверть периода.",
    },
    vis: {
      x: [-0.2, 6.6],
      y: [-1.3, 1.3],
      ticks: {
        x: [
          [Math.PI / 2, "π/2"],
          [Math.PI, "π"],
          [(3 * Math.PI) / 2, "3π/2"],
        ],
      },
      items: [
        { k: "fn", f: Math.sin, style: "bold" },
        { k: "fn", f: Math.cos, style: "dash" },
        {
          k: "seg",
          a: [Math.PI / 2 - 0.6, 1],
          b: [Math.PI / 2 + 0.6, 1],
          style: "faint",
        },
        { k: "pt", at: [Math.PI / 2, 0] },
        { k: "txt", at: [0.9, 1.15], s: "sin", italic: true },
        { k: "txt", at: [5.6, 0.95], s: "cos = (sin)′", italic: true },
      ],
    },
    visCap: {
      en: "Where sin is flat (top of the hill), cos crosses zero; where sin is steepest, cos is ±1.",
      ru: "Где sin плоский (вершина), cos = 0; где sin круче всего, cos = ±1.",
    },
    drill: {
      q: { en: r`$(\tan x)'=\ ?$`, ru: r`$(\tan x)'=\ ?$` },
      opts: [r`$\sec^2x$`, r`$-\csc^2x$`, r`$\sec x\tan x$`, r`$\cot x$`],
      a: 0,
      why: {
        en: r`$\left(\frac{\sin}{\cos}\right)'=\frac{\cos^2+\sin^2}{\cos^2}=\sec^2x$.`,
        ru: r`$\left(\frac{\sin}{\cos}\right)'=\frac{\cos^2+\sin^2}{\cos^2}=\sec^2x$.`,
      },
    },
  },
  {
    id: "chain-rule",
    sec: "3.6",
    page: 92,
    name: { en: "The Chain Rule", ru: "Цепное правило (Chain Rule)" },
    hyp: {
      en: r`$g$ is differentiable at $x$ and $f$ is differentiable at $g(x)$.`,
      ru: r`$g$ дифференцируема в $x$, а $f$ — в точке $g(x)$.`,
    },
    concl: {
      en: r`$f\circ g$ is differentiable at $x$ and
$$(f\circ g)'(x)=f'(g(x))\cdot g'(x),\qquad \frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}.$$`,
      ru: r`$f\circ g$ дифференцируема в $x$ и
$$(f\circ g)'(x)=f'(g(x))\cdot g'(x),\qquad \frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}.$$`,
    },
    proof: {
      en: r`Write $\Delta u=g'(x)\Delta x+\varepsilon_1\Delta x$ and $\Delta y=f'(u)\Delta u+\varepsilon_2\Delta u$ with $\varepsilon_1,\varepsilon_2\to0$. Then
$$\frac{\Delta y}{\Delta x}=\big(f'(u)+\varepsilon_2\big)\big(g'(x)+\varepsilon_1\big)\to f'(u)\,g'(x).$$
(This form avoids dividing by $\Delta u$, which might be $0$.)`,
      ru: r`Запишем $\Delta u=g'(x)\Delta x+\varepsilon_1\Delta x$, $\Delta y=f'(u)\Delta u+\varepsilon_2\Delta u$, где $\varepsilon_1,\varepsilon_2\to0$. Тогда
$$\frac{\Delta y}{\Delta x}=\big(f'(u)+\varepsilon_2\big)\big(g'(x)+\varepsilon_1\big)\to f'(u)\,g'(x).$$
(Так мы не делим на $\Delta u$, которое может быть $0$.)`,
    },
    ex: {
      en: r`**2026 Midterm 1(vii).** $y=\sin\sqrt x$, outer $\sin u$, inner $u=\sqrt x$:
$$dy=\cos\sqrt x\cdot\frac{1}{2\sqrt x}\,dx.$$
Twice in a row: $\frac{d}{dx}\sin^4(3x)=4\sin^3(3x)\cdot\cos(3x)\cdot3$.`,
      ru: r`**Мидтерм 2026, 1(vii).** $y=\sin\sqrt x$: внешняя $\sin u$, внутренняя $u=\sqrt x$:
$$dy=\cos\sqrt x\cdot\frac{1}{2\sqrt x}\,dx.$$
Два слоя подряд: $\frac{d}{dx}\sin^4(3x)=4\sin^3(3x)\cdot\cos(3x)\cdot3$.`,
    },
    pit: {
      en: r`Evaluate $f'$ **at the inner function**, $f'(g(x))$, not at $x$. And don’t forget the inner derivative: $(\sin 5x)'=5\cos5x$, not $\cos 5x$.`,
      ru: r`$f'$ считается **в точке $g(x)$**, а не $x$. И не забудьте производную внутренней функции: $(\sin 5x)'=5\cos5x$.`,
    },
    tldr: {
      en: "Peel the onion: derivative of the outside (inside untouched) × derivative of the inside.",
      ru: "Чистим луковицу: производная внешней (внутренность не трогаем) × производная внутренней.",
    },
    vis: {
      x: [0, 4],
      y: [0, 3],
      axes: false,
      items: [
        { k: "seg", a: [0.3, 2.5], b: [3.7, 2.5], style: "faint" },
        { k: "seg", a: [0.3, 1.5], b: [3.7, 1.5], style: "faint" },
        { k: "seg", a: [0.3, 0.5], b: [3.7, 0.5], style: "faint" },
        { k: "seg", a: [1.8, 2.5], b: [2.2, 2.5], style: "bold" },
        { k: "seg", a: [1.6, 1.5], b: [2.4, 1.5], style: "bold" },
        { k: "seg", a: [0.8, 0.5], b: [3.2, 0.5], style: "bold" },
        { k: "seg", a: [2.0, 2.35], b: [2.0, 1.65], arrow: true },
        { k: "seg", a: [2.0, 1.35], b: [2.0, 0.65], arrow: true },
        { k: "txt", at: [0.3, 2.65], s: "x" },
        { k: "txt", at: [0.3, 1.65], s: "u = g(x)" },
        { k: "txt", at: [0.3, 0.65], s: "y = f(u)" },
        { k: "txt", at: [2.15, 2.0], s: "× g′ = 2" },
        { k: "txt", at: [2.15, 1.0], s: "× f′ = 3" },
        { k: "txt", at: [3.7, 0.15], s: "total × 6", anchor: "end" },
      ],
    },
    visCap: {
      en: "Each function stretches a tiny interval. Stretch ×2 then ×3 = stretch ×6: rates multiply.",
      ru: "Каждая функция растягивает маленький отрезок. ×2, потом ×3 = ×6: скорости перемножаются.",
    },
    drill: {
      q: {
        en: r`$\dfrac{d}{dx}\cos(x^3)=\ ?$`,
        ru: r`$\dfrac{d}{dx}\cos(x^3)=\ ?$`,
      },
      opts: [
        r`$-3x^2\sin(x^3)$`,
        r`$-\sin(3x^2)$`,
        r`$-\sin(x^3)$`,
        r`$3x^2\cos(x^3)$`,
      ],
      a: 0,
      why: {
        en: r`Outer $-\sin(\cdot)$ evaluated at $x^3$, times inner derivative $3x^2$.`,
        ru: r`Внешняя $-\sin(\cdot)$ в точке $x^3$, умножить на $3x^2$.`,
      },
    },
  },
  {
    id: "implicit",
    sec: "3.7",
    page: 98,
    kind: "method",
    name: { en: "Implicit Differentiation", ru: "Неявное дифференцирование" },
    hyp: {
      en: r`An equation $F(x,y)=0$ defines $y$ as a differentiable function of $x$ near the point of interest.`,
      ru: r`Уравнение $F(x,y)=0$ задаёт $y$ как дифференцируемую функцию от $x$ вблизи нужной точки.`,
    },
    concl: {
      en: r`Differentiate **both sides** with respect to $x$, treating $y$ as $y(x)$ — so every $y$-term gets a factor $y'$ by the chain rule ($\frac{d}{dx}y^3=3y^2y'$). Then solve the resulting **linear** equation for $y'$.`,
      ru: r`Дифференцируем **обе части** по $x$, считая $y=y(x)$: каждое слагаемое с $y$ получает множитель $y'$ ($\frac{d}{dx}y^3=3y^2y'$). Затем решаем **линейное** уравнение относительно $y'$.`,
    },
    proof: {
      en: r`If $y=y(x)$ satisfies $F(x,y(x))=0$ identically, then both sides are the same function of $x$, so their derivatives agree. The chain rule turns $\frac{d}{dx}g(y)$ into $g'(y)\,y'$.`,
      ru: r`Если $F(x,y(x))\equiv0$, то обе части — одна и та же функция от $x$, их производные равны. Цепное правило превращает $\frac{d}{dx}g(y)$ в $g'(y)\,y'$.`,
    },
    ex: {
      en: r`**2026 Midterm 4(ii).** $2\sqrt y=x-y$:
$$\frac{y'}{\sqrt y}=1-y'\ \Rightarrow\ y'=\frac{\sqrt y}{1+\sqrt y}.$$
**2024 Final 1(iv)** (devil’s curve) the same way gives slope $-\tfrac{27}{8}$.`,
      ru: r`**Мидтерм 2026, 4(ii).** $2\sqrt y=x-y$:
$$\frac{y'}{\sqrt y}=1-y'\ \Rightarrow\ y'=\frac{\sqrt y}{1+\sqrt y}.$$
**Финал 2024, 1(iv)** (devil’s curve) тем же способом: наклон $-\tfrac{27}{8}$.`,
    },
    pit: {
      en: r`Forgetting the $y'$ on $y$-terms, and forgetting the product rule on mixed terms: $\frac{d}{dx}(xy)=y+xy'$. For $y''$ differentiate $y'$ again and **substitute** $y'$ back in.`,
      ru: r`Забыть $y'$ у слагаемых с $y$ или правило произведения: $\frac{d}{dx}(xy)=y+xy'$. Для $y''$ дифференцируем $y'$ ещё раз и **подставляем** найденный $y'$.`,
    },
    tldr: {
      en: "Every y is secretly y(x): differentiate it and stamp a y′ on it.",
      ru: "Каждый y — на самом деле y(x): продифференцировал — приклей y′.",
    },
    vis: {
      x: [-2.6, 2.6],
      y: [-1.53, 1.53],
      items: [
        { k: "circle", c: [0, 0], r: 1.4, style: "bold" },
        {
          k: "fn",
          f: (x) => (-0.6 / 1.264) * (x - 0.6) + 1.264,
          from: -0.6,
          to: 2.2,
          style: "dash",
        },
        { k: "pt", at: [0.6, 1.264] },
        { k: "txt", at: [0.75, 1.5], s: "y′ = −x/y" },
        { k: "txt", at: [-2.5, -1.3], s: "x² + y² = r²" },
      ],
    },
    visCap: {
      en: "A circle is not a function, yet each small arc is. 2x + 2yy′ = 0 gives the slope y′ = −x/y without solving for y.",
      ru: "Окружность — не график функции, но каждая дуга — да. 2x + 2yy′ = 0 даёт y′ = −x/y без выражения y.",
    },
    drill: {
      q: {
        en: r`Slope of $x^2+y^2=25$ at $(3,4)$?`,
        ru: r`Наклон $x^2+y^2=25$ в точке $(3,4)$?`,
      },
      opts: [r`$-\tfrac34$`, r`$\tfrac34$`, r`$-\tfrac43$`, r`$\tfrac43$`],
      a: 0,
      why: {
        en: r`$2x+2yy'=0\Rightarrow y'=-x/y=-3/4$.`,
        ru: r`$2x+2yy'=0\Rightarrow y'=-x/y=-3/4$.`,
      },
    },
  },
  {
    id: "related-rates",
    sec: "3.8",
    page: 103,
    kind: "method",
    name: { en: "Related Rates", ru: "Связанные скорости (Related Rates)" },
    hyp: {
      en: r`Several quantities depend on time $t$ and are tied together by an equation valid **for all** $t$ (geometry: Pythagoras, similar triangles, volume formulas…).`,
      ru: r`Несколько величин зависят от времени $t$ и связаны уравнением, верным **при всех** $t$ (Пифагор, подобие, формулы объёма…).`,
    },
    concl: {
      en: r`Differentiate the equation with respect to $t$ (implicitly). The result relates the rates; plug in the values **at the instant** and solve for the unknown rate.

- Draw, name variables, list known rates.
- Write the equation; differentiate in $t$.
- Only **then** substitute numbers.`,
      ru: r`Дифференцируем уравнение по $t$ (неявно). Получаем связь скоростей; подставляем значения **в данный момент** и находим неизвестную скорость.

- Рисунок, обозначения, известные скорости.
- Уравнение; производная по $t$.
- **Только потом** подставляем числа.`,
    },
    proof: {
      en: r`It is the chain rule: if $F(x(t),y(t))=0$ for all $t$, then $\frac{d}{dt}F=F_x\,x'+F_y\,y'=0$.`,
      ru: r`Это цепное правило: если $F(x(t),y(t))=0$ при всех $t$, то $F_x\,x'+F_y\,y'=0$.`,
    },
    ex: {
      en: r`**2026 Midterm 6.** Cone of radius 3, height 6, so $r=h/2$ and $V=\frac13\pi r^2h=\frac{2}{3}\pi r^3$. Then $V'=2\pi r^2r'$. At depth $h=4$: $r=2$, $V'=-6$:
$$r'=\frac{-6}{2\pi\cdot4}=-\frac{3}{4\pi}\ \text{m/min}.$$
**2025 Final Q7** (rocket and observer) works the same way: $64$ m/s.`,
      ru: r`**Мидтерм 2026, 6.** Конус радиуса 3, высоты 6: $r=h/2$, $V=\frac13\pi r^2h=\frac23\pi r^3$, $V'=2\pi r^2r'$. При $h=4$: $r=2$, $V'=-6$:
$$r'=\frac{-6}{2\pi\cdot4}=-\frac{3}{4\pi}\ \text{м/мин}.$$
**Финал 2025, Q7** (ракета и наблюдатель) — так же: $64$ м/с.`,
    },
    pit: {
      en: r`Substituting the instant’s numbers **before** differentiating turns variables into constants and gives rate $0$. Watch signs: “flowing **out**” means $V'<0$.`,
      ru: r`Подстановка чисел **до** дифференцирования превращает переменные в константы — получится $0$. Следите за знаком: «вытекает» ⇒ $V'<0$.`,
    },
    tldr: {
      en: "Equation first, d/dt second, numbers last.",
      ru: "Сначала уравнение, потом d/dt, числа — в самом конце.",
    },
    vis: {
      x: [0, 4],
      y: [0, 3],
      axes: false,
      items: [
        {
          k: "poly",
          pts: [
            [0.6, 0.4],
            [3.2, 0.4],
            [3.2, 2.6],
          ],
          closed: true,
          style: "bold",
        },
        { k: "seg", a: [3.45, 1.2], b: [3.45, 2.3], arrow: true },
        { k: "txt", at: [1.9, 0.15], s: "x (fixed)", anchor: "middle" },
        { k: "txt", at: [3.3, 1.5], s: "y(t)" },
        { k: "txt", at: [1.65, 1.75], s: "s(t)", anchor: "end" },
        { k: "txt", at: [3.55, 2.5], s: "y′" },
      ],
    },
    visCap: {
      en: "x² + y² = s² holds at every instant, so 2yy′ = 2ss′: knowing y′ gives s′.",
      ru: "x² + y² = s² в каждый момент, значит 2yy′ = 2ss′: зная y′, находим s′.",
    },
    drill: {
      q: {
        en: r`A circle’s radius grows at $2$ cm/s. How fast is its area growing when $r=5$ cm?`,
        ru: r`Радиус круга растёт со скоростью $2$ см/с. Как быстро растёт площадь при $r=5$ см?`,
      },
      opts: [
        r`$20\pi$ cm²/s`,
        r`$10\pi$ cm²/s`,
        r`$25\pi$ cm²/s`,
        r`$4\pi$ cm²/s`,
      ],
      a: 0,
      why: {
        en: r`$A'=2\pi r\,r'=2\pi\cdot5\cdot2=20\pi$.`,
        ru: r`$A'=2\pi r\,r'=2\pi\cdot5\cdot2=20\pi$.`,
      },
    },
  },
  {
    id: "linearization",
    sec: "3.9",
    page: 112,
    name: {
      en: "Linearization & Differentials",
      ru: "Линеаризация и дифференциалы",
    },
    hyp: {
      en: r`$f$ is differentiable at $x=a$.`,
      ru: r`$f$ дифференцируема в $x=a$.`,
    },
    concl: {
      en: r`$$L(x)=f(a)+f'(a)(x-a),\qquad f(x)\approx L(x)\ \text{for } x\approx a.$$
In differential form: $dy=f'(x)\,dx$, and $\Delta f\approx df$.`,
      ru: r`$$L(x)=f(a)+f'(a)(x-a),\qquad f(x)\approx L(x)\ \text{при } x\approx a.$$
В дифференциалах: $dy=f'(x)\,dx$, $\Delta f\approx df$.`,
    },
    proof: {
      en: r`$L$ is the tangent line. The error satisfies $\dfrac{f(x)-L(x)}{x-a}=\dfrac{f(x)-f(a)}{x-a}-f'(a)\to0$, so the error is small **even compared to** $x-a$.`,
      ru: r`$L$ — касательная. Ошибка: $\dfrac{f(x)-L(x)}{x-a}=\dfrac{f(x)-f(a)}{x-a}-f'(a)\to0$, т.е. она мала **даже по сравнению** с $x-a$.`,
    },
    ex: {
      en: r`**2026 Midterm 5.** $f(x)=\sqrt[3]x$, $a=8$: $f(8)=2$, $f'(8)=\frac{1}{3\cdot8^{2/3}}=\frac1{12}$.
$$\sqrt[3]{8.12}\approx2+\tfrac{1}{12}(0.12)=2.01.$$
**2025 Final Q6** (volume error via $dV=3x^2\,dx$) is the same idea.`,
      ru: r`**Мидтерм 2026, 5.** $f(x)=\sqrt[3]x$, $a=8$: $f(8)=2$, $f'(8)=\frac1{12}$.
$$\sqrt[3]{8.12}\approx2+\tfrac{1}{12}(0.12)=2.01.$$
**Финал 2025, Q6** (оценка объёма через $dV=3x^2\,dx$) — та же идея.`,
    },
    pit: {
      en: r`Pick $a$ where $f(a)$ and $f'(a)$ are **easy** (perfect cube 8, not 8.12). Concave up ⇒ the tangent lies below ⇒ $L$ **underestimates**.`,
      ru: r`Берите $a$, где $f(a)$ и $f'(a)$ считаются **легко** (8, а не 8.12). Выпукла вниз ⇒ касательная ниже ⇒ $L$ **занижает**.`,
    },
    tldr: {
      en: "Zoom in far enough and every smooth curve looks like its tangent line.",
      ru: "Если сильно приблизить, любая гладкая кривая выглядит как своя касательная.",
    },
    vis: {
      x: [0, 9],
      y: [0, 3.4],
      ticks: { x: [[4, "a"]] },
      items: [
        { k: "fn", f: Math.sqrt, from: 0, style: "bold" },
        { k: "fn", f: (x) => 2 + (x - 4) / 4, style: "dash" },
        { k: "pt", at: [4, 2] },
        { k: "seg", a: [7, Math.sqrt(7)], b: [7, 2.75], style: "faint" },
        { k: "txt", at: [7.15, 2.55], s: "error", size: 10 },
        { k: "txt", at: [8.9, 3.25], s: "L(x)", anchor: "end" },
        { k: "txt", at: [8.9, 2.6], s: "√x", anchor: "end" },
      ],
    },
    visCap: {
      en: "Near a the tangent line hugs the curve; the error grows only as you walk away.",
      ru: "Вблизи a касательная прижата к кривой; ошибка растёт лишь при удалении.",
    },
    drill: {
      q: {
        en: r`Linearize $\sqrt x$ at $a=4$ to estimate $\sqrt{4.1}$.`,
        ru: r`Оцените $\sqrt{4.1}$ линеаризацией в $a=4$.`,
      },
      opts: [r`$2.025$`, r`$2.05$`, r`$2.1$`, r`$2.0025$`],
      a: 0,
      why: {
        en: r`$L=2+\frac14(0.1)=2.025$.`,
        ru: r`$L=2+\frac14(0.1)=2.025$.`,
      },
    },
  },
];
