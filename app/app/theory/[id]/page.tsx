import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FlagToggle, ReadToggle, Tabs } from "@/components/client";
import { Plot } from "@/components/plot";
import { bookHref, printedPage, sectionById } from "@/content/book";
import { exams } from "@/content/finals";
import { KIND, theoremById, theorems } from "@/content/theorems";
import { Bi, T } from "@/lib/tex";

export function generateStaticParams() {
  return theorems.map((t) => ({ id: t.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/theory/[id]">): Promise<Metadata> {
  const { id } = await params;
  const t = theoremById[id];
  return { title: t ? t.name.en : "Theory" };
}

export default async function TheoremPage({
  params,
}: PageProps<"/theory/[id]">) {
  const { id } = await params;
  const t = theoremById[id];
  if (!t) notFound();
  const sec = sectionById[t.sec];
  const prev = theorems[t.n - 2];
  const next = theorems[t.n];
  const seenIn = exams.flatMap((e) =>
    e.questions
      .filter((q) => q.th.includes(t.id))
      .map((q) => ({ year: e.year, n: q.n })),
  );
  const kind = KIND[t.kind ?? "theorem"];

  const tabs = [
    { key: "hyp", en: "Hypotheses", ru: "Условия", body: <Bi t={t.hyp} /> },
    { key: "concl", en: "Conclusion", ru: "Вывод", body: <Bi t={t.concl} /> },
    {
      key: "proof",
      en: "Proof",
      ru: "Доказательство",
      body: <Bi t={t.proof} />,
    },
    { key: "ex", en: "Worked Example", ru: "Пример", body: <Bi t={t.ex} /> },
    {
      key: "pit",
      en: "Pitfall",
      ru: "Ловушка",
      body: (
        <div className="border-l-2 border-dashed border-fg pl-4">
          <Bi t={t.pit} />
        </div>
      ),
    },
  ];

  return (
    <article className="flex flex-col gap-8">
      <header>
        <p className="kicker flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>
            <T {...kind} /> {t.n}
          </span>
          <span aria-hidden>·</span>
          <span className="chip">
            <T en="Verified against textbook" ru="Сверено с учебником" /> ✓
          </span>
        </p>
        <h1 className="title mt-2">
          <Bi t={t.name} inline />
        </h1>
        <p className="mt-2 text-[13px] text-muted">
          Thomas 14e · §{t.sec} <T {...sec.title} /> · <T en="p." ru="с." />{" "}
          {printedPage(sec, t.page)}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Link href={bookHref(t.sec, t.page)} className="btn btn-solid">
            <T
              en={`Open textbook §${t.sec}`}
              ru={`Открыть учебник §${t.sec}`}
            />{" "}
            →
          </Link>
          <ReadToggle id={t.id} />
          <FlagToggle
            kind="review"
            id={t.id}
            en="Review later"
            ru="Повторить позже"
            onEn="In review ↺"
            onRu="В повторении ↺"
          />
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-[1fr_300px]">
        <div className="card p-5 md:p-6">
          <p className="kicker mb-2">
            <T en="In one sentence" ru="В одном предложении" />
          </p>
          <div className="paper text-[1.12rem]">
            <Bi t={t.tldr} />
          </div>
        </div>
        <figure className="card flex flex-col items-center justify-center gap-2 p-4">
          <Plot
            spec={t.vis}
            className="w-full max-w-[320px]"
            title={t.name.en}
          />
          <figcaption className="text-center text-[12.5px] leading-snug text-muted">
            <Bi t={t.visCap} inline />
          </figcaption>
        </figure>
      </div>

      <Tabs tabs={tabs} />

      {seenIn.length > 0 && (
        <section>
          <h2 className="kicker mb-2">
            <T en="Shows up in past finals" ru="Встречается в финалах" />
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {seenIn.map((s) => (
              <Link
                key={`${s.year}-${s.n}`}
                href={`/finals/${s.year}#q${s.n}`}
                className="chip press hover:border-line-strong"
              >
                {s.year} · Q{s.n}
              </Link>
            ))}
          </div>
        </section>
      )}

      <nav className="grid grid-cols-2 gap-3 border-t border-line pt-6 text-[14px]">
        {prev ? (
          <Link href={`/theory/${prev.id}`} className="press min-w-0">
            <span className="block text-[12px] text-muted">← {prev.n}</span>
            <span className="link-u block truncate font-serif">
              <Bi t={prev.name} inline />
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/theory/${next.id}`}
            className="press min-w-0 text-right"
          >
            <span className="block text-[12px] text-muted">{next.n} →</span>
            <span className="link-u block truncate font-serif">
              <Bi t={next.name} inline />
            </span>
          </Link>
        ) : (
          <Link href="/trainer" className="press text-right">
            <span className="block text-[12px] text-muted">→</span>
            <span className="link-u font-serif">
              <T en="Now beat the trainer" ru="Теперь — тренажёр" />
            </span>
          </Link>
        )}
      </nav>
    </article>
  );
}
