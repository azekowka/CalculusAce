import { type L, r } from "@/lib/tex";
import type { EocChapter } from "../eoc";

const b = (en: string, ru: string): L => ({ en, ru });

export const ch3: EocChapter = {
  ch: 3,
  parts: {
    q: [
      {
        n: 7,
        q: "How is a function’s differentiability at a point related to its continuity there, if at all?",
        sol: [
          b(
            r`**Differentiable ⇒ continuous.** If $f'(c)$ exists, then for $h\ne0$:`,
            r`**Дифференцируема ⇒ непрерывна.** Если $f'(c)$ существует, то при $h\ne0$:`,
          ),
          r`f(c+h)-f(c)=\frac{f(c+h)-f(c)}{h}\cdot h\;\xrightarrow[h\to0]{}\;f'(c)\cdot0=0`,
          b(
            r`so $\lim_{h\to0}f(c+h)=f(c)$.`,
            r`значит $\lim_{h\to0}f(c+h)=f(c)$.`,
          ),
          b(
            r`**The converse is false.** $f(x)=|x|$ is continuous at $0$ but has a corner: the one-sided derivatives are $-1$ and $1$. Likewise $x^{1/3}$ (vertical tangent) and $x^{2/3}$ (cusp) are continuous but not differentiable at $0$.`,
            r`**Обратное неверно.** $f(x)=|x|$ непрерывна в $0$, но там излом: односторонние производные равны $-1$ и $1$. Так же $x^{1/3}$ (вертикальная касательная) и $x^{2/3}$ (касп) непрерывны, но не дифференцируемы в $0$.`,
          ),
          b(
            r`**Useful contrapositive:** a function that is not continuous at $c$ cannot be differentiable there.`,
            r`**Полезное противоположное:** функция, разрывная в $c$, не может быть там дифференцируемой.`,
          ),
        ],
      },
      {
        n: 19,
        q: "What is the rule for calculating the derivative of a composition of two differentiable functions? How is such a derivative evaluated? Give examples.",
        sol: [
          b(
            r`**Chain Rule:** if $g$ is differentiable at $x$ and $f$ at $g(x)$, then`,
            r`**Цепное правило:** если $g$ дифференцируема в $x$, а $f$ — в $g(x)$, то`,
          ),
          r`(f\circ g)'(x)=f'(g(x))\cdot g'(x),\qquad \frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}`,
          b(
            r`**How:** differentiate the outside function, leaving the inside alone, then multiply by the derivative of the inside. Repeat for longer chains.`,
            r`**Как:** дифференцируем внешнюю функцию, не трогая внутреннюю, затем умножаем на производную внутренней. Для длинных цепочек повторяем.`,
          ),
          r`\frac{d}{dx}\sin(x^2)=2x\cos(x^2),\qquad \frac{d}{dx}(3x^2+1)^5=5(3x^2+1)^4\cdot6x=30x(3x^2+1)^4`,
          r`\frac{d}{dx}\cos^3(2x)=3\cos^2(2x)\cdot(-\sin 2x)\cdot2=-6\cos^2(2x)\sin(2x)`,
        ],
      },
      {
        n: 23,
        q: "Outline a strategy for solving related rates problems. Illustrate with an example.",
        sol: [
          b(
            r`- **Draw** a picture and name the changing quantities as functions of $t$.
- **Write** what is given (rates) and what is wanted, in symbols.
- **Relate** the variables by an equation (geometry, Pythagoras, similar triangles…).
- **Differentiate** with respect to $t$ (implicitly, chain rule).
- **Substitute** the numbers only *after* differentiating, and solve.`,
            r`- **Нарисуйте** картинку и обозначьте меняющиеся величины как функции $t$.
- **Запишите** данное (скорости) и искомое в символах.
- **Свяжите** переменные уравнением (геометрия, Пифагор, подобие…).
- **Продифференцируйте** по $t$ (неявно, цепное правило).
- **Подставляйте** числа только *после* дифференцирования и решайте.`,
          ),
          b(
            r`**Example:** a 5 m ladder slides; its foot moves away from the wall at 1 m/s. How fast does the top slide down when the foot is 3 m from the wall?`,
            r`**Пример:** лестница 5 м скользит; её низ отъезжает от стены со скоростью 1 м/с. Как быстро опускается верх, когда низ в 3 м от стены?`,
          ),
          r`x^2+y^2=25\;\Rightarrow\;2x\frac{dx}{dt}+2y\frac{dy}{dt}=0;\quad x=3,\ y=4:\ \frac{dy}{dt}=-\frac{3\cdot1}{4}=-0.75\ \text{m/s}`,
        ],
      },
    ],
    p: [
      {
        n: 73,
        q: r`Find the points on the curve $y=2x^3-3x^2-12x+20$ where the tangent line is **a.** perpendicular to the line $y=1-(x/24)$; **b.** parallel to the line $y=\sqrt2-12x$.`,
        ans: r`a. $(3,11)$, $(-2,16)$; b. $(0,20)$, $(1,7)$.`,
        sol: [
          r`y'=6x^2-6x-12`,
          b(
            r`**a.** The line has slope $-\frac1{24}$, so a perpendicular tangent has slope $24$:`,
            r`**a.** Наклон прямой $-\frac1{24}$, значит перпендикулярная касательная имеет наклон $24$:`,
          ),
          r`6x^2-6x-12=24\iff x^2-x-6=0\iff x=3\ \text{or}\ x=-2;\quad y(3)=11,\ y(-2)=16`,
          b(
            r`**b.** Parallel means slope $-12$:`,
            r`**b.** Параллельно — значит наклон $-12$:`,
          ),
          r`6x^2-6x-12=-12\iff 6x(x-1)=0\iff x=0\ \text{or}\ x=1;\quad y(0)=20,\ y(1)=7`,
        ],
      },
      {
        n: 83,
        q: r`Find equations for the lines that are tangent and normal to the curve $xy+2x-5y=2$ at $(3,2)$.`,
        ans: r`Tangent $y=2x-4$; normal $y=-\frac{x}{2}+\frac72$.`,
        sol: [
          b(
            r`Differentiate implicitly (product rule on $xy$):`,
            r`Дифференцируем неявно (правило произведения для $xy$):`,
          ),
          r`y+x\,y'+2-5y'=0\;\Rightarrow\;y'=\frac{y+2}{5-x};\qquad y'\big|_{(3,2)}=\frac{4}{2}=2`,
          r`\text{tangent: } y-2=2(x-3)\iff y=2x-4`,
          r`\text{normal: } y-2=-\tfrac12(x-3)\iff y=-\tfrac12x+\tfrac72`,
        ],
      },
      {
        n: 112,
        q: r`A particle moves along the curve $y=x^{3/2}$ in the first quadrant in such a way that its distance from the origin increases at the rate of 11 units per second. Find $dx/dt$ when $x=3$.`,
        ans: r`$4$ units/s`,
        sol: [
          b(
            r`Distance $D$ from the origin, using $y^2=x^3$ on the curve:`,
            r`Расстояние $D$ до начала координат, с $y^2=x^3$ на кривой:`,
          ),
          r`D^2=x^2+y^2=x^2+x^3\;\Rightarrow\;2D\frac{dD}{dt}=(2x+3x^2)\frac{dx}{dt}`,
          r`x=3:\ D^2=9+27=36,\ D=6;\qquad 2\cdot6\cdot11=(6+27)\frac{dx}{dt}\;\Rightarrow\;\frac{dx}{dt}=\frac{132}{33}=4`,
        ],
      },
      {
        n: 113,
        q: r`Water drains from the conical tank shown in the accompanying figure at the rate of $0.2\ \text{m}^3/\text{min}$. (In the figure the cone points down; its top radius is $1.2$ m and its height is $3$ m.) **a.** What is the relation between the variables $h$ and $r$ in the figure? **b.** How fast is the water level dropping when $h=2$ m?`,
        ans: r`a. $r=0.4h$; b. $\frac{0.3125}{\pi}\approx0.0995$ m/min.`,
        sol: [
          b(
            r`**a.** Similar triangles: the water cone has the same shape as the tank, so $\dfrac rh=\dfrac{1.2}{3}$, i.e. $r=0.4h$.`,
            r`**a.** Подобные треугольники: конус воды подобен баку, так что $\dfrac rh=\dfrac{1{,}2}{3}$, т. е. $r=0{,}4h$.`,
          ),
          b(
            r`**b.** Eliminate $r$ before differentiating:`,
            r`**b.** Исключим $r$ до дифференцирования:`,
          ),
          r`V=\frac13\pi r^2h=\frac13\pi(0.4h)^2h=\frac{0.16\pi}{3}h^3\;\Rightarrow\;\frac{dV}{dt}=0.16\pi h^2\frac{dh}{dt}`,
          r`-0.2=0.16\pi\cdot4\cdot\frac{dh}{dt}\;\Rightarrow\;\frac{dh}{dt}=-\frac{0.2}{0.64\pi}=-\frac{0.3125}{\pi}\approx-0.0995\ \text{m/min}`,
          b(
            r`The level drops at about $0.1$ m/min (the minus sign means $h$ decreases).`,
            r`Уровень падает примерно на $0{,}1$ м/мин (минус — $h$ убывает).`,
          ),
        ],
      },
      {
        n: 119,
        q: r`Find the linearization of $f(x)=\sqrt{1+x}+\sin x-0.5$ at $x=0$.`,
        ans: r`$L(x)=0.5+1.5x$`,
        sol: [
          r`L(x)=f(0)+f'(0)\,x`,
          r`f(0)=1+0-0.5=0.5,\qquad f'(x)=\frac{1}{2\sqrt{1+x}}+\cos x,\quad f'(0)=\tfrac12+1=\tfrac32`,
          r`L(x)=0.5+\tfrac32x`,
        ],
      },
    ],
    a: [
      {
        n: 15,
        q: r`Find all values of the constants $m$ and $b$ for which the function $y=\begin{cases}\sin x, & x<\pi\\ mx+b, & x\ge\pi\end{cases}$ is **a.** continuous at $x=\pi$; **b.** differentiable at $x=\pi$.`,
        ans: r`a. any $m$ with $b=-m\pi$; b. $m=-1$, $b=\pi$.`,
        sol: [
          b(
            r`**a. Continuity:** the left limit is $\sin\pi=0$, the value is $m\pi+b$. So $m\pi+b=0$, i.e. $b=-m\pi$ with $m$ arbitrary.`,
            r`**a. Непрерывность:** левый предел $\sin\pi=0$, значение $m\pi+b$. Значит $m\pi+b=0$, т. е. $b=-m\pi$ при любом $m$.`,
          ),
          b(
            r`**b. Differentiability** needs continuity **and** equal one-sided derivatives: from the left $(\sin x)'=\cos\pi=-1$, from the right $(mx+b)'=m$.`,
            r`**b. Дифференцируемость** требует непрерывности **и** равенства односторонних производных: слева $(\sin x)'=\cos\pi=-1$, справа $(mx+b)'=m$.`,
          ),
          r`m=-1,\qquad b=-m\pi=\pi`,
          b(
            r`Geometrically, $y=-x+\pi$ is the tangent line to $y=\sin x$ at $(\pi,0)$.`,
            r`Геометрически $y=-x+\pi$ — касательная к $y=\sin x$ в точке $(\pi,0)$.`,
          ),
        ],
      },
      {
        n: 17,
        q: r`**a.** For what values of $a$ and $b$ will $f(x)=\begin{cases}ax, & x<2\\ ax^2-bx+3, & x\ge2\end{cases}$ be differentiable for all values of $x$? **b.** Discuss the geometry of the resulting graph of $f$.`,
        ans: r`a. $a=\frac34$, $b=\frac94$.`,
        sol: [
          b(
            r`Away from $x=2$ both pieces are polynomials, so only $x=2$ matters. **Continuity** at $2$:`,
            r`Вне $x=2$ обе части — многочлены, важна только точка $x=2$. **Непрерывность** в $2$:`,
          ),
          r`2a=4a-2b+3\iff 2a-2b+3=0`,
          b(
            r`**Equal derivatives** at $2$: left $a$, right $2ax-b\,\big|_{x=2}=4a-b$:`,
            r`**Равные производные** в $2$: слева $a$, справа $2ax-b\,\big|_{x=2}=4a-b$:`,
          ),
          r`a=4a-b\iff b=3a;\qquad 2a-6a+3=0\iff a=\tfrac34,\ b=\tfrac94`,
          b(
            r`**b.** For $x<2$ the graph is the line $y=\frac34x$; for $x\ge2$ the parabola $y=\frac34x^2-\frac94x+3$. They meet at $(2,\frac32)$ with the same slope $\frac34$ — the line is tangent to the parabola there, so the graph joins smoothly.`,
            r`**b.** При $x<2$ график — прямая $y=\frac34x$, при $x\ge2$ — парабола $y=\frac34x^2-\frac94x+3$. Они встречаются в $(2,\frac32)$ с одинаковым наклоном $\frac34$ — прямая касается параболы, и график стыкуется гладко.`,
          ),
        ],
      },
    ],
  },
};
