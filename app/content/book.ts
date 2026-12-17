import type { L } from "@/lib/tex";

/**
 * Thomas' Calculus 14e (SI) — the course PDF (docs/thomas.pdf) split per section
 * into /public/book/<id>.pdf. `from`/`to` are pages of docs/thomas.pdf,
 * `printed` is the page number printed in the book.
 */
export type Section = {
  id: string;
  ch: number;
  title: L;
  from: number;
  to: number;
  printed: number;
};

export const chapters: Record<number, L> = {
  2: { en: "Limits and Continuity", ru: "Пределы и непрерывность" },
  3: { en: "Derivatives", ru: "Производные" },
  4: { en: "Applications of Derivatives", ru: "Приложения производных" },
  5: { en: "Integrals", ru: "Интегралы" },
  6: {
    en: "Applications of Definite Integrals",
    ru: "Приложения определённых интегралов",
  },
  7: { en: "Transcendental Functions", ru: "Трансцендентные функции" },
  8: { en: "Techniques of Integration", ru: "Методы интегрирования" },
  16: {
    en: "First-Order Differential Equations",
    ru: "Дифференциальные уравнения первого порядка",
  },
};

const s = (
  id: string,
  en: string,
  ru: string,
  from: number,
  to: number,
  printed: number,
): Section => ({
  id,
  ch: Number(id.split(".")[0]),
  title: { en, ru },
  from,
  to,
  printed,
});

export const sections: Section[] = [
  s(
    "2.1",
    "Rates of Change and Tangent Lines to Curves",
    "Скорость изменения и касательные",
    1,
    8,
    56,
  ),
  s(
    "2.2",
    "Limit of a Function and Limit Laws",
    "Предел функции и законы пределов",
    8,
    20,
    63,
  ),
  s("2.4", "One-Sided Limits", "Односторонние пределы", 20, 27, 83),
  s("2.5", "Continuity", "Непрерывность", 27, 38, 90),
  s(
    "2.6",
    "Limits Involving Infinity; Asymptotes of Graphs",
    "Пределы с бесконечностью; асимптоты",
    38,
    52,
    101,
  ),
  s(
    "3.1",
    "Tangent Lines and the Derivative at a Point",
    "Касательная и производная в точке",
    52,
    56,
    120,
  ),
  s(
    "3.2",
    "The Derivative as a Function",
    "Производная как функция",
    56,
    65,
    124,
  ),
  s("3.3", "Differentiation Rules", "Правила дифференцирования", 65, 74, 133),
  s(
    "3.4",
    "The Derivative as a Rate of Change",
    "Производная как скорость изменения",
    74,
    84,
    142,
  ),
  s(
    "3.5",
    "Derivatives of Trigonometric Functions",
    "Производные тригонометрических функций",
    84,
    90,
    152,
  ),
  s("3.6", "The Chain Rule", "Цепное правило", 90, 98, 158),
  s(
    "3.7",
    "Implicit Differentiation",
    "Неявное дифференцирование",
    98,
    103,
    166,
  ),
  s("3.8", "Related Rates", "Связанные скорости", 103, 112, 171),
  s(
    "3.9",
    "Linearization and Differentials",
    "Линеаризация и дифференциалы",
    112,
    125,
    180,
  ),
  s(
    "4.1",
    "Extreme Values of Functions on Closed Intervals",
    "Экстремумы на отрезке",
    125,
    133,
    201,
  ),
  s(
    "4.2",
    "The Mean Value Theorem",
    "Теорема о среднем значении",
    133,
    139,
    209,
  ),
  s(
    "4.3",
    "Monotonic Functions and the First Derivative Test",
    "Монотонность и тест первой производной",
    139,
    144,
    215,
  ),
  s(
    "4.4",
    "Concavity and Curve Sketching",
    "Выпуклость и построение графиков",
    144,
    156,
    220,
  ),
  s("4.5", "Applied Optimization", "Прикладная оптимизация", 156, 168, 232),
  s("4.6", "Newton’s Method", "Метод Ньютона", 168, 173, 244),
  s("4.7", "Antiderivatives", "Первообразные", 173, 184, 249),
  s(
    "5.1",
    "Area and Estimating with Finite Sums",
    "Площадь и конечные суммы",
    184,
    194,
    266,
  ),
  s(
    "5.2",
    "Sigma Notation and Limits of Finite Sums",
    "Сигма-нотация и пределы сумм",
    194,
    201,
    276,
  ),
  s("5.3", "The Definite Integral", "Определённый интеграл", 201, 214, 283),
  s(
    "5.4",
    "The Fundamental Theorem of Calculus",
    "Основная теорема анализа",
    214,
    225,
    296,
  ),
  s(
    "5.5",
    "Indefinite Integrals and the Substitution Method",
    "Неопределённые интегралы и замена",
    225,
    232,
    307,
  ),
  s(
    "5.6",
    "Definite Integral Substitutions and the Area Between Curves",
    "Замена в определённом интеграле и площадь между кривыми",
    232,
    243,
    314,
  ),
  s(
    "6.1",
    "Volumes Using Cross-Sections",
    "Объёмы через сечения",
    243,
    254,
    332,
  ),
  s("6.3", "Arc Length", "Длина дуги", 254, 259, 351),
  s(
    "6.4",
    "Areas of Surfaces of Revolution",
    "Площадь поверхности вращения",
    259,
    265,
    356,
  ),
  s(
    "6.5",
    "Work and Fluid Forces",
    "Работа и сила давления жидкости",
    265,
    274,
    362,
  ),
  s(
    "7.1",
    "Inverse Functions and Their Derivatives",
    "Обратные функции и их производные",
    274,
    282,
    388,
  ),
  s("7.2", "Natural Logarithms", "Натуральный логарифм", 282, 290, 396),
  s("7.3", "Exponential Functions", "Показательные функции", 290, 301, 404),
  s(
    "7.4",
    "Exponential Change and Separable Differential Equations",
    "Экспоненциальный рост и уравнения с разделяющимися переменными",
    301,
    311,
    415,
  ),
  s(
    "7.5",
    "Indeterminate Forms and L’Hôpital’s Rule",
    "Неопределённости и правило Лопиталя",
    311,
    320,
    425,
  ),
  s(
    "7.6",
    "Inverse Trigonometric Functions",
    "Обратные тригонометрические функции",
    320,
    333,
    434,
  ),
  s(
    "7.8",
    "Relative Rates of Growth",
    "Сравнение скоростей роста",
    333,
    338,
    454,
  ),
  s("8.2", "Integration by Parts", "Интегрирование по частям", 338, 346, 470),
  s(
    "8.3",
    "Trigonometric Integrals",
    "Тригонометрические интегралы",
    346,
    352,
    478,
  ),
  s(
    "8.4",
    "Trigonometric Substitutions",
    "Тригонометрические подстановки",
    352,
    357,
    484,
  ),
  s(
    "8.5",
    "Integration of Rational Functions by Partial Fractions",
    "Рациональные функции: простейшие дроби",
    357,
    365,
    489,
  ),
  s("8.7", "Numerical Integration", "Численное интегрирование", 365, 374, 503),
  s("8.8", "Improper Integrals", "Несобственные интегралы", 374, 385, 512),
  s(
    "16.1",
    "Solutions, Slope Fields, and Euler’s Method",
    "Решения, поле направлений и метод Эйлера",
    385,
    393,
    1016,
  ),
  s(
    "16.2",
    "First-Order Linear Equations",
    "Линейные уравнения первого порядка",
    393,
    399,
    1024,
  ),
  s("16.3", "Applications", "Приложения", 399, 405, 1030),
  s(
    "16.4",
    "Graphical Solutions of Autonomous Equations",
    "Графический анализ автономных уравнений",
    405,
    411,
    1036,
  ),
];

export const sectionById = Object.fromEntries(
  sections.map((x) => [x.id, x]),
) as Record<string, Section>;

/** answers to odd-numbered exercises, per chapter */
export const answers: Record<number, string> = {
  2: "/book/answers-2.pdf",
  3: "/book/answers-3.pdf",
  4: "/book/answers-4.pdf",
  5: "/book/answers-5.pdf",
  6: "/book/answers-6.pdf",
  7: "/book/answers-7.pdf",
  8: "/book/answers-8.pdf",
  16: "/book/answers-16.pdf",
};

/** page inside the per-section PDF for an absolute page of docs/thomas.pdf */
export function pageInSection(sec: Section, absPage: number) {
  return Math.min(Math.max(absPage - sec.from + 1, 1), sec.to - sec.from + 1);
}

/** printed page in the book for an absolute PDF page */
export function printedPage(sec: Section, absPage: number) {
  return sec.printed + (absPage - sec.from);
}

/* ------------------------------------------------------------------ */
/* Homework from the MAT1001 L11 syllabus — 566 problems in total.     */
/* ------------------------------------------------------------------ */

const hwRaw = `2.1: 1, 7, 8, 19, 20
2.2: 1, 4(a)-(e), 9, 10, 18, 19, 23, 28, 32, 40, 44, 45, 54, 57, 65(a), 75, 77, 80
2.4: 1, 5, 6, 17, 22, 30, 34, 36, 48, 49, 50
2.5: 7-10, 26, 27, 32, 41, 45, 49, 59, 61, 64
2.6: 2, 10, 11, 16, 21, 23, 31, 36, 39, 43, 63, 67, 73, 74, 84, 86, 103
3.1: 1, 2, 23, 33, 41, 47
3.2: 1, 20, 27-31, 34, 45, 46, 48-50, 59, 60
3.3: 6, 11, 17, 20, 21, 29, 35, 39, 41, 46, 55-58
3.4: 3, 7, 15, 21, 23, 25, 26
3.5: 3, 12, 15, 17, 26, 32, 34, 47, 52, 53, 58, 60, 61(a)
3.6: 5, 7, 10, 15, 29, 34, 41, 54, 67, 72, 75, 76, 84, 86
3.7: 1, 12, 19, 31, 43
3.8: 7, 23, 27, 32, 42
3.9: 1, 6, 17, 18, 29, 37, 42, 51, 56
4.1: 1-6, 20, 36, 42, 45, 59, 60
4.2: 13, 15a(iii), 15b, 18, 20, 23, 27, 33, 60, 61, 63, 65
4.3: 15-18, 23, 35, 55a, 67
4.4: 1, 4, 17, 23, 32, 46, 75, 78, 95, 97, 106, 107, 112
4.5: 1, 7, 12, 20a, 22, 28, 42, 52, 53, 55, 58, 71a
4.6: 1, 3, 9, 11, 12, 22
4.7: 1, 7, 12, 23, 32, 34, 52, 59, 63, 75, 85, 99, 103, 107
5.1: 1, 3, 5, 7, 19
5.2: 8, 12, 30, 32, 37, 39, 41, 42, 43, 44
5.3: 1, 3, 6, 8, 9, 17, 20, 55, 71, 73, 76, 77, 78, 81, 83
5.4: 1, 3, 4, 8, 9, 10, 12, 17, 22, 24, 27, 28, 30, 40, 44, 46, 61, 63, 68, 71, 73
5.5: 18, 20, 21, 22, 26, 31, 38, 42, 43, 46, 56, 62
5.6: 8, 11, 12, 21, 23, 25, 59, 63, 71, 72, 78, 82, 83, 84-87
6.1: 1, 10, 12, 14, 21, 25, 29, 31, 39, 43, 45, 53, 61
6.3: 1, 2, 9, 23, 30
6.4: 13, 18, 22, 23, 25, 28
6.5: 3, 9, 12, 16, 25, 26, 31, 38, 46
7.1: 1-6, 12, 14, 17, 25, 31, 38, 39, 44, 56, 59
7.2: 1, 4, 7, 10, 11, 23, 25, 36, 41, 44, 47, 55, 58, 67, 72, 77, 81, 89
7.3: 1, 8, 16, 18, 26, 28, 29, 33, 42, 52, 60, 63, 66, 69, 78, 79, 86, 89, 92, 95, 100, 103, 115, 122, 131, 133, 141, 146
7.5: 16, 20, 21, 26, 31, 38, 40, 41, 45, 51, 53, 59, 60, 61, 66, 67, 68, 75, 85, 88
7.8: 1, 9-12, 20, 21(a), 22
7.6: 1, 3, 5, 7, 13, 16, 18, 22, 25, 33, 48, 51, 56, 67, 69, 73, 78, 91, 97, 98, 102, 103, 129, 133
8.2: 2, 6, 12, 17, 23, 28, 29, 31, 32, 37, 43, 45, 50, 51, 53, 65, 67, 75
8.3: 3, 14, 15, 19, 20, 24, 27, 30, 33, 34, 35, 53, 54, 56, 64, 67
8.4: 2, 3, 5, 8, 9, 10, 15, 17, 21, 26, 36, 37, 61, 62
8.5: 6, 7, 13, 16, 20, 23, 27, 31, 34, 35, 41
8.7: 8, 24, 25, 28, 29, 31
8.8: 4, 10, 14, 20, 23, 27, 32, 39, 43, 45, 56, 57, 60, 65, 68, 69, 71, 76, 80
16.1: 1-6, 18
7.4: 11, 12, 13, 17, 30, 34, 42
16.2: 1, 4, 16, 17
16.3: 13, 15
16.4: 1, 7, 10, 12, 14, 18`;

export type HwSection = {
  sec: string;
  items: { id: string; label: string }[];
  note?: L;
};

const notes: Record<string, L> = {
  "7.8": { en: "taught before 7.6", ru: "проходили до 7.6" },
  "16.1": { en: "do #18 after 7.4 and 16.2", ru: "#18 — после 7.4 и 16.2" },
  "16.4": {
    en: "no need to study the sign of y″ of the solutions",
    ru: "знак y″ решений исследовать не нужно",
  },
};

export const homework: HwSection[] = hwRaw.split("\n").map((line) => {
  const [sec, rest] = line.split(": ");
  const items: { id: string; label: string }[] = [];
  for (const tok of rest.split(", ")) {
    const m = tok.match(/^(\d+)-(\d+)$/);
    if (m) {
      for (let n = Number(m[1]); n <= Number(m[2]); n++)
        items.push({ id: `${sec}#${n}`, label: `${n}` });
    } else items.push({ id: `${sec}#${tok}`, label: tok });
  }
  return { sec, items, note: notes[sec] };
});

export const homeworkIds = homework.flatMap((h) => h.items.map((i) => i.id));
export const HW_TOTAL = homeworkIds.length; // 566

/** URL-safe section slug: "2.2" → "2-2" */
export const slug = (id: string) => id.replace(".", "-");
export const sectionBySlug = Object.fromEntries(
  sections.map((x) => [slug(x.id), x]),
) as Record<string, Section>;
/** link into the textbook viewer at the page of docs/thomas.pdf where something is stated */
export const bookHref = (secId: string, absPage?: number) => {
  const sec = sectionById[secId];
  return absPage
    ? `/textbook/${slug(secId)}#p=${pageInSection(sec, absPage)}`
    : `/textbook/${slug(secId)}`;
};
