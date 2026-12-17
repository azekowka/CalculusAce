import { type L, r } from "@/lib/tex";
import type { EocChapter } from "../eoc";

const b = (en: string, ru: string): L => ({ en, ru });

export const ch4: EocChapter = {
  ch: 4,
  parts: {
    q: [
      {
        n: 5,
        q: "What are the hypotheses and conclusion of the Mean Value Theorem? What physical interpretations might the theorem have?",
        sol: [
          b(
            r`**Hypotheses:** $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$.`,
            r`**Условия:** $f$ непрерывна на $[a,b]$ и дифференцируема на $(a,b)$.`,
          ),
          b(
            r`**Conclusion:** there is at least one $c\in(a,b)$ with`,
            r`**Вывод:** найдётся хотя бы одно $c\in(a,b)$, для которого`,
          ),
          r`f'(c)=\frac{f(b)-f(a)}{b-a}`,
          b(
            r`Geometrically, some tangent is parallel to the secant through $(a,f(a))$ and $(b,f(b))$.`,
            r`Геометрически: какая-то касательная параллельна секущей через $(a,f(a))$ и $(b,f(b))$.`,
          ),
          b(
            r`**Physically:** the average rate of change is attained as an instantaneous rate at some moment. A car that drives 160 km in 2 h had its speedometer read exactly 80 km/h at least once.`,
            r`**Физически:** средняя скорость изменения в какой-то момент достигается как мгновенная. Машина, проехавшая 160 км за 2 ч, хотя бы раз ехала ровно 80 км/ч.`,
          ),
          b(
            r`Both hypotheses matter: $|x|$ on $[-1,1]$ (no derivative at $0$) has no point with $f'(c)=0$ although the secant is horizontal.`,
            r`Оба условия важны: у $|x|$ на $[-1,1]$ (нет производной в $0$) нет точки с $f'(c)=0$, хотя секущая горизонтальна.`,
          ),
        ],
      },
      {
        n: 11,
        q: "What is the Second Derivative Test for Local Extreme Values? Give examples of how it is applied.",
        sol: [
          b(
            r`Suppose $f''$ is continuous near $c$ and $f'(c)=0$. Then:`,
            r`Пусть $f''$ непрерывна около $c$ и $f'(c)=0$. Тогда:`,
          ),
          b(
            r`- $f''(c)<0$ ⇒ local **maximum** at $c$ (concave down);
- $f''(c)>0$ ⇒ local **minimum** at $c$ (concave up);
- $f''(c)=0$ ⇒ the test says **nothing**.`,
            r`- $f''(c)<0$ ⇒ локальный **максимум** в $c$ (выпукла вверх);
- $f''(c)>0$ ⇒ локальный **минимум** в $c$ (выпукла вниз);
- $f''(c)=0$ ⇒ тест **ничего не говорит**.`,
          ),
          b(r`**Example:** $f(x)=x^3-3x$.`, r`**Пример:** $f(x)=x^3-3x$.`),
          r`f'(x)=3x^2-3=0\iff x=\pm1;\qquad f''(x)=6x:\ f''(1)=6>0\ (\min),\ f''(-1)=-6<0\ (\max)`,
          b(
            r`**Inconclusive case:** $x^4$, $-x^4$ and $x^3$ all have $f'(0)=f''(0)=0$, yet give a min, a max and neither. Then use the First Derivative Test.`,
            r`**Неопределённый случай:** у $x^4$, $-x^4$ и $x^3$ везде $f'(0)=f''(0)=0$, а в $0$ соответственно минимум, максимум и ни то ни другое. Тогда используйте тест первой производной.`,
          ),
        ],
      },
      {
        n: 16,
        q: "Outline a general strategy for solving max-min problems. Give examples.",
        sol: [
          b(
            r`- **Read & draw:** what is to be maximized or minimized? Label the picture.
- **Model:** write that quantity as a function of **one** variable, using the constraints to eliminate the others.
- **Domain:** find the interval of allowed values.
- **Calculus:** find critical points ($f'=0$ or undefined) and check them and the endpoints (or use a derivative test).
- **Answer** the question that was asked, with units.`,
            r`- **Прочитайте и нарисуйте:** что максимизируем или минимизируем? Подпишите рисунок.
- **Модель:** выразите эту величину через **одну** переменную, исключив остальные с помощью условий.
- **Область:** найдите допустимый промежуток.
- **Анализ:** найдите критические точки ($f'=0$ или не существует), проверьте их и концы (или тест производной).
- **Ответьте** на заданный вопрос, с единицами.`,
          ),
          b(
            r`**Example:** the largest rectangle with perimeter $20$. Sides $x$ and $10-x$, $0\le x\le10$:`,
            r`**Пример:** наибольший прямоугольник с периметром $20$. Стороны $x$ и $10-x$, $0\le x\le10$:`,
          ),
          r`A(x)=x(10-x),\quad A'(x)=10-2x=0\iff x=5;\quad A(0)=A(10)=0,\ A(5)=25`,
          b(
            r`The best rectangle is the $5\times5$ square.`,
            r`Лучший прямоугольник — квадрат $5\times5$.`,
          ),
        ],
      },
    ],
    p: [
      {
        n: 13,
        q: r`Does $f(x)=(7+x)(11-3x)^{1/3}$ have an absolute minimum value? An absolute maximum? If so, find them or give reasons why they fail to exist. List all critical points of $f$.`,
        ans: r`Critical points $x=1$, $x=\frac{11}{3}$. Absolute max $f(1)=16$; no absolute min.`,
        sol: [
          r`f'(x)=(11-3x)^{1/3}+(7+x)\cdot\tfrac13(11-3x)^{-2/3}(-3)=\frac{(11-3x)-(7+x)}{(11-3x)^{2/3}}=\frac{4(1-x)}{(11-3x)^{2/3}}`,
          b(
            r`**Critical points:** $f'(1)=0$, and $f'$ is undefined at $x=\frac{11}{3}$.`,
            r`**Критические точки:** $f'(1)=0$, а при $x=\frac{11}{3}$ производная не существует.`,
          ),
          b(
            r`The denominator is $\ge0$, so the sign of $f'$ is the sign of $1-x$: $f$ rises on $(-\infty,1)$ and falls on $(1,\infty)$ (through $\frac{11}{3}$, where the tangent is vertical). So $x=1$ gives the absolute maximum:`,
            r`Знаменатель $\ge0$, поэтому знак $f'$ — это знак $1-x$: $f$ растёт на $(-\infty,1)$ и убывает на $(1,\infty)$ (проходя через $\frac{11}{3}$ с вертикальной касательной). Значит, $x=1$ даёт абсолютный максимум:`,
          ),
          r`f(1)=8\cdot8^{1/3}=16`,
          b(
            r`**No minimum:** as $x\to\infty$, $(7+x)\to\infty$ and $(11-3x)^{1/3}\to-\infty$; as $x\to-\infty$, $(7+x)\to-\infty$ and $(11-3x)^{1/3}\to\infty$. Either way $f\to-\infty$.`,
            r`**Минимума нет:** при $x\to\infty$ $(7+x)\to\infty$, $(11-3x)^{1/3}\to-\infty$; при $x\to-\infty$ $(7+x)\to-\infty$, $(11-3x)^{1/3}\to\infty$. В обоих случаях $f\to-\infty$.`,
          ),
        ],
      },
      {
        n: 14,
        q: r`Find values of $a$ and $b$ such that the function $f(x)=\dfrac{ax+b}{x^2-1}$ has a local extreme value of $1$ at $x=3$. Is this extreme value a local maximum, or a local minimum? Give reasons for your answer.`,
        ans: r`$a=6$, $b=-10$; a local maximum.`,
        sol: [
          r`f(3)=1:\ \frac{3a+b}{8}=1\iff 3a+b=8`,
          r`f'(x)=\frac{a(x^2-1)-2x(ax+b)}{(x^2-1)^2};\qquad f'(3)=0\iff 8a-6(3a+b)=0\iff 8a-48=0`,
          r`a=6,\qquad b=8-18=-10,\qquad f(x)=\frac{6x-10}{x^2-1}`,
          b(
            r`Sign of $f'$ near $3$ — its numerator factors:`,
            r`Знак $f'$ около $3$ — числитель раскладывается:`,
          ),
          r`6(x^2-1)-2x(6x-10)=-6x^2+20x-6=-2(3x-1)(x-3)`,
          b(
            r`For $\frac13<x<3$ the numerator is positive ($f$ rises); for $x>3$ it is negative ($f$ falls). So $f(3)=1$ is a **local maximum**.`,
            r`При $\frac13<x<3$ числитель положителен ($f$ растёт), при $x>3$ отрицателен ($f$ убывает). Значит, $f(3)=1$ — **локальный максимум**.`,
          ),
        ],
      },
      {
        n: 23,
        q: r`**a.** Show that the equation $x^4+2x^2-2=0$ has exactly one solution on $[0,1]$. **b.** Find the solution to as many decimal places as you can.`,
        ans: r`b. $x=\sqrt{\sqrt3-1}\approx0.855$`,
        sol: [
          b(
            r`**a. Existence** (IVT): $f(x)=x^4+2x^2-2$ is continuous and`,
            r`**a. Существование** (теорема о промежуточном значении): $f(x)=x^4+2x^2-2$ непрерывна и`,
          ),
          r`f(0)=-2<0,\qquad f(1)=1>0`,
          b(
            r`**Uniqueness:** $f'(x)=4x^3+4x>0$ on $(0,1]$, so $f$ is increasing and crosses $0$ only once. (Two roots would give, by Rolle, a point with $f'=0$ inside.)`,
            r`**Единственность:** $f'(x)=4x^3+4x>0$ на $(0,1]$, так что $f$ возрастает и пересекает $0$ лишь раз. (Два корня дали бы по Роллю точку с $f'=0$ внутри.)`,
          ),
          b(
            r`**b.** It is a quadratic in $x^2$:`,
            r`**b.** Это квадратное уравнение относительно $x^2$:`,
          ),
          r`x^2=\frac{-2+\sqrt{4+8}}{2}=\sqrt3-1\;\Rightarrow\;x=\sqrt{\sqrt3-1}\approx0.855377`,
        ],
      },
      {
        n: 63,
        q: r`An isosceles triangle has its vertex at the origin and its base parallel to the $x$-axis with the vertices above the axis on the curve $y=27-x^2$. Find the largest area the triangle can have.`,
        ans: r`$54$`,
        sol: [
          b(
            r`Put the base vertices at $(\pm x,\,27-x^2)$ with $0<x<\sqrt{27}$. Base $2x$, height $27-x^2$:`,
            r`Вершины основания $(\pm x,\,27-x^2)$, $0<x<\sqrt{27}$. Основание $2x$, высота $27-x^2$:`,
          ),
          r`A(x)=\tfrac12\cdot2x\cdot(27-x^2)=27x-x^3,\qquad A'(x)=27-3x^2=0\iff x=3`,
          r`A''(3)=-18<0,\qquad A(3)=81-27=54`,
          b(
            r`$A\to0$ at both ends of the interval, so the maximum area is $54$.`,
            r`На обоих концах $A\to0$, так что наибольшая площадь равна $54$.`,
          ),
        ],
      },
      {
        n: 69,
        q: "**Open-top box** An open-top rectangular box is constructed from a 25-cm-by-40-cm piece of cardboard by cutting squares of equal side length from the corners and folding up the sides. Find analytically the dimensions of the box of largest volume and the maximum volume. Support your answers graphically.",
        ans: r`$5\times15\times30$ cm; $V=2250\ \text{cm}^3$.`,
        sol: [
          b(
            r`Cut squares of side $x$; the box is $x$ high with base $(25-2x)\times(40-2x)$, $0<x<12.5$:`,
            r`Вырезаем квадраты со стороной $x$; высота коробки $x$, дно $(25-2x)\times(40-2x)$, $0<x<12{,}5$:`,
          ),
          r`V(x)=x(25-2x)(40-2x)=4x^3-130x^2+1000x`,
          r`V'(x)=12x^2-260x+1000=4(3x^2-65x+250)=0\iff x=\frac{65\pm35}{6}=5\ \text{or}\ \tfrac{50}{3}`,
          b(
            r`Only $x=5$ is in the domain, and $V\to0$ at both ends, so it is the maximum:`,
            r`В область попадает только $x=5$, а на концах $V\to0$, значит это максимум:`,
          ),
          r`5\times15\times30\ \text{cm},\qquad V(5)=2250\ \text{cm}^3`,
        ],
      },
    ],
    a: [
      {
        n: 8,
        q: r`**An inequality** **a.** Show that $-1/2\le x/(1+x^2)\le1/2$ for every value of $x$. **b.** Suppose that $f$ is a function whose derivative is $f'(x)=x/(1+x^2)$. Use the result in part (a) to show that $|f(b)-f(a)|\le\frac12|b-a|$ for any $a$ and $b$.`,
        sol: [
          b(
            r`**a.** Multiply by $2(1+x^2)>0$:`,
            r`**a.** Умножим на $2(1+x^2)>0$:`,
          ),
          r`\frac{x}{1+x^2}\le\frac12\iff 0\le x^2-2x+1=(x-1)^2,\qquad \frac{x}{1+x^2}\ge-\frac12\iff 0\le(x+1)^2`,
          b(
            r`Both are always true (equality at $x=1$ and $x=-1$).`,
            r`Оба верны всегда (равенство при $x=1$ и $x=-1$).`,
          ),
          b(
            r`**b.** $f$ is differentiable everywhere, so by the **Mean Value Theorem** for $a\ne b$ there is $c$ between them with`,
            r`**b.** $f$ дифференцируема всюду, поэтому по **теореме Лагранжа** при $a\ne b$ найдётся $c$ между ними:`,
          ),
          r`|f(b)-f(a)|=|f'(c)|\,|b-a|\le\tfrac12|b-a|`,
          b(
            r`For $a=b$ both sides are $0$.`,
            r`При $a=b$ обе части равны $0$.`,
          ),
        ],
      },
      {
        n: 12,
        q: r`**Horizontal tangent** For what value or values of the constant $k$ will the curve $y=x^3+kx^2+3x-4$ have exactly one horizontal tangent?`,
        ans: r`$k=\pm3$`,
        sol: [
          r`y'=3x^2+2kx+3`,
          b(
            r`Horizontal tangents are where $y'=0$. A quadratic has exactly one root when its discriminant is $0$:`,
            r`Горизонтальные касательные — там, где $y'=0$. У квадратного уравнения ровно один корень, когда дискриминант равен $0$:`,
          ),
          r`(2k)^2-4\cdot3\cdot3=4k^2-36=0\iff k=\pm3`,
          b(
            r`Check $k=3$: $y'=3(x+1)^2$, zero only at $x=-1$ (a horizontal tangent at an inflection point).`,
            r`Проверка $k=3$: $y'=3(x+1)^2$, ноль только при $x=-1$ (горизонтальная касательная в точке перегиба).`,
          ),
        ],
      },
    ],
  },
};
