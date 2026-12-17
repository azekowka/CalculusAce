import type { L, Step } from "@/lib/tex";
import { ch2 } from "./eoc/ch2";
import { ch3 } from "./eoc/ch3";
import { ch4 } from "./eoc/ch4";
import { ch5 } from "./eoc/ch5";
import { ch6 } from "./eoc/ch6";
import { ch7 } from "./eoc/ch7";
import { ch8 } from "./eoc/ch8";
import { ch16 } from "./eoc/ch16";

/**
 * Curated end-of-chapter material of Thomas 14e (docs/Thomas end-of-chapter.pdf):
 * per chapter, 3 Questions to Guide Your Review, 5 Practice Exercises and
 * 2 Additional and Advanced Exercises, each with a worked solution.
 * `n` is the exercise number in the book.
 */
export type EocPartKey = "q" | "p" | "a";
export type EocItem = {
  n: number;
  /** statement in the book's English wording (Rich: $…$, **bold**, "- " lists) */
  q: string;
  ans?: string | L;
  sol: Step[];
};
export type EocChapter = { ch: number; parts: Record<EocPartKey, EocItem[]> };

export const PART_KEYS = ["q", "p", "a"] as const;

export const PART_NAMES: Record<EocPartKey, L> = {
  q: { en: "Questions to Guide Your Review", ru: "Вопросы для повторения" },
  p: { en: "Practice Exercises", ru: "Практические упражнения" },
  a: {
    en: "Additional and Advanced Exercises",
    ru: "Дополнительные и продвинутые упражнения",
  },
};

export const eoc: EocChapter[] = [ch2, ch3, ch4, ch5, ch6, ch7, ch8, ch16];

export const eocByCh = Object.fromEntries(
  eoc.map((c) => [String(c.ch), c]),
) as Record<string, EocChapter>;

/** progress id of exercise n of a part: "eoc:7:p:95" */
export const eocId = (ch: number, part: EocPartKey, n: number) =>
  `eoc:${ch}:${part}:${n}`;
export const eocIdsOf = (c: EocChapter, part?: EocPartKey) =>
  (part ? [part] : PART_KEYS).flatMap((k) =>
    c.parts[k].map((it) => eocId(c.ch, k, it.n)),
  );
export const eocIds = eoc.flatMap((c) => eocIdsOf(c));
