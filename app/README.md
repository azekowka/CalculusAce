# ∫ Calculus Ace

Prep app for the Calculus 1 final (Thomas’ Calculus 14e, SI). Black and white, LaTeX-looking math, English / Russian, light / dark, no login: progress lives in `localStorage`.

| Route | What's there |
| --- | --- |
| `/` | Dashboard: homework 0/566, theory 0/48, trainer 0/48, review pile, countdown, 6-day plan, rank, joke of the day |
| `/theory`, `/theory/[id]` | 48 theorems: Hypotheses → Conclusion → Proof → Worked Example → Pitfall, a one-line takeaway, a picture, and a link to the exact textbook page |
| `/trainer` | One multiple-choice question per theorem; misses go to the review pile |
| `/finals`, `/finals/[year]` | All five past finals (2020, 2022–2025), every part with a reveal-solution control and a 3-hour mock-exam timer |
| `/homework` | All 566 syllabus problems as tick boxes, with links to the section and its answers |
| `/chapter-review`, `/chapter-review/[ch]` | End-of-chapter review for Ch. 2–8 and 16: per chapter 3 Questions to Guide Your Review, 5 Practice and 2 Additional/Advanced exercises, each with a detailed reveal-solution |
| `/review` | Everything you flagged or got wrong |
| `/cheatsheet` | The whole course on one landscape A4 page (Print → Save as PDF) |
| `/textbook`, `/textbook/[section]` | The syllabus sections of the book, one PDF per section |

## Develop

```bash
pnpm install
pnpm dev
```

```bash
pnpm build && pnpm lint
```

## Where things live

- `content/th*.ts`: theorem cards (bilingual, LaTeX in `$…$`); `content/theorems.ts` collects them.
- `content/finals/y*.ts`: past finals with solutions; `content/finals.ts` collects them.
- `content/eoc/ch*.ts`: curated end-of-chapter items with solutions; `content/eoc.ts` collects them.
- `content/book.ts`: textbook sections, page mapping and the homework list; `content/cheatsheet.ts`: the one-pager.
- `lib/tex.tsx`: KaTeX rendering at build time; `components/plot.tsx`: static SVG plots for the visuals.
- `lib/store.ts`: progress and settings in `localStorage`; `components/client.tsx`: all interactive pieces.

Every page is prerendered at build time. Math is rendered to HTML by KaTeX on the server, so no math JavaScript ships to the browser.
