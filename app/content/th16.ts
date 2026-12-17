import { r } from "@/lib/tex";
import type { TheoremInput } from "./theorems";

const euler = (() => {
  const pts: [number, number][] = [[2, -1]];
  let [x, y] = pts[0];
  for (let i = 0; i < 2; i++) {
    y += 0.5 * (1 - y / x);
    x += 0.5;
    pts.push([x, y]);
  }
  return pts;
})();

export const ch16: TheoremInput[] = [
  {
    id: "euler-slope",
    sec: "16.1",
    page: 385,
    kind: "method",
    name: {
      en: "Slope Fields & Euler’s Method",
      ru: "Поля направлений и метод Эйлера",
    },
    hyp: {
      en: r`First-order IVP $y'=f(x,y)$, $y(x_0)=y_0$, step size $dx$.`,
      ru: r`Задача Коши первого порядка $y'=f(x,y)$, $y(x_0)=y_0$, шаг $dx$.`,
    },
    concl: {
      en: r`- **Slope field:** at each $(x,y)$ draw a short segment of slope $f(x,y)$; solutions are curves tangent to the segments.
- **Euler:** $x_{n+1}=x_n+dx$, $\ y_{n+1}=y_n+f(x_n,y_n)\,dx$.`,
      ru: r`- **Поле направлений:** в каждой точке $(x,y)$ отрезок с наклоном $f(x,y)$; решения касаются этих отрезков.
- **Эйлер:** $x_{n+1}=x_n+dx$, $\ y_{n+1}=y_n+f(x_n,y_n)\,dx$.`,
    },
    proof: {
      en: r`Each Euler step is the linearization $y(x+dx)\approx y(x)+y'(x)\,dx$, using the slope the equation gives at the current point.`,
      ru: r`Каждый шаг Эйлера — линеаризация $y(x+dx)\approx y(x)+y'(x)\,dx$ с наклоном, который даёт уравнение в текущей точке.`,
    },
    ex: {
      en: r`**2024 Final 1(xvii).** $y'=1-\frac yx$, $y(2)=-1$, $dx=0.5$:
- $(2,-1)$: slope $1+\frac12=1.5$, $y_1=-1+0.75=-0.25$.
- $(2.5,-0.25)$: slope $1+0.1=1.1$, $y_2=-0.25+0.55=0.30$.

So $y(3)\approx0.30$. **Matching fields:** check where slopes are $0$ (e.g. $x^2=t$ for $x'=x^2-t$) and the sign in each region.`,
      ru: r`**Финал 2024, 1(xvii).** $y'=1-\frac yx$, $y(2)=-1$, $dx=0.5$:
- $(2,-1)$: наклон $1+\frac12=1.5$, $y_1=-1+0.75=-0.25$.
- $(2.5,-0.25)$: наклон $1+0.1=1.1$, $y_2=-0.25+0.55=0.30$.

Итак, $y(3)\approx0.30$. **Сопоставление полей:** ищите, где наклон $0$ (например, $x^2=t$ для $x'=x^2-t$), и знак в каждой области.`,
    },
    pit: {
      en: r`Use the slope at the **old** point, then move. Keep track of $x_n$ — it changes too. For field matching, test easy points: on the axes, along $y=x$, etc.`,
      ru: r`Наклон берём в **старой** точке, потом шагаем. Не забывайте обновлять $x_n$. Для полей проверяйте простые точки: на осях, на $y=x$ и т.п.`,
    },
    tldr: {
      en: "Follow the arrows in small straight steps.",
      ru: "Идите по стрелкам маленькими прямыми шагами.",
    },
    vis: {
      x: [1.8, 3.2],
      y: [-1.3, 0.8],
      ticks: {
        x: [
          [2, "2"],
          [2.5, "2.5"],
          [3, "3"],
        ],
      },
      items: [
        { k: "field", slope: (x, y) => 1 - y / x, nx: 9, ny: 7 },
        { k: "poly", pts: euler, style: "bold" },
        {
          k: "fn",
          f: (x) => x / 2 - 4 / x,
          from: 1.9,
          to: 3.15,
          style: "dash",
        },
        ...euler.map((p) => ({ k: "pt" as const, at: p })),
      ],
    },
    visCap: {
      en: "Bold: two Euler steps from (2, −1). Dashed: the exact solution y = x/2 − 4/x, giving y(3) = 1/6.",
      ru: "Жирная: два шага Эйлера из (2, −1). Пунктир: точное решение y = x/2 − 4/x, y(3) = 1/6.",
    },
    drill: {
      q: {
        en: r`$y'=y$, $y(0)=1$, $dx=0.5$. Euler’s estimate of $y(1)$?`,
        ru: r`$y'=y$, $y(0)=1$, $dx=0.5$. Оценка Эйлера для $y(1)$?`,
      },
      opts: [r`$2.25$`, r`$2$`, r`$e$`, r`$2.5$`],
      a: 0,
      why: {
        en: r`$1\to1.5\to1.5+0.75=2.25$.`,
        ru: r`$1\to1.5\to1.5+0.75=2.25$.`,
      },
    },
  },
  {
    id: "linear-ode",
    sec: "16.2",
    page: 393,
    kind: "method",
    name: {
      en: "First-Order Linear Equations",
      ru: "Линейные уравнения первого порядка",
    },
    hyp: {
      en: r`$y'+P(x)\,y=Q(x)$ with $P,Q$ continuous on an interval.`,
      ru: r`$y'+P(x)\,y=Q(x)$, $P,Q$ непрерывны на интервале.`,
    },
    concl: {
      en: r`With the **integrating factor** $v(x)=e^{\int P(x)\,dx}$:
$$(vy)'=vQ\quad\Rightarrow\quad y=\frac1{v(x)}\int v(x)Q(x)\,dx.$$`,
      ru: r`С **интегрирующим множителем** $v(x)=e^{\int P(x)\,dx}$:
$$(vy)'=vQ\quad\Rightarrow\quad y=\frac1{v(x)}\int v(x)Q(x)\,dx.$$`,
    },
    proof: {
      en: r`Since $v'=Pv$, the product rule gives $(vy)'=vy'+Pvy=v(y'+Py)=vQ$. Integrate both sides.`,
      ru: r`Так как $v'=Pv$, по правилу произведения $(vy)'=vy'+Pvy=v(y'+Py)=vQ$. Интегрируем.`,
    },
    ex: {
      en: r`**2024 Final 11(b).** $xy'-2y=x^3$, $y(1)=2$. Standard form $y'-\frac2xy=x^2$, $v=e^{-2\ln x}=x^{-2}$:
$$\Big(\frac{y}{x^2}\Big)'=1\Rightarrow\frac y{x^2}=x+C,\quad C=1\Rightarrow y=x^3+x^2.$$`,
      ru: r`**Финал 2024, 11(b).** $xy'-2y=x^3$, $y(1)=2$. Стандартный вид $y'-\frac2xy=x^2$, $v=e^{-2\ln x}=x^{-2}$:
$$\Big(\frac{y}{x^2}\Big)'=1\Rightarrow\frac y{x^2}=x+C,\quad C=1\Rightarrow y=x^3+x^2.$$`,
    },
    pit: {
      en: r`**Divide by the coefficient of $y'$ first** — $P$ is read from the standard form. $\int P$ needs no $+C$, but the final $\int vQ$ does.`,
      ru: r`**Сначала разделите на коэффициент при $y'$** — $P$ берётся из стандартного вида. В $\int P$ константа не нужна, а в $\int vQ$ — обязательна.`,
    },
    tldr: {
      en: "Multiply by the magic factor e^∫P so the left side becomes one clean derivative.",
      ru: "Умножьте на волшебный множитель e^∫P — и левая часть станет одной производной.",
    },
    vis: {
      x: [0, 2],
      y: [0, 12],
      ticks: { x: [[1, "1"]], y: [[2, "2"]] },
      items: [
        { k: "fn", f: (x) => x ** 3 + x * x, style: "bold" },
        { k: "fn", f: (x) => x ** 3, style: "faint" },
        { k: "fn", f: (x) => x ** 3 + 2 * x * x, style: "faint" },
        { k: "pt", at: [1, 2] },
        {
          k: "txt",
          at: [1.95, 11.2],
          s: "y = x³ + Cx²",
          anchor: "end",
          size: 10,
        },
      ],
    },
    visCap: {
      en: "The family y = x³ + Cx²; the initial condition y(1) = 2 picks C = 1 (bold).",
      ru: "Семейство y = x³ + Cx²; начальное условие y(1) = 2 выбирает C = 1 (жирная).",
    },
    drill: {
      q: {
        en: r`Integrating factor for $y'+\frac3xy=e^x$, $x>0$?`,
        ru: r`Интегрирующий множитель для $y'+\frac3xy=e^x$, $x>0$?`,
      },
      opts: [r`$x^3$`, r`$e^{3x}$`, r`$3\ln x$`, r`$x^{-3}$`],
      a: 0,
      why: {
        en: r`$e^{\int 3/x\,dx}=e^{3\ln x}=x^3$.`,
        ru: r`$e^{\int 3/x\,dx}=e^{3\ln x}=x^3$.`,
      },
    },
  },
  {
    id: "mixing",
    sec: "16.3",
    page: 402,
    kind: "method",
    name: { en: "Mixture Problems", ru: "Задачи на смеси" },
    hyp: {
      en: r`A tank with volume $V(t)$ (litres) holds $S(t)$ kg of solute; liquid flows in and out at known rates; the tank is well mixed.`,
      ru: r`В баке объём $V(t)$ л и $S(t)$ кг вещества; известны скорости притока и оттока; перемешивание идеальное.`,
    },
    concl: {
      en: r`$$\frac{dS}{dt}=\underbrace{(\text{rate in})(\text{conc. in})}_{\text{in}}-\underbrace{(\text{rate out})\cdot\frac{S(t)}{V(t)}}_{\text{out}},$$
with $V(t)=V_0+(\text{rate in}-\text{rate out})\,t$. It is a linear equation (16.2).`,
      ru: r`$$\frac{dS}{dt}=\underbrace{(\text{приток})(\text{конц. притока})}_{\text{вход}}-\underbrace{(\text{отток})\cdot\frac{S(t)}{V(t)}}_{\text{выход}},$$
где $V(t)=V_0+(\text{приток}-\text{отток})\,t$. Это линейное уравнение (16.2).`,
    },
    proof: {
      en: r`In a short time $dt$: salt in $=$ (L/s)(kg/L)$\,dt$; salt out $=$ (L/s)$\cdot$(current concentration $S/V$)$\,dt$. Divide by $dt$.`,
      ru: r`За малое время $dt$: вход $=$ (л/с)(кг/л)$\,dt$; выход $=$ (л/с)$\cdot$(текущая концентрация $S/V$)$\,dt$. Делим на $dt$.`,
    },
    ex: {
      en: r`**2025 Final Q12.** 100 L tank, 50 L with 25 kg; in: 4 L/s at 1 kg/L; out: 2 L/s. $V(t)=50+2t$:
$$S'=4-\frac{2S}{50+2t}=4-\frac{S}{25+t},\quad S(0)=25,\quad t_{\text{full}}:\ 50+2t=100\Rightarrow t=25\text{ s}.$$
**2024 Final Q12:** $F'=0.08\cdot3-\frac{3F}{200}=0.24-\frac{3F}{200}$, $F(0)=0$ (fresh water).`,
      ru: r`**Финал 2025, Q12.** Бак 100 л, в нём 50 л и 25 кг; вход 4 л/с по 1 кг/л; выход 2 л/с. $V(t)=50+2t$:
$$S'=4-\frac{2S}{50+2t}=4-\frac{S}{25+t},\quad S(0)=25,\quad t_{\text{full}}:\ 50+2t=100\Rightarrow t=25\text{ с}.$$
**Финал 2024, Q12:** $F'=0.08\cdot3-\frac{3F}{200}=0.24-\frac{3F}{200}$, $F(0)=0$ (чистая вода).`,
    },
    pit: {
      en: r`If in-rate ≠ out-rate the volume **changes** — use $V(t)$, not $V_0$. Fresh water initially ⇒ $S(0)=0$. Check units: kg/s on both sides.`,
      ru: r`Если приток ≠ оттоку, объём **меняется** — используйте $V(t)$, а не $V_0$. Вначале чистая вода ⇒ $S(0)=0$. Проверьте единицы: кг/с с обеих сторон.`,
    },
    tldr: {
      en: "Change of salt = salt coming in − salt going out (at today’s concentration).",
      ru: "Изменение соли = соль входит − соль уходит (по текущей концентрации).",
    },
    vis: {
      x: [0, 26],
      y: [0, 95],
      ticks: { x: [[25, "25"]], y: [[25, "25"]] },
      labels: { x: "t", y: "S" },
      items: [
        {
          k: "fn",
          f: (t) => 2 * (25 + t) - 625 / (25 + t),
          from: 0,
          to: 25,
          style: "bold",
        },
        { k: "fn", f: (t) => 50 + 2 * t, from: 0, to: 25, style: "dash" },
        { k: "pt", at: [0, 25] },
        { k: "txt", at: [24, 92], s: "V(t)", anchor: "end", size: 10 },
        { k: "txt", at: [24, 72], s: "S(t)", anchor: "end", size: 10 },
      ],
    },
    visCap: {
      en: "Salt S(t) climbs from 25 kg while the volume (dashed) grows from 50 to 100 L; at t = 25 s the tank is full.",
      ru: "Соль S(t) растёт от 25 кг, пока объём (пунктир) растёт от 50 до 100 л; при t = 25 с бак полон.",
    },
    drill: {
      q: {
        en: r`200 L tank, well-mixed brine leaves at 3 L/min, inflow also 3 L/min. The **outflow** term is:`,
        ru: r`Бак 200 л, раствор уходит 3 л/мин, приток тоже 3 л/мин. Член **оттока**:`,
      },
      opts: [
        r`$-\dfrac{3S}{200}$`,
        r`$-3S$`,
        r`$-\dfrac{S}{200}$`,
        r`$-\dfrac{3S}{200+3t}$`,
      ],
      a: 0,
      why: {
        en: r`Volume stays $200$, concentration $S/200$, times $3$ L/min.`,
        ru: r`Объём постоянен $200$, концентрация $S/200$, умножить на $3$ л/мин.`,
      },
    },
  },
  {
    id: "phase-line",
    sec: "16.4",
    page: 405,
    kind: "method",
    name: {
      en: "Autonomous Equations & Phase Lines",
      ru: "Автономные уравнения и фазовая прямая",
    },
    hyp: {
      en: r`$\dfrac{dy}{dt}=g(y)$ (no explicit $t$), $g$ differentiable.`,
      ru: r`$\dfrac{dy}{dt}=g(y)$ ($t$ явно не входит), $g$ дифференцируема.`,
    },
    concl: {
      en: r`- **Equilibria:** $g(y)=0$ (constant solutions).
- **Phase line:** arrow ↑ where $g>0$, ↓ where $g<0$.
- **Stable** if arrows point **toward** it; **unstable** if away.
- Concavity: $y''=g'(y)\,g(y)$, so curves inflect where $g'(y)=0$.
- **Logistic** $P'=kP(M-P)$: $M$ stable, $0$ unstable, fastest growth at $P=\frac M2$.`,
      ru: r`- **Равновесия:** $g(y)=0$ (постоянные решения).
- **Фазовая прямая:** ↑ где $g>0$, ↓ где $g<0$.
- **Устойчиво**, если стрелки направлены **к** нему; **неустойчиво** — от него.
- Выпуклость: $y''=g'(y)\,g(y)$, перегиб там, где $g'(y)=0$.
- **Логистическое** $P'=kP(M-P)$: $M$ устойчиво, $0$ неустойчиво, быстрее всего рост при $P=\frac M2$.`,
    },
    proof: {
      en: r`If $g(y_0)>0$ the solution increases, and it can never cross an equilibrium (uniqueness), so it climbs toward the next equilibrium above. $y''=\frac{d}{dt}g(y)=g'(y)y'$ by the chain rule.`,
      ru: r`Если $g(y_0)>0$, решение возрастает и не может пересечь равновесие (единственность), поэтому стремится к ближайшему равновесию сверху. $y''=\frac{d}{dt}g(y)=g'(y)y'$ по цепному правилу.`,
    },
    ex: {
      en: r`**2024 Final Q13.** $P'=3P(9-P)(P-0.07)$: equilibria $0,\ 0.07,\ 9$. Signs: $(0,0.07)$ $-$, $(0.07,9)$ $+$, $(9,\infty)$ $-$ ⇒ $0$ and $9$ stable, $0.07$ unstable. $P(0)=4.1\Rightarrow P\to9$; $P(0)=0.06\Rightarrow P\to0$.

**2025 Final Q13.** $p'=kp(1-p)$: $1$ stable, $0$ unstable, spreads fastest at $p=\frac12$, eventually $100\%$ hear the rumor.`,
      ru: r`**Финал 2024, Q13.** $P'=3P(9-P)(P-0.07)$: равновесия $0,\ 0.07,\ 9$. Знаки: $(0,0.07)$ $-$, $(0.07,9)$ $+$, $(9,\infty)$ $-$ ⇒ $0$ и $9$ устойчивы, $0.07$ неустойчиво. $P(0)=4.1\Rightarrow P\to9$; $P(0)=0.06\Rightarrow P\to0$.

**Финал 2025, Q13.** $p'=kp(1-p)$: $1$ устойчиво, $0$ неустойчиво, быстрее всего распространяется при $p=\frac12$, в итоге слух услышат $100\%$.`,
    },
    pit: {
      en: r`Stability is about $g$’s **sign change**, not about $g'$ alone. Solutions **never cross** an equilibrium — they approach it asymptotically. $P'=P^2-P$ is **not** logistic (2024 1(xviii)(c)).`,
      ru: r`Устойчивость — это **смена знака** $g$, а не только $g'$. Решения **не пересекают** равновесие — лишь приближаются. $P'=P^2-P$ — **не** логистическое (2024 1(xviii)(c)).`,
    },
    tldr: {
      en: "Draw the y-axis, mark where g = 0, put arrows by the sign of g — the arrows tell the whole future.",
      ru: "Нарисуйте ось y, отметьте нули g, поставьте стрелки по знаку g — стрелки расскажут всё будущее.",
    },
    vis: {
      x: [0, 6],
      y: [-0.15, 1.35],
      ticks: {
        y: [
          [0.5, "½"],
          [1, "1"],
        ],
      },
      labels: { x: "t", y: "p" },
      items: [
        { k: "hline", y: 1, style: "dash" },
        { k: "hline", y: 0.5, style: "faint" },
        ...[0.02, 0.1, 0.3].map((p0) => ({
          k: "fn" as const,
          f: (t: number) => 1 / (1 + ((1 - p0) / p0) * Math.exp(-1.6 * t)),
          style: "bold" as const,
        })),
        {
          k: "fn",
          f: (t) => 1 / (1 - (1 - 1 / 1.3) * Math.exp(-1.6 * t)),
          style: "bold",
        },
        { k: "txt", at: [5.9, 1.06], s: "stable", anchor: "end", size: 10 },
        { k: "txt", at: [5.9, 0.04], s: "unstable 0", anchor: "end", size: 10 },
      ],
    },
    visCap: {
      en: "Logistic p′ = kp(1 − p): every positive start is pulled to p = 1; the S-curves inflect at p = ½.",
      ru: "Логистическое p′ = kp(1 − p): любой положительный старт притягивается к p = 1; перегиб S-кривых при p = ½.",
    },
    drill: {
      q: {
        en: r`For $y'=y(1-y)$, the equilibrium $y=1$ is…`,
        ru: r`Для $y'=y(1-y)$ равновесие $y=1$ —`,
      },
      opts: [
        { en: "stable", ru: "устойчиво" },
        { en: "unstable", ru: "неустойчиво" },
        { en: "semi-stable", ru: "полуустойчиво" },
        { en: "not an equilibrium", ru: "не равновесие" },
      ],
      a: 0,
      why: {
        en: r`$g>0$ below $1$ (↑), $g<0$ above (↓): arrows point toward $1$.`,
        ru: r`$g>0$ ниже $1$ (↑), $g<0$ выше (↓): стрелки к $1$.`,
      },
    },
  },
];
