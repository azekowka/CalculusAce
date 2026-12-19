import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PdfFrame } from "@/components/client";
import { answers, sectionBySlug, sections, slug } from "@/content/book";
import { theorems } from "@/content/theorems";
import { Bi, T } from "@/lib/tex";

export function generateStaticParams() {
  return sections.map((s) => ({ section: slug(s.id) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/textbook/[section]">): Promise<Metadata> {
  const { section } = await params;
  const s = sectionBySlug[section];
  return { title: s ? `§${s.id} ${s.title.en}` : "Textbook" };
}

export default async function SectionPage({
  params,
}: PageProps<"/textbook/[section]">) {
  const { section } = await params;
  const s = sectionBySlug[section];
  if (!s) notFound();
  const i = sections.indexOf(s);
  const prev = sections[i - 1];
  const next = sections[i + 1];
  const here = theorems.filter((t) => t.sec === s.id);
  const pdf = `/book/${s.id}.pdf`;

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="kicker">
            <Link href="/textbook" className="link-u">
              Thomas 14e
            </Link>{" "}
            · <T en="pages" ru="страницы" /> {s.printed}–
            {s.printed + (s.to - s.from)}
          </p>
          <h1 className="title mt-2">
            §{s.id} <T {...s.title} />
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={pdf} target="_blank" rel="noopener" className="btn btn-sm">
            <T en="Open PDF ↗" ru="Открыть PDF ↗" />
          </a>
          <a
            href={answers[s.ch]}
            target="_blank"
            rel="noopener"
            className="btn btn-sm btn-ghost"
          >
            <T en="Answers ↗" ru="Ответы ↗" />
          </a>
        </div>
      </header>
      {here.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 text-[12px]">
          <span className="text-muted">
            <T en="Theory here:" ru="Теория здесь:" />
          </span>
          {here.map((t) => (
            <Link
              key={t.id}
              href={`/theory/${t.id}`}
              className="chip press hover:border-line-strong"
            >
              <Bi t={t.name} inline />
            </Link>
          ))}
        </div>
      )}
      <PdfFrame src={pdf} title={`Thomas §${s.id}`} />
      <nav className="flex justify-between text-[14px]">
        {prev ? (
          <Link href={`/textbook/${slug(prev.id)}`} className="link-u">
            ← §{prev.id}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/textbook/${slug(next.id)}`} className="link-u">
            §{next.id} →
          </Link>
        )}
      </nav>
    </div>
  );
}
