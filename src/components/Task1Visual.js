import { describeVisual } from "@/data/task1";

// Draws a Writing Task 1 visual as plain SVG or HTML from its data, so it is
// sharp on every screen, works in dark mode and prints.
const FILL = ["fill-[#B45309]", "fill-[#0369A1] dark:fill-[#3B9BD6]", "fill-[#D9A441]", "fill-[#4D7C5F]", "fill-[#94A3B8]"];
const STROKE = ["stroke-[#B45309]", "stroke-[#0369A1] dark:stroke-[#3B9BD6]", "stroke-[#D9A441]", "stroke-[#4D7C5F]", "stroke-[#94A3B8]"];
const SWATCH = ["bg-[#B45309]", "bg-[#0369A1] dark:bg-[#3B9BD6]", "bg-[#D9A441]", "bg-[#4D7C5F]", "bg-[#94A3B8]"];
const LABEL = "fill-body text-[13px]";
const VALUE = "fill-ink text-[13px] font-semibold";

/** On a phone the drawing keeps a readable size and scrolls sideways. */
const Scroll = ({ children }) => (
  <>
    <div className="overflow-x-auto" tabIndex={0} role="group" aria-label="Chart, scrolls sideways on a small screen">{children}</div>
    <p className="mt-1 text-xs text-muted sm:hidden">Swipe the chart sideways to see all of it.</p>
  </>
);

function Legend({ names }) {
  if (names.length < 2) return null;
  return (
    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-body">
      {names.map((n, i) => (
        <li key={n} className="flex items-center gap-1.5">
          <span className={`h-2.5 w-2.5 rounded-sm ${SWATCH[i]}`} aria-hidden="true" /> {n}
        </li>
      ))}
    </ul>
  );
}

function Bars({ v }) {
  const W = 520, H = 230, left = 34, base = 200, top = 14;
  const group = (W - left - 10) / v.rows.length;
  const bar = Math.min(44, (group - 18) / v.series.length);
  const y = (n) => base - (n / v.max) * (base - top);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(v.max * f));
  return (
    <>
      <Scroll>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[440px]" aria-hidden="true">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={left} x2={W} y1={y(t)} y2={y(t)} className="stroke-line" />
            <text x={left - 6} y={y(t) + 4} textAnchor="end" className={LABEL}>{t}</text>
          </g>
        ))}
        {v.rows.map(([label, ...values], g) => {
          const start = left + g * group + (group - bar * values.length) / 2;
          return (
            <g key={label}>
              {values.map((n, i) => (
                <g key={i}>
                  <rect x={start + i * bar + 2} width={bar - 4} y={y(n)} height={base - y(n)} className={FILL[i]} />
                  <text x={start + i * bar + bar / 2} y={y(n) - 4} textAnchor="middle" className={VALUE}>{n}</text>
                </g>
              ))}
              <text x={left + g * group + group / 2} y={base + 18} textAnchor="middle" className={LABEL}>{label}</text>
            </g>
          );
        })}
      </svg>
      </Scroll>
      <Legend names={v.series} />
    </>
  );
}

function Lines({ v }) {
  const W = 520, H = 240, left = 34, right = 24, base = 205, top = 12;
  const x = (i) => left + 14 + (i / (v.x.length - 1)) * (W - left - right - 14);
  const y = (n) => base - (n / v.max) * (base - top);
  return (
    <>
      <Scroll>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[440px]" aria-hidden="true">
        {[0, 20, 40, 60, 80, 100].map((t) => (
          <g key={t}>
            <line x1={left} x2={W} y1={y(t)} y2={y(t)} className="stroke-line" />
            <text x={left - 6} y={y(t) + 4} textAnchor="end" className={LABEL}>{t}</text>
          </g>
        ))}
        {v.x.map((label, i) => (
          <text key={label} x={x(i)} y={base + 18} textAnchor="middle" className={LABEL}>{label}</text>
        ))}
        {v.series.map(([name, values], s) => (
          <g key={name}>
            <polyline points={values.map((n, i) => `${x(i)},${y(n)}`).join(" ")} fill="none" strokeWidth="2.5" className={STROKE[s]} />
            {values.map((n, i) => (
              <g key={i}>
                <circle cx={x(i)} cy={y(n)} r="3.5" className={FILL[s]} />
                <text x={x(i)} y={y(n) - 7} textAnchor="middle" className={VALUE}>{n}</text>
              </g>
            ))}
          </g>
        ))}
      </svg>
      </Scroll>
      <Legend names={v.series.map(([n]) => n)} />
    </>
  );
}

function Pie({ title, slices }) {
  let at = 0;
  const point = (f, r) => [100 + r * Math.sin(2 * Math.PI * f), 100 - r * Math.cos(2 * Math.PI * f)].map((n) => n.toFixed(2));
  return (
    <figure className="min-w-0">
      <svg viewBox="0 0 200 200" className="mx-auto w-full max-w-[210px]" aria-hidden="true">
        {slices.map(([label, n], i) => {
          const from = at / 100, to = (at + n) / 100, mid = (from + to) / 2, r = n < 8 ? 78 : 62;
          at += n;
          return (
            <g key={label}>
              <path d={`M100 100 L${point(from, 92).join(" ")} A92 92 0 ${n > 50 ? 1 : 0} 1 ${point(to, 92).join(" ")} Z`} className={`${FILL[i]} stroke-card`} strokeWidth="2" />
              <text x={point(mid, r)[0]} y={Number(point(mid, r)[1]) + 4} textAnchor="middle" className={`text-[12px] font-bold ${i === 2 || i === 4 ? "fill-slate-950" : i === 1 ? "fill-white dark:fill-slate-950" : "fill-white"}`}>{n}%</text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-1 text-center text-sm font-semibold text-ink">{title}</figcaption>
    </figure>
  );
}

const TONE = {
  green: "fill-[#4D7C5F]/30 stroke-[#4D7C5F]",
  sand: "fill-[#D9A441]/30 stroke-[#B45309]",
  blue: "fill-[#0369A1]/20 stroke-[#0369A1]",
  road: "fill-[#94A3B8]/40 stroke-[#94A3B8]",
};

function MapPanel({ title, items }) {
  return (
    <figure className="min-w-0">
      <Scroll>
      <svg viewBox="-2 -2 404 284" className="w-full min-w-[400px] rounded-lg border border-line" aria-hidden="true">
        {items.map(([label, x, y, w, h, tone], i) => {
          const words = label.split(" ");
          const perLine = Math.max(8, Math.floor((w * 4) / 7));
          const lines = words.reduce((acc, word) => {
            const last = acc[acc.length - 1];
            if (last && `${last} ${word}`.length <= perLine) acc[acc.length - 1] = `${last} ${word}`;
            else acc.push(word);
            return acc;
          }, []);
          return (
            <g key={i}>
              <rect x={x * 4} y={y * 4} width={w * 4} height={h * 4} rx="4" className={TONE[tone]} />
              <text x={(x + w / 2) * 4} y={(y + h / 2) * 4 - (lines.length - 1) * 7 + 4} textAnchor="middle" className="fill-ink text-[13px] font-medium">
                {lines.map((l, n) => <tspan key={n} x={(x + w / 2) * 4} dy={n ? 14 : 0}>{l}</tspan>)}
              </text>
            </g>
          );
        })}
        <text x="386" y="18" textAnchor="middle" className="fill-muted text-[12px] font-bold">N ↑</text>
      </svg>
      </Scroll>
      <figcaption className="mt-1 text-center text-sm font-semibold text-ink">{title}</figcaption>
    </figure>
  );
}

export default function Task1Visual({ visual: v }) {
  if (!v) return null;
  return (
    <figure className="mt-5 rounded-xl border border-line p-4">
      <figcaption className="mb-3 text-sm font-bold text-ink">
        {v.title}{v.unit === "%" ? " (%)" : ""}
      </figcaption>
      {v.kind !== "table" && v.kind !== "process" && <p className="sr-only whitespace-pre-line">{describeVisual(v)}</p>}
      {v.kind === "bars" && <Bars v={v} />}
      {v.kind === "line" && <Lines v={v} />}
      {v.kind === "pies" && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            {v.charts.map(([title, slices]) => <Pie key={title} title={title} slices={slices} />)}
          </div>
          <Legend names={v.charts[0][1].map(([n]) => n)} />
        </>
      )}
      {v.kind === "maps" && (
        <div className="grid gap-4">
          {v.panels.map(([title, items]) => <MapPanel key={title} title={title} items={items} />)}
        </div>
      )}
      {v.kind === "process" && (
        <ol className="grid gap-2 sm:grid-cols-2">
          {v.steps.map((s, i) => (
            <li key={s} className="flex items-start gap-3 rounded-lg bg-tint p-3 text-sm text-ink">
              <span className="font-bold text-brand">{i + 1}</span> {s}
            </li>
          ))}
        </ol>
      )}
      {v.kind === "table" && (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr>{v.columns.map((c) => <th key={c} scope="col" className="border-b-2 border-line px-3 py-2 font-bold text-ink">{c}</th>)}</tr>
            </thead>
            <tbody>
              {v.rows.map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => <td key={i} className={`border-b border-line px-3 py-2 ${i ? "tabular-nums text-body" : "font-semibold text-ink"}`}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </figure>
  );
}
