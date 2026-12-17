/**
 * Minimal server-side SVG plotter for the "visual concept" of every theorem.
 * Everything is computed at build time; output is static, monochrome SVG that
 * inherits `currentColor`, so it works in light and dark themes.
 */

type Pt = [number, number];
type Style = "solid" | "dash" | "faint" | "bold";

export type PlotItem =
  | {
      k: "fn";
      f: (x: number) => number;
      from?: number;
      to?: number;
      style?: Style;
    }
  | {
      k: "param";
      fx: (t: number) => number;
      fy: (t: number) => number;
      t: [number, number];
      style?: Style;
    }
  | {
      k: "area";
      f: (x: number) => number;
      g?: (x: number) => number;
      from: number;
      to: number;
      tone?: "light" | "dark";
    }
  | {
      k: "rects";
      f: (x: number) => number;
      from: number;
      to: number;
      n: number;
      rule: "left" | "right" | "mid";
    }
  | { k: "seg"; a: Pt; b: Pt; style?: Style; arrow?: boolean }
  | { k: "pt"; at: Pt; open?: boolean }
  | { k: "vline"; x: number; style?: Style }
  | { k: "hline"; y: number; style?: Style }
  | {
      k: "txt";
      at: Pt;
      s: string;
      anchor?: "start" | "middle" | "end";
      dx?: number;
      dy?: number;
      italic?: boolean;
      size?: number;
    }
  | {
      k: "field";
      slope: (x: number, y: number) => number;
      nx?: number;
      ny?: number;
    }
  | { k: "poly"; pts: Pt[]; style?: Style; fill?: boolean; closed?: boolean }
  | { k: "circle"; c: Pt; r: number; style?: Style }
  | { k: "ellipse"; c: Pt; rx: number; ry: number; style?: Style }
  | { k: "brace"; a: Pt; b: Pt };

export type PlotSpec = {
  x: [number, number];
  y: [number, number];
  w?: number;
  h?: number;
  axes?: boolean;
  ticks?: { x?: [number, string][]; y?: [number, string][] };
  items: PlotItem[];
  labels?: { x?: string; y?: string };
};

const strokeFor = (s: Style | undefined) => {
  switch (s) {
    case "dash":
      return {
        stroke: "currentColor",
        strokeDasharray: "4 3",
        strokeWidth: 1.2,
        opacity: 0.9,
      };
    case "faint":
      return { stroke: "currentColor", strokeWidth: 1, opacity: 0.35 };
    case "bold":
      return { stroke: "currentColor", strokeWidth: 2.2 };
    default:
      return { stroke: "currentColor", strokeWidth: 1.6 };
  }
};

export function Plot({
  spec,
  className,
  title,
}: {
  spec: PlotSpec;
  className?: string;
  title?: string;
}) {
  const W = spec.w ?? 320;
  const H = spec.h ?? 200;
  const pad = 14;
  const [x0, x1] = spec.x;
  const [y0, y1] = spec.y;
  const X = (x: number) => pad + ((x - x0) / (x1 - x0)) * (W - 2 * pad);
  const Y = (y: number) => H - pad - ((y - y0) / (y1 - y0)) * (H - 2 * pad);
  const yr = y1 - y0;
  const fmt = (n: number) => (Math.round(n * 10) / 10).toString();

  const curve = (f: (x: number) => number, a: number, b: number) => {
    const N = 260;
    let d = "";
    let pen = false;
    let prev: number | null = null;
    for (let i = 0; i <= N; i++) {
      const x = a + ((b - a) * i) / N;
      const y = f(x);
      const ok = Number.isFinite(y) && y > y0 - yr * 0.6 && y < y1 + yr * 0.6;
      const jump = prev !== null && Math.abs(y - prev) > yr * 0.9;
      if (!ok || jump) {
        pen = false;
        prev = ok ? y : null;
        if (!ok) continue;
      }
      d += `${pen ? "L" : "M"}${fmt(X(x))} ${fmt(Y(y))}`;
      pen = true;
      prev = y;
    }
    return d;
  };

  const els: React.ReactNode[] = [];
  const clipId = `clip-${Math.abs(hash(JSON.stringify([spec.x, spec.y, spec.items.length, W, H])))}`;

  spec.items.forEach((it, i) => {
    const key = `i${i}`;
    switch (it.k) {
      case "area": {
        const N = 120;
        const top: string[] = [];
        const bot: string[] = [];
        for (let j = 0; j <= N; j++) {
          const x = it.from + ((it.to - it.from) * j) / N;
          top.push(`${fmt(X(x))} ${fmt(Y(clamp(it.f(x), y0, y1)))}`);
          const gy = it.g ? it.g(x) : 0;
          bot.unshift(`${fmt(X(x))} ${fmt(Y(clamp(gy, y0, y1)))}`);
        }
        els.push(
          <path
            key={key}
            d={`M${top.join("L")}L${bot.join("L")}Z`}
            fill="currentColor"
            opacity={it.tone === "dark" ? 0.28 : 0.12}
            stroke="none"
          />,
        );
        break;
      }
      case "rects": {
        const dx = (it.to - it.from) / it.n;
        for (let j = 0; j < it.n; j++) {
          const a = it.from + j * dx;
          const sx =
            it.rule === "left" ? a : it.rule === "right" ? a + dx : a + dx / 2;
          const h = it.f(sx);
          const yTop = Y(Math.max(h, 0));
          const yBot = Y(Math.min(h, 0));
          els.push(
            <rect
              key={`${key}-${j}`}
              x={X(a)}
              y={yTop}
              width={X(a + dx) - X(a)}
              height={Math.max(yBot - yTop, 0.5)}
              fill="currentColor"
              fillOpacity={0.1}
              stroke="currentColor"
              strokeOpacity={0.55}
              strokeWidth={0.9}
            />,
          );
        }
        break;
      }
      case "fn":
        els.push(
          <path
            key={key}
            d={curve(it.f, it.from ?? x0, it.to ?? x1)}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...strokeFor(it.style)}
          />,
        );
        break;
      case "param": {
        const N = 260;
        let d = "";
        for (let j = 0; j <= N; j++) {
          const t = it.t[0] + ((it.t[1] - it.t[0]) * j) / N;
          d += `${j ? "L" : "M"}${fmt(X(it.fx(t)))} ${fmt(Y(it.fy(t)))}`;
        }
        els.push(
          <path
            key={key}
            d={d}
            fill="none"
            strokeLinecap="round"
            {...strokeFor(it.style)}
          />,
        );
        break;
      }
      case "seg": {
        const [ax, ay] = it.a;
        const [bx, by] = it.b;
        els.push(
          <line
            key={key}
            x1={X(ax)}
            y1={Y(ay)}
            x2={X(bx)}
            y2={Y(by)}
            strokeLinecap="round"
            markerEnd={it.arrow ? "url(#arrow)" : undefined}
            {...strokeFor(it.style)}
          />,
        );
        break;
      }
      case "poly":
        els.push(
          <path
            key={key}
            d={`M${it.pts.map(([a, b]) => `${fmt(X(a))} ${fmt(Y(b))}`).join("L")}${it.closed || it.fill ? "Z" : ""}`}
            fill={it.fill ? "currentColor" : "none"}
            fillOpacity={it.fill ? 0.12 : undefined}
            strokeLinejoin="round"
            {...strokeFor(it.style)}
          />,
        );
        break;
      case "circle":
        els.push(
          <circle
            key={key}
            cx={X(it.c[0])}
            cy={Y(it.c[1])}
            r={(it.r / (x1 - x0)) * (W - 2 * pad)}
            fill="none"
            {...strokeFor(it.style)}
          />,
        );
        break;
      case "ellipse":
        els.push(
          <ellipse
            key={key}
            cx={X(it.c[0])}
            cy={Y(it.c[1])}
            rx={(it.rx / (x1 - x0)) * (W - 2 * pad)}
            ry={(it.ry / (y1 - y0)) * (H - 2 * pad)}
            fill="none"
            {...strokeFor(it.style)}
          />,
        );
        break;
      case "vline":
        els.push(
          <line
            key={key}
            x1={X(it.x)}
            x2={X(it.x)}
            y1={pad}
            y2={H - pad}
            {...strokeFor(it.style ?? "dash")}
          />,
        );
        break;
      case "hline":
        els.push(
          <line
            key={key}
            y1={Y(it.y)}
            y2={Y(it.y)}
            x1={pad}
            x2={W - pad}
            {...strokeFor(it.style ?? "dash")}
          />,
        );
        break;
      case "pt":
        els.push(
          <circle
            key={key}
            cx={X(it.at[0])}
            cy={Y(it.at[1])}
            r={3.2}
            fill={it.open ? "var(--bg)" : "currentColor"}
            stroke="currentColor"
            strokeWidth={1.4}
          />,
        );
        break;
      case "txt":
        els.push(
          <text
            key={key}
            x={X(it.at[0]) + (it.dx ?? 0)}
            y={Y(it.at[1]) + (it.dy ?? 0)}
            textAnchor={it.anchor ?? "start"}
            fontStyle={it.italic === false ? "normal" : "italic"}
            fontSize={it.size ?? 12}
            fill="currentColor"
            stroke="var(--bg)"
            strokeWidth={3}
            paintOrder="stroke"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {it.s}
          </text>,
        );
        break;
      case "field": {
        const nx = it.nx ?? 17;
        const ny = it.ny ?? 11;
        const len = Math.min((W - 2 * pad) / nx, (H - 2 * pad) / ny) * 0.36;
        for (let a = 0; a < nx; a++) {
          for (let b = 0; b < ny; b++) {
            const x = x0 + ((a + 0.5) * (x1 - x0)) / nx;
            const y = y0 + ((b + 0.5) * (y1 - y0)) / ny;
            const s = it.slope(x, y);
            // slope in screen space
            const sx = (W - 2 * pad) / (x1 - x0);
            const sy = (H - 2 * pad) / (y1 - y0);
            const ang = Math.atan2(-s * sy, sx);
            const cx = X(x);
            const cy = Y(y);
            els.push(
              <line
                key={`${key}-${a}-${b}`}
                x1={cx - len * Math.cos(ang)}
                y1={cy - len * Math.sin(ang)}
                x2={cx + len * Math.cos(ang)}
                y2={cy + len * Math.sin(ang)}
                stroke="currentColor"
                strokeOpacity={0.45}
                strokeWidth={1}
                strokeLinecap="round"
              />,
            );
          }
        }
        break;
      }
      case "brace": {
        const [ax, ay] = it.a;
        const [bx, by] = it.b;
        els.push(
          <path
            key={key}
            d={`M${X(ax)} ${Y(ay)} Q ${(X(ax) + X(bx)) / 2 - 6} ${(Y(ay) + Y(by)) / 2} ${X(bx)} ${Y(by)}`}
            fill="none"
            {...strokeFor("faint")}
          />,
        );
        break;
      }
    }
  });

  const showAxes = spec.axes !== false;
  const ax0 = clamp(0, x0, x1);
  const ay0 = clamp(0, y0, y1);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      role="img"
      aria-label={title ?? "diagram"}
      style={{ width: "100%", height: "auto", overflow: "visible" }}
    >
      <defs>
        <marker
          id="arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path
            d="M0 1 L9 5 L0 9"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.4}
          />
        </marker>
        <clipPath id={clipId}>
          <rect
            x={pad - 2}
            y={pad - 6}
            width={W - 2 * pad + 4}
            height={H - 2 * pad + 12}
          />
        </clipPath>
      </defs>
      {showAxes && (
        <g stroke="currentColor" strokeOpacity={0.55} strokeWidth={1}>
          <line
            x1={pad - 4}
            x2={W - pad + 6}
            y1={Y(ay0)}
            y2={Y(ay0)}
            markerEnd="url(#arrow)"
          />
          <line
            y1={H - pad + 4}
            y2={pad - 6}
            x1={X(ax0)}
            x2={X(ax0)}
            markerEnd="url(#arrow)"
          />
        </g>
      )}
      {showAxes && (
        <g
          fill="currentColor"
          fontSize={12}
          fontStyle="italic"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          <text x={W - pad + 4} y={Y(ay0) + 14} textAnchor="end" opacity={0.7}>
            {spec.labels?.x ?? "x"}
          </text>
          <text x={X(ax0) + 6} y={pad} opacity={0.7}>
            {spec.labels?.y ?? "y"}
          </text>
        </g>
      )}
      {spec.ticks?.x?.map(([v, s]) => (
        <g key={`tx${v}`}>
          <line
            x1={X(v)}
            x2={X(v)}
            y1={Y(ay0) - 3}
            y2={Y(ay0) + 3}
            stroke="currentColor"
            strokeOpacity={0.6}
          />
          <text
            x={X(v)}
            y={Y(ay0) + 15}
            textAnchor="middle"
            fontSize={11}
            fontStyle="italic"
            fill="currentColor"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {s}
          </text>
        </g>
      ))}
      {spec.ticks?.y?.map(([v, s]) => (
        <g key={`ty${v}`}>
          <line
            y1={Y(v)}
            y2={Y(v)}
            x1={X(ax0) - 3}
            x2={X(ax0) + 3}
            stroke="currentColor"
            strokeOpacity={0.6}
          />
          <text
            x={X(ax0) - 6}
            y={Y(v) + 4}
            textAnchor="end"
            fontSize={11}
            fontStyle="italic"
            fill="currentColor"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {s}
          </text>
        </g>
      ))}
      <g clipPath={`url(#${clipId})`}>{els}</g>
    </svg>
  );
}

function clamp(v: number, a: number, b: number) {
  return Math.max(a, Math.min(b, v));
}

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return h;
}
