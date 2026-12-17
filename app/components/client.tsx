"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  type ReactNode,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  actions,
  count,
  type Kind,
  type Lang,
  type State,
  setSetting,
  streak,
  type Theme,
  useProgress,
  useSetting,
} from "@/lib/store";

/* ------------------------------------------------------------------ */
/* tiny helpers                                                        */
/* ------------------------------------------------------------------ */

function T({ en, ru }: { en: ReactNode; ru: ReactNode }) {
  return (
    <>
      <span className="en">{en}</span>
      <span className="ru">{ru}</span>
    </>
  );
}

/** Reveals progress-dependent numbers only after localStorage was read (no 0 → N flash). */
export function Ready() {
  useEffect(() => {
    document.documentElement.dataset.ready = "1";
  }, []);
  return null;
}

/* ------------------------------------------------------------------ */
/* navigation + settings                                               */
/* ------------------------------------------------------------------ */

export const NAV: { href: string; en: string; ru: string }[] = [
  { href: "/", en: "Home", ru: "Главная" },
  { href: "/theory", en: "Theory", ru: "Теория" },
  { href: "/trainer", en: "Trainer", ru: "Тренажёр" },
  { href: "/finals", en: "Finals", ru: "Финалы" },
  { href: "/homework", en: "Homework", ru: "Домашка" },
  { href: "/chapter-review", en: "Chapter review", ru: "Обзор глав" },
  { href: "/review", en: "Review", ru: "Повторение" },
  { href: "/cheatsheet", en: "Cheatsheet", ru: "Шпаргалка" },
  { href: "/textbook", en: "Textbook", ru: "Учебник" },
];

export function NavLinks() {
  const path = usePathname();
  return (
    <NavList active={(h) => (h === "/" ? path === "/" : path.startsWith(h))} />
  );
}

export function NavList({ active }: { active?: (href: string) => boolean }) {
  return (
    <nav className="no-scrollbar -mx-1 flex gap-0.5 overflow-x-auto">
      {NAV.map((n) => {
        const on = active?.(n.href) ?? false;
        return (
          <Link
            key={n.href}
            href={n.href}
            aria-current={on ? "page" : undefined}
            className={`press relative shrink-0 rounded-md px-2.5 py-1.5 text-[13px] transition-colors duration-150 ${
              on ? "text-fg" : "text-muted hover:text-fg"
            }`}
          >
            <T en={n.en} ru={n.ru} />
            <span
              aria-hidden
              className="absolute inset-x-2.5 -bottom-px h-px origin-left bg-fg transition-transform duration-200"
              style={{
                transform: `scaleX(${on ? 1 : 0})`,
                transitionTimingFunction: "var(--ease-out)",
              }}
            />
          </Link>
        );
      })}
    </nav>
  );
}

export function Settings() {
  const theme = useSetting<Theme>("theme", "system");
  const lang = useSetting<Lang>("lang", "en");
  const themes: { v: Theme; label: string; title: string }[] = [
    { v: "system", label: "A", title: "System (auto)" },
    { v: "light", label: "○", title: "Light" },
    { v: "dark", label: "●", title: "Dark" },
  ];
  return (
    <div className="flex items-center gap-2">
      <fieldset
        className="flex rounded-lg border border-line p-0.5"
        aria-label="Theme"
      >
        {themes.map((t) => (
          <button
            key={t.v}
            type="button"
            title={t.title}
            aria-label={t.title}
            aria-pressed={theme === t.v}
            onClick={() => setSetting("theme", t.v)}
            className={`press grid h-7 w-7 place-items-center rounded-md text-[13px] transition-colors duration-150 ${
              theme === t.v ? "bg-fg text-bg" : "text-muted hover:text-fg"
            }`}
          >
            {t.label}
          </button>
        ))}
      </fieldset>
      <button
        type="button"
        onClick={() => setSetting("lang", lang === "en" ? "ru" : "en")}
        className="press h-8 rounded-lg border border-line px-2.5 text-[12px] font-medium tracking-wide tabular-nums hover:border-line-strong"
        aria-label="Language / Язык"
      >
        <span className={lang === "en" ? "text-fg" : "text-faint"}>EN</span>
        <span className="px-1 text-faint">/</span>
        <span className={lang === "ru" ? "text-fg" : "text-faint"}>RU</span>
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* countdown                                                           */
/* ------------------------------------------------------------------ */

/** 23.12.2026, 09:00 in Shenzhen (UTC+8) */
export const EXAM_AT = Date.UTC(2026, 11, 23, 1, 0, 0);

const clockListeners = new Set<() => void>();
let clockTimer: ReturnType<typeof setInterval> | null = null;
let now = 0;
function subscribeClock(cb: () => void) {
  clockListeners.add(cb);
  if (!clockTimer) {
    now = Date.now();
    clockTimer = setInterval(() => {
      now = Date.now();
      for (const l of clockListeners) l();
    }, 30_000);
  }
  return () => {
    clockListeners.delete(cb);
    if (clockListeners.size === 0 && clockTimer) {
      clearInterval(clockTimer);
      clockTimer = null;
    }
  };
}
function useNow() {
  return useSyncExternalStore(
    subscribeClock,
    () => now || Date.now(),
    () => 0,
  );
}

export function Countdown() {
  const t = useNow();
  if (!t) return <span className="text-muted">…</span>;
  const ms = EXAM_AT - t;
  if (ms <= 0)
    return (
      <span>
        <T
          en="It’s exam day. You’ve got this."
          ru="Сегодня экзамен. Вы справитесь."
        />
      </span>
    );
  const d = Math.floor(ms / 86_400_000);
  const h = Math.floor((ms % 86_400_000) / 3_600_000);
  const m = Math.floor((ms % 3_600_000) / 60_000);
  return (
    <span className="num">
      {d}
      <T en="d " ru="д " />
      {h}
      <T en="h " ru="ч " />
      {m}
      <T en="m" ru="м" />
    </span>
  );
}

/** 3-hour mock-exam stopwatch (starts on click, so no clock reads during render on the server). */
export function ExamTimer() {
  const LIMIT = 3 * 3600;
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    if (startedAt === null) return;
    const id = setInterval(
      () => setElapsed(Math.floor((Date.now() - startedAt) / 1000)),
      1000,
    );
    return () => clearInterval(id);
  }, [startedAt]);
  const left = Math.max(LIMIT - elapsed, 0);
  const p = (n: number) => n.toString().padStart(2, "0");
  return (
    <div className="flex items-center gap-3">
      <span
        className={`num font-serif text-[22px] ${startedAt !== null && left < 600 ? "underline decoration-2" : ""}`}
      >
        {Math.floor(left / 3600)}:{p(Math.floor((left % 3600) / 60))}:
        {p(left % 60)}
      </span>
      {startedAt === null ? (
        <button
          type="button"
          className="btn btn-sm btn-solid"
          onClick={() => setStartedAt(Date.now())}
        >
          <T en="Start 3h mock exam" ru="Старт: экзамен 3 ч" />
        </button>
      ) : (
        <button
          type="button"
          className="btn btn-sm"
          onClick={() => {
            setStartedAt(null);
            setElapsed(0);
          }}
        >
          <T en="Stop" ru="Стоп" />
        </button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* dashboard                                                           */
/* ------------------------------------------------------------------ */

const RANKS: { at: number; en: string; ru: string }[] = [
  {
    at: 0,
    en: "Limit-curious freshman",
    ru: "Первокурсник, стремящийся к пределу",
  },
  { at: 0.08, en: "ε-δ apprentice", ru: "Подмастерье ε-δ" },
  { at: 0.2, en: "Chain-rule wrangler", ru: "Укротитель цепного правила" },
  { at: 0.35, en: "Integration ninja", ru: "Ниндзя интегрирования" },
  {
    at: 0.5,
    en: "L’Hôpital’s favourite student",
    ru: "Любимый ученик Лопиталя",
  },
  {
    at: 0.7,
    en: "Fundamental Theorem whisperer",
    ru: "Заклинатель основной теоремы",
  },
  { at: 0.88, en: "Calculus Ace", ru: "Calculus Ace" },
];

const JOKES: { en: string; ru: string }[] = [
  {
    en: "Why did the student bring a ladder? To reach the upper limit.",
    ru: "Зачем студент принёс лестницу? Достать до верхнего предела.",
  },
  {
    en: "eˣ walks into a bar. Bartender: “we don’t serve your kind.” eˣ: “that’s fine, I can’t differentiate anyway.”",
    ru: "eˣ заходит в бар. Бармен: «таких не обслуживаем». eˣ: «ничего, я всё равно от себя не отличаюсь».",
  },
  { en: "Don’t drink and derive.", ru: "Не пей и не дифференцируй." },
  {
    en: "My love for you is like 1/x — undefined at zero, positive forever after.",
    ru: "Моя любовь как 1/x: в нуле не определена, потом всегда положительна.",
  },
  {
    en: "Integration by parts: because one integral of suffering wasn’t enough.",
    ru: "Интегрирование по частям: одного интеграла страданий было мало.",
  },
  {
    en: "The derivative of your procrastination is still negative. Nice.",
    ru: "Производная вашей прокрастинации всё ещё отрицательна. Отлично.",
  },
  {
    en: "Remember: +C. A constant that has ruined more grades than any theorem.",
    ru: "Помните: +C. Константа, испортившая больше оценок, чем любая теорема.",
  },
  {
    en: "Asymptotes: getting closer and closer, never quite there. Relatable.",
    ru: "Асимптоты: всё ближе и ближе, но никогда не дотягивают. Знакомо.",
  },
];

export function rankFor(frac: number) {
  let r = RANKS[0];
  for (const x of RANKS) if (frac >= x.at) r = x;
  return r;
}

type DashProps = {
  hwIds: string[];
  theoryIds: string[];
  finalsIds: string[];
  eocIds: string[];
  plan: { id: string; date: string; en: string; ru: string; href: string }[];
};

function Tile({
  label,
  value,
  total,
  href,
}: {
  label: ReactNode;
  value: number;
  total?: number;
  href: string;
}) {
  const frac = total ? value / total : 0;
  return (
    <Link
      href={href}
      className="card press hover-lift group flex flex-col justify-between gap-4 p-4"
    >
      <div className="text-[12px] text-muted">{label}</div>
      <div>
        <div className="await-hydration num font-serif text-[28px] leading-none tracking-tight">
          {value}
          {total !== undefined && (
            <span className="text-faint"> / {total}</span>
          )}
        </div>
        {total !== undefined && (
          <div className="bar mt-3">
            <span style={{ transform: `scaleX(${frac})` }} />
          </div>
        )}
      </div>
    </Link>
  );
}

function MiniBar({
  href,
  label,
  value,
  total,
}: {
  href: string;
  label: ReactNode;
  value: number;
  total: number;
}) {
  return (
    <Link href={href} className="card press hover-lift px-4 py-3">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[12px] text-muted">{label}</span>
        <span className="await-hydration num font-serif text-[18px]">
          {value}
          <span className="text-faint"> / {total}</span>
        </span>
      </div>
      <div className="bar mt-2">
        <span style={{ transform: `scaleX(${value / total})` }} />
      </div>
    </Link>
  );
}

export function Dashboard({
  hwIds,
  theoryIds,
  finalsIds,
  eocIds,
  plan,
}: DashProps) {
  const s = useProgress();
  const hw = count(s, "hw", hwIds);
  const read = count(s, "read", theoryIds);
  const drill = count(s, "drill", theoryIds);
  const solved = count(s, "solved", finalsIds);
  const eoc = count(s, "eoc", eocIds);
  const review = count(s, "review");
  const total =
    hwIds.length + theoryIds.length * 2 + finalsIds.length + eocIds.length;
  const frac = (hw + read + drill + solved + eoc) / total;
  const rank = rankFor(frac);
  const st = streak(s);
  const [joke, setJoke] = useState(0);
  useEffect(() => {
    setJoke(new Date().getDate() % JOKES.length);
  }, []);
  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Tile
          href="/homework"
          label={<T en="Homework solved" ru="Домашка решена" />}
          value={hw}
          total={hwIds.length}
        />
        <Tile
          href="/theory"
          label={<T en="Theory read" ru="Теория прочитана" />}
          value={read}
          total={theoryIds.length}
        />
        <Tile
          href="/trainer"
          label={<T en="Trainer" ru="Тренажёр" />}
          value={drill}
          total={theoryIds.length}
        />
        <Tile
          href="/review"
          label={<T en="To review" ru="На повторение" />}
          value={review}
        />
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <div className="card p-4">
          <div className="text-[12px] text-muted">
            <T en="Your rank" ru="Ваше звание" />
          </div>
          <div className="await-hydration mt-1 font-serif text-[19px] italic leading-snug">
            <T en={rank.en} ru={rank.ru} />
          </div>
          <div className="await-hydration num mt-2 text-[12px] text-muted">
            {Math.round(frac * 100)}% <T en="of everything" ru="от всего" /> ·{" "}
            {st} <T en="day streak" ru="дн. подряд" />
          </div>
        </div>
        <div className="grid gap-3">
          <MiniBar
            href="/finals"
            label={<T en="Past finals solved" ru="Решено задач финалов" />}
            value={solved}
            total={finalsIds.length}
          />
          <MiniBar
            href="/chapter-review"
            label={<T en="End-of-chapter done" ru="Обзор глав решено" />}
            value={eoc}
            total={eocIds.length}
          />
        </div>
        <div className="card flex flex-col justify-between gap-2 p-4">
          <div className="text-[12px] text-muted">
            <T en="Joke of the day" ru="Шутка дня" />
          </div>
          <p className="font-serif text-[15px] leading-snug">
            <T en={JOKES[joke].en} ru={JOKES[joke].ru} />
          </p>
        </div>
      </div>

      <section>
        <h2 className="kicker mb-3">
          <T en="6-day battle plan" ru="План на 6 дней" />
        </h2>
        <ol className="divide-y divide-line rounded-xl border border-line">
          {plan.map((p) => {
            const done = Boolean(s.plan[p.id]);
            return (
              <li key={p.id} className="flex items-center gap-3 px-4 py-3">
                <input
                  type="checkbox"
                  className="check"
                  checked={done}
                  onChange={() => actions.toggle("plan", p.id)}
                  aria-label={p.en}
                />
                <span className="num w-14 shrink-0 text-[12px] text-muted">
                  {p.date}
                </span>
                <Link
                  href={p.href}
                  className={`link-u text-[14px] ${done ? "text-muted line-through" : ""}`}
                >
                  <T en={p.en} ru={p.ru} />
                </Link>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* toggles                                                             */
/* ------------------------------------------------------------------ */

export function ReadToggle({ id }: { id: string }) {
  const s = useProgress();
  const on = Boolean(s.read[id]);
  const [stamp, setStamp] = useState(false);
  return (
    <div className="relative inline-flex items-center gap-3">
      <button
        type="button"
        aria-pressed={on}
        className="btn"
        onClick={() => {
          actions.toggle("read", id);
          setStamp(!on);
        }}
      >
        {on ? (
          <T en="Read ✓" ru="Прочитано ✓" />
        ) : (
          <T en="Mark as read" ru="Отметить прочитанным" />
        )}
      </button>
      {on && (
        <span
          key={stamp ? "s" : "n"}
          className={`${stamp ? "qed-stamp" : ""} inline-block -rotate-[8deg] rounded border-2 border-fg px-1.5 py-0.5 font-serif text-[12px] font-bold tracking-widest`}
        >
          Q.E.D. ∎
        </span>
      )}
    </div>
  );
}

export function FlagToggle({
  kind,
  id,
  en,
  ru,
  onEn,
  onRu,
}: {
  kind: Kind;
  id: string;
  en: string;
  ru: string;
  onEn: string;
  onRu: string;
}) {
  const s = useProgress();
  const on = Boolean(s[kind][id]);
  return (
    <button
      type="button"
      aria-pressed={on}
      className="btn btn-sm"
      onClick={() => actions.toggle(kind, id)}
    >
      {on ? <T en={onEn} ru={onRu} /> : <T en={en} ru={ru} />}
    </button>
  );
}

/** a small status mark for lists: ● done, ◐ half, ○ nothing */
export function StatusMark({ id }: { id: string }) {
  const s = useProgress();
  const r = Boolean(s.read[id]);
  const d = Boolean(s.drill[id]);
  const label = r && d ? "●" : r || d ? "◐" : "○";
  return (
    <span
      className="await-hydration text-[13px]"
      title={`read: ${r ? "yes" : "no"} · trainer: ${d ? "yes" : "no"}`}
    >
      {label}
    </span>
  );
}

export function CountOf({ kind, ids }: { kind: Kind; ids: string[] }) {
  const s = useProgress();
  return <span className="await-hydration num">{count(s, kind, ids)}</span>;
}

/* ------------------------------------------------------------------ */
/* reveal (finals)                                                     */
/* ------------------------------------------------------------------ */

export function Reveal({
  id,
  kind = "solved",
  children,
}: {
  id: string;
  /** which progress bucket "I solved it" writes to */
  kind?: "solved" | "eoc";
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const s = useProgress();
  const solved = Boolean(s[kind][id]);
  const review = Boolean(s.review[id]);
  return (
    <div className="mt-3">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="btn btn-sm"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? (
            <T en="Hide solution" ru="Скрыть решение" />
          ) : (
            <T en="Reveal solution" ru="Показать решение" />
          )}
        </button>
        <button
          type="button"
          className="btn btn-sm"
          aria-pressed={solved}
          onClick={() => actions.toggle(kind, id)}
        >
          {solved ? (
            <T en="Solved ✓" ru="Решено ✓" />
          ) : (
            <T en="I solved it" ru="Я решил(а)" />
          )}
        </button>
        <button
          type="button"
          className="btn btn-sm btn-ghost"
          aria-pressed={review}
          onClick={() => actions.toggle("review", id)}
        >
          {review ? (
            <T en="In review ↺" ru="В повторении ↺" />
          ) : (
            <T en="Review later" ru="Повторить позже" />
          )}
        </button>
      </div>
      {open && (
        <div className="reveal paper mt-3 border-l-2 border-fg pl-4">
          {children}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* tabs (theorem page)                                                 */
/* ------------------------------------------------------------------ */

export function Tabs({
  tabs,
}: {
  tabs: { key: string; en: string; ru: string; body: ReactNode }[];
}) {
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (n: number) => {
    const k = (n + tabs.length) % tabs.length;
    setI(k);
    refs.current[k]?.focus();
  };
  return (
    <div>
      <div
        role="tablist"
        aria-label="Sections"
        className="no-scrollbar flex gap-1 overflow-x-auto border-b border-line"
      >
        {tabs.map((t, k) => (
          <button
            key={t.key}
            ref={(el) => {
              refs.current[k] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${t.key}`}
            aria-selected={i === k}
            aria-controls={`panel-${t.key}`}
            tabIndex={i === k ? 0 : -1}
            onClick={() => setI(k)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(k + 1);
              if (e.key === "ArrowLeft") go(k - 1);
            }}
            className={`press relative shrink-0 px-3 py-2 text-[13px] transition-colors duration-150 ${i === k ? "text-fg" : "text-muted hover:text-fg"}`}
          >
            <span className="num mr-1 text-faint">{k + 1}</span>
            <T en={t.en} ru={t.ru} />
            <span
              aria-hidden
              className="absolute inset-x-2 -bottom-px h-[2px] bg-fg transition-transform duration-200"
              style={{
                transform: `scaleX(${i === k ? 1 : 0})`,
                transitionTimingFunction: "var(--ease-out)",
              }}
            />
          </button>
        ))}
      </div>
      {tabs.map((t, k) => (
        <div
          key={t.key}
          role="tabpanel"
          id={`panel-${t.key}`}
          aria-labelledby={`tab-${t.key}`}
          hidden={i !== k}
          className={`paper pt-5 ${i === k ? "reveal" : ""}`}
        >
          {t.body}
        </div>
      ))}
      <div className="mt-6 flex justify-between text-[13px]">
        <button
          type="button"
          className="btn btn-sm btn-ghost"
          disabled={i === 0}
          onClick={() => setI(i - 1)}
        >
          ←{" "}
          <T
            en={tabs[Math.max(i - 1, 0)].en}
            ru={tabs[Math.max(i - 1, 0)].ru}
          />
        </button>
        <button
          type="button"
          className="btn btn-sm btn-ghost"
          disabled={i === tabs.length - 1}
          onClick={() => setI(i + 1)}
        >
          <T
            en={tabs[Math.min(i + 1, tabs.length - 1)].en}
            ru={tabs[Math.min(i + 1, tabs.length - 1)].ru}
          />{" "}
          →
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* trainer                                                             */
/* ------------------------------------------------------------------ */

export type Card = {
  id: string;
  n: number;
  sec: string;
  name: ReactNode;
  q: ReactNode;
  opts: ReactNode[];
  a: number;
  why: ReactNode;
};

function shuffled<T>(xs: T[]) {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const CHEERS = [
  { en: "Correct. Euler would nod.", ru: "Верно. Эйлер бы кивнул." },
  { en: "Correct — smooth as C∞.", ru: "Верно — гладко, как C∞." },
  { en: "Yes! Converges to genius.", ru: "Да! Сходится к гениальности." },
  { en: "Correct. Q.E.D.", ru: "Верно. Q.E.D." },
];
const OOPS = [
  {
    en: "Not quite — added to your review pile.",
    ru: "Не совсем — добавлено в повторение.",
  },
  {
    en: "Diverges. Read the reason below, then try the next one.",
    ru: "Расходится. Прочитайте объяснение и идите дальше.",
  },
];

type Mode = "all" | "new" | "review";

export function Trainer({ cards }: { cards: Card[] }) {
  const s = useProgress();
  const [mode, setMode] = useState<Mode>("all");
  const [order, setOrder] = useState<{ id: string; perm: number[] }[] | null>(
    null,
  );
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [combo, setCombo] = useState(0);
  const [best, setBest] = useState(0);
  const [msg, setMsg] = useState(0);
  const byId = Object.fromEntries(cards.map((c) => [c.id, c]));

  const build = (m: Mode, st: State) => {
    const pool = cards.filter((c) =>
      m === "new" ? !st.drill[c.id] : m === "review" ? st.review[c.id] : true,
    );
    setOrder(
      shuffled(pool).map((c) => ({
        id: c.id,
        perm: shuffled(c.opts.map((_, k) => k)),
      })),
    );
    setPos(0);
    setPicked(null);
  };

  // first deck is built on the client only (Math.random must not run during prerender)
  useEffect(() => {
    if (order === null) build("all", s);
  });

  if (order === null) return <div className="card h-72 animate-pulse" />;

  const cur = order[pos];
  const card = cur ? byId[cur.id] : undefined;

  const choose = (k: number) => {
    if (picked !== null || !card) return;
    setPicked(k);
    if (k === card.a) {
      actions.set("drill", card.id, true);
      const c = combo + 1;
      setCombo(c);
      setBest(Math.max(best, c));
      setMsg(Math.floor(Math.random() * CHEERS.length));
    } else {
      actions.set("review", card.id, true);
      setCombo(0);
      setMsg(Math.floor(Math.random() * OOPS.length));
    }
  };

  const modes: { v: Mode; en: string; ru: string }[] = [
    { v: "all", en: "All 48", ru: "Все 48" },
    { v: "new", en: "Not yet correct", ru: "Ещё не решённые" },
    { v: "review", en: "Review pile", ru: "Из повторения" },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1">
          {modes.map((m) => (
            <button
              key={m.v}
              type="button"
              aria-pressed={mode === m.v}
              className="btn btn-sm"
              onClick={() => {
                setMode(m.v);
                build(m.v, s);
              }}
            >
              <T en={m.en} ru={m.ru} />
            </button>
          ))}
        </div>
        <div className="num text-[13px] text-muted">
          <T en="combo" ru="серия" />{" "}
          <span className={`text-fg ${combo > 0 ? "pop" : ""}`} key={combo}>
            ×{combo}
          </span>{" "}
          · <T en="best" ru="рекорд" /> ×{best} ·{" "}
          {Math.min(pos + 1, order.length)}/{order.length}
        </div>
      </div>

      {!card ? (
        <div className="card p-8 text-center">
          <p className="font-serif text-[20px]">
            {order.length === 0 ? (
              <T
                en="Nothing here — this pile is empty. ∅"
                ru="Пусто — эта стопка пуста. ∅"
              />
            ) : (
              <T
                en="Deck complete. Take a breath, then go again."
                ru="Колода пройдена. Выдохните — и ещё раз."
              />
            )}
          </p>
          <button
            type="button"
            className="btn mt-5"
            onClick={() => build(mode, s)}
          >
            <T en="Shuffle again" ru="Перемешать снова" />
          </button>
        </div>
      ) : (
        <div key={`${cur.id}-${pos}`} className="card reveal p-5 md:p-7">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <div className="kicker">
              §{card.sec} · {card.name}
            </div>
            <Link
              href={`/theory/${card.id}`}
              className="link-u shrink-0 text-[12px] text-muted"
            >
              <T en="theory →" ru="теория →" />
            </Link>
          </div>
          <div className="paper mb-5 text-[1.12rem]">{card.q}</div>
          <div className="grid gap-2 sm:grid-cols-2">
            {cur.perm.map((k) => {
              const isAns = k === card.a;
              const state =
                picked === null
                  ? "idle"
                  : isAns
                    ? "right"
                    : picked === k
                      ? "wrong"
                      : "dim";
              return (
                <button
                  key={k}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => choose(k)}
                  className={`press rounded-xl border px-4 py-3 text-left font-serif text-[1.02rem] transition-[border-color,background-color,opacity] duration-150 ${
                    state === "right"
                      ? "border-fg bg-fg text-bg"
                      : state === "wrong"
                        ? "shake border-fg border-dashed"
                        : state === "dim"
                          ? "border-line opacity-40"
                          : "border-line hover:border-line-strong"
                  }`}
                >
                  {card.opts[k]}
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <div className="reveal mt-5 border-t border-line pt-4">
              <p className="mb-2 text-[14px] font-medium">
                {picked === card.a ? (
                  <T
                    en={CHEERS[msg % CHEERS.length].en}
                    ru={CHEERS[msg % CHEERS.length].ru}
                  />
                ) : (
                  <T
                    en={OOPS[msg % OOPS.length].en}
                    ru={OOPS[msg % OOPS.length].ru}
                  />
                )}
              </p>
              <div className="paper text-muted">{card.why}</div>
              <button
                type="button"
                className="btn btn-solid mt-4"
                onClick={() => {
                  setPos(pos + 1);
                  setPicked(null);
                }}
              >
                <T en="Next →" ru="Дальше →" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* homework                                                            */
/* ------------------------------------------------------------------ */

export function HwSection({
  ids,
  labels,
}: {
  ids: string[];
  labels: string[];
}) {
  const s = useProgress();
  const done = count(s, "hw", ids);
  const all = done === ids.length;
  return (
    <div>
      <div className="flex flex-wrap gap-1.5">
        {ids.map((id, k) => {
          const on = Boolean(s.hw[id]);
          return (
            <label
              key={id}
              className={`press inline-flex cursor-pointer select-none items-center rounded-md border px-2 py-1 font-serif text-[14px] tabular-nums transition-colors duration-150 ${
                on
                  ? "border-fg bg-fg text-bg"
                  : "border-line hover:border-line-strong"
              }`}
            >
              <input
                type="checkbox"
                className="sr-only"
                checked={on}
                onChange={() => actions.toggle("hw", id)}
              />
              {labels[k]}
            </label>
          );
        })}
      </div>
      <div className="mt-2 flex items-center gap-3 text-[12px] text-muted">
        <span className="await-hydration num">
          {done}/{ids.length}
        </span>
        <button
          type="button"
          className="link-u"
          onClick={() => actions.setMany("hw", ids, !all)}
        >
          {all ? (
            <T en="clear" ru="сбросить" />
          ) : (
            <T en="mark all" ru="отметить все" />
          )}
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* review                                                              */
/* ------------------------------------------------------------------ */

export type ReviewEntry = {
  id: string;
  href: string;
  kind: "theory" | "final" | "eoc";
  title: ReactNode;
  sub: ReactNode;
};

export function ReviewList({ entries }: { entries: ReviewEntry[] }) {
  const s = useProgress();
  const items = entries
    .filter((e) => s.review[e.id])
    .sort((a, b) => (s.review[b.id] ?? 0) - (s.review[a.id] ?? 0));
  if (items.length === 0)
    return (
      <div className="await-hydration card p-8 text-center">
        <p className="font-serif text-[20px]">
          <T en="Review pile is empty." ru="Стопка повторения пуста." />
        </p>
        <p className="mt-2 text-[14px] text-muted">
          <T
            en="Wrong answers in the trainer and “Review later” on finals and chapter reviews land here."
            ru="Сюда попадают ошибки в тренажёре и «Повторить позже» в финалах и обзорах глав."
          />
        </p>
      </div>
    );
  return (
    <ul className="await-hydration divide-y divide-line rounded-xl border border-line">
      {items.map((e) => (
        <li
          key={e.id}
          className="flex items-center justify-between gap-4 px-4 py-3"
        >
          <Link href={e.href} className="min-w-0">
            <div className="text-[11px] uppercase tracking-wider text-muted">
              {e.sub}
            </div>
            <div className="link-u truncate font-serif text-[16px]">
              {e.title}
            </div>
          </Link>
          <button
            type="button"
            className="btn btn-sm shrink-0"
            onClick={() => actions.set("review", e.id, false)}
          >
            <T en="Got it ✓" ru="Понял(а) ✓" />
          </button>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* progress import / export                                            */
/* ------------------------------------------------------------------ */

export function ProgressIO() {
  const file = useRef<HTMLInputElement>(null);
  const [note, setNote] = useState<ReactNode>(null);
  return (
    <div className="flex flex-wrap items-center gap-2 text-[13px]">
      <button
        type="button"
        className="btn btn-sm btn-ghost"
        onClick={() => {
          const blob = new Blob([actions.exportJson()], {
            type: "application/json",
          });
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = "calculus-ace-progress.json";
          a.click();
          URL.revokeObjectURL(a.href);
        }}
      >
        <T en="Export progress" ru="Экспорт прогресса" />
      </button>
      <button
        type="button"
        className="btn btn-sm btn-ghost"
        onClick={() => file.current?.click()}
      >
        <T en="Import" ru="Импорт" />
      </button>
      <input
        ref={file}
        type="file"
        accept="application/json"
        className="hidden"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          try {
            actions.importJson(await f.text());
            setNote(<T en="Imported ✓" ru="Импортировано ✓" />);
          } catch {
            setNote(
              <T
                en="That file isn’t a progress export."
                ru="Это не файл прогресса."
              />,
            );
          }
          e.target.value = "";
        }}
      />
      <button
        type="button"
        className="btn btn-sm btn-ghost"
        onClick={() => {
          if (window.confirm("Reset all progress? / Сбросить весь прогресс?"))
            actions.reset();
        }}
      >
        <T en="Reset" ru="Сброс" />
      </button>
      {note && <span className="pop text-muted">{note}</span>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* textbook viewer + print                                             */
/* ------------------------------------------------------------------ */

function subscribeHash(cb: () => void) {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
}

/** Embeds a per-section PDF; the start page comes from the URL hash (#p=4). */
export function PdfFrame({ src, title }: { src: string; title: string }) {
  const hash = useSyncExternalStore(
    subscribeHash,
    () => window.location.hash,
    () => "",
  );
  const page = Number(/p=(\d+)/.exec(hash)?.[1] ?? 1);
  return (
    <iframe
      key={page}
      title={title}
      src={`${src}#page=${page}&view=FitH`}
      className="h-[78vh] w-full rounded-xl border border-line bg-white"
    />
  );
}

export function PrintButton() {
  return (
    <button
      type="button"
      className="btn btn-solid"
      onClick={() => window.print()}
    >
      <T en="Export as PDF" ru="Сохранить в PDF" />
    </button>
  );
}
