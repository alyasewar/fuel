"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { road } from "./prices";

export type Car = { src: string; tall: number; /** Where the wheels touch the road, along the car from its back. */ wheels: [number, number] };
const LAST_STRETCH = 0.012;
const useBefore = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** The price history as a road of columns, one for each month, with the car on it. Dragging the car goes through the years. */
export function Drive({ values, dates, limit, at, car, label, say, marks, onMove }: {
  values: number[]; dates: string[]; /** Price a litre that is still within the limit. */ limit: number | null; at: number; car: Car;
  label: string; say: string; marks: { at: number; text: string }[]; onMove: (at: number) => void;
}) {
  const box = useRef<HTMLDivElement>(null), body = useRef<HTMLDivElement>(null), now = useRef(0), goal = useRef(at), frame = useRef(0), began = useRef(false), held = useRef(false);
  const [size, setSize] = useState({ w: 1360, h: 420 });
  const { w, h } = size, n = values.length, top = Math.max(4.6, ...values), long = Math.min(250, Math.max(118, w * 0.17)), room = long * car.tall + 34, step = w / n, up = (v: number) => (v / top) * (h - room), heights = values.map(up);

  useEffect(() => { const e = box.current; if (!e) return; const o = new ResizeObserver(() => setSize({ w: e.clientWidth, h: e.clientHeight })); o.observe(e); return () => o.disconnect(); }, []);

  const place = (i: number) => {
    const e = body.current; if (!e) return; const middle = (i + 0.5) * step, left = Math.min(w - long, Math.max(0, middle - long / 2)), spot = (part: number) => road(heights, (left + long * part) / step - 0.5);
    const [a, b] = car.wheels, back = spot(a), front = spot(b), lean = Math.atan2(front - back, long * (b - a));
    e.style.width = `${long}px`; e.style.transformOrigin = `${a * 100}% 100%`; e.style.transform = `translate(${left}px, ${-back}px) rotate(${-lean}rad)`;
  };
  const latest = useRef(place); latest.current = place;
  const roll = () => { cancelAnimationFrame(frame.current); const go = () => { const gap = goal.current - now.current; now.current = Math.abs(gap) < 0.02 ? goal.current : now.current + gap * (held.current ? 0.35 : 0.09); latest.current(now.current); if (now.current !== goal.current) frame.current = requestAnimationFrame(go); }; frame.current = requestAnimationFrame(go); };

  useBefore(() => { latest.current(now.current); });
  // The first time, the car drives in from 2015.
  useEffect(() => {
    goal.current = at; const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) { now.current = at; latest.current(at); began.current = true; return; }
    if (began.current) { roll(); return; }
    const start = performance.now(), to = at; const go = (t: number) => { const p = Math.min(1, (t - start) / 2400), e = 1 - (1 - p) ** 3; now.current = to * e; latest.current(now.current); if (1 - p > LAST_STRETCH) frame.current = requestAnimationFrame(go); else { began.current = true; now.current = goal.current; latest.current(now.current); } };
    frame.current = requestAnimationFrame(go); return () => cancelAnimationFrame(frame.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at]);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const point = (x: number) => { const e = box.current; if (!e) return; began.current = true; onMove(Math.min(n - 1, Math.max(0, Math.floor(((x - e.getBoundingClientRect().left) / w) * n)))); };
  const line = limit === null ? null : up(limit), wide = step > 5 ? step - 2 : step + 0.5;
  return (
    <div className="drive" ref={box} dir="ltr" role="slider" tabIndex={0} aria-label={label} aria-valuemin={0} aria-valuemax={n - 1} aria-valuenow={at} aria-valuetext={say}
      onPointerDown={(e) => { if (e.button) return; held.current = true; e.currentTarget.setPointerCapture(e.pointerId); point(e.clientX); }}
      onPointerMove={(e) => { if (held.current) { if (e.buttons) point(e.clientX); else held.current = false; } }}
      onPointerUp={() => { held.current = false; }} onPointerCancel={() => { held.current = false; }} onLostPointerCapture={() => { held.current = false; }}
      onKeyDown={(e) => { const by = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -12, PageUp: 12, Home: -n, End: n }[e.key]; if (by) { e.preventDefault(); began.current = true; onMove(Math.min(n - 1, Math.max(0, at + by * (e.shiftKey ? 12 : 1)))); } }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
        {heights.map((v, i) => <rect key={dates[i]} x={i * step} y={h - v} width={wide} height={v} className={i === at ? "here" : limit !== null && values[i] > limit ? "over" : ""} />)}
        <rect className="strip" x={0} y={h - 36} width={w} height={36} />
        {dates.map((d, i) => d.endsWith("-01") && (w > 700 || Number(d.slice(0, 4)) % 2 === 0) ? <text key={d} x={i * step + 3} y={h - 13} className="year">{d.slice(0, 4)}</text> : null)}
        {line !== null && line < h ? <line x1={0} x2={w} y1={h - line} y2={h - line} className="limit" /> : null}
        {marks.map((m) => { const x = (m.at + 0.5) * step, y = h - heights[m.at], end = x > w - 150, tall = heights[m.at] < h / 2 ? 78 : 40; return <g key={m.at} className={Math.abs(m.at - at) * step < long * 0.75 ? "mark away" : "mark"}><line x1={x} x2={x} y1={y - 4} y2={y - tall} /><text x={x + (end ? -8 : 8)} y={y - tall + 12} textAnchor={end ? "end" : "start"}>{m.text}</text></g>; })}
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className="car" ref={body}><img src={car.src} alt="" draggable={false} /></div>
    </div>
  );
}
