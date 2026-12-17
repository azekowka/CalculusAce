import { type L, r } from "@/lib/tex";

/** One-page cheatsheet of the whole course. Items are rich text ($…$ math); L when words differ by language. */
export type CheatBlock = { ch: string; h: L; items: (string | L)[] };

const b = (en: string, ru: string): L => ({ en, ru });

export const cheatsheet: CheatBlock[] = [
  {
    ch: "2",
    h: b("Limits & continuity", "Пределы и непрерывность"),
    items: [
      b(
        r`**Limit laws** (both limits finite): sum, $kf$, product, quotient ($M\ne0$), $f^n$, $\sqrt[n]f$. Polynomials/rational: plug in.`,
        r`**Законы пределов** (оба конечны): сумма, $kf$, произведение, частное ($M\ne0$), $f^n$, $\sqrt[n]f$. Многочлены/дроби: подставить.`,
      ),
      b(
        r`**Sandwich:** $g\le f\le h$, $g,h\to L\Rightarrow f\to L$.`,
        r`**Две милиции:** $g\le f\le h$, $g,h\to L\Rightarrow f\to L$.`,
      ),
      r`$\displaystyle\lim_{x\to0}\frac{\sin x}{x}=1,\ \lim_{x\to0}\frac{1-\cos x}{x}=0,\ \lim_{x\to0}\frac{e^x-1}{x}=1,\ \lim_{x\to\infty}\Big(1+\frac ax\Big)^x=e^a$`,
      b(
        r`$\lim_{x\to c}f=L\iff\lim_{c^-}=\lim_{c^+}=L$.`,
        r`$\lim_{x\to c}f=L\iff\lim_{c^-}=\lim_{c^+}=L$.`,
      ),
      b(
        r`**Continuous at $c$:** $f(c)$ defined, $\lim_{x\to c}f$ exists, they are equal. **IVT:** $f$ continuous on $[a,b]$, $y_0$ between $f(a),f(b)\Rightarrow\exists c:f(c)=y_0$.`,
        r`**Непрерывна в $c$:** $f(c)$ определено, предел есть и равен $f(c)$. **IVT:** $f$ непрерывна на $[a,b]$, $y_0$ между $f(a),f(b)\Rightarrow\exists c:f(c)=y_0$.`,
      ),
      b(
        r`**Asymptotes:** HA $\lim_{x\to\pm\infty}f=b$; VA $f\to\pm\infty$ as $x\to a^\pm$; oblique when $\deg$ num $=\deg$ den $+1$ (long division).`,
        r`**Асимптоты:** гориз. $\lim_{x\to\pm\infty}f=b$; верт. $f\to\pm\infty$ при $x\to a^\pm$; наклонная при $\deg$ числ. $=\deg$ знам. $+1$ (деление).`,
      ),
    ],
  },
  {
    ch: "3",
    h: b("Derivatives", "Производные"),
    items: [
      b(
        r`$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h$. Differentiable $\Rightarrow$ continuous (not conversely: $|x|$).`,
        r`$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h$. Дифференцируема $\Rightarrow$ непрерывна (не наоборот: $|x|$).`,
      ),
      r`$(uv)'=u'v+uv',\quad \Big(\frac uv\Big)'=\frac{u'v-uv'}{v^2},\quad (f(g(x)))'=f'(g(x))\,g'(x)$`,
      r`$(x^n)'=nx^{n-1},\ (\sin x)'=\cos x,\ (\cos x)'=-\sin x,\ (\tan x)'=\sec^2x,\ (\cot x)'=-\csc^2x,\ (\sec x)'=\sec x\tan x,\ (\csc x)'=-\csc x\cot x$`,
      r`$(e^x)'=e^x,\ (a^x)'=a^x\ln a,\ (\ln|x|)'=\frac1x,\ (\log_ax)'=\frac1{x\ln a}$`,
      b(
        r`$(\sin^{-1}x)'=\frac1{\sqrt{1-x^2}},\ (\tan^{-1}x)'=\frac1{1+x^2},\ (\sec^{-1}x)'=\frac1{|x|\sqrt{x^2-1}}$; $\cos^{-1},\cot^{-1},\csc^{-1}$: same with $-$`,
        r`$(\sin^{-1}x)'=\frac1{\sqrt{1-x^2}},\ (\tan^{-1}x)'=\frac1{1+x^2},\ (\sec^{-1}x)'=\frac1{|x|\sqrt{x^2-1}}$; $\cos^{-1},\cot^{-1},\csc^{-1}$: то же с $-$`,
      ),
      b(
        r`**Inverse:** $(f^{-1})'(b)=\frac1{f'(a)}$ where $b=f(a)$.`,
        r`**Обратная:** $(f^{-1})'(b)=\frac1{f'(a)}$, где $b=f(a)$.`,
      ),
      b(
        r`**Implicit:** $\frac d{dx}$ both sides, $y$ is a function of $x$; solve for $y'$. **Log-diff:** $y=u^v\Rightarrow\ln y=v\ln u$.`,
        r`**Неявная:** $\frac d{dx}$ обеих частей, $y=y(x)$; выразить $y'$. **Лог. дифф.:** $y=u^v\Rightarrow\ln y=v\ln u$.`,
      ),
      b(
        r`**Linearization** $L(x)=f(a)+f'(a)(x-a)$; $dy=f'(x)\,dx$. **Related rates:** relate, differentiate in $t$, **then** plug numbers.`,
        r`**Линеаризация** $L(x)=f(a)+f'(a)(x-a)$; $dy=f'(x)\,dx$. **Связанные скорости:** связать, продифф. по $t$, **потом** подставить.`,
      ),
    ],
  },
  {
    ch: "4",
    h: b("Applications of derivatives", "Приложения производных"),
    items: [
      b(
        r`**EVT:** continuous on closed $[a,b]$ $\Rightarrow$ abs max & min. Check critical points ($f'=0$ or DNE) **and** endpoints.`,
        r`**EVT:** непрерывна на замкнутом $[a,b]$ $\Rightarrow$ есть max и min. Проверить крит. точки ($f'=0$ или нет) **и** концы.`,
      ),
      b(
        r`**MVT:** cont. on $[a,b]$, diff. on $(a,b)$ $\Rightarrow\exists c:\ f'(c)=\frac{f(b)-f(a)}{b-a}$. Rolle: $f(a)=f(b)\Rightarrow f'(c)=0$. $f'\equiv0\Rightarrow$ const; $f'=g'\Rightarrow f=g+C$.`,
        r`**MVT:** непр. на $[a,b]$, дифф. на $(a,b)$ $\Rightarrow\exists c:\ f'(c)=\frac{f(b)-f(a)}{b-a}$. Ролль: $f(a)=f(b)\Rightarrow f'(c)=0$. $f'\equiv0\Rightarrow$ const; $f'=g'\Rightarrow f=g+C$.`,
      ),
      b(
        r`$f'$: $+\to-$ local max, $-\to+$ local min. $f''>0$ concave up; inflection where $f''$ **changes sign**. 2nd-deriv test: $f'(c)=0$, $f''(c)<0$ max, $>0$ min, $=0$ ?`,
        r`$f'$: $+\to-$ лок. max, $-\to+$ лок. min. $f''>0$ выпукла вниз; перегиб где $f''$ **меняет знак**. 2-й признак: $f'(c)=0$, $f''(c)<0$ max, $>0$ min, $=0$ ?`,
      ),
      b(
        r`**L'Hôpital** ($\frac00,\frac\infty\infty$): $\lim\frac fg=\lim\frac{f'}{g'}$. $0\cdot\infty$: rewrite as a quotient; $1^\infty,0^0,\infty^0$: take $\ln$; $\infty-\infty$: combine.`,
        r`**Лопиталь** ($\frac00,\frac\infty\infty$): $\lim\frac fg=\lim\frac{f'}{g'}$. $0\cdot\infty$: в дробь; $1^\infty,0^0,\infty^0$: взять $\ln$; $\infty-\infty$: к общему знам.`,
      ),
      b(
        r`**Newton:** $x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$. **Growth:** $\ln x\ll x^p\ll a^x\ll x!\ll x^x$; $f=o(g)$: $\frac fg\to0$; $f=O(g)$: $|\frac fg|\le M$.`,
        r`**Ньютон:** $x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$. **Рост:** $\ln x\ll x^p\ll a^x\ll x!\ll x^x$; $f=o(g)$: $\frac fg\to0$; $f=O(g)$: $|\frac fg|\le M$.`,
      ),
      b(
        r`**Optimization:** one variable, domain, critical points, compare with endpoints. **Antiderivative:** $\int x^n=\frac{x^{n+1}}{n+1}+C$ ($n\ne-1$). Don't forget $+C$.`,
        r`**Оптимизация:** одна переменная, область, крит. точки, сравнить с концами. **Первообразная:** $\int x^n=\frac{x^{n+1}}{n+1}+C$ ($n\ne-1$). Не забыть $+C$.`,
      ),
    ],
  },
  {
    ch: "5",
    h: b("Integrals", "Интегралы"),
    items: [
      r`$\Delta x=\frac{b-a}n,\ x_k=a+k\Delta x,\ \int_a^bf=\lim_{n\to\infty}\sum_{k=1}^nf(x_k)\Delta x$`,
      r`$\sum k=\frac{n(n+1)}2,\ \sum k^2=\frac{n(n+1)(2n+1)}6,\ \sum k^3=\Big(\frac{n(n+1)}2\Big)^2$`,
      b(
        r`$\min f\cdot(b-a)\le\int_a^bf\le\max f\cdot(b-a)$. Average $\bar f=\frac1{b-a}\int_a^bf$, attained (MVT for integrals). Odd on $[-a,a]$: $0$; even: $2\int_0^a$.`,
        r`$\min f\cdot(b-a)\le\int_a^bf\le\max f\cdot(b-a)$. Среднее $\bar f=\frac1{b-a}\int_a^bf$ достигается. Нечётная на $[-a,a]$: $0$; чётная: $2\int_0^a$.`,
      ),
      r`**FTC1** $\frac d{dx}\int_{u(x)}^{v(x)}f(t)\,dt=f(v)\,v'-f(u)\,u'$. **FTC2** $\int_a^bf=F(b)-F(a)$`,
      b(
        r`**Substitution:** $\int f(g(x))g'(x)dx=\int f(u)du$; definite: change the limits. **Area** $=\int_a^b(\text{top}-\text{bottom})dx$ or $\int(\text{right}-\text{left})dy$.`,
        r`**Замена:** $\int f(g(x))g'(x)dx=\int f(u)du$; в определённом — сменить пределы. **Площадь** $=\int_a^b(\text{верх}-\text{низ})dx$ или $\int(\text{прав}-\text{лев})dy$.`,
      ),
    ],
  },
  {
    ch: "6",
    h: b("Volumes, length, work", "Объёмы, длина, работа"),
    items: [
      b(
        r`**Slices** $V=\int A(x)dx$; **washer** $\pi\int(R^2-r^2)dx$; **shell** $2\pi\int(\text{radius})(\text{height})dx$.`,
        r`**Сечения** $V=\int A(x)dx$; **шайбы** $\pi\int(R^2-r^2)dx$; **оболочки** $2\pi\int(\text{радиус})(\text{высота})dx$.`,
      ),
      r`$L=\int_a^b\sqrt{1+(f')^2}\,dx,\quad S=2\pi\int_a^bf\sqrt{1+(f')^2}\,dx$`,
      b(
        r`**Work** $W=\int F\,dx$; spring $F=kx$; pumping $W=\int\rho g\,A(y)\,(\text{lift distance})\,dy$; fluid force $F=\int\rho g\,(\text{depth})\,(\text{width})\,dy$; $\rho_{\rm w}=1000$, $g=9.8$.`,
        r`**Работа** $W=\int F\,dx$; пружина $F=kx$; откачка $W=\int\rho g\,A(y)\,(\text{подъём})\,dy$; давление $F=\int\rho g\,(\text{глубина})\,(\text{ширина})\,dy$; $\rho_{\rm в}=1000$, $g=9.8$.`,
      ),
    ],
  },
  {
    ch: "7",
    h: b("ln, exp, inverse trig", "ln, exp, обратные тригонометрические"),
    items: [
      r`$\ln x=\int_1^x\frac{dt}t,\ \ln ab=\ln a+\ln b,\ a^x=e^{x\ln a},\ \int\frac{dx}x=\ln|x|+C$`,
      r`$\int\tan=\ln|\sec x|,\ \int\cot=\ln|\sin x|,\ \int\sec=\ln|\sec x+\tan x|,\ \int\csc=-\ln|\csc x+\cot x|$`,
      r`$\int\frac{dx}{\sqrt{a^2-x^2}}=\sin^{-1}\frac xa,\ \int\frac{dx}{a^2+x^2}=\frac1a\tan^{-1}\frac xa,\ \int\frac{dx}{x\sqrt{x^2-a^2}}=\frac1a\sec^{-1}\Big|\frac xa\Big|$`,
      b(
        r`**Separable** $y'=g(x)h(y)$: $\int\frac{dy}{h(y)}=\int g\,dx$. $y'=ky\Rightarrow y=y_0e^{kt}$; half-life $\frac{\ln2}k$; cooling $T-T_s=(T_0-T_s)e^{-kt}$.`,
        r`**Разделяющиеся** $y'=g(x)h(y)$: $\int\frac{dy}{h(y)}=\int g\,dx$. $y'=ky\Rightarrow y=y_0e^{kt}$; период полураспада $\frac{\ln2}k$; остывание $T-T_s=(T_0-T_s)e^{-kt}$.`,
      ),
    ],
  },
  {
    ch: "8",
    h: b("Techniques of integration", "Методы интегрирования"),
    items: [
      b(
        r`**Parts** $\int u\,dv=uv-\int v\,du$ (LIATE picks $u$).`,
        r`**По частям** $\int u\,dv=uv-\int v\,du$ ($u$ по LIATE).`,
      ),
      b(
        r`$\sin^m\cos^n$: odd power — save one factor, convert the rest; both even — $\sin^2=\frac{1-\cos2x}2$, $\cos^2=\frac{1+\cos2x}2$. $\tan^2=\sec^2-1$.`,
        r`$\sin^m\cos^n$: нечётная степень — отщепить один множитель; обе чётные — $\sin^2=\frac{1-\cos2x}2$, $\cos^2=\frac{1+\cos2x}2$. $\tan^2=\sec^2-1$.`,
      ),
      r`$\sqrt{a^2-x^2}:x=a\sin\theta;\ \sqrt{a^2+x^2}:x=a\tan\theta;\ \sqrt{x^2-a^2}:x=a\sec\theta$`,
      b(
        r`**Partial fractions** (deg num $<$ deg den, else divide): $\frac A{x-a},\ \frac A{(x-a)^2},\ \frac{Bx+C}{x^2+px+q}$.`,
        r`**Простейшие дроби** (степень числ. $<$ знам., иначе делить): $\frac A{x-a},\ \frac A{(x-a)^2},\ \frac{Bx+C}{x^2+px+q}$.`,
      ),
      r`$T=\frac{\Delta x}2(y_0+2y_1+\dots+2y_{n-1}+y_n),\ |E_T|\le\frac{M(b-a)^3}{12n^2}\ (M\ge|f''|)$`,
      b(
        r`$S=\frac{\Delta x}3(y_0+4y_1+2y_2+\dots+4y_{n-1}+y_n),\ n\text{ even},\ |E_S|\le\frac{M(b-a)^5}{180n^4}\ (M\ge|f^{(4)}|)$`,
        r`$S=\frac{\Delta x}3(y_0+4y_1+2y_2+\dots+4y_{n-1}+y_n),\ n\text{ чётное},\ |E_S|\le\frac{M(b-a)^5}{180n^4}\ (M\ge|f^{(4)}|)$`,
      ),
      b(
        r`**Improper:** $\int_a^\infty=\lim_{b\to\infty}\int_a^b$. $\int_1^\infty\frac{dx}{x^p}$ converges iff $p>1$; $\int_0^1\frac{dx}{x^p}$ iff $p<1$. Direct & limit comparison.`,
        r`**Несобственные:** $\int_a^\infty=\lim_{b\to\infty}\int_a^b$. $\int_1^\infty\frac{dx}{x^p}$ сходится $\iff p>1$; $\int_0^1\frac{dx}{x^p}\iff p<1$. Признаки сравнения.`,
      ),
    ],
  },
  {
    ch: "16",
    h: b("First-order ODEs", "ДУ первого порядка"),
    items: [
      b(
        r`**Slope field:** slope $f(x,y)$ at each point. **Euler:** $y_{n+1}=y_n+f(x_n,y_n)\,dx$.`,
        r`**Поле направлений:** наклон $f(x,y)$ в каждой точке. **Эйлер:** $y_{n+1}=y_n+f(x_n,y_n)\,dx$.`,
      ),
      r`$y'+P(x)y=Q(x):\quad v=e^{\int P\,dx},\quad y=\frac1v\int vQ\,dx$`,
      b(
        r`**Mixing:** $\frac{dy}{dt}=(\text{rate in})-\frac{y(t)}{V(t)}(\text{outflow rate})$.`,
        r`**Смешивание:** $\frac{dy}{dt}=(\text{приток})-\frac{y(t)}{V(t)}(\text{скорость оттока})$.`,
      ),
      b(
        r`**Autonomous** $y'=g(y)$: equilibria $g(y)=0$; stable if $g$ goes $+\to-$; $y''=g'(y)\,g(y)$. Logistic $P'=rP(M-P)$.`,
        r`**Автономное** $y'=g(y)$: равновесия $g(y)=0$; устойчиво, если $g$: $+\to-$; $y''=g'(y)\,g(y)$. Логистическое $P'=rP(M-P)$.`,
      ),
    ],
  },
];
