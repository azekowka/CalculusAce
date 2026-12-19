import type { Metadata } from "next";
import { type Card, Trainer } from "@/components/client";
import { theorems } from "@/content/theorems";
import { Bi, T } from "@/lib/tex";

export const metadata: Metadata = { title: "Trainer" };

export default function TrainerPage() {
  const cards: Card[] = theorems.map((t) => ({
    id: t.id,
    n: t.n,
    sec: t.sec,
    name: <Bi t={t.name} inline />,
    q: <Bi t={t.drill.q} />,
    opts: t.drill.opts.map((o, k) => (
      <Bi key={`o${k.toString()}`} t={o} inline />
    )),
    a: t.drill.a,
    why: <Bi t={t.drill.why} />,
  }));
  return (
    <div className="flex flex-col gap-8">
      <header>
        <p className="kicker">
          <T en="Trainer" ru="Тренажёр" />
        </p>
        <h1 className="title mt-2">
          <T
            en="One question per theorem. No mercy."
            ru="По вопросу на теорему. Без пощады."
          />
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] text-muted">
          <T
            en="Answer right and the theorem counts as trained. Miss and it goes to the review pile — no shame, that’s what the pile is for."
            ru="Верный ответ — теорема засчитана. Ошибка — она уходит в повторение. Не стыдно: для этого повторение и есть."
          />
        </p>
      </header>
      <Trainer cards={cards} />
    </div>
  );
}
