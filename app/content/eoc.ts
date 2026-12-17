import type { L } from "@/lib/tex";
import type { Fig } from "./finals";

/**
 * End-of-chapter material of Thomas 14e (docs/Thomas end-of-chapter.pdf):
 * Questions to Guide Your Review, Practice Exercises, Additional and Advanced
 * Exercises. Each part is shown as crops of the book pages (public/eoc/*.webp,
 * cut at the part banners), and every numbered item gets a tick box.
 */
export type EocPartKey = "q" | "p" | "a";
export type EocPart = { count: number; imgs: Fig[] };
export type EocChapter = { ch: number; parts: Record<EocPartKey, EocPart> };

export const PART_NAMES: Record<EocPartKey, L> = {
  q: { en: "Questions to Guide Your Review", ru: "Вопросы для повторения" },
  p: { en: "Practice Exercises", ru: "Практические упражнения" },
  a: {
    en: "Additional and Advanced Exercises",
    ru: "Дополнительные и продвинутые упражнения",
  },
};

const img = (name: string, w: number, h: number): Fig => ({
  src: `/eoc/${name}.webp`,
  alt: name,
  w,
  h,
});

export const eoc: EocChapter[] = [
  {
    ch: 2,
    parts: {
      q: {
        count: 21,
        imgs: [img("ch2-q-1", 1498, 622), img("ch2-q-2", 1511, 498)],
      },
      p: {
        count: 50,
        imgs: [img("ch2-p-1", 1456, 1375), img("ch2-p-2", 1544, 1497)],
      },
      a: {
        count: 33,
        imgs: [
          img("ch2-a-1", 1498, 405),
          img("ch2-a-2", 1499, 1942),
          img("ch2-a-3", 1511, 1696),
        ],
      },
    },
  },
  {
    ch: 3,
    parts: {
      q: { count: 25, imgs: [img("ch3-q-1", 1512, 1171)] },
      p: {
        count: 124,
        imgs: [
          img("ch3-p-1", 1443, 696),
          img("ch3-p-2", 1511, 1971),
          img("ch3-p-3", 1511, 1848),
          img("ch3-p-4", 1511, 1810),
          img("ch3-p-5", 1509, 1773),
          img("ch3-p-6", 1510, 598),
        ],
      },
      a: {
        count: 30,
        imgs: [
          img("ch3-a-1", 1498, 1114),
          img("ch3-a-2", 1511, 1869),
          img("ch3-a-3", 1511, 1616),
        ],
      },
    },
  },
  {
    ch: 4,
    parts: {
      q: { count: 22, imgs: [img("ch4-q-1", 1511, 946)] },
      p: {
        count: 92,
        imgs: [
          img("ch4-p-1", 1404, 305),
          img("ch4-p-2", 1541, 1725),
          img("ch4-p-3", 1511, 1924),
          img("ch4-p-4", 1541, 1316),
        ],
      },
      a: {
        count: 27,
        imgs: [
          img("ch4-a-1", 1511, 413),
          img("ch4-a-2", 1511, 1590),
          img("ch4-a-3", 1508, 1790),
        ],
      },
    },
  },
  {
    ch: 5,
    parts: {
      q: {
        count: 16,
        imgs: [img("ch5-q-1", 1498, 343), img("ch5-q-2", 1511, 476)],
      },
      p: {
        count: 84,
        imgs: [
          img("ch5-p-1", 1511, 1453),
          img("ch5-p-2", 1512, 1943),
          img("ch5-p-3", 1541, 1898),
        ],
      },
      a: {
        count: 30,
        imgs: [
          img("ch5-a-1", 1512, 1836),
          img("ch5-a-2", 1491, 1810),
          img("ch5-a-3", 1511, 1628),
        ],
      },
    },
  },
  {
    ch: 6,
    parts: {
      q: {
        count: 10,
        imgs: [img("ch6-q-1", 1498, 322), img("ch6-q-2", 1498, 268)],
      },
      p: {
        count: 46,
        imgs: [
          img("ch6-p-1", 1511, 1579),
          img("ch6-p-2", 1511, 1929),
          img("ch6-p-3", 1508, 457),
        ],
      },
      a: { count: 8, imgs: [img("ch6-a-1", 1511, 1238)] },
    },
  },
  {
    ch: 7,
    parts: {
      q: {
        count: 25,
        imgs: [img("ch7-q-1", 1499, 762), img("ch7-q-2", 1511, 476)],
      },
      p: {
        count: 136,
        imgs: [
          img("ch7-p-1", 1411, 1408),
          img("ch7-p-2", 1511, 1890),
          img("ch7-p-3", 1544, 1810),
        ],
      },
      a: {
        count: 23,
        imgs: [img("ch7-a-1", 1544, 1858), img("ch7-a-2", 1508, 831)],
      },
    },
  },
  {
    ch: 8,
    parts: {
      q: { count: 13, imgs: [img("ch8-q-1", 1499, 749)] },
      p: {
        count: 136,
        imgs: [
          img("ch8-p-1", 1511, 1803),
          img("ch8-p-2", 1538, 1921),
          img("ch8-p-3", 1490, 1151),
        ],
      },
      a: {
        count: 43,
        imgs: [
          img("ch8-a-1", 1511, 672),
          img("ch8-a-2", 1509, 1892),
          img("ch8-a-3", 1511, 1989),
        ],
      },
    },
  },
  {
    ch: 16,
    parts: {
      q: { count: 10, imgs: [img("ch16-q-1", 1498, 546)] },
      p: {
        count: 44,
        imgs: [
          img("ch16-p-1", 1442, 580),
          img("ch16-p-2", 1536, 1897),
          img("ch16-p-3", 1494, 298),
        ],
      },
      a: { count: 10, imgs: [img("ch16-a-1", 1511, 1604)] },
    },
  },
];

export const eocByCh = Object.fromEntries(
  eoc.map((c) => [String(c.ch), c]),
) as Record<string, EocChapter>;

/** progress id of item n of a part: "eoc:7:p:42" */
export const eocId = (ch: number, part: EocPartKey, n: number) =>
  `eoc:${ch}:${part}:${n}`;
export const eocIdsOf = (c: EocChapter, part?: EocPartKey) =>
  (part ? [part] : (["q", "p", "a"] as const)).flatMap((k) =>
    Array.from({ length: c.parts[k].count }, (_, i) => eocId(c.ch, k, i + 1)),
  );
export const eocIds = eoc.flatMap((c) => eocIdsOf(c));
export const EOC_TOTAL = eocIds.length; // 1058

/**
 * Page inside /book/answers-N.pdf where "PRACTICE EXERCISES" answers start
 * (odd-numbered only). Chapter 8: the uploaded book stops partway through the
 * Practice answers and has no Additional-exercise answers.
 */
export const eocAnswersPage: Record<number, number> = {
  2: 3,
  3: 6,
  4: 9,
  5: 3,
  6: 3,
  7: 5,
  8: 3,
  16: 4,
};
