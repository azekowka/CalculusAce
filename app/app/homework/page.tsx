import type { Metadata } from "next";
import Link from "next/link";
import { CountOf, HwSection } from "@/components/client";
import {
  answers,
  chapters,
  homework,
  homeworkIds,
  sectionById,
  slug,
} from "@/content/book";
import { T } from "@/lib/tex";

export const metadata: Metadata = { title: "Homework" };

export default function HomeworkPage() {
  const chs = [...new Set(homework.map((h) => Number(h.sec.split(".")[0])))];
  return (
    <div className="flex flex-col gap-10">
      <header>
        <p className="kicker">
          <T en="Homework" ru="Домашка" />
        </p>
        <h1 className="title mt-2">
          <T
            en="All 566 problems. Tap to tick."
            ru="Все 566 задач. Нажмите, чтобы отметить."
          />
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] text-muted">
          <T
            en="Problem numbers from the syllabus, by section. Each section links to its pages of the textbook and to the odd-numbered answers at the back of the book."
            ru="Номера задач из силлабуса по параграфам. У каждого параграфа есть ссылка на страницы учебника и на ответы к нечётным задачам в конце книги."
          />
        </p>
        <p className="num mt-4 font-serif text-[22px]">
          <CountOf kind="hw" ids={homeworkIds} />
          <span className="text-faint"> / {homeworkIds.length}</span>
        </p>
      </header>

      {chs.map((ch) => (
        <section key={ch}>
          <h2 className="mb-4 flex flex-wrap items-baseline gap-3 border-b border-line pb-2">
            <span className="num font-serif text-[22px]">{ch}</span>
            <span className="font-serif text-[19px]">
              <T {...chapters[ch]} />
            </span>
            <a
              href={answers[ch]}
              target="_blank"
              rel="noopener"
              className="link-u ml-auto text-[12px] text-muted"
            >
              <T en="answers ↗" ru="ответы ↗" />
            </a>
          </h2>
          <div className="flex flex-col gap-6">
            {homework
              .filter((h) => Number(h.sec.split(".")[0]) === ch)
              .map((h) => {
                const sec = sectionById[h.sec];
                return (
                  <div
                    key={h.sec}
                    className="grid gap-2 md:grid-cols-[220px_1fr] md:gap-6"
                  >
                    <div>
                      <Link
                        href={`/textbook/${slug(h.sec)}`}
                        className="link-u font-serif text-[16px]"
                      >
                        §{h.sec} {sec && <T {...sec.title} />}
                      </Link>
                      {h.note && (
                        <p className="mt-1 text-[12px] italic text-muted">
                          <T {...h.note} />
                        </p>
                      )}
                    </div>
                    <HwSection
                      ids={h.items.map((i) => i.id)}
                      labels={h.items.map((i) => i.label)}
                    />
                  </div>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}
