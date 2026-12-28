import { useEffect, useRef } from "react";

const W = 560, H = 210, LEFT = 28, BASE = 180, TOP = 12;
const SKILL = { READING: "R", LISTENING: "L", WRITING: "W", SPEAKING: "S" };

/** Bands of the last tests, oldest first. Plain SVG, so no chart library. */
export default function ProgressChart({ recent, target }) {
  const box = useRef(null);
  useEffect(() => {
    if (box.current) box.current.scrollLeft = box.current.scrollWidth; // newest tests first in view
  }, [recent]);
  const points = recent.filter((r) => r.bandScore != null).slice().reverse();
  if (points.length < 2) return <p className="mt-3">Your line appears after two tests.</p>;
  const x = (i) => LEFT + 16 + (i / (points.length - 1)) * (W - LEFT - 36);
  const y = (b) => BASE - (b / 9) * (BASE - TOP);
  return (
    <div ref={box} className="mt-3 overflow-x-auto" tabIndex={0} role="group" aria-label="Progress chart">
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[440px]" role="img" aria-label={`Bands of your last ${points.length} tests, oldest first: ${points.map((p) => p.bandScore).join(", ")}`}>
      {[0, 3, 6, 9].map((b) => (
        <g key={b}>
          <line x1={LEFT} x2={W} y1={y(b)} y2={y(b)} className="stroke-line" />
          <text x={LEFT - 8} y={y(b) + 4} textAnchor="end" className="fill-muted text-[13px]">{b}</text>
        </g>
      ))}
      {target && (
        <g>
          <line x1={LEFT} x2={W} y1={y(target)} y2={y(target)} strokeDasharray="5 5" className="stroke-brand" />
          <text x={W} y={y(target) - 6} textAnchor="end" className="fill-brand text-[13px] font-bold">Goal {target}</text>
        </g>
      )}
      <polyline points={points.map((p, i) => `${x(i)},${y(p.bandScore)}`).join(" ")} fill="none" strokeWidth="2.5" className="stroke-ink" />
      {points.map((p, i) => (
        <g key={p.id}>
          <circle cx={x(i)} cy={y(p.bandScore)} r="4.5" className="fill-amber-500 stroke-ink" strokeWidth="1.5" />
          <text x={x(i)} y={BASE + 20} textAnchor="middle" className="fill-muted text-[13px]">{SKILL[p.examType?.toUpperCase()] ?? ""}</text>
        </g>
      ))}
    </svg>
    </div>
  );
}
