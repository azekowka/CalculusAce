import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CountOf, Reveal } from "@/components/client";
import { chapters } from "@/content/book";
import {
  eoc,
  eocByCh,
  eocId,
  eocIdsOf,
  PART_KEYS,
  PART_NAMES,
} from "@/content/eoc";
import { Bi, Rich, Steps, T } from "@/lib/tex";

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
    en: "Answer out loud or on paper, without notes, then compare with the model answer.",
    ru: "Ответьте вслух или на бумаге, без конспекта, затем сверьтесь с образцом.",
  },
  p: {
    en: "Exam-style problems. Solve first, reveal second.",
    ru: "Задачи в стиле экзамена. Сначала решите, потом откройте решение.",
  },
  a: {
    en: "Harder, proof-flavoured problems for when the practice ones feel easy.",
    ru: "Более трудные задачи с доказательствами — когда практические станут лёгкими.",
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

  return (
    <div className="flex flex-col gap-8">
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
            <T en="solved" ru="решено" /> <CountOf kind="eoc" ids={ids} /> /{" "}
            {ids.length}
          </p>
        </div>
        <Link href={`/theory#ch-${c.ch}`} className="btn btn-sm btn-ghost">
          <T en="Theory for this chapter" ru="Теория по главе" />
        </Link>
      </header>

      {PART_KEYS.map((k) => (
        <section key={k} className="flex flex-col gap-4">
          <div>
            <h2 className="font-serif text-[22px] font-bold">
              <T {...PART_NAMES[k]} />{" "}
              <span className="num text-[14px] font-normal text-muted">
                <CountOf kind="eoc" ids={eocIdsOf(c, k)} /> /{" "}
                {c.parts[k].length}
              </span>
            </h2>
            <p className="mt-1 text-[13px] text-muted">
              <T {...HINT[k]} />
            </p>
          </div>
          <ol className="flex flex-col gap-4">
            {c.parts[k].map((it) => (
              <li
                key={it.n}
                id={`${k}${it.n}`}
                className="card scroll-mt-28 p-5 md:p-6"
              >
                <div className="paper flex gap-3">
                  <span className="num shrink-0 font-serif font-bold">
                    {it.n}.
                  </span>
                  <div className="min-w-0 flex-1">
                    <Rich text={it.q} />
                  </div>
                </div>
                <Reveal id={eocId(c.ch, k, it.n)} kind="eoc">
                  {it.ans !== undefined && (
                    <p className="mb-2">
                      <strong>
                        <T en="Answer:" ru="Ответ:" />
                      </strong>{" "}
                      <Bi t={it.ans} inline />
                    </p>
                  )}
                  <Steps steps={it.sol} />
                </Reveal>
              </li>
            ))}
          </ol>
        </section>
      ))}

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
