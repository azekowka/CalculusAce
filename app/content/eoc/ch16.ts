import { type L, r } from "@/lib/tex";
import type { EocChapter } from "../eoc";

const b = (en: string, ru: string): L => ({ en, ru });

export const ch16: EocChapter = {
  ch: 16,
  parts: {
    q: [
      {
        n: 4,
        q: r`Describe Euler’s method for solving the initial value problem $y'=f(x,y)$, $y(x_0)=y_0$ numerically. Give an example. Comment on the method’s accuracy. Why might you want to solve an initial value problem numerically?`,
        sol: [
          b(
            r`Follow the tangent line for a small step $dx$, then recompute the slope and repeat:`,
            r`Идём по касательной на малый шаг $dx$, затем пересчитываем наклон и повторяем:`,
          ),
          r`x_{n+1}=x_n+dx,\qquad y_{n+1}=y_n+f(x_n,y_n)\,dx`,
          b(
            r`**Example:** $y'=1+y$, $y(0)=1$, $dx=0.1$:`,
            r`**Пример:** $y'=1+y$, $y(0)=1$, $dx=0{,}1$:`,
          ),
          r`y_1=1+0.1\cdot2=1.2,\quad y_2=1.2+0.1\cdot2.2=1.42,\quad y_3=1.42+0.1\cdot2.42=1.662`,
          b(
            r`The exact solution is $y=2e^x-1$, so $y(0.3)\approx1.6997$: the error is about $0.04$.`,
            r`Точное решение $y=2e^x-1$, так что $y(0{,}3)\approx1{,}6997$: ошибка около $0{,}04$.`,
          ),
          b(
            r`**Accuracy:** the error grows with each step and is roughly proportional to $dx$ — halving the step about halves the error (and doubles the work). **Why numerically:** most initial value problems have no closed-form solution.`,
            r`**Точность:** ошибка накапливается с каждым шагом и примерно пропорциональна $dx$ — уменьшив шаг вдвое, примерно вдвое уменьшим ошибку (и вдвое увеличим работу). **Зачем численно:** у большинства задач Коши нет решения в явном виде.`,
          ),
        ],
      },
      {
        n: 5,
        q: "How do you solve linear first-order differential equations?",
        sol: [
          b(
            r`- Put it in **standard form**:`,
            r`- Приведите к **стандартному виду**:`,
          ),
          r`\frac{dy}{dx}+P(x)\,y=Q(x)`,
          b(
            r`- Multiply by the **integrating factor** $v(x)=e^{\int P(x)\,dx}$; the left side becomes $(v\,y)'$.
- Integrate: $v\,y=\int v\,Q\,dx+C$, so $y=\dfrac1v\left(\int vQ\,dx+C\right)$.`,
            r`- Умножьте на **интегрирующий множитель** $v(x)=e^{\int P(x)\,dx}$; левая часть станет $(v\,y)'$.
- Проинтегрируйте: $v\,y=\int v\,Q\,dx+C$, откуда $y=\dfrac1v\left(\int vQ\,dx+C\right)$.`,
          ),
          b(
            r`**Example:** $y'+y=e^x$: $v=e^x$,`,
            r`**Пример:** $y'+y=e^x$: $v=e^x$,`,
          ),
          r`(e^xy)'=e^{2x}\;\Rightarrow\;e^xy=\tfrac12e^{2x}+C\;\Rightarrow\;y=\tfrac12e^x+Ce^{-x}`,
          b(
            r`**Pitfall:** computing $P$ before dividing by the coefficient of $y'$.`,
            r`**Ловушка:** брать $P$, не разделив сначала на коэффициент при $y'$.`,
          ),
        ],
      },
      {
        n: 7,
        q: "What is an autonomous differential equation? What are its equilibrium values? How do they differ from critical points? What is a stable equilibrium value? Unstable?",
        sol: [
          b(
            r`**Autonomous:** $\dfrac{dy}{dx}=g(y)$ — the right side does not depend on $x$.`,
            r`**Автономное:** $\dfrac{dy}{dx}=g(y)$ — правая часть не зависит от $x$.`,
          ),
          b(
            r`**Equilibrium values** are the $y$ with $g(y)=0$; each gives a constant solution $y\equiv c$. They are values of the **dependent** variable $y$ where the rate of change is $0$, whereas critical points of a function $f$ are values of the **independent** variable $x$ where $f'(x)=0$.`,
            r`**Положения равновесия** — значения $y$ с $g(y)=0$; каждое даёт постоянное решение $y\equiv c$. Это значения **зависимой** переменной $y$, где скорость изменения равна $0$, а критические точки функции $f$ — значения **независимой** переменной $x$, где $f'(x)=0$.`,
          ),
          b(
            r`**Stable:** solutions starting near it approach it ($g>0$ below, $g<0$ above). **Unstable:** nearby solutions move away.`,
            r`**Устойчивое:** решения, начинающиеся рядом, к нему приближаются ($g>0$ ниже, $g<0$ выше). **Неустойчивое:** соседние решения удаляются.`,
          ),
          b(
            r`**Example:** $y'=y-y^2$: equilibria $0$ (unstable) and $1$ (stable).`,
            r`**Пример:** $y'=y-y^2$: равновесия $0$ (неустойчиво) и $1$ (устойчиво).`,
          ),
        ],
      },
    ],
    p: [
      {
        n: 2,
        q: r`Solve the differential equation $y'=xye^{x^2}$.`,
        ans: r`$y=Ae^{e^{x^2}/2}$`,
        sol: [
          b(
            r`Separable. For $y\ne0$:`,
            r`Уравнение с разделяющимися переменными. При $y\ne0$:`,
          ),
          r`\int\frac{dy}{y}=\int xe^{x^2}dx\;\Rightarrow\;\ln|y|=\tfrac12e^{x^2}+C`,
          r`y=Ae^{\frac12e^{x^2}}`,
          b(
            r`Here $A=\pm e^C$; $A=0$ restores the solution $y\equiv0$ lost when dividing by $y$.`,
            r`Здесь $A=\pm e^C$; $A=0$ возвращает решение $y\equiv0$, потерянное при делении на $y$.`,
          ),
        ],
      },
      {
        n: 9,
        q: r`Solve the differential equation $2y'-y=xe^{x/2}$.`,
        ans: r`$y=e^{x/2}\left(\frac{x^2}{4}+C\right)$`,
        sol: [
          b(
            r`Standard form (divide by $2$):`,
            r`Стандартный вид (делим на $2$):`,
          ),
          r`y'-\tfrac12y=\tfrac x2e^{x/2},\qquad v=e^{\int(-1/2)dx}=e^{-x/2}`,
          r`\big(e^{-x/2}y\big)'=\tfrac x2\;\Rightarrow\;e^{-x/2}y=\tfrac{x^2}{4}+C\;\Rightarrow\;y=e^{x/2}\left(\tfrac{x^2}{4}+C\right)`,
        ],
      },
      {
        n: 24,
        q: r`Solve the initial value problem $x\dfrac{dy}{dx}+2y=x^2+1$, $x>0$, $y(1)=1$.`,
        ans: r`$y=\frac{x^2}{4}+\frac12+\frac{1}{4x^2}$`,
        sol: [
          r`y'+\frac2xy=x+\frac1x,\qquad v=e^{\int2/x\,dx}=x^2`,
          r`(x^2y)'=x^3+x\;\Rightarrow\;x^2y=\frac{x^4}{4}+\frac{x^2}{2}+C`,
          r`y(1)=1:\ 1=\tfrac14+\tfrac12+C\Rightarrow C=\tfrac14`,
          r`y=\frac{x^2}{4}+\frac12+\frac{1}{4x^2}`,
        ],
      },
      {
        n: 40,
        q: r`For $\dfrac{dy}{dx}=y-y^2$: **a.** Identify the equilibrium values. Which are stable and which are unstable? **b.** Construct a phase line. Identify the signs of $y'$ and $y''$. **c.** Sketch a representative selection of solution curves.`,
        ans: b(
          r`$y=0$ unstable, $y=1$ stable.`,
          r`$y=0$ неустойчиво, $y=1$ устойчиво.`,
        ),
        sol: [
          b(
            r`**a.** $y'=y(1-y)=0$ at $y=0$ and $y=1$. $y'>0$ for $0<y<1$, $y'<0$ for $y<0$ and $y>1$: arrows point toward $1$ and away from $0$. So $1$ is **stable**, $0$ is **unstable**.`,
            r`**a.** $y'=y(1-y)=0$ при $y=0$ и $y=1$. $y'>0$ при $0<y<1$, $y'<0$ при $y<0$ и $y>1$: стрелки направлены к $1$ и от $0$. Значит, $1$ — **устойчивое**, $0$ — **неустойчивое**.`,
          ),
          b(
            r`**b.** Differentiate along solutions:`,
            r`**b.** Дифференцируем вдоль решений:`,
          ),
          r`y''=(1-2y)\,y'=(1-2y)\,y\,(1-y)`,
          b(
            r`- $y<0$: $y'<0$, $y''<0$
- $0<y<\frac12$: $y'>0$, $y''>0$
- $\frac12<y<1$: $y'>0$, $y''<0$
- $y>1$: $y'<0$, $y''>0$`,
            r`- $y<0$: $y'<0$, $y''<0$
- $0<y<\frac12$: $y'>0$, $y''>0$
- $\frac12<y<1$: $y'>0$, $y''<0$
- $y>1$: $y'<0$, $y''>0$`,
          ),
          b(
            r`**c.** Between $0$ and $1$: S-shaped (logistic) curves rising to $1$ with an inflection at $y=\frac12$. Above $1$: curves falling to $1$, concave up. Below $0$: curves falling away to $-\infty$, concave down. Plus the constant solutions $y=0$, $y=1$.`,
            r`**c.** Между $0$ и $1$: S-образные (логистические) кривые, растущие к $1$ с перегибом при $y=\frac12$. Выше $1$: кривые, убывающие к $1$, выпуклые вниз. Ниже $0$: кривые, уходящие к $-\infty$, выпуклые вверх. И постоянные решения $y=0$, $y=1$.`,
          ),
        ],
      },
      {
        n: 43,
        q: r`Let $S$ represent the kilograms of salt in a tank at time $t$ minutes. A mixture containing $\frac14$ kg of salt per liter flows into a tank at the rate of 24 L/min and the well-stirred mixture flows out of the tank at the rate of 16 L/min. The tank initially holds 600 liters of solution containing 6 kilograms of salt. Set up a differential equation, solve for $S$, and answer: **a.** How many liters of solution are in the tank after 1 minute? after 10 minutes? after 1 hour? **b.** How many kilograms of salt are in the tank after 1 minute? after 10 minutes? after 1 hour?`,
        ans: r`a. $608$, $680$, $1080$ L; b. $\approx11.77$, $57.89$, $225.56$ kg.`,
        sol: [
          b(
            r`**Volume:** net inflow $24-16=8$ L/min, so $V(t)=600+8t$ — **a.** $608$, $680$, $1080$ L.`,
            r`**Объём:** чистый приток $24-16=8$ л/мин, так что $V(t)=600+8t$ — **a.** $608$, $680$, $1080$ л.`,
          ),
          b(
            r`**Rate in − rate out** (outflow concentration is $S/V$):`,
            r`**Приход − расход** (концентрация на выходе $S/V$):`,
          ),
          r`\frac{dS}{dt}=\tfrac14\cdot24-16\cdot\frac{S}{600+8t}=6-\frac{2S}{75+t}`,
          b(
            r`Linear: integrating factor $v=e^{\int\frac{2}{75+t}dt}=(75+t)^2$:`,
            r`Линейное: интегрирующий множитель $v=e^{\int\frac{2}{75+t}dt}=(75+t)^2$:`,
          ),
          r`\big((75+t)^2S\big)'=6(75+t)^2\;\Rightarrow\;(75+t)^2S=2(75+t)^3+C`,
          r`S(0)=6:\ 6\cdot75^2=2\cdot75^3+C\Rightarrow C=-810\,000;\qquad S(t)=2(75+t)-\frac{810\,000}{(75+t)^2}`,
          r`\text{b. }S(1)\approx11.77,\quad S(10)\approx57.89,\quad S(60)\approx225.56\ \text{kg}`,
        ],
      },
    ],
    a: [
      {
        n: 1,
        q: r`**Transport through a cell membrane** Under some conditions, the result of the movement of a dissolved substance across a cell’s membrane is described by the equation $\dfrac{dy}{dt}=k\dfrac AV(c-y)$, where $y$ is the concentration inside the cell and $k$, $A$, $V$, $c$ are positive constants. **a.** Solve the equation for $y(t)$, using $y_0$ to denote $y(0)$. **b.** Find the steady-state concentration, $\lim_{t\to\infty}y(t)$.`,
        ans: r`a. $y=c+(y_0-c)e^{-kAt/V}$; b. $c$.`,
        sol: [
          b(
            r`**a.** Separate variables ($K=kA/V$):`,
            r`**a.** Разделяем переменные ($K=kA/V$):`,
          ),
          r`\int\frac{dy}{c-y}=\int K\,dt\;\Rightarrow\;-\ln|c-y|=Kt+C\;\Rightarrow\;c-y=(c-y_0)e^{-Kt}`,
          r`y(t)=c+(y_0-c)\,e^{-kAt/V}`,
          b(
            r`**b.** $e^{-kAt/V}\to0$, so $y\to c$: the inside concentration approaches the outside one, from above or below.`,
            r`**b.** $e^{-kAt/V}\to0$, так что $y\to c$: концентрация внутри стремится к внешней — сверху или снизу.`,
          ),
        ],
      },
      {
        n: 6,
        q: r`**Homogeneous equation** Solve $x^2\,dy+(y^2-xy)\,dx=0$. First put the equation in the form $\dfrac{dy}{dx}=F\!\left(\dfrac yx\right)$, then substitute $v=y/x$.`,
        ans: r`$y=\dfrac{x}{\ln|x|+C}$ (and $y=0$).`,
        sol: [
          r`\frac{dy}{dx}=\frac{xy-y^2}{x^2}=\frac yx-\left(\frac yx\right)^2,\qquad F(v)=v-v^2`,
          b(r`With $y=vx$, $y'=v+xv'$:`, r`При $y=vx$, $y'=v+xv'$:`),
          r`v+x\frac{dv}{dx}=v-v^2\;\Rightarrow\;\frac{dv}{v^2}=-\frac{dx}{x}\;\Rightarrow\;-\frac1v=-\ln|x|-C`,
          r`\frac xy=\ln|x|+C\;\Rightarrow\;y=\frac{x}{\ln|x|+C}`,
          b(
            r`Also $v=0$, i.e. $y\equiv0$, is a solution (lost when dividing by $v^2$).`,
            r`Ещё $v=0$, т. е. $y\equiv0$, — тоже решение (потеряно при делении на $v^2$).`,
          ),
        ],
      },
    ],
  },
};
