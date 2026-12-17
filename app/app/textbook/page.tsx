import type { Metadata } from "next";
import Link from "next/link";
import { answers, chapters, sections, slug } from "@/content/book";
import { T } from "@/lib/tex";

export const metadata: Metadata = { title: "Textbook" };

export default function TextbookIndex() {
  const chs = [...new Set(sections.map((s) => s.ch))];
  return (
    <div className="flex flex-col gap-10">
      <header>
        <p className="kicker">
          <T en="Textbook" ru="Учебник" />
        </p>
        <h1 className="title mt-2">Thomas’ Calculus 14e (SI)</h1>
        <p className="mt-3 max-w-2xl text-[15px] text-muted">
          <T
            en="Only the sections on the syllabus, split one PDF per section so they open instantly. Theorem pages jump straight to the right page."
            ru="Только параграфы из силлабуса — по PDF на параграф, чтобы открывались мгновенно. Со страниц теорем можно перейти сразу на нужную страницу."
          />
        </p>
        <a
          href="/book/formulas.pdf"
          target="_blank"
          rel="noopener"
          className="btn btn-sm mt-4"
        >
          <T en="Book’s formula pages ↗" ru="Формулы из книги ↗" />
        </a>
      </header>
      {chs.map((ch) => (
        <section key={ch}>
          <h2 className="mb-2 flex flex-wrap items-baseline gap-3 border-b border-line pb-2">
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
          <ul className="divide-y divide-line">
            {sections
              .filter((s) => s.ch === ch)
              .map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/textbook/${slug(s.id)}`}
                    className="press flex items-baseline gap-3 py-2.5"
                  >
                    <span className="num w-12 shrink-0 font-serif text-muted">
                      {s.id}
                    </span>
                    <span className="link-u font-serif text-[16px]">
                      <T {...s.title} />
                    </span>
                    <span className="num ml-auto shrink-0 text-[12px] text-faint">
                      <T en="p." ru="с." /> {s.printed}
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
