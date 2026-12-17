import { Countdown, Dashboard } from "@/components/client";
import { Plot } from "@/components/plot";
import { homeworkIds } from "@/content/book";
import { eocIds } from "@/content/eoc";
import { allPartIds } from "@/content/finals";
import { theoremIds } from "@/content/theorems";
import { T } from "@/lib/tex";

const plan = [
  {
    id: "d1",
    date: "17.12",
    href: "/theory#ch-2",
    en: "Ch. 2–3: limits, continuity, derivatives + trainer",
    ru: "Гл. 2–3: пределы, непрерывность, производные + тренажёр",
  },
  {
    id: "d2",
    date: "18.12",
    href: "/theory#ch-4",
    en: "Ch. 4: extrema, MVT, curve sketching, optimization, Newton",
    ru: "Гл. 4: экстремумы, MVT, графики, оптимизация, Ньютон",
  },
  {
    id: "d3",
    date: "19.12",
    href: "/theory#ch-5",
    en: "Ch. 5–6: integrals, FTC, substitution, volumes, work",
    ru: "Гл. 5–6: интегралы, FTC, замена, объёмы, работа",
  },
  {
    id: "d4",
    date: "20.12",
    href: "/theory#ch-7",
    en: "Ch. 7–8: ln/exp, L’Hôpital, integration techniques",
    ru: "Гл. 7–8: ln/exp, Лопиталь, методы интегрирования",
  },
  {
    id: "d5",
    date: "21.12",
    href: "/finals/2020",
    en: "Ch. 16 ODEs + finals 2020 & 2022",
    ru: "Гл. 16 ДУ + финалы 2020 и 2022",
  },
  {
    id: "d6",
    date: "22.12",
    href: "/finals/2025",
    en: "Finals 2023–2025 under a 3-hour timer, then the review pile",
    ru: "Финалы 2023–2025 на время (3 ч), потом повторение",
  },
  {
    id: "d7",
    date: "23.12",
    href: "/cheatsheet",
    en: "Exam morning: one look at the cheatsheet, breakfast, go ace it",
    ru: "Утро экзамена: взгляд на шпаргалку, завтрак — и вперёд",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-10">
      <section className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
        <div>
          <p className="kicker">
            <T
              en="Calculus 1 · Final exam · 23.12.2026, 3 hours"
              ru="Calculus 1 · Финальный экзамен · 23.12.2026, 3 часа"
            />
          </p>
          <h1 className="title mt-2">
            <T
              en="Ace the final. One limit at a time."
              ru="Сдать финал. По одному пределу за раз."
            />
          </h1>
          <p className="mt-3 max-w-xl text-[15px] text-muted">
            <T
              en="48 theorems with proofs and pictures, every past final with solutions, all 566 homework problems — and a one-page cheatsheet for the night before."
              ru="48 теорем с доказательствами и картинками, все прошлые финалы с решениями, все 566 задач домашки — и шпаргалка на одну страницу на последний вечер."
            />
          </p>
          <p className="mt-5 text-[14px]">
            <span className="text-muted">
              <T en="Time left: " ru="Осталось: " />
            </span>
            <span className="font-serif text-[18px]">
              <Countdown />
            </span>
          </p>
        </div>
        <Plot
          className="hidden w-[260px] md:block"
          title="lim of sin x / x"
          spec={{
            x: [-12, 12],
            y: [-0.4, 1.2],
            w: 260,
            h: 150,
            items: [
              { k: "fn", f: (x: number) => (x === 0 ? 1 : Math.sin(x) / x) },
              { k: "hline", y: 1, style: "faint" },
              { k: "pt", at: [0, 1], open: true },
              { k: "txt", at: [3.2, 0.62], s: "sin x / x", italic: true },
            ],
          }}
        />
      </section>
      <Dashboard
        hwIds={homeworkIds}
        theoryIds={theoremIds}
        finalsIds={allPartIds}
        eocIds={eocIds}
        plan={plan}
      />
    </div>
  );
}
