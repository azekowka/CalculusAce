import type { Metadata } from "next";
import { type ReviewEntry, ReviewList } from "@/components/client";
import { chapters } from "@/content/book";
import { eoc, eocId, PART_KEYS, PART_NAMES } from "@/content/eoc";
import { exams, partId } from "@/content/finals";
import { theorems } from "@/content/theorems";
import { Bi, T } from "@/lib/tex";

export const metadata: Metadata = { title: "Review" };

export default function ReviewPage() {
  const entries: ReviewEntry[] = [
    ...theorems.map((t) => ({
      id: t.id,
      href: `/theory/${t.id}`,
      kind: "theory" as const,
      title: <Bi t={t.name} inline />,
      sub: (
        <>
          <T en="Theory" ru="Теория" /> · §{t.sec}
        </>
      ),
    })),
    ...exams.flatMap((e) =>
      e.questions.flatMap((q) =>
        q.parts.map((p) => ({
          id: partId(e.year, q.n, p.label),
          href: `/finals/${e.year}#q${q.n}`,
          kind: "final" as const,
          title: (
            <>
              <T en="Final" ru="Финал" /> {e.year} · Q{q.n}
              {p.label ?? ""}
            </>
          ),
          sub: <T en="Past final" ru="Прошлый финал" />,
        })),
      ),
    ),
    ...eoc.flatMap((c) =>
      PART_KEYS.flatMap((k) =>
        c.parts[k].map((it) => ({
          id: eocId(c.ch, k, it.n),
          href: `/chapter-review/${c.ch}#${k}${it.n}`,
          kind: "eoc" as const,
          title: (
            <>
              <T en="Chapter" ru="Глава" /> {c.ch} · <T {...PART_NAMES[k]} />{" "}
              {it.n}
            </>
          ),
          sub: (
            <>
              <T en="Chapter review" ru="Обзор глав" /> ·{" "}
              <T {...chapters[c.ch]} />
            </>
          ),
        })),
      ),
    ),
  ];
  return (
    <div className="flex flex-col gap-8">
      <header>
        <p className="kicker">
          <T en="Review" ru="Повторение" />
        </p>
        <h1 className="title mt-2">
          <T
            en="The pile of things that bit you"
            ru="Всё, на чём вы споткнулись"
          />
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] text-muted">
          <T
            en="Newest first. Clear an item once you can explain it to a friend without looking."
            ru="Сначала новые. Убирайте пункт, когда сможете объяснить его другу, не подглядывая."
          />
        </p>
      </header>
      <ReviewList entries={entries} />
    </div>
  );
}
