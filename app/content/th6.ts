import { r } from "@/lib/tex";
import type { TheoremInput } from "./theorems";

export const ch6: TheoremInput[] = [
  {
    id: "volumes",
    sec: "6.1",
    page: 244,
    kind: "method",
    name: {
      en: "Volumes by Slicing: Disks & Washers",
      ru: "Объёмы сечениями: диски и шайбы",
    },
    hyp: {
      en: r`A solid lies between $x=a$ and $x=b$ and its cross-section at $x$ has continuous area $A(x)$.`,
      ru: r`Тело лежит между $x=a$ и $x=b$, площадь сечения $A(x)$ непрерывна.`,
    },
    concl: {
      en: r`$$V=\int_a^bA(x)\,dx.$$
- **Disk** (rotate $y=R(x)$ about the $x$-axis): $V=\pi\int_a^bR(x)^2\,dx$.
- **Washer** (outer $R$, inner $r$): $V=\pi\int_a^b\big[R(x)^2-r(x)^2\big]dx$.
- About the $y$-axis use $x=R(y)$ and integrate in $y$.`,
      ru: r`$$V=\int_a^bA(x)\,dx.$$
- **Диск** (вращение $y=R(x)$ вокруг оси $x$): $V=\pi\int_a^bR(x)^2\,dx$.
- **Шайба** (внешний $R$, внутренний $r$): $V=\pi\int_a^b\big[R(x)^2-r(x)^2\big]dx$.
- Вокруг оси $y$ — $x=R(y)$ и интегрируем по $y$.`,
    },
    proof: {
      en: r`A slab of thickness $\Delta x$ has volume $\approx A(x_k)\Delta x$; summing gives a Riemann sum for $\int A$. For rotation, the slice is a disk of area $\pi R^2$ or a washer of area $\pi(R^2-r^2)$.`,
      ru: r`Слой толщины $\Delta x$ имеет объём $\approx A(x_k)\Delta x$; сумма — сумма Римана для $\int A$. При вращении сечение — диск площади $\pi R^2$ или шайба $\pi(R^2-r^2)$.`,
    },
    ex: {
      en: r`**2024 Final Q7.** $y=(x-1)^2$ and $y=x+1$ meet at $x=0,3$; the line is outer:
$$V=\pi\int_0^3\big[(x+1)^2-(x-1)^4\big]dx=\pi\Big[\tfrac{(x+1)^3}3-\tfrac{(x-1)^5}5\Big]_0^3=\frac{72\pi}5.$$
**2025 Final Q9** (about the $y$-axis): $V=\pi\int_0^1(\sqrt y)^2\,dy=\frac\pi2$.`,
      ru: r`**Финал 2024, Q7.** $y=(x-1)^2$ и $y=x+1$ пересекаются при $x=0,3$; прямая — внешний радиус:
$$V=\pi\int_0^3\big[(x+1)^2-(x-1)^4\big]dx=\pi\Big[\tfrac{(x+1)^3}3-\tfrac{(x-1)^5}5\Big]_0^3=\frac{72\pi}5.$$
**Финал 2025, Q9** (вокруг оси $y$): $V=\pi\int_0^1(\sqrt y)^2\,dy=\frac\pi2$.`,
    },
    pit: {
      en: r`Washer: $\pi(R^2-r^2)$, **not** $\pi(R-r)^2$. Radii are distances to the **axis of rotation** (about $y=-2$, the radius is $y+2$ — see 2020 Final Q11).`,
      ru: r`Шайба: $\pi(R^2-r^2)$, **а не** $\pi(R-r)^2$. Радиус — расстояние до **оси вращения** (вокруг $y=-2$ радиус равен $y+2$, см. финал 2020, Q11).`,
    },
    tldr: {
      en: "Slice the solid like a salami, find each slice’s area, add them up.",
      ru: "Нарежьте тело как колбасу, найдите площадь каждого ломтика и сложите.",
    },
    vis: {
      x: [-0.3, 3.4],
      y: [-4.4, 4.4],
      axes: false,
      items: [
        { k: "seg", a: [-0.2, 0], b: [3.3, 0], style: "faint" },
        { k: "fn", f: (x) => x + 1, from: 0, to: 3, style: "bold" },
        { k: "fn", f: (x) => -(x + 1), from: 0, to: 3, style: "faint" },
        { k: "fn", f: (x) => (x - 1) ** 2, from: 0, to: 3, style: "solid" },
        { k: "fn", f: (x) => -((x - 1) ** 2), from: 0, to: 3, style: "faint" },
        { k: "ellipse", c: [2, 0], rx: 0.35, ry: 3 },
        { k: "ellipse", c: [2, 0], rx: 0.12, ry: 1, style: "dash" },
        { k: "txt", at: [2.4, 3.3], s: "R = x+1", size: 10 },
        { k: "txt", at: [2.15, 0.45], s: "r", size: 10 },
      ],
    },
    visCap: {
      en: "Rotating the region gives a solid; each slice is a washer: big disk (R) minus the hole (r).",
      ru: "Вращаем область — получаем тело; каждый срез — шайба: большой диск (R) минус дырка (r).",
    },
    drill: {
      q: {
        en: r`Rotate the region under $y=\sqrt x$, $0\le x\le1$, about the $x$-axis. $V=\ ?$`,
        ru: r`Вращаем область под $y=\sqrt x$, $0\le x\le1$, вокруг оси $x$. $V=\ ?$`,
      },
      opts: [r`$\tfrac\pi2$`, r`$\tfrac\pi3$`, r`$2\pi$`, r`$\pi^2$`],
      a: 0,
      why: {
        en: r`$\pi\int_0^1x\,dx=\frac\pi2$ (2024 Final 1(xiii)).`,
        ru: r`$\pi\int_0^1x\,dx=\frac\pi2$ (финал 2024, 1(xiii)).`,
      },
    },
  },
  {
    id: "arc-length",
    sec: "6.3",
    page: 255,
    name: { en: "Arc Length", ru: "Длина дуги" },
    hyp: {
      en: r`$f'$ is **continuous** on $[a,b]$ (the curve is smooth).`,
      ru: r`$f'$ **непрерывна** на $[a,b]$ (кривая гладкая).`,
    },
    concl: {
      en: r`$$L=\int_a^b\sqrt{1+\big(f'(x)\big)^2}\,dx,\qquad ds=\sqrt{dx^2+dy^2}.$$
For $x=g(y)$: $L=\int_c^d\sqrt{1+\big(g'(y)\big)^2}\,dy$.`,
      ru: r`$$L=\int_a^b\sqrt{1+\big(f'(x)\big)^2}\,dx,\qquad ds=\sqrt{dx^2+dy^2}.$$
Для $x=g(y)$: $L=\int_c^d\sqrt{1+\big(g'(y)\big)^2}\,dy$.`,
    },
    proof: {
      en: r`Approximate the curve by a polygon. A segment over $[x_{k-1},x_k]$ has length $\sqrt{\Delta x^2+\Delta y^2}=\sqrt{1+(\Delta y/\Delta x)^2}\,\Delta x$, and by the MVT $\Delta y/\Delta x=f'(c_k)$. This is a Riemann sum.`,
      ru: r`Приближаем кривую ломаной. Звено над $[x_{k-1},x_k]$ имеет длину $\sqrt{\Delta x^2+\Delta y^2}=\sqrt{1+(\Delta y/\Delta x)^2}\,\Delta x$, а по MVT $\Delta y/\Delta x=f'(c_k)$. Это сумма Римана.`,
    },
    ex: {
      en: r`**2023 Final Q5.** $x=\big(\tfrac y4\big)^2-2\ln\tfrac y4$, $4\le y\le12$: $\frac{dx}{dy}=\frac y8-\frac2y$, and
$$1+\Big(\frac y8-\frac2y\Big)^2=\Big(\frac y8+\frac2y\Big)^2\Rightarrow L=\int_4^{12}\Big(\frac y8+\frac2y\Big)dy=8+2\ln3.$$`,
      ru: r`**Финал 2023, Q5.** $x=\big(\tfrac y4\big)^2-2\ln\tfrac y4$, $4\le y\le12$: $\frac{dx}{dy}=\frac y8-\frac2y$, и
$$1+\Big(\frac y8-\frac2y\Big)^2=\Big(\frac y8+\frac2y\Big)^2\Rightarrow L=\int_4^{12}\Big(\frac y8+\frac2y\Big)dy=8+2\ln3.$$`,
    },
    pit: {
      en: r`Exam curves are built so that $1+(f')^2$ is a **perfect square** — look for it! $\sqrt{1+(f')^2}\ne1+f'$.`,
      ru: r`На экзамене $1+(f')^2$ почти всегда **полный квадрат** — ищите его! $\sqrt{1+(f')^2}\ne1+f'$.`,
    },
    tldr: {
      en: "Pythagoras on a tiny piece: ds = √(dx² + dy²), then add up.",
      ru: "Пифагор для крошечного кусочка: ds = √(dx² + dy²), потом суммируем.",
    },
    vis: {
      x: [0, 4],
      y: [0, 3],
      axes: false,
      items: [
        {
          k: "fn",
          f: (x) => 0.4 + 0.12 * x * x + 0.3 * Math.sin(1.5 * x),
          from: 0.2,
          to: 3.8,
          style: "faint",
        },
        {
          k: "poly",
          pts: [0.2, 0.9, 1.6, 2.3, 3.0, 3.8].map(
            (x) =>
              [x, 0.4 + 0.12 * x * x + 0.3 * Math.sin(1.5 * x)] as [
                number,
                number,
              ],
          ),
          style: "bold",
        },
        {
          k: "seg",
          a: [2.3, 0.4 + 0.12 * 2.3 ** 2 + 0.3 * Math.sin(3.45)],
          b: [3.0, 0.4 + 0.12 * 2.3 ** 2 + 0.3 * Math.sin(3.45)],
          style: "dash",
        },
        {
          k: "seg",
          a: [3.0, 0.4 + 0.12 * 2.3 ** 2 + 0.3 * Math.sin(3.45)],
          b: [3.0, 0.4 + 0.12 * 9 + 0.3 * Math.sin(4.5)],
          style: "dash",
        },
        { k: "txt", at: [2.65, 0.62], s: "dx", anchor: "middle", size: 10 },
        { k: "txt", at: [3.1, 1.15], s: "dy", size: 10 },
        { k: "txt", at: [2.45, 1.5], s: "ds", anchor: "end", size: 10 },
      ],
    },
    visCap: {
      en: "Replace the curve by short chords; each chord is the hypotenuse of a tiny dx-by-dy triangle.",
      ru: "Заменяем кривую короткими хордами; каждая — гипотенуза маленького треугольника dx на dy.",
    },
    drill: {
      q: {
        en: r`Length of $y=x$ from $x=0$ to $x=1$?`,
        ru: r`Длина $y=x$ от $x=0$ до $x=1$?`,
      },
      opts: [r`$\sqrt2$`, r`$1$`, r`$2$`, r`$\tfrac{\sqrt2}2$`],
      a: 0,
      why: {
        en: r`$\int_0^1\sqrt{1+1}\,dx=\sqrt2$.`,
        ru: r`$\int_0^1\sqrt{1+1}\,dx=\sqrt2$.`,
      },
    },
  },
  {
    id: "surface-area",
    sec: "6.4",
    page: 260,
    name: {
      en: "Areas of Surfaces of Revolution",
      ru: "Площадь поверхности вращения",
    },
    hyp: {
      en: r`$f$ has a continuous derivative on $[a,b]$; the curve $y=f(x)$ is revolved about the $x$-axis.`,
      ru: r`$f$ имеет непрерывную производную на $[a,b]$; кривая $y=f(x)$ вращается вокруг оси $x$.`,
    },
    concl: {
      en: r`$$S=\int_a^b2\pi\,|y|\,\sqrt{1+\Big(\frac{dy}{dx}\Big)^2}\,dx=\int2\pi\,(\text{radius})\,ds.$$`,
      ru: r`$$S=\int_a^b2\pi\,|y|\,\sqrt{1+\Big(\frac{dy}{dx}\Big)^2}\,dx=\int2\pi\,(\text{радиус})\,ds.$$`,
    },
    proof: {
      en: r`Each short chord sweeps a frustum (lamp-shade) whose area is $2\pi\cdot(\text{average radius})\cdot(\text{slant length})$. Slant length $\approx\sqrt{1+f'(c_k)^2}\,\Delta x$; summing gives the integral.`,
      ru: r`Каждая хорда описывает усечённый конус площадью $2\pi\cdot(\text{средний радиус})\cdot(\text{образующая})$. Образующая $\approx\sqrt{1+f'(c_k)^2}\,\Delta x$; суммируем.`,
    },
    ex: {
      en: r`**2020 Final Q12.** Sphere: rotate $y=\sqrt{r^2-x^2}$, $-r\le x\le r$. Then $y'=-\frac xy$ and $y\sqrt{1+y'^2}=\sqrt{y^2+x^2}=r$:
$$S=\int_{-r}^r2\pi r\,dx=4\pi r^2.$$`,
      ru: r`**Финал 2020, Q12.** Сфера: вращаем $y=\sqrt{r^2-x^2}$, $-r\le x\le r$. Тогда $y'=-\frac xy$, $y\sqrt{1+y'^2}=\sqrt{y^2+x^2}=r$:
$$S=\int_{-r}^r2\pi r\,dx=4\pi r^2.$$`,
    },
    pit: {
      en: r`It is $2\pi y\,ds$, **not** $2\pi y\,dx$ (that would ignore the slant). The square root goes over $1+(dy/dx)^2$ — 2024 Final 1(xii) answer **(b)**.`,
      ru: r`Это $2\pi y\,ds$, **а не** $2\pi y\,dx$ (так теряется наклон). Корень — из $1+(dy/dx)^2$; финал 2024, 1(xii) — ответ **(b)**.`,
    },
    tldr: {
      en: "Each tiny piece of curve sweeps a ribbon of length 2π·radius and width ds.",
      ru: "Каждый кусочек кривой заметает ленту длиной 2π·радиус и шириной ds.",
    },
    vis: {
      x: [-1.95, 1.95],
      y: [-1.15, 1.15],
      axes: false,
      items: [
        { k: "circle", c: [0, 0], r: 1, style: "bold" },
        {
          k: "ellipse",
          c: [0.5, 0],
          rx: 0.08,
          ry: Math.sqrt(0.75),
          style: "dash",
        },
        { k: "ellipse", c: [0.6, 0], rx: 0.07, ry: 0.8, style: "dash" },
        { k: "seg", a: [-1.2, 0], b: [1.2, 0], style: "faint" },
        { k: "txt", at: [0.7, 0.35], s: "2πy·ds", size: 10 },
      ],
    },
    visCap: {
      en: "A thin band of the sphere is almost a ribbon: circumference 2πy, width ds. For a sphere 2πy·ds = 2πr·dx.",
      ru: "Тонкий поясок сферы — почти лента: длина 2πy, ширина ds. Для сферы 2πy·ds = 2πr·dx.",
    },
    drill: {
      q: {
        en: r`Surface area formula for revolving $y=f(x)$ about the $x$-axis:`,
        ru: r`Площадь поверхности вращения $y=f(x)$ вокруг оси $x$:`,
      },
      opts: [
        r`$2\pi\int|y|\sqrt{1+(y')^2}\,dx$`,
        r`$2\pi\int|y|\,dx$`,
        r`$\pi\int y^2\,dx$`,
        r`$2\pi\int|y|(1+y')\,dx$`,
      ],
      a: 0,
      why: {
        en: r`Radius $|y|$ times arc element $ds=\sqrt{1+(y')^2}\,dx$.`,
        ru: r`Радиус $|y|$ на элемент дуги $ds=\sqrt{1+(y')^2}\,dx$.`,
      },
    },
  },
  {
    id: "work-fluid",
    sec: "6.5",
    page: 266,
    kind: "method",
    name: { en: "Work & Fluid Force", ru: "Работа и сила давления жидкости" },
    hyp: {
      en: r`A force varies with position (spring, pumping slices of liquid) or pressure varies with depth (plate under water). Weight-density $w$ (water: $9800$ N/m³).`,
      ru: r`Сила зависит от положения (пружина, откачка слоёв жидкости) или давление — от глубины (пластина в воде). Удельный вес $w$ (вода: $9800$ Н/м³).`,
    },
    concl: {
      en: r`- Work: $W=\int_a^bF(x)\,dx$; Hooke: $F=kx$, $W=\tfrac12kx^2$.
- Pumping: $W=\int w\cdot(\text{slice area})\cdot(\text{distance lifted})\,dy$.
- Fluid force: $F=\int_a^bw\cdot(\text{depth})\cdot(\text{width})\,dy$.`,
      ru: r`- Работа: $W=\int_a^bF(x)\,dx$; Гук: $F=kx$, $W=\tfrac12kx^2$.
- Откачка: $W=\int w\cdot(\text{площадь слоя})\cdot(\text{высота подъёма})\,dy$.
- Давление: $F=\int_a^bw\cdot(\text{глубина})\cdot(\text{ширина})\,dy$.`,
    },
    proof: {
      en: r`Constant force: $W=Fd$, pressure $p=wh$. For a thin slice/strip these are almost constant, so the total is a Riemann sum → integral.`,
      ru: r`При постоянной силе $W=Fd$, давление $p=wh$. Для тонкого слоя/полоски они почти постоянны, сумма — сумма Римана → интеграл.`,
    },
    ex: {
      en: r`**2025 Final Q10.** Semicircular plate (radius 5) standing on its diameter at the bottom of a 6 m pool. A strip at height $y$ has depth $6-y$ and width $2\sqrt{25-y^2}$:
$$F=9800\int_0^5(6-y)\cdot2\sqrt{25-y^2}\,dy.$$
**2024 Final Q9.** Tank from $y=x^3$ about the $y$-axis: slice radius $y^{1/3}$, lifted $1-y$:
$$W=11400\,\pi\int_0^1y^{2/3}(1-y)\,dy.$$`,
      ru: r`**Финал 2025, Q10.** Полукруглая пластина (радиус 5) стоит на диаметре на дне бассейна глубиной 6 м. Полоска на высоте $y$: глубина $6-y$, ширина $2\sqrt{25-y^2}$:
$$F=9800\int_0^5(6-y)\cdot2\sqrt{25-y^2}\,dy.$$
**Финал 2024, Q9.** Бак из $y=x^3$ вокруг оси $y$: радиус слоя $y^{1/3}$, поднимаем на $1-y$:
$$W=11400\,\pi\int_0^1y^{2/3}(1-y)\,dy.$$`,
    },
    pit: {
      en: r`Measure **depth from the surface**, not from the bottom. Distance lifted goes to the **outlet** level. If $w$ is a weight-density (N/m³) do not multiply by $g$ again.`,
      ru: r`Глубину считайте **от поверхности**, а не от дна. Высота подъёма — до уровня **слива**. Если $w$ — удельный вес (Н/м³), на $g$ ещё раз не умножайте.`,
    },
    tldr: {
      en: "Cut into thin layers; each layer: weight × distance (work) or pressure × area (force); integrate.",
      ru: "Режем на тонкие слои: вес × расстояние (работа) или давление × площадь (сила), интегрируем.",
    },
    vis: {
      x: [-6.5, 6.5],
      y: [-0.5, 7],
      axes: false,
      items: [
        { k: "seg", a: [-6.2, 0], b: [6.2, 0], style: "bold" },
        { k: "hline", y: 6, style: "dash" },
        {
          k: "param",
          fx: (t) => 5 * Math.cos(t),
          fy: (t) => 5 * Math.sin(t),
          t: [0, Math.PI],
          style: "bold",
        },
        { k: "seg", a: [-4, 3], b: [4, 3], style: "solid" },
        { k: "seg", a: [5.6, 3], b: [5.6, 6], arrow: true },
        { k: "txt", at: [5.75, 4.5], s: "6 − y", size: 10 },
        {
          k: "txt",
          at: [0, 3.35],
          s: "2√(25 − y²)",
          anchor: "middle",
          size: 10,
        },
        { k: "txt", at: [-6.2, 6.3], s: "surface", size: 10 },
      ],
    },
    visCap: {
      en: "A strip at height y feels pressure w·(6 − y) on its area 2√(25−y²)·dy.",
      ru: "Полоска на высоте y испытывает давление w·(6 − y) на площадь 2√(25−y²)·dy.",
    },
    drill: {
      q: {
        en: r`A spring with $k=10$ N/m is stretched $0.2$ m from rest. Work?`,
        ru: r`Пружину с $k=10$ Н/м растянули на $0.2$ м из покоя. Работа?`,
      },
      opts: [r`$0.2$ J`, r`$2$ J`, r`$0.4$ J`, r`$1$ J`],
      a: 0,
      why: {
        en: r`$\int_0^{0.2}10x\,dx=5(0.04)=0.2$ J.`,
        ru: r`$\int_0^{0.2}10x\,dx=5(0.04)=0.2$ Дж.`,
      },
    },
  },
];
