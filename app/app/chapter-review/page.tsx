import type { Metadata } from "next";
import Link from "next/link";
import { CountOf } from "@/components/client";
import { chapters } from "@/content/book";
import { eoc, eocIds, eocIdsOf, PART_KEYS, PART_NAMES } from "@/content/eoc";
import { T } from "@/lib/tex";

export const metadata: Metadata = { title: "Chapter review" };

export default function ChapterReviewIndex() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <p className="kicker">
          <T en="End of chapter" ru="Конец главы" />
        </p>
        <h1 className="title mt-2">
          <T
            en="Chapter review: the book’s best end-of-chapter problems"
            ru="Обзор глав: лучшие задачи из конца каждой главы"
          />
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] text-muted">
          <T
            en="For every chapter on the syllabus, a hand-picked ten from Thomas 14e: 3 Questions to Guide Your Review, 5 Practice Exercises and 2 Additional and Advanced Exercises — each with a detailed solution behind a reveal."
            ru="Для каждой главы силлабуса — десять отобранных задач из Thomas 14e: 3 вопроса для повторения, 5 практических и 2 дополнительных упражнения — у каждой подробное решение под спойлером."
          />
        </p>
        <p className="num mt-4 font-serif text-[22px]">
          <CountOf kind="eoc" ids={eocIds} />
          <span className="text-faint"> / {eocIds.length}</span>
        </p>
      </header>
      <ul className="grid gap-3 sm:grid-cols-2">
        {eoc.map((c) => {
          const ids = eocIdsOf(c);
          return (
            <li key={c.ch}>
              <Link
                href={`/chapter-review/${c.ch}`}
                className="card press hover-lift flex h-full flex-col gap-3 p-5"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-serif text-[19px]">
                    <span className="num mr-2">{c.ch}</span>
                    <T {...chapters[c.ch]} />
                  </span>
                  <span className="num shrink-0 text-[13px]">
                    <CountOf kind="eoc" ids={ids} />
                    <span className="text-faint"> / {ids.length}</span>
                  </span>
                </div>
                <ul className="flex flex-col gap-1 text-[12.5px] text-muted">
                  {PART_KEYS.map((k) => (
                    <li key={k} className="flex justify-between gap-3">
                      <T {...PART_NAMES[k]} />
                      <span className="num">
                        <CountOf kind="eoc" ids={eocIdsOf(c, k)} /> /{" "}
                        {c.parts[k].length}
                      </span>
                    </li>
                  ))}
                </ul>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
