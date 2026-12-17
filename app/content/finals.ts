import type { PlotSpec } from "@/components/plot";
import type { L, Step } from "@/lib/tex";
import { exam2020 } from "./finals/y2020";
import { exam2022 } from "./finals/y2022";
import { exam2023 } from "./finals/y2023";
import { exam2024 } from "./finals/y2024";
import { exam2025 } from "./finals/y2025";

export type Fig = { src: string; alt: string; w: number; h: number };

export type Part = {
  /** "(i)", "(a)"… omitted for single-part questions */
  label?: string;
  /** the task, in the exam's original English wording (rich text) */
  q: string;
  /** short final answer: rich text shared by both languages, or bilingual */
  ans?: string | L;
  /** worked solution: shared math strings and bilingual prose */
  sol: Step[];
  /** figures belonging to this part only (e.g. slope fields to match) */
  figs?: Fig[];
};

export type Question = {
  n: number;
  pts: number;
  /** theorem ids from content/theorems — links to the theory page */
  th: string[];
  intro?: string;
  fig?: Fig;
  plot?: PlotSpec;
  parts: Part[];
};

export type Exam = {
  year: number;
  date: L;
  total: number;
  questions: Question[];
};

export const exams: Exam[] = [exam2025, exam2024, exam2023, exam2022, exam2020];
export const examByYear = Object.fromEntries(
  exams.map((e) => [String(e.year), e]),
) as Record<string, Exam>;

/** stable id for progress tracking: "2024-8(iii)" */
export const partId = (year: number, n: number, label?: string) =>
  `${year}-${n}${label ?? ""}`;

export const allPartIds = exams.flatMap((e) =>
  e.questions.flatMap((q) => q.parts.map((p) => partId(e.year, q.n, p.label))),
);
export const FINALS_TOTAL = allPartIds.length;
