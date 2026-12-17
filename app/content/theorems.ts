import type { PlotSpec } from "@/components/plot";
import type { L } from "@/lib/tex";
import { ch2 } from "./th2";
import { ch3 } from "./th3";
import { ch4 } from "./th4";
import { ch5 } from "./th5";
import { ch6 } from "./th6";
import { ch7 } from "./th7";
import { ch8 } from "./th8";
import { ch16 } from "./th16";

export type Drill = {
  q: L;
  /** options: shared rich strings (math) or bilingual */
  opts: (string | L)[];
  /** index of the correct option (options are shuffled in the UI) */
  a: number;
  why: L;
};

export type TheoremInput = {
  id: string;
  sec: string;
  /** absolute page of docs/thomas.pdf where it is stated */
  page: number;
  kind?: "theorem" | "rule" | "method" | "definition";
  name: L;
  hyp: L;
  concl: L;
  proof: L;
  ex: L;
  pit: L;
  tldr: L;
  vis: PlotSpec;
  visCap: L;
  drill: Drill;
};

export type Theorem = TheoremInput & { n: number };

export const theorems: Theorem[] = [
  ...ch2,
  ...ch3,
  ...ch4,
  ...ch5,
  ...ch6,
  ...ch7,
  ...ch8,
  ...ch16,
].map((t, i) => ({
  ...t,
  n: i + 1,
}));

export const theoremById = Object.fromEntries(
  theorems.map((t) => [t.id, t]),
) as Record<string, Theorem>;
export const theoremIds = theorems.map((t) => t.id);
export const THEORY_TOTAL = theorems.length; // 48

export const KIND: Record<NonNullable<TheoremInput["kind"]>, L> = {
  theorem: { en: "Theorem", ru: "Теорема" },
  rule: { en: "Rule", ru: "Правило" },
  method: { en: "Method", ru: "Метод" },
  definition: { en: "Definition", ru: "Определение" },
};
