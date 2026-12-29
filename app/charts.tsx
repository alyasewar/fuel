"use client";

import { useEffect, useRef, useState } from "react";
import { OIL, held } from "./prices";

/** The width of the box a chart sits in, so its text keeps its size on a phone. */
function useWidth(first: number) {
  const ref = useRef<HTMLDivElement>(null), [width, setWidth] = useState(first);
  useEffect(() => {
    const box = ref.current; if (!box) return;
    const watch = new ResizeObserver(() => setWidth(box.clientWidth)); watch.observe(box);
    return () => watch.disconnect();
  }, []);
  return [ref, width] as const;
}

type Shared = { values: number[]; dates: string[]; at: number; onPick: (at: number) => void; label: string };

/** The price of every month as one line, from zero up. Point at it, or use the arrow keys, to read a month. */
export function History({ values, dates, at, onPick, label, say, marks }: Shared & { say: string; marks: number[] }) {
  const [ref, w] = useWidth(1280), h = w < 640 ? 260 : 380, n = values.length;
  const left = 34, right = 14, top = 14, base = h - 30, x = (i: number) => left + (i / (n - 1)) * (w - left - right), y = (v: number) => base - (v / 5) * (base - top);
  // A price holds for its whole month, so the line is made of steps.
  const half = (x(1) - x(0)) / 2, line = values.map((v, i) => `${i ? "V" : `M${x(0) - half} `}${y(v).toFixed(1)}H${(x(i) + half).toFixed(1)}`).join("");
  const pick = (clientX: number) => { const box = ref.current; if (box) onPick(Math.min(n - 1, Math.max(0, Math.round(((clientX - box.getBoundingClientRect().left - left) / (w - left - right)) * (n - 1))))); };
  return (
    <div className="history" ref={ref} dir="ltr" role="slider" tabIndex={0} aria-label={label} aria-valuemin={0} aria-valuemax={n - 1} aria-valuenow={at} aria-valuetext={say}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); pick(e.clientX); }}
      onPointerMove={(e) => { if (e.pointerType === "mouse" || e.buttons) pick(e.clientX); }}
      onKeyDown={(e) => { const by = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -12, PageUp: 12, Home: -n, End: n }[e.key]; if (by) { e.preventDefault(); onPick(Math.min(n - 1, Math.max(0, at + by))); } }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
        {[1, 2, 3, 4, 5].map((v) => <g key={v}><line className="grid" x1={left} x2={w - right} y1={y(v)} y2={y(v)} /><text x={0} y={y(v) + 5}>{v}</text></g>)}
        <path className="area" d={`${line}V${base}H${x(0) - half}z`} />
        <path className="line" d={line} />
        <line className="floor" x1={left} x2={w - right} y1={base} y2={base} />
        {dates.map((d, i) => d.endsWith("-01") && (w > 700 || Number(d.slice(0, 4)) % 2 === 0) ? <g key={d}><line className="floor" x1={x(i) - half} x2={x(i) - half} y1={base} y2={base + 6} /><text x={x(i) - half + 4} y={h - 10}>{d.slice(0, 4)}</text></g> : null)}
        {marks.map((i) => <circle key={i} className="event" cx={x(i)} cy={y(values[i])} r={5} />)}
        <line className="now-line" x1={x(at)} x2={x(at)} y1={top} y2={base} />
        <circle className="now-dot" cx={x(at)} cy={y(values[at])} r={7} />
      </svg>
    </div>
  );
}

/** Each month as a dot: oil the month before across, petrol up. The straight line is the least-squares fit. */
export function Against({ values, dates, at, onPick, label, line, across, up }: Shared & { line: { slope: number; start: number }; across: string; up: string }) {
  const [ref, w] = useWidth(700), h = Math.min(480, Math.max(320, w * 0.68)), left = 34, base = h - 44, top = 26;
  const x = (v: number) => left + ((v - 10) / 120) * (w - left - 12), y = (v: number) => base - ((v - 1) / 4) * (base - top);
  const near = (clientX: number, clientY: number) => {
    const box = ref.current?.getBoundingClientRect(); if (!box) return; let best = 0, least = 32;
    values.forEach((v, i) => { const d = Math.hypot(x(OIL[i]) - (clientX - box.left), y(v) - (clientY - box.top)); if (d < least) { least = d; best = i; } });
    if (least < 32) onPick(best);
  };
  return (
    <div className="against" ref={ref} dir="ltr" role="img" aria-label={label} onPointerMove={(e) => near(e.clientX, e.clientY)} onPointerDown={(e) => near(e.clientX, e.clientY)}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
        {[1, 2, 3, 4, 5].map((v) => <g key={v}><line className={v === 1 ? "floor" : "grid"} x1={left} x2={w - 12} y1={y(v)} y2={y(v)} /><text x={0} y={y(v) + 5}>{v}</text></g>)}
        {[20, 40, 60, 80, 100, 120].map((v) => <text key={v} x={x(v)} y={base + 20} textAnchor="middle">${v}</text>)}
        <text className="axis" x={0} y={12}>{up}</text><text className="axis" x={w - 12} y={h - 5} textAnchor="end">{across}</text>
        <line className="fit" x1={x(28)} y1={y(line.start + line.slope * 28)} x2={x(125)} y2={y(line.start + line.slope * 125)} />
        {values.map((v, i) => <circle key={dates[i]} className={held(dates[i]) ? "dot held" : "dot"} cx={x(OIL[i])} cy={y(v)} r={5} />)}
        <circle className="now-dot" cx={x(OIL[at])} cy={y(values[at])} r={8} />
      </svg>
    </div>
  );
}
