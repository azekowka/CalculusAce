import katex from "katex";
import { Fragment, type ReactNode } from "react";

/**
 * Tiny "LaTeX-ish" rich text renderer, used from Server Components so the
 * KaTeX HTML is produced at build time and ships as static markup.
 *
 *   $...$        inline math
 *   $$...$$      display math (own line)
 *   **bold**     bold
 *   blank line   new paragraph
 *   "- " lines   bullet list
 */

const macros = {
  "\\R": "\\mathbb{R}",
  "\\eps": "\\varepsilon",
  "\\ds": "\\displaystyle",
};

const cache = new Map<string, string>();

export function katexHtml(tex: string, display: boolean): string {
  const key = (display ? "D" : "I") + tex;
  const hit = cache.get(key);
  if (hit) return hit;
  const html = katex.renderToString(tex, {
    displayMode: display,
    throwOnError: false,
    strict: "ignore",
    output: "html",
    macros: { ...macros },
    trust: false,
  });
  cache.set(key, html);
  return html;
}

export function Tex({
  children,
  display = false,
}: {
  children: string;
  display?: boolean;
}) {
  return display ? (
    <span
      className="math-block"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: KaTeX output of our own static strings
      dangerouslySetInnerHTML={{ __html: katexHtml(children, true) }}
    />
  ) : (
    // biome-ignore lint/security/noDangerouslySetInnerHtml: KaTeX output of our own static strings
    <span dangerouslySetInnerHTML={{ __html: katexHtml(children, false) }} />
  );
}

type Token = { kind: "text" | "math" | "dmath" | "bold"; value: string };

function tokenize(src: string): Token[] {
  const out: Token[] = [];
  let i = 0;
  let buf = "";
  const flush = () => {
    if (buf) out.push({ kind: "text", value: buf });
    buf = "";
  };
  while (i < src.length) {
    const c = src[i];
    if (c === "\\" && src[i + 1] === "$") {
      buf += "$";
      i += 2;
      continue;
    }
    if (c === "$" && src[i + 1] === "$") {
      const end = src.indexOf("$$", i + 2);
      if (end !== -1) {
        flush();
        out.push({ kind: "dmath", value: src.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }
    if (c === "$") {
      let j = i + 1;
      while (j < src.length && !(src[j] === "$" && src[j - 1] !== "\\")) j++;
      if (j < src.length) {
        flush();
        out.push({ kind: "math", value: src.slice(i + 1, j) });
        i = j + 1;
        continue;
      }
    }
    if (c === "*" && src[i + 1] === "*") {
      const end = src.indexOf("**", i + 2);
      if (end !== -1) {
        flush();
        out.push({ kind: "bold", value: src.slice(i + 2, end) });
        i = end + 2;
        continue;
      }
    }
    buf += c;
    i++;
  }
  flush();
  return out;
}

function Inline({ text }: { text: string }) {
  const tokens = tokenize(text);
  return (
    <>
      {tokens.map((t, k) => {
        const key = `${k}-${t.kind}`;
        if (t.kind === "math") return <Tex key={key}>{t.value}</Tex>;
        if (t.kind === "dmath")
          return (
            <Tex key={key} display>
              {t.value}
            </Tex>
          );
        if (t.kind === "bold")
          return (
            <strong key={key}>
              <Inline text={t.value} />
            </strong>
          );
        const parts = t.value.split("\n");
        return (
          <Fragment key={key}>
            {parts.map((p, j) => (
              <Fragment key={`${key}-${j.toString()}`}>
                {j > 0 && <br />}
                {p}
              </Fragment>
            ))}
          </Fragment>
        );
      })}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Bilingual helpers: both languages are rendered, CSS shows one.     */
/* ------------------------------------------------------------------ */

export type L = { en: string; ru: string };
/** A solution step: plain string = raw LaTeX shown as display math (shared), L = rich prose per language. */
export type Step = string | L;

export const r = String.raw;

/** Bilingual rich block. */
export function Bi({
  t,
  inline = false,
  className,
}: {
  t: L | string;
  inline?: boolean;
  className?: string;
}) {
  if (typeof t === "string") {
    return inline ? (
      <span className={className}>
        <Rich text={t} inline />
      </span>
    ) : (
      <div className={className}>
        <Rich text={t} />
      </div>
    );
  }
  if (inline) {
    return (
      <>
        <span className={`en ${className ?? ""}`}>
          <Rich text={t.en} inline />
        </span>
        <span className={`ru ${className ?? ""}`}>
          <Rich text={t.ru} inline />
        </span>
      </>
    );
  }
  return (
    <>
      <div className={`en ${className ?? ""}`}>
        <Rich text={t.en} />
      </div>
      <div className={`ru ${className ?? ""}`}>
        <Rich text={t.ru} />
      </div>
    </>
  );
}

/** Plain (no math) bilingual text — for UI labels. */
export function T({ en, ru }: L) {
  return (
    <>
      <span className="en">{en}</span>
      <span className="ru">{ru}</span>
    </>
  );
}

/** Renders a list of steps (shared math + bilingual prose). */
export function Steps({ steps }: { steps: Step[] }) {
  return (
    <>
      {steps.map((s, i) =>
        typeof s === "string" ? (
          <Tex key={`s${i.toString()}`} display>
            {s}
          </Tex>
        ) : (
          <Bi key={`s${i.toString()}`} t={s} />
        ),
      )}
    </>
  );
}

/** Block-level renderer: paragraphs, bullet lists and display math. */
export function Rich({
  text,
  inline = false,
}: {
  text: string;
  inline?: boolean;
}): ReactNode {
  const src = text.trim();
  if (inline) return <Inline text={src} />;
  const blocks = src.split(/\n\s*\n/);
  return (
    <>
      {blocks.map((block, bi) => {
        const key = `b${bi}`;
        const lines = block.split("\n").filter((l) => l.trim() !== "");
        if (lines.length > 0 && lines.every((l) => /^\s*- /.test(l))) {
          return (
            <ul key={key}>
              {lines.map((l, li) => (
                <li key={`${key}-${li.toString()}`}>
                  <Inline text={l.replace(/^\s*- /, "")} />
                </li>
              ))}
            </ul>
          );
        }
        const trimmed = block.trim();
        if (
          trimmed.startsWith("$$") &&
          trimmed.endsWith("$$") &&
          trimmed.indexOf("$$", 2) === trimmed.length - 2
        ) {
          return (
            <Tex key={key} display>
              {trimmed.slice(2, -2).trim()}
            </Tex>
          );
        }
        return (
          <p key={key}>
            <Inline text={trimmed} />
          </p>
        );
      })}
    </>
  );
}
