import { r } from "@/lib/tex";
import type { TheoremInput } from "./theorems";

const cubic = (x: number) => x ** 3 - 6 * x ** 2 + 9 * x + 2;

export const ch4: TheoremInput[] = [
  {
    id: "extreme-values",
    sec: "4.1",
    page: 126,
    name: {
      en: "Extreme Value Theorem & Critical Points",
      ru: "Теорема Вейерштрасса и критические точки",
    },
    hyp: {
      en: r`**EVT:** $f$ is continuous on a **closed, bounded** interval $[a,b]$.

**Fermat (local extremum theorem):** $f$ has a local max or min at an **interior** point $c$, and $f'(c)$ exists.`,
      ru: r`**EVT:** $f$ непрерывна на **замкнутом ограниченном** отрезке $[a,b]$.

**Ферма:** $f$ имеет локальный экстремум во **внутренней** точке $c$ и $f'(c)$ существует.`,
    },
    concl: {
      en: r`**EVT:** $f$ attains an absolute maximum $M$ and an absolute minimum $m$ on $[a,b]$.

**Fermat:** $f'(c)=0$.

**Closed-interval method:** absolute extrema occur only at **critical points** ($f'=0$ or $f'$ undefined) or at the **endpoints** — evaluate $f$ at all of them and compare.`,
      ru: r`**EVT:** $f$ достигает на $[a,b]$ наибольшего $M$ и наименьшего $m$ значений.

**Ферма:** $f'(c)=0$.

**Метод отрезка:** глобальные экстремумы — только в **критических точках** ($f'=0$ или не существует) или на **концах**; считаем $f$ во всех и сравниваем.`,
    },
    proof: {
      en: r`**Fermat.** Suppose $f(c)$ is a local max. For small $h>0$: $\frac{f(c+h)-f(c)}{h}\le0$, so $f'(c)\le0$. For small $h<0$ the quotient is $\ge0$, so $f'(c)\ge0$. Hence $f'(c)=0$.
(EVT itself relies on completeness of $\mathbb R$ and is proved in advanced courses.)`,
      ru: r`**Ферма.** Пусть $f(c)$ — локальный максимум. При малых $h>0$: $\frac{f(c+h)-f(c)}{h}\le0$ ⇒ $f'(c)\le0$. При $h<0$ дробь $\ge0$ ⇒ $f'(c)\ge0$. Итак, $f'(c)=0$.
(Сама EVT опирается на полноту $\mathbb R$ и доказывается в курсе анализа.)`,
    },
    ex: {
      en: r`**2025 Final Q5.** $f(x)=x^3-6x^2+9x+2$ on $[0,4]$: $f'=3(x-1)(x-3)$, critical points $1,3$.
$$f(0)=2,\quad f(1)=6,\quad f(3)=2,\quad f(4)=6.$$
Absolute max $6$ (at $x=1$ and $x=4$), absolute min $2$ (at $x=0$ and $x=3$).`,
      ru: r`**Финал 2025, Q5.** $f(x)=x^3-6x^2+9x+2$ на $[0,4]$: $f'=3(x-1)(x-3)$, критические точки $1,3$.
$$f(0)=2,\quad f(1)=6,\quad f(3)=2,\quad f(4)=6.$$
Наибольшее $6$ (при $x=1$ и $x=4$), наименьшее $2$ (при $x=0$ и $x=3$).`,
    },
    pit: {
      en: r`On an **open** interval EVT can fail: $1/x$ on $(0,1)$ has no max (2025 Final 1(i) is **False**). $f'(c)=0$ does not force an extremum: $x^3$ at $0$. And don’t forget the endpoints!`,
      ru: r`На **открытом** интервале EVT не работает: $1/x$ на $(0,1)$ без максимума (финал 2025, 1(i) — **False**). $f'(c)=0$ не гарантирует экстремум: $x^3$ в $0$. И не забудьте концы!`,
    },
    tldr: {
      en: "A continuous walk on a closed path has a highest and lowest point — look at the flat spots, the corners, and the two ends.",
      ru: "Непрерывная прогулка по закрытому отрезку имеет высшую и низшую точки — ищите их в «плоских» местах, изломах и на концах.",
    },
    vis: {
      x: [-0.3, 4.3],
      y: [0, 7],
      ticks: {
        x: [
          [1, "1"],
          [3, "3"],
          [4, "4"],
        ],
        y: [
          [2, "2"],
          [6, "6"],
        ],
      },
      items: [
        { k: "fn", f: cubic, from: 0, to: 4, style: "bold" },
        { k: "hline", y: 6, style: "faint" },
        { k: "hline", y: 2, style: "faint" },
        { k: "pt", at: [0, 2] },
        { k: "pt", at: [1, 6] },
        { k: "pt", at: [3, 2] },
        { k: "pt", at: [4, 6] },
        { k: "txt", at: [1, 6.35], s: "f′ = 0", anchor: "middle", size: 10 },
        { k: "txt", at: [4, 6.35], s: "end", anchor: "middle", size: 10 },
      ],
    },
    visCap: {
      en: "Candidates: two flat tops/bottoms (f′ = 0) and two endpoints. The winners tie: max 6 twice, min 2 twice.",
      ru: "Кандидаты: две «плоские» точки (f′ = 0) и два конца. Ничья: максимум 6 дважды, минимум 2 дважды.",
    },
    drill: {
      q: {
        en: r`Where does $x^2$ on $[-1,2]$ attain its absolute maximum?`,
        ru: r`Где $x^2$ на $[-1,2]$ достигает наибольшего значения?`,
      },
      opts: [r`$x=2$`, r`$x=0$`, r`$x=-1$`, r`nowhere`],
      a: 0,
      why: {
        en: r`Candidates: $f(-1)=1$, $f(0)=0$, $f(2)=4$. Max is $4$ at the endpoint $x=2$.`,
        ru: r`Кандидаты: $f(-1)=1$, $f(0)=0$, $f(2)=4$. Максимум $4$ на конце $x=2$.`,
      },
    },
  },
  {
    id: "mvt",
    sec: "4.2",
    page: 133,
    name: {
      en: "Rolle’s Theorem & the Mean Value Theorem",
      ru: "Теоремы Ролля и Лагранжа (MVT)",
    },
    hyp: {
      en: r`$f$ is **continuous on $[a,b]$** and **differentiable on $(a,b)$**. (Rolle: additionally $f(a)=f(b)$.)`,
      ru: r`$f$ **непрерывна на $[a,b]$** и **дифференцируема на $(a,b)$**. (Ролль: дополнительно $f(a)=f(b)$.)`,
    },
    concl: {
      en: r`There is at least one $c\in(a,b)$ with
$$f'(c)=\frac{f(b)-f(a)}{b-a}.$$
(Rolle: $f'(c)=0$.)`,
      ru: r`Существует $c\in(a,b)$, для которого
$$f'(c)=\frac{f(b)-f(a)}{b-a}.$$
(Ролль: $f'(c)=0$.)`,
    },
    proof: {
      en: r`**Rolle:** by EVT $f$ has a max and a min on $[a,b]$. If both are at the endpoints, $f$ is constant and any $c$ works. Otherwise one is interior, and Fermat gives $f'(c)=0$.

**MVT:** apply Rolle to $g(x)=f(x)-\Big[f(a)+\frac{f(b)-f(a)}{b-a}(x-a)\Big]$ (curve minus secant): $g(a)=g(b)=0$, so $g'(c)=0$.`,
      ru: r`**Ролль:** по EVT есть max и min на $[a,b]$. Если оба на концах, $f$ постоянна. Иначе один внутри, и по Ферма $f'(c)=0$.

**MVT:** применяем Ролля к $g(x)=f(x)-\Big[f(a)+\frac{f(b)-f(a)}{b-a}(x-a)\Big]$ (кривая минус секущая): $g(a)=g(b)=0$ ⇒ $g'(c)=0$.`,
    },
    ex: {
      en: r`**2026 Midterm 7(ii).** $F(x)=x^3+x-1$, $F'(x)=3x^2+1\ge1$. By MVT, for $x\ne y$
$$|F(x)-F(y)|=|F'(c)|\,|x-y|\ge|x-y|.$$
**Uniqueness of a root (7(i))**: if $F$ had two zeros, Rolle would give $F'(c)=0$ — impossible since $F'\ge1$.`,
      ru: r`**Мидтерм 2026, 7(ii).** $F(x)=x^3+x-1$, $F'(x)=3x^2+1\ge1$. По MVT при $x\ne y$
$$|F(x)-F(y)|=|F'(c)|\,|x-y|\ge|x-y|.$$
**Единственность корня (7(i))**: два нуля ⇒ по Роллю $F'(c)=0$, но $F'\ge1$.`,
    },
    pit: {
      en: r`Check **both** hypotheses. $|x|$ on $[-1,1]$: $f(-1)=f(1)$ but no $c$ with $f'(c)=0$ (not differentiable at $0$). MVT says nothing about **where** $c$ is or how many there are.`,
      ru: r`Проверяйте **оба** условия. $|x|$ на $[-1,1]$: $f(-1)=f(1)$, но $f'(c)=0$ нигде (нет производной в $0$). MVT не говорит, **где** $c$ и сколько их.`,
    },
    tldr: {
      en: "If your average speed was 60 km/h, at some instant the speedometer read exactly 60.",
      ru: "Если средняя скорость была 60 км/ч, в какой-то момент спидометр показывал ровно 60.",
    },
    vis: (() => {
      const f = (x: number) => 0.5 + 0.35 * x + 0.9 * Math.sin(1.3 * x);
      const a = 0.3;
      const b = 3.7;
      const m = (f(b) - f(a)) / (b - a);
      const fp = (x: number) => 0.35 + 1.17 * Math.cos(1.3 * x);
      let lo = 1.3;
      let hi = 3.2;
      for (let i = 0; i < 60; i++) {
        const mid = (lo + hi) / 2;
        if (fp(mid) > m) lo = mid;
        else hi = mid;
      }
      const c = lo;
      return {
        x: [0, 4] as [number, number],
        y: [0, 3] as [number, number],
        ticks: {
          x: [
            [a, "a"],
            [c, "c"],
            [b, "b"],
          ] as [number, string][],
        },
        items: [
          { k: "fn" as const, f, from: a, to: b, style: "bold" as const },
          {
            k: "seg" as const,
            a: [a, f(a)] as [number, number],
            b: [b, f(b)] as [number, number],
            style: "dash" as const,
          },
          {
            k: "fn" as const,
            f: (x: number) => f(c) + m * (x - c),
            from: c - 1.1,
            to: c + 1.1,
            style: "solid" as const,
          },
          { k: "pt" as const, at: [a, f(a)] as [number, number] },
          { k: "pt" as const, at: [b, f(b)] as [number, number] },
          { k: "pt" as const, at: [c, f(c)] as [number, number] },
          { k: "vline" as const, x: c, style: "faint" as const },
        ],
      };
    })(),
    visCap: {
      en: "Slide the secant (dashed) parallel to itself until it just touches the curve: that touching point is c.",
      ru: "Сдвигайте секущую (пунктир) параллельно, пока она не коснётся кривой: точка касания — это c.",
    },
    drill: {
      q: {
        en: r`MVT for $f(x)=x^2$ on $[1,3]$: $c=\ ?$`,
        ru: r`MVT для $f(x)=x^2$ на $[1,3]$: $c=\ ?$`,
      },
      opts: [r`$2$`, r`$\sqrt5$`, r`$4$`, r`$\tfrac32$`],
      a: 0,
      why: {
        en: r`$\frac{9-1}{3-1}=4=2c\Rightarrow c=2$.`,
        ru: r`$\frac{9-1}{3-1}=4=2c\Rightarrow c=2$.`,
      },
    },
  },
  {
    id: "mvt-consequences",
    sec: "4.2",
    page: 135,
    name: { en: "Corollaries of the MVT", ru: "Следствия теоремы Лагранжа" },
    hyp: {
      en: r`$f$ (and $g$) are differentiable on an **interval** $I$.`,
      ru: r`$f$ (и $g$) дифференцируемы на **интервале** $I$.`,
    },
    concl: {
      en: r`- If $f'=0$ on $I$, then $f$ is **constant** on $I$.
- If $f'=g'$ on $I$, then $f=g+C$.
- If $f'>0$ on $I$, $f$ is **increasing**; if $f'<0$, **decreasing**.`,
      ru: r`- Если $f'=0$ на $I$, то $f$ **постоянна** на $I$.
- Если $f'=g'$ на $I$, то $f=g+C$.
- Если $f'>0$ на $I$, $f$ **возрастает**; если $f'<0$ — **убывает**.`,
    },
    proof: {
      en: r`Take $x_1<x_2$ in $I$. MVT: $f(x_2)-f(x_1)=f'(c)(x_2-x_1)$. If $f'\equiv0$ the difference is $0$; if $f'>0$ it is positive. Apply the first statement to $f-g$ for the second.`,
      ru: r`Возьмём $x_1<x_2$ из $I$. MVT: $f(x_2)-f(x_1)=f'(c)(x_2-x_1)$. При $f'\equiv0$ разность $0$; при $f'>0$ — положительна. Второе — первое для $f-g$.`,
    },
    ex: {
      en: r`**2020 Final Q6.** Prove $e^x-x-1\ge0$. Let $g(x)=e^x-x-1$, $g(0)=0$, $g'(x)=e^x-1$.
- $x>0$: $g'>0$, $g$ increasing, so $g(x)>g(0)=0$.
- $x<0$: $g'<0$, $g$ decreasing, so $g(x)>g(0)=0$.

Hence $g\ge0$ everywhere, with equality only at $0$.`,
      ru: r`**Финал 2020, Q6.** Доказать $e^x-x-1\ge0$. Пусть $g(x)=e^x-x-1$, $g(0)=0$, $g'(x)=e^x-1$.
- $x>0$: $g'>0$, $g$ возрастает ⇒ $g(x)>g(0)=0$.
- $x<0$: $g'<0$, $g$ убывает ⇒ $g(x)>g(0)=0$.

Итак, $g\ge0$ всюду, равенство только в $0$.`,
    },
    pit: {
      en: r`The domain must be an **interval**. $f(x)=|x|/x$ has $f'=0$ on its domain $(-\infty,0)\cup(0,\infty)$ but is not constant ($\pm1$).`,
      ru: r`Область должна быть **интервалом**. У $f(x)=|x|/x$ $f'=0$ на $(-\infty,0)\cup(0,\infty)$, но она не постоянна ($\pm1$).`,
    },
    tldr: {
      en: "Zero speed all the time ⇒ you never moved. Same speed ⇒ same trip, shifted.",
      ru: "Скорость всё время ноль ⇒ вы стоите. Одинаковые скорости ⇒ одинаковые пути со сдвигом.",
    },
    vis: {
      x: [-2, 2],
      y: [-0.4, 3],
      items: [
        { k: "fn", f: (x) => Math.exp(x) - x - 1, style: "bold" },
        { k: "pt", at: [0, 0] },
        { k: "txt", at: [-1.2, 0.75], s: "g′ < 0 ↘", anchor: "middle" },
        { k: "txt", at: [1.2, 0.75], s: "↗ g′ > 0", anchor: "middle" },
        { k: "txt", at: [1.55, 2.6], s: "eˣ − x − 1", anchor: "end" },
      ],
    },
    visCap: {
      en: "Downhill until 0, uphill after: the curve never dips below its value at the bottom, 0.",
      ru: "До 0 спуск, после — подъём: график не опускается ниже значения в низшей точке, 0.",
    },
    drill: {
      q: {
        en: r`On which interval is $f(x)=x^3+3x^2$ increasing (one of them)?`,
        ru: r`На каком интервале $f(x)=x^3+3x^2$ возрастает (один из них)?`,
      },
      opts: [r`$(0,\infty)$`, r`$(-2,0)$`, r`$(-\infty,\infty)$`, r`$(-3,0)$`],
      a: 0,
      why: {
        en: r`$f'=3x(x+2)>0$ for $x<-2$ or $x>0$.`,
        ru: r`$f'=3x(x+2)>0$ при $x<-2$ или $x>0$.`,
      },
    },
  },
  {
    id: "first-derivative-test",
    sec: "4.3",
    page: 141,
    kind: "method",
    name: { en: "First Derivative Test", ru: "Признак по первой производной" },
    hyp: {
      en: r`$c$ is a critical point of $f$, $f$ is continuous at $c$ and differentiable near $c$ (except maybe at $c$).`,
      ru: r`$c$ — критическая точка, $f$ непрерывна в $c$ и дифференцируема вблизи (кроме, может быть, $c$).`,
    },
    concl: {
      en: r`Moving left → right through $c$:
- $f'$ changes $+\to-$: **local max**;
- $f'$ changes $-\to+$: **local min**;
- no sign change: **no extremum**.`,
      ru: r`Проходя через $c$ слева направо:
- $f'$ меняет знак $+\to-$: **локальный максимум**;
- $-\to+$: **локальный минимум**;
- знак не меняется: **экстремума нет**.`,
    },
    proof: {
      en: r`If $f'>0$ on $(c-\delta,c)$ then $f$ increases there, so $f(x)<f(c)$ to the left (continuity at $c$); if $f'<0$ on $(c,c+\delta)$, $f$ decreases, so $f(x)<f(c)$ to the right. Thus $f(c)$ is a local max. Same for min.`,
      ru: r`Если $f'>0$ на $(c-\delta,c)$, $f$ там возрастает и $f(x)<f(c)$ слева; если $f'<0$ на $(c,c+\delta)$, $f$ убывает и $f(x)<f(c)$ справа. Значит, $f(c)$ — локальный максимум.`,
    },
    ex: {
      en: r`**2024 Final Q4.** $f(x)=(x^2+2x+2)e^{-x}$:
$$f'(x)=(2x+2)e^{-x}-(x^2+2x+2)e^{-x}=-x^2e^{-x}\le0.$$
$f'$ is $\le0$ on both sides of the only critical point $x=0$ — no sign change, so $f$ is decreasing on $(-\infty,\infty)$ with **no** local extrema.`,
      ru: r`**Финал 2024, Q4.** $f(x)=(x^2+2x+2)e^{-x}$:
$$f'(x)=(2x+2)e^{-x}-(x^2+2x+2)e^{-x}=-x^2e^{-x}\le0.$$
По обе стороны единственной критической точки $x=0$ $f'\le0$ — знак не меняется: $f$ убывает на $(-\infty,\infty)$, экстремумов **нет**.`,
    },
    pit: {
      en: r`A sign chart must include points where $f'$ is **undefined** too (e.g. $x^{2/3}$ at $0$). Report a local extremum as a point $(x,f(x))$ when asked for “coordinates”.`,
      ru: r`В таблицу знаков включайте и точки, где $f'$ **не существует** (например, $x^{2/3}$ в $0$). Если просят «координаты», давайте $(x,f(x))$.`,
    },
    tldr: {
      en: "Uphill then downhill = peak. Downhill then uphill = valley. Same direction = just a pause.",
      ru: "Вверх, потом вниз — вершина. Вниз, потом вверх — впадина. Без смены — просто передышка.",
    },
    vis: {
      x: [-2.4, 2.4],
      y: [-2.8, 2.8],
      ticks: {
        x: [
          [-1, "−1"],
          [1, "1"],
        ],
      },
      items: [
        { k: "fn", f: (x) => x ** 3 - 3 * x, style: "bold" },
        { k: "pt", at: [-1, 2] },
        { k: "pt", at: [1, -2] },
        {
          k: "txt",
          at: [-1, 2.35],
          s: "+ | −  max",
          anchor: "middle",
          size: 10,
        },
        {
          k: "txt",
          at: [1, -2.6],
          s: "− | +  min",
          anchor: "middle",
          size: 10,
        },
      ],
    },
    visCap: {
      en: "x³ − 3x: f′ = 3(x−1)(x+1). Sign + − + gives a peak at −1 and a valley at 1.",
      ru: "x³ − 3x: f′ = 3(x−1)(x+1). Знаки + − + дают вершину в −1 и впадину в 1.",
    },
    drill: {
      q: {
        en: r`$f'$ changes from $-$ to $+$ at $c$. Then $f(c)$ is…`,
        ru: r`$f'$ меняет знак с $-$ на $+$ в $c$. Тогда $f(c)$ —`,
      },
      opts: [
        { en: "a local minimum", ru: "локальный минимум" },
        { en: "a local maximum", ru: "локальный максимум" },
        { en: "an inflection point", ru: "точка перегиба" },
        { en: "not an extremum", ru: "не экстремум" },
      ],
      a: 0,
      why: {
        en: "Decreasing then increasing: a valley.",
        ru: "Сначала убывает, потом возрастает — впадина.",
      },
    },
  },
  {
    id: "concavity",
    sec: "4.4",
    page: 145,
    name: {
      en: "Concavity & Second Derivative Test",
      ru: "Выпуклость и признак по второй производной",
    },
    hyp: {
      en: r`$f$ is twice differentiable on an interval $I$.`,
      ru: r`$f$ дважды дифференцируема на интервале $I$.`,
    },
    concl: {
      en: r`- $f''>0$ on $I$: graph **concave up** ($\cup$); $f''<0$: **concave down** ($\cap$).
- **Inflection point:** a point of the graph where concavity changes.
- **Second derivative test:** if $f'(c)=0$ and $f''(c)<0$ ⇒ local **max**; $f''(c)>0$ ⇒ local **min**; $f''(c)=0$ ⇒ test **fails**.`,
      ru: r`- $f''>0$ на $I$: график **выпуклый вниз** ($\cup$, concave up); $f''<0$: **вверх** ($\cap$).
- **Точка перегиба:** точка графика, где меняется выпуклость.
- **Признак:** $f'(c)=0$ и $f''(c)<0$ ⇒ **максимум**; $f''(c)>0$ ⇒ **минимум**; $f''(c)=0$ ⇒ признак **не работает**.`,
    },
    proof: {
      en: r`If $f''(c)<0$ then $f'$ is decreasing near $c$; since $f'(c)=0$, $f'>0$ just left of $c$ and $f'<0$ just right. The first derivative test gives a local max.`,
      ru: r`Если $f''(c)<0$, $f'$ убывает вблизи $c$; так как $f'(c)=0$, слева $f'>0$, справа $f'<0$. По первому признаку — максимум.`,
    },
    ex: {
      en: r`**2025 Final 5(iv).** $f''(x)=6x-12$: concave down on $(0,2)$, up on $(2,4)$; inflection point $(2,f(2))=(2,4)$. At the critical points: $f''(1)=-6<0$ ⇒ max, $f''(3)=6>0$ ⇒ min.

**2024 Final Q4.** $f''=x(x-2)e^{-x}$: up on $(-\infty,0)\cup(2,\infty)$, down on $(0,2)$; inflection points $(0,2)$ and $(2,10e^{-2})$.`,
      ru: r`**Финал 2025, 5(iv).** $f''(x)=6x-12$: выпукла вверх на $(0,2)$, вниз на $(2,4)$; перегиб $(2,4)$. В критических точках: $f''(1)=-6<0$ ⇒ max, $f''(3)=6>0$ ⇒ min.

**Финал 2024, Q4.** $f''=x(x-2)e^{-x}$: $\cup$ на $(-\infty,0)\cup(2,\infty)$, $\cap$ на $(0,2)$; перегибы $(0,2)$ и $(2,10e^{-2})$.`,
    },
    pit: {
      en: r`$f''(c)=0$ does **not** imply an inflection point: $x^4$ has $f''(0)=0$ but is concave up on both sides (and has a min there). 2025 Final 1(iii): $f'(c)=f''(c)=0$ does **not** rule out an extremum — False.`,
      ru: r`$f''(c)=0$ **не** означает перегиб: у $x^4$ $f''(0)=0$, но выпуклость одна с обеих сторон (там минимум). Финал 2025, 1(iii): $f'(c)=f''(c)=0$ **не** исключает экстремум — False.`,
    },
    tldr: {
      en: "f″ > 0: the graph smiles ∪ (holds water). f″ < 0: it frowns ∩ (spills it).",
      ru: "f″ > 0: график улыбается ∪ (держит воду). f″ < 0: хмурится ∩ (проливает).",
    },
    vis: {
      x: [-0.3, 4.3],
      y: [0, 7],
      ticks: { x: [[2, "2"]] },
      items: [
        { k: "fn", f: cubic, from: 0, to: 4, style: "bold" },
        { k: "vline", x: 2, style: "faint" },
        { k: "pt", at: [2, 4] },
        { k: "txt", at: [1, 1.1], s: "∩  f″ < 0", anchor: "middle" },
        { k: "txt", at: [3.1, 5.6], s: "∪  f″ > 0", anchor: "middle" },
      ],
    },
    visCap: {
      en: "Left of 2 the curve bends down, right of 2 it bends up; the switch at (2, 4) is the inflection point.",
      ru: "Левее 2 кривая изгибается вниз, правее — вверх; смена в (2, 4) — точка перегиба.",
    },
    drill: {
      q: {
        en: r`$f'(c)=0$, $f''(c)=-3$. At $c$, $f$ has…`,
        ru: r`$f'(c)=0$, $f''(c)=-3$. В точке $c$ у $f$…`,
      },
      opts: [
        { en: "a local max", ru: "локальный максимум" },
        { en: "a local min", ru: "локальный минимум" },
        { en: "an inflection point", ru: "перегиб" },
        { en: "can’t tell", ru: "нельзя сказать" },
      ],
      a: 0,
      why: {
        en: "Flat and frowning ∩: top of a hill.",
        ru: "Горизонтальная касательная и ∩: вершина холма.",
      },
    },
  },
  {
    id: "optimization",
    sec: "4.5",
    page: 156,
    kind: "method",
    name: { en: "Applied Optimization", ru: "Прикладная оптимизация" },
    hyp: {
      en: r`A quantity to maximize/minimize can be written as a function of **one** variable on a known domain.`,
      ru: r`Оптимизируемую величину можно записать как функцию **одной** переменной на известной области.`,
    },
    concl: {
      en: r`- Draw and label; write the **objective** and the **constraint**.
- Use the constraint to eliminate all but one variable.
- Find critical points; check endpoints / sign of $f'$ / sign of $f''$.
- Answer the question asked (dimensions? value?).`,
      ru: r`- Рисунок и обозначения; **целевая функция** и **ограничение**.
- Через ограничение оставляем одну переменную.
- Критические точки; концы / знак $f'$ / знак $f''$.
- Отвечаем на заданный вопрос (размеры? значение?).`,
    },
    proof: {
      en: r`This is the closed-interval method (EVT) or the first/second derivative tests applied to the one-variable objective. If there is a **single** critical point and it is a local max, it is the absolute max on an interval.`,
      ru: r`Это метод отрезка (EVT) или признаки по $f'$/$f''$ для функции одной переменной. Если критическая точка **одна** и это локальный максимум, на интервале это и глобальный максимум.`,
    },
    ex: {
      en: r`**2024 Final Q5.** Rectangle under $y=\frac{\ln x}{x^2}$, $x\ge1$: $A(x)=x\cdot\frac{\ln x}{x^2}=\frac{\ln x}{x}$.
$$A'(x)=\frac{1-\ln x}{x^2}=0\iff x=e.$$
$A'>0$ before $e$, $<0$ after ⇒ max area $A(e)=\frac1e$.

**2026 Midterm 9** (box, length + girth $\le120$): $V=x^2(120-4x)$ ⇒ $x=20$, box $20\times20\times40$ cm.`,
      ru: r`**Финал 2024, Q5.** Прямоугольник под $y=\frac{\ln x}{x^2}$, $x\ge1$: $A(x)=x\cdot\frac{\ln x}{x^2}=\frac{\ln x}{x}$.
$$A'(x)=\frac{1-\ln x}{x^2}=0\iff x=e.$$
До $e$ $A'>0$, после $<0$ ⇒ максимум $A(e)=\frac1e$.

**Мидтерм 2026, 9** (коробка, длина + обхват $\le120$): $V=x^2(120-4x)$ ⇒ $x=20$, коробка $20\times20\times40$ см.`,
    },
    pit: {
      en: r`Optimize the right quantity (area, not height!) and **justify** that the critical point is a max/min. Check the domain: a negative length is not an answer.`,
      ru: r`Оптимизируйте нужную величину (площадь, а не высоту!) и **обоснуйте**, что это max/min. Проверьте область: отрицательная длина — не ответ.`,
    },
    tldr: {
      en: "Turn the story into one function of one variable — then it’s just “set f′ = 0 and check”.",
      ru: "Превратите задачу в функцию одной переменной — дальше просто f′ = 0 и проверка.",
    },
    vis: {
      x: [0.8, 6],
      y: [0, 0.42],
      ticks: {
        x: [
          [1, "1"],
          [Math.E, "e"],
        ],
      },
      items: [
        {
          k: "area",
          f: (x) => Math.log(x) / x ** 2,
          from: 0.8,
          to: Math.E,
          tone: "light",
        },
        { k: "fn", f: (x) => Math.log(x) / x ** 2, from: 1, style: "bold" },
        { k: "fn", f: (x) => Math.log(x) / x, from: 1, style: "dash" },
        { k: "pt", at: [Math.E, 1 / Math.E] },
        {
          k: "txt",
          at: [5.8, 0.33],
          s: "A(x) = ln x / x",
          anchor: "end",
          size: 10,
        },
        {
          k: "txt",
          at: [5.8, 0.09],
          s: "y = ln x / x²",
          anchor: "end",
          size: 10,
        },
      ],
    },
    visCap: {
      en: "The dashed curve is the rectangle’s area as the corner slides along the solid curve; its peak is at x = e.",
      ru: "Пунктир — площадь прямоугольника, когда угол скользит по кривой; пик при x = e.",
    },
    drill: {
      q: {
        en: r`Two positive numbers have sum $10$. Max product?`,
        ru: r`Сумма двух положительных чисел $10$. Наибольшее произведение?`,
      },
      opts: [r`$25$`, r`$24$`, r`$50$`, r`$100$`],
      a: 0,
      why: {
        en: r`$P=x(10-x)$, $P'=10-2x=0\Rightarrow x=5$, $P=25$.`,
        ru: r`$P=x(10-x)$, $P'=10-2x=0\Rightarrow x=5$, $P=25$.`,
      },
    },
  },
  {
    id: "newton",
    sec: "4.6",
    page: 168,
    kind: "method",
    name: { en: "Newton’s Method", ru: "Метод Ньютона" },
    hyp: {
      en: r`$f$ is differentiable, we want a root of $f(x)=0$, and $f'(x_n)\ne0$.`,
      ru: r`$f$ дифференцируема, ищем корень $f(x)=0$, и $f'(x_n)\ne0$.`,
    },
    concl: {
      en: r`$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}.$$
Starting close to a simple root, the iterates converge to it very fast (correct digits roughly double each step).`,
      ru: r`$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}.$$
При старте вблизи простого корня итерации сходятся очень быстро (число верных знаков примерно удваивается).`,
    },
    proof: {
      en: r`The tangent at $x_n$ is $y=f(x_n)+f'(x_n)(x-x_n)$. Set $y=0$ and solve for $x$: that $x$ is $x_{n+1}$. So each step replaces the curve by its tangent line and finds where the line hits zero.`,
      ru: r`Касательная в $x_n$: $y=f(x_n)+f'(x_n)(x-x_n)$. Приравниваем $y=0$ и решаем — это $x_{n+1}$. Каждый шаг заменяет кривую касательной и ищет её ноль.`,
    },
    ex: {
      en: r`**2025 Final 1(ix).** $f=x^2-2$, $x_0=1$: $x_1=1-\frac{-1}{2}=\frac32$.

**2026 Midterm 1(x).** $f=x^2-5$, $x_0=2$: $x_1=2-\frac{-1}{4}=\frac94$.`,
      ru: r`**Финал 2025, 1(ix).** $f=x^2-2$, $x_0=1$: $x_1=1-\frac{-1}{2}=\frac32$.

**Мидтерм 2026, 1(x).** $f=x^2-5$, $x_0=2$: $x_1=2-\frac{-1}{4}=\frac94$.`,
    },
    pit: {
      en: r`It’s **minus** $f/f'$. A bad start (near $f'=0$) can shoot far away or cycle. Use radians if trig is involved.`,
      ru: r`Именно **минус** $f/f'$. Плохой старт (рядом с $f'=0$) может улететь далеко или зациклиться.`,
    },
    tldr: {
      en: "Slide down the tangent line to the x-axis, repeat.",
      ru: "Скатываемся по касательной до оси x — и повторяем.",
    },
    vis: {
      x: [0.6, 2.6],
      y: [-1.4, 4.2],
      ticks: {
        x: [
          [1, "x₀"],
          [1.5, "x₁"],
          [Math.SQRT2, "√2"],
        ],
      },
      items: [
        { k: "fn", f: (x) => x * x - 2, style: "bold" },
        { k: "seg", a: [1, -1], b: [1, 0], style: "faint" },
        {
          k: "fn",
          f: (x) => -1 + 2 * (x - 1),
          from: 0.8,
          to: 2.2,
          style: "dash",
        },
        { k: "pt", at: [1, -1] },
        { k: "pt", at: [1.5, 0] },
        { k: "pt", at: [Math.SQRT2, 0], open: true },
      ],
    },
    visCap: {
      en: "From x₀ = 1 the tangent to x² − 2 hits the axis at 1.5 — already close to √2 ≈ 1.414.",
      ru: "Из x₀ = 1 касательная к x² − 2 пересекает ось в 1.5 — уже близко к √2 ≈ 1.414.",
    },
    drill: {
      q: {
        en: r`Newton for $x^2=5$, $x_0=2$. $x_1=\ ?$`,
        ru: r`Ньютон для $x^2=5$, $x_0=2$. $x_1=\ ?$`,
      },
      opts: [r`$\tfrac94$`, r`$\tfrac74$`, r`$\tfrac52$`, r`$\tfrac{11}{4}$`],
      a: 0,
      why: { en: r`$2-\frac{4-5}{4}=2.25$.`, ru: r`$2-\frac{4-5}{4}=2.25$.` },
    },
  },
  {
    id: "antiderivatives",
    sec: "4.7",
    page: 173,
    name: { en: "Antiderivatives", ru: "Первообразные" },
    hyp: { en: r`$F'=f$ on an interval $I$.`, ru: r`$F'=f$ на интервале $I$.` },
    concl: {
      en: r`Every antiderivative of $f$ on $I$ is $F(x)+C$: $\displaystyle\int f(x)\,dx=F(x)+C$.
$$\int x^n\,dx=\frac{x^{n+1}}{n+1}+C\ (n\ne-1),\quad \int\cos kx\,dx=\frac{\sin kx}{k}+C,\quad \int\sec^2x\,dx=\tan x+C.$$`,
      ru: r`Любая первообразная $f$ на $I$ имеет вид $F(x)+C$: $\displaystyle\int f(x)\,dx=F(x)+C$.
$$\int x^n\,dx=\frac{x^{n+1}}{n+1}+C\ (n\ne-1),\quad \int\cos kx\,dx=\frac{\sin kx}{k}+C,\quad \int\sec^2x\,dx=\tan x+C.$$`,
    },
    proof: {
      en: r`If $G'=f=F'$ on $I$, then $(G-F)'=0$, so by the MVT corollary $G-F$ is constant.`,
      ru: r`Если $G'=f=F'$ на $I$, то $(G-F)'=0$, и по следствию MVT $G-F$ — константа.`,
    },
    ex: {
      en: r`**2026 Midterm 1(xi).**
$$\int\Big(\cos2x+\frac{2}{\sqrt x}\Big)dx=\frac12\sin2x+4\sqrt x+C.$$
Check by differentiating: $\cos2x+4\cdot\frac{1}{2\sqrt x}$ ✓.`,
      ru: r`**Мидтерм 2026, 1(xi).**
$$\int\Big(\cos2x+\frac{2}{\sqrt x}\Big)dx=\frac12\sin2x+4\sqrt x+C.$$
Проверка дифференцированием: $\cos2x+4\cdot\frac{1}{2\sqrt x}$ ✓.`,
    },
    pit: {
      en: r`Don’t lose $+C$ (and use an initial condition to find it). $\int\cos2x\,dx=\frac12\sin2x$, **not** $\sin2x$ or $2\sin2x$. Always check by differentiating.`,
      ru: r`Не теряйте $+C$ (и находите его из начального условия). $\int\cos2x\,dx=\frac12\sin2x$, **не** $\sin2x$. Всегда проверяйте дифференцированием.`,
    },
    tldr: {
      en: "Run differentiation backwards — and remember the whole family +C.",
      ru: "Дифференцирование задом наперёд — и помните про всё семейство +C.",
    },
    vis: {
      x: [-2, 2],
      y: [-1.5, 3.5],
      items: [
        { k: "fn", f: (x) => (x * x) / 2 - 1, style: "faint" },
        { k: "fn", f: (x) => (x * x) / 2, style: "faint" },
        { k: "fn", f: (x) => (x * x) / 2 + 1, style: "bold" },
        { k: "fn", f: (x) => (x * x) / 2 + 2, style: "faint" },
        { k: "seg", a: [0.6, 1.18 - 0.3], b: [1.4, 1.18 + 0.5], style: "dash" },
        { k: "seg", a: [0.6, 2.18 - 0.3], b: [1.4, 2.18 + 0.5], style: "dash" },
        { k: "txt", at: [-1.9, 3.2], s: "x²/2 + C" },
      ],
    },
    visCap: {
      en: "All antiderivatives are vertical shifts of each other: same slope at every x.",
      ru: "Все первообразные — вертикальные сдвиги друг друга: одинаковый наклон при каждом x.",
    },
    drill: {
      q: { en: r`$\int\sec^2x\,dx=\ ?$`, ru: r`$\int\sec^2x\,dx=\ ?$` },
      opts: [
        r`$\tan x+C$`,
        r`$\sec x\tan x+C$`,
        r`$\frac{\sec^3x}{3}+C$`,
        r`$-\cot x+C$`,
      ],
      a: 0,
      why: { en: r`$(\tan x)'=\sec^2x$.`, ru: r`$(\tan x)'=\sec^2x$.` },
    },
  },
];
