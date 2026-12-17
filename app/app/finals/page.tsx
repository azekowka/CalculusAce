import type { Metadata } from "next";
import Link from "next/link";
import { CountOf } from "@/components/client";
import { allPartIds, exams, partId } from "@/content/finals";
import { T } from "@/lib/tex";

export const metadata: Metadata = { title: "Past finals" };

export default function FinalsIndex() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <p className="kicker">
          <T en="Question bank" ru="Банк задач" />
        </p>
        <h1 className="title mt-2">
          <T
            en="Every past final, fully solved"
            ru="Все прошлые финалы с решениями"
          />
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] text-muted">
          <T
            en="Try each part first, then reveal the solution. Mark what you solved and flag what you want to see again."
            ru="Сначала решите сами, потом откройте решение. Отмечайте решённое и помечайте то, что нужно повторить."
          />
        </p>
        <p className="num mt-4 text-[13px] text-muted">
          <T en="solved" ru="решено" />{" "}
          <CountOf kind="solved" ids={allPartIds} /> / {allPartIds.length}
        </p>
      </header>
      <ul className="grid gap-3 sm:grid-cols-2">
        {exams.map((e) => {
          const ids = e.questions.flatMap((q) =>
            q.parts.map((p) => partId(e.year, q.n, p.label)),
          );
          return (
            <li key={e.year}>
              <Link
                href={`/finals/${e.year}`}
                className="card press hover-lift flex items-end justify-between gap-4 p-5"
              >
                <div>
                  <div className="num font-serif text-[34px] leading-none">
                    {e.year}
                  </div>
                  <div className="mt-2 text-[12.5px] text-muted">
                    <T {...e.date} />
                  </div>
                  <div className="mt-1 text-[12.5px] text-muted">
                    {e.questions.length} <T en="questions" ru="задач" /> ·{" "}
                    {ids.length} <T en="parts" ru="пунктов" /> · {e.total}{" "}
                    <T en="pts" ru="баллов" />
                  </div>
                </div>
                <div className="num text-right text-[13px]">
                  <CountOf kind="solved" ids={ids} />
                  <span className="text-faint"> / {ids.length}</span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
