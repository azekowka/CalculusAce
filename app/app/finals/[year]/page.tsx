import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CountOf, ExamTimer, Reveal } from "@/components/client";
import { Plot } from "@/components/plot";
import { examByYear, exams, type Fig, partId } from "@/content/finals";
import { theoremById } from "@/content/theorems";
import { Bi, Rich, Steps, T } from "@/lib/tex";

export function generateStaticParams() {
  return exams.map((e) => ({ year: String(e.year) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/finals/[year]">): Promise<Metadata> {
  const { year } = await params;
  return { title: `Final ${year}` };
}

function Figure({ fig }: { fig: Fig }) {
  return (
    <Image
      src={fig.src}
      alt={fig.alt}
      width={fig.w}
      height={fig.h}
      className="fig h-auto max-h-[340px] w-auto max-w-full rounded-lg border border-line bg-white"
    />
  );
}

export default async function FinalPage({
  params,
}: PageProps<"/finals/[year]">) {
  const { year } = await params;
  const exam = examByYear[year];
  if (!exam) notFound();
  const ids = exam.questions.flatMap((q) =>
    q.parts.map((p) => partId(exam.year, q.n, p.label)),
  );

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="kicker">
            <Link href="/finals" className="link-u">
              <T en="Past finals" ru="Финалы" />
            </Link>{" "}
            · <T {...exam.date} />
          </p>
          <h1 className="title mt-2">
            <T
              en={`Final exam ${exam.year}`}
              ru={`Финальный экзамен ${exam.year}`}
            />
          </h1>
          <p className="num mt-2 text-[13px] text-muted">
            {exam.total} <T en="points" ru="баллов" /> ·{" "}
            <T en="solved" ru="решено" /> <CountOf kind="solved" ids={ids} /> /{" "}
            {ids.length} ·{" "}
            <a
              href={`/finals/${exam.year}.pdf`}
              target="_blank"
              rel="noopener"
              className="link-u"
            >
              <T en="original PDF ↗" ru="оригинал PDF ↗" />
            </a>
          </p>
        </div>
        <ExamTimer />
      </header>

      <nav className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto">
        {exams.map((e) => (
          <Link
            key={e.year}
            href={`/finals/${e.year}`}
            aria-current={e.year === exam.year ? "page" : undefined}
            className={`chip press num ${e.year === exam.year ? "chip-solid" : "hover:border-line-strong"}`}
          >
            {e.year}
          </Link>
        ))}
      </nav>

      <ol className="flex flex-col gap-6">
        {exam.questions.map((q) => (
          <li key={q.n} id={`q${q.n}`} className="card scroll-mt-28 p-5 md:p-6">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-[21px] font-bold">
                <T en="Question" ru="Задача" /> {q.n}
              </h2>
              <span className="num text-[12px] text-muted">
                {q.pts} <T en="pts" ru="балл." />
              </span>
            </div>
            {q.th.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-1">
                {q.th.map((id) => (
                  <Link
                    key={id}
                    href={`/theory/${id}`}
                    className="chip press hover:border-line-strong"
                  >
                    <T {...theoremById[id].name} />
                  </Link>
                ))}
              </div>
            )}
            {q.intro && (
              <div className="paper mb-4">
                <Rich text={q.intro} />
              </div>
            )}
            {q.fig && (
              <div className="mb-4">
                <Figure fig={q.fig} />
              </div>
            )}
            {q.plot && (
              <div className="mb-4 max-w-[360px] rounded-lg border border-line p-2">
                <Plot spec={q.plot} className="w-full" />
              </div>
            )}
            <div className="flex flex-col divide-y divide-line">
              {q.parts.map((p) => {
                const id = partId(exam.year, q.n, p.label);
                return (
                  <div key={id} className="py-4 first:pt-0 last:pb-0">
                    <div className="paper flex gap-3">
                      {p.label && (
                        <span className="num shrink-0 font-serif text-muted">
                          {p.label}
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        <Rich text={p.q} />
                      </div>
                    </div>
                    {p.figs && (
                      <div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-4">
                        {p.figs.map((f) => (
                          <figure
                            key={f.src}
                            className="flex flex-col items-center gap-1"
                          >
                            <Figure fig={f} />
                            <figcaption className="text-[12px] text-muted">
                              {f.alt}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    )}
                    <Reveal id={id}>
                      {p.ans !== undefined && (
                        <p className="mb-2">
                          <strong>
                            <T en="Answer:" ru="Ответ:" />
                          </strong>{" "}
                          <Bi t={p.ans} inline />
                        </p>
                      )}
                      <Steps steps={p.sol} />
                    </Reveal>
                  </div>
                );
              })}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
