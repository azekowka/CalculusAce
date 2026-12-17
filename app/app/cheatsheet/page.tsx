import type { Metadata } from "next";
import { PrintButton } from "@/components/client";
import { cheatsheet } from "@/content/cheatsheet";
import { Bi, T } from "@/lib/tex";

export const metadata: Metadata = { title: "Cheatsheet" };

export default function CheatsheetPage() {
  return (
    <div className="flex flex-col gap-6">
      <header className="no-print flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="kicker">
            <T en="Cheatsheet" ru="Шпаргалка" />
          </p>
          <h1 className="title mt-2">
            <T
              en="The whole course on one page"
              ru="Весь курс на одной странице"
            />
          </h1>
          <p className="mt-3 max-w-2xl text-[15px] text-muted">
            <T
              en="Prints as a single landscape A4 page, in the language you have selected. In the print dialog choose “Save as PDF”."
              ru="Печатается на одном листе A4 (альбомная) на выбранном языке. В окне печати выберите «Сохранить как PDF»."
            />
          </p>
        </div>
        <PrintButton />
      </header>

      <article className="cheat">
        <h2 className="cheat-title">
          <span className="font-bold">∫ Calculus Ace</span> —{" "}
          <T
            en="Calculus 1 final, one page"
            ru="Calculus 1, финал, одна страница"
          />{" "}
          · Thomas 14e
        </h2>
        {cheatsheet.map((blk) => (
          <section key={blk.ch} className="cheat-block">
            <h3>
              <span className="num">{blk.ch}</span> <T {...blk.h} />
            </h3>
            <ul>
              {blk.items.map((it, k) => (
                <li key={`${blk.ch}-${k.toString()}`}>
                  <Bi t={it} inline />
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="cheat-foot">
          <T
            en="Check hypotheses out loud (continuous on [a,b], differentiable on (a,b)) · +C · units · simplify last."
            ru="Проговаривайте условия (непрерывна на [a,b], дифференцируема на (a,b)) · +C · единицы · упрощать в конце."
          />
        </p>
      </article>
    </div>
  );
}
