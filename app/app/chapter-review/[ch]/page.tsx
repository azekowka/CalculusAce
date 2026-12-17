import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CountOf, HwSection, Tabs } from "@/components/client";
import { answers, chapters } from "@/content/book";
import {
  eoc,
  eocAnswersPage,
  eocByCh,
  eocId,
  eocIdsOf,
  PART_NAMES,
} from "@/content/eoc";
import { T } from "@/lib/tex";

export function generateStaticParams() {
  return eoc.map((c) => ({ ch: String(c.ch) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/chapter-review/[ch]">): Promise<Metadata> {
  const { ch } = await params;
  return { title: `Chapter ${ch} review` };
}

const HINT = {
  q: {
    en: "Answer each one out loud or on paper, without notes. If you can’t, that’s the theorem to reread.",
    ru: "Ответьте на каждый вопрос вслух или на бумаге, без конспекта. Не получается — перечитайте эту теорему.",
  },
  p: {
    en: "Exam-style drill for the whole chapter. Answers to odd-numbered exercises are at the back of the book.",
    ru: "Тренировка в стиле экзамена по всей главе. Ответы к нечётным — в конце книги.",
  },
  a: {
    en: "Harder, proof-flavoured problems. Do these once the practice exercises feel easy.",
    ru: "Более трудные задачи с доказательствами. Беритесь, когда практические станут лёгкими.",
  },
};

export default async function ChapterReviewPage({
  params,
}: PageProps<"/chapter-review/[ch]">) {
  const { ch } = await params;
  const c = eocByCh[ch];
  if (!c) notFound();
  const i = eoc.indexOf(c);
  const prev = eoc[i - 1];
  const next = eoc[i + 1];
  const ids = eocIdsOf(c);
  const ansHref = `${answers[c.ch]}#page=${eocAnswersPage[c.ch]}`;

  const tabs = (["q", "p", "a"] as const).map((k) => {
    const part = c.parts[k];
    const nums = Array.from({ length: part.count }, (_, n) => n + 1);
    return {
      key: k,
      en: PART_NAMES[k].en,
      ru: PART_NAMES[k].ru,
      body: (
        <div className="flex flex-col gap-5">
          <div className="card p-4">
            <p className="mb-3 text-[13px] text-muted">
              <T {...HINT[k]} />
            </p>
            <HwSection
              kind="eoc"
              ids={nums.map((n) => eocId(c.ch, k, n))}
              labels={nums.map(String)}
            />
          </div>
          <div className="flex flex-col gap-4">
            {part.imgs.map((im) => (
              <Image
                key={im.src}
                src={im.src}
                alt={`${PART_NAMES[k].en}, chapter ${c.ch} (${im.alt})`}
                width={im.w}
                height={im.h}
                sizes="(max-width: 1024px) 100vw, 976px"
                className="fig h-auto w-full rounded-lg border border-line bg-white"
              />
            ))}
          </div>
        </div>
      ),
    };
  });

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="kicker">
            <Link href="/chapter-review" className="link-u">
              <T en="Chapter review" ru="Обзор глав" />
            </Link>{" "}
            · Thomas 14e
          </p>
          <h1 className="title mt-2">
            <T en={`Chapter ${c.ch}`} ru={`Глава ${c.ch}`} />:{" "}
            <T {...chapters[c.ch]} />
          </h1>
          <p className="num mt-2 text-[13px] text-muted">
            <T en="done" ru="решено" /> <CountOf kind="eoc" ids={ids} /> /{" "}
            {ids.length}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={ansHref}
            target="_blank"
            rel="noopener"
            className="btn btn-sm"
          >
            <T en="Answers (odd) ↗" ru="Ответы (нечётные) ↗" />
          </a>
          <Link href={`/theory#ch-${c.ch}`} className="btn btn-sm btn-ghost">
            <T en="Theory for this chapter" ru="Теория по главе" />
          </Link>
        </div>
      </header>

      {c.ch === 8 && (
        <p className="text-[13px] text-muted italic">
          <T
            en="Note: the uploaded textbook has answers only for the first Practice Exercises of Chapter 8 and none for its Additional Exercises."
            ru="Примечание: в загруженном учебнике есть ответы только к первым практическим упражнениям главы 8 и нет ответов к дополнительным."
          />
        </p>
      )}

      <Tabs tabs={tabs} />

      <nav className="flex justify-between border-t border-line pt-5 text-[14px]">
        {prev ? (
          <Link href={`/chapter-review/${prev.ch}`} className="link-u">
            ← <T en={`Chapter ${prev.ch}`} ru={`Глава ${prev.ch}`} />
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/chapter-review/${next.ch}`} className="link-u">
            <T en={`Chapter ${next.ch}`} ru={`Глава ${next.ch}`} /> →
          </Link>
        )}
      </nav>
    </div>
  );
}
