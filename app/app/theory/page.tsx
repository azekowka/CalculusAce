import type { Metadata } from "next";
import Link from "next/link";
import { CountOf, StatusMark } from "@/components/client";
import { chapters } from "@/content/book";
import { KIND, theoremIds, theorems } from "@/content/theorems";
import { Bi, T } from "@/lib/tex";

export const metadata: Metadata = { title: "Theory" };

export default function TheoryIndex() {
  const chs = [...new Set(theorems.map((t) => Number(t.sec.split(".")[0])))];
  return (
    <div className="flex flex-col gap-10">
      <header>
        <p className="kicker">
          <T en="Theory" ru="Теория" />
        </p>
        <h1 className="title mt-2">
          <T
            en="48 results you must own"
            ru="48 утверждений, которые надо знать"
          />
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] text-muted">
          <T
            en="Each card: hypotheses → conclusion → proof → worked example → pitfall, a one-line takeaway and a picture. Read it, mark it, then go beat the trainer."
            ru="В каждой карточке: условия → вывод → доказательство → пример → ловушка, вывод в одну строку и картинка. Прочитайте, отметьте — и в тренажёр."
          />
        </p>
        <p className="num mt-4 text-[13px] text-muted">
          <T en="read" ru="прочитано" />{" "}
          <CountOf kind="read" ids={theoremIds} /> / {theoremIds.length} ·{" "}
          <T en="trainer" ru="тренажёр" />{" "}
          <CountOf kind="drill" ids={theoremIds} /> / {theoremIds.length} · ○{" "}
          <T en="new" ru="новое" /> ◐ <T en="half" ru="наполовину" /> ●{" "}
          <T en="done" ru="готово" />
        </p>
      </header>

      {chs.map((ch) => (
        <section key={ch} id={`ch-${ch}`} className="scroll-mt-28">
          <h2 className="mb-3 flex items-baseline gap-3 border-b border-line pb-2">
            <span className="num font-serif text-[22px]">{ch}</span>
            <span className="font-serif text-[19px]">
              <T {...chapters[ch]} />
            </span>
          </h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {theorems
              .filter((t) => Number(t.sec.split(".")[0]) === ch)
              .map((t) => (
                <li key={t.id}>
                  <Link
                    href={`/theory/${t.id}`}
                    className="card press hover-lift flex h-full items-start gap-3 p-3.5"
                  >
                    <span className="num w-6 shrink-0 pt-0.5 text-right text-[12px] text-faint">
                      {t.n}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-serif text-[16.5px] leading-snug">
                        <Bi t={t.name} inline />
                      </span>
                      <span className="mt-1 block text-[12px] text-muted">
                        §{t.sec} · <T {...KIND[t.kind ?? "theorem"]} />
                      </span>
                      <span className="mt-1 line-clamp-2 block text-[13px] text-muted">
                        <Bi t={t.tldr} inline />
                      </span>
                    </span>
                    <StatusMark id={t.id} />
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
