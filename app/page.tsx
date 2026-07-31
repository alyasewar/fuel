"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type FuelKey = "p91" | "p95" | "p98";
type RangeKey = "3M" | "1Y" | "3Y" | "5Y" | "ALL";

type PricePoint = {
  date: string;
  p91: number;
  p95: number;
  p98: number;
};

const prices: PricePoint[] = [
  { date: "2015-08", p91: 2.07, p95: 2.14, p98: 2.25 },
  { date: "2015-09", p91: 1.89, p95: 1.96, p98: 2.07 },
  { date: "2015-10", p91: 1.72, p95: 1.79, p98: 1.9 },
  { date: "2015-11", p91: 1.63, p95: 1.7, p98: 1.81 },
  { date: "2015-12", p91: 1.61, p95: 1.68, p98: 1.79 },
  { date: "2016-01", p91: 1.51, p95: 1.58, p98: 1.69 },
  { date: "2016-02", p91: 1.4, p95: 1.47, p98: 1.58 },
  { date: "2016-03", p91: 1.29, p95: 1.36, p98: 1.47 },
  { date: "2016-04", p91: 1.44, p95: 1.51, p98: 1.62 },
  { date: "2016-05", p91: 1.6, p95: 1.67, p98: 1.78 },
  { date: "2016-06", p91: 1.68, p95: 1.75, p98: 1.86 },
  { date: "2016-07", p91: 1.69, p95: 1.77, p98: 1.88 },
  { date: "2016-08", p91: 1.73, p95: 1.8, p98: 1.91 },
  { date: "2016-09", p91: 1.57, p95: 1.64, p98: 1.75 },
  { date: "2016-10", p91: 1.63, p95: 1.7, p98: 1.81 },
  { date: "2016-11", p91: 1.6, p95: 1.67, p98: 1.78 },
  { date: "2016-12", p91: 1.62, p95: 1.69, p98: 1.8 },
  { date: "2017-01", p91: 1.73, p95: 1.8, p98: 1.91 },
  { date: "2017-02", p91: 1.82, p95: 1.89, p98: 2.0 },
  { date: "2017-03", p91: 1.85, p95: 1.92, p98: 2.03 },
  { date: "2017-04", p91: 1.77, p95: 1.84, p98: 1.95 },
  { date: "2017-05", p91: 1.77, p95: 1.84, p98: 1.95 },
  { date: "2017-06", p91: 1.78, p95: 1.85, p98: 1.96 },
  { date: "2017-07", p91: 1.68, p95: 1.75, p98: 1.86 },
  { date: "2017-08", p91: 1.71, p95: 1.78, p98: 1.89 },
  { date: "2017-09", p91: 1.71, p95: 1.78, p98: 1.89 },
  { date: "2017-10", p91: 1.94, p95: 2.01, p98: 2.12 },
  { date: "2017-11", p91: 1.85, p95: 1.92, p98: 2.03 },
  { date: "2017-12", p91: 1.97, p95: 2.04, p98: 2.15 },
  { date: "2018-01", p91: 2.05, p95: 2.12, p98: 2.24 },
  { date: "2018-02", p91: 2.17, p95: 2.25, p98: 2.36 },
  { date: "2018-03", p91: 2.14, p95: 2.22, p98: 2.33 },
  { date: "2018-04", p91: 2.14, p95: 2.22, p98: 2.33 },
  { date: "2018-05", p91: 2.3, p95: 2.37, p98: 2.49 },
  { date: "2018-06", p91: 2.44, p95: 2.51, p98: 2.61 },
  { date: "2018-07", p91: 2.37, p95: 2.45, p98: 2.56 },
  { date: "2018-08", p91: 2.39, p95: 2.46, p98: 2.57 },
  { date: "2018-09", p91: 2.41, p95: 2.48, p98: 2.59 },
  { date: "2018-10", p91: 2.42, p95: 2.5, p98: 2.61 },
  { date: "2018-11", p91: 2.38, p95: 2.46, p98: 2.57 },
  { date: "2018-12", p91: 2.05, p95: 2.15, p98: 2.26 },
  { date: "2019-01", p91: 1.81, p95: 1.89, p98: 2.0 },
  { date: "2019-02", p91: 1.81, p95: 1.89, p98: 2.0 },
  { date: "2019-03", p91: 1.84, p95: 1.92, p98: 2.04 },
  { date: "2019-04", p91: 2.04, p95: 2.11, p98: 2.23 },
  { date: "2019-05", p91: 2.22, p95: 2.34, p98: 2.48 },
  { date: "2019-06", p91: 2.34, p95: 2.42, p98: 2.53 },
  { date: "2019-07", p91: 2.34, p95: 2.42, p98: 2.53 },
  { date: "2019-08", p91: 2.18, p95: 2.26, p98: 2.37 },
  { date: "2019-09", p91: 2.08, p95: 2.16, p98: 2.28 },
  { date: "2019-10", p91: 2.04, p95: 2.12, p98: 2.24 },
  { date: "2019-11", p91: 2.01, p95: 2.09, p98: 2.2 },
  { date: "2019-12", p91: 2.04, p95: 2.12, p98: 2.24 },
  { date: "2020-01", p91: 2.04, p95: 2.12, p98: 2.24 },
  { date: "2020-02", p91: 2.0, p95: 2.08, p98: 2.2 },
  { date: "2020-03", p91: 1.97, p95: 2.04, p98: 2.16 },
  { date: "2020-04", p91: 1.72, p95: 1.8, p98: 1.91 },
  { date: "2020-05", p91: 1.72, p95: 1.8, p98: 1.91 },
  { date: "2020-06", p91: 1.72, p95: 1.8, p98: 1.91 },
  { date: "2020-07", p91: 1.72, p95: 1.8, p98: 1.91 },
  { date: "2020-08", p91: 1.72, p95: 1.8, p98: 1.91 },
  { date: "2020-09", p91: 1.72, p95: 1.8, p98: 1.91 },
  { date: "2020-10", p91: 1.72, p95: 1.8, p98: 1.91 },
  { date: "2020-11", p91: 1.72, p95: 1.8, p98: 1.91 },
  { date: "2020-12", p91: 1.72, p95: 1.8, p98: 1.91 },
  { date: "2021-01", p91: 1.72, p95: 1.8, p98: 1.91 },
  { date: "2021-02", p91: 1.72, p95: 1.8, p98: 1.91 },
  { date: "2021-03", p91: 1.93, p95: 2.01, p98: 2.12 },
  { date: "2021-04", p91: 2.1, p95: 2.17, p98: 2.29 },
  { date: "2021-05", p91: 2.11, p95: 2.18, p98: 2.3 },
  { date: "2021-06", p91: 2.19, p95: 2.27, p98: 2.38 },
  { date: "2021-07", p91: 2.28, p95: 2.35, p98: 2.47 },
  { date: "2021-08", p91: 2.39, p95: 2.47, p98: 2.58 },
  { date: "2021-09", p91: 2.36, p95: 2.44, p98: 2.55 },
  { date: "2021-10", p91: 2.42, p95: 2.49, p98: 2.6 },
  { date: "2021-11", p91: 2.61, p95: 2.69, p98: 2.8 },
  { date: "2021-12", p91: 2.58, p95: 2.66, p98: 2.77 },
  { date: "2022-01", p91: 2.46, p95: 2.53, p98: 2.65 },
  { date: "2022-02", p91: 2.75, p95: 2.82, p98: 2.94 },
  { date: "2022-03", p91: 3.05, p95: 3.12, p98: 3.23 },
  { date: "2022-04", p91: 3.55, p95: 3.62, p98: 3.74 },
  { date: "2022-05", p91: 3.48, p95: 3.55, p98: 3.66 },
  { date: "2022-06", p91: 3.96, p95: 4.03, p98: 4.15 },
  { date: "2022-07", p91: 4.44, p95: 4.52, p98: 4.63 },
  { date: "2022-08", p91: 3.84, p95: 3.92, p98: 4.03 },
  { date: "2022-09", p91: 3.22, p95: 3.3, p98: 3.41 },
  { date: "2022-10", p91: 2.85, p95: 2.92, p98: 3.03 },
  { date: "2022-11", p91: 3.13, p95: 3.2, p98: 3.32 },
  { date: "2022-12", p91: 3.11, p95: 3.18, p98: 3.3 },
  { date: "2023-01", p91: 2.59, p95: 2.67, p98: 2.78 },
  { date: "2023-02", p91: 2.86, p95: 2.93, p98: 3.05 },
  { date: "2023-03", p91: 2.9, p95: 2.97, p98: 3.09 },
  { date: "2023-04", p91: 2.82, p95: 2.9, p98: 3.01 },
  { date: "2023-05", p91: 2.97, p95: 3.05, p98: 3.16 },
  { date: "2023-06", p91: 2.76, p95: 2.84, p98: 2.95 },
  { date: "2023-07", p91: 2.81, p95: 2.89, p98: 3.0 },
  { date: "2023-08", p91: 2.95, p95: 3.02, p98: 3.14 },
  { date: "2023-09", p91: 3.23, p95: 3.31, p98: 3.42 },
  { date: "2023-10", p91: 3.26, p95: 3.33, p98: 3.44 },
  { date: "2023-11", p91: 2.85, p95: 2.92, p98: 3.03 },
  { date: "2023-12", p91: 2.77, p95: 2.85, p98: 2.96 },
  { date: "2024-01", p91: 2.64, p95: 2.71, p98: 2.82 },
  { date: "2024-02", p91: 2.69, p95: 2.76, p98: 2.88 },
  { date: "2024-03", p91: 2.85, p95: 2.92, p98: 3.03 },
  { date: "2024-04", p91: 2.96, p95: 3.03, p98: 3.15 },
  { date: "2024-05", p91: 3.15, p95: 3.22, p98: 3.34 },
  { date: "2024-06", p91: 2.95, p95: 3.02, p98: 3.14 },
  { date: "2024-07", p91: 2.8, p95: 2.88, p98: 2.99 },
  { date: "2024-08", p91: 2.86, p95: 2.93, p98: 3.05 },
  { date: "2024-09", p91: 2.71, p95: 2.78, p98: 2.9 },
  { date: "2024-10", p91: 2.47, p95: 2.54, p98: 2.66 },
  { date: "2024-11", p91: 2.55, p95: 2.63, p98: 2.74 },
  { date: "2024-12", p91: 2.43, p95: 2.5, p98: 2.61 },
  { date: "2025-01", p91: 2.43, p95: 2.5, p98: 2.61 },
  { date: "2025-02", p91: 2.55, p95: 2.63, p98: 2.74 },
  { date: "2025-03", p91: 2.54, p95: 2.61, p98: 2.73 },
  { date: "2025-04", p91: 2.38, p95: 2.46, p98: 2.57 },
  { date: "2025-05", p91: 2.39, p95: 2.47, p98: 2.58 },
  { date: "2025-06", p91: 2.39, p95: 2.47, p98: 2.58 },
  { date: "2025-07", p91: 2.51, p95: 2.58, p98: 2.7 },
  { date: "2025-08", p91: 2.5, p95: 2.57, p98: 2.69 },
  { date: "2025-09", p91: 2.51, p95: 2.58, p98: 2.7 },
  { date: "2025-10", p91: 2.58, p95: 2.66, p98: 2.77 },
  { date: "2025-11", p91: 2.44, p95: 2.51, p98: 2.63 },
  { date: "2025-12", p91: 2.51, p95: 2.58, p98: 2.7 },
  { date: "2026-01", p91: 2.34, p95: 2.42, p98: 2.53 },
  { date: "2026-02", p91: 2.26, p95: 2.33, p98: 2.45 },
  { date: "2026-03", p91: 2.4, p95: 2.48, p98: 2.59 },
  { date: "2026-04", p91: 3.2, p95: 3.28, p98: 3.39 },
  { date: "2026-05", p91: 3.48, p95: 3.55, p98: 3.66 },
  { date: "2026-06", p91: 3.76, p95: 3.83, p98: 3.95 },
  { date: "2026-07", p91: 3.21, p95: 3.29, p98: 3.4 },
];

const fuels: {
  key: FuelKey;
  number: string;
  name: string;
  color: string;
}[] = [
  { key: "p91", number: "91", name: "E-Plus", color: "#c84a36" },
  { key: "p95", number: "95", name: "Special", color: "#2d766a" },
  { key: "p98", number: "98", name: "Super", color: "#242424" },
];

const rangeMonths: Record<RangeKey, number> = {
  "3M": 3,
  "1Y": 12,
  "3Y": 36,
  "5Y": 60,
  ALL: Number.POSITIVE_INFINITY,
};

const rangeLabels: { value: RangeKey; label: string }[] = [
  { value: "3M", label: "3M" },
  { value: "1Y", label: "1Y" },
  { value: "3Y", label: "3Y" },
  { value: "5Y", label: "5Y" },
  { value: "ALL", label: "All time" },
];

const monthFormatter = new Intl.DateTimeFormat("en-AE", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const shortFormatter = new Intl.DateTimeFormat("en-AE", {
  month: "short",
  year: "2-digit",
  timeZone: "UTC",
});

function parseMonth(value: string) {
  return new Date(`${value}-01T00:00:00Z`);
}

function monthLabel(value: string) {
  return monthFormatter.format(parseMonth(value));
}

function buildSmoothPath(
  points: { x: number; y: number }[],
  smoothing = 0.12,
) {
  if (points.length < 2) return "";
  const line = (point: { x: number; y: number }) => `${point.x},${point.y}`;
  const controlPoint = (
    current: { x: number; y: number },
    previous?: { x: number; y: number },
    next?: { x: number; y: number },
    reverse = false,
  ) => {
    const p = previous || current;
    const n = next || current;
    const angle = Math.atan2(n.y - p.y, n.x - p.x) + (reverse ? Math.PI : 0);
    const length = Math.hypot(n.x - p.x, n.y - p.y) * smoothing;
    return {
      x: current.x + Math.cos(angle) * length,
      y: current.y + Math.sin(angle) * length,
    };
  };

  return points.reduce((path, point, index, list) => {
    if (index === 0) return `M ${line(point)}`;
    const cps = controlPoint(list[index - 1], list[index - 2], point);
    const cpe = controlPoint(point, list[index - 1], list[index + 1], true);
    return `${path} C ${line(cps)} ${line(cpe)} ${line(point)}`;
  }, "");
}

function downloadHistory() {
  const rows = [
    "Month,E-Plus 91 (AED/L),Special 95 (AED/L),Super 98 (AED/L)",
    ...prices.map((point) =>
      [point.date, point.p91, point.p95, point.p98].join(","),
    ),
  ];
  const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "uae-fuel-price-history.csv";
  anchor.click();
  URL.revokeObjectURL(url);
}

export default function Home() {
  const [range, setRange] = useState<RangeKey>("ALL");
  const [visible, setVisible] = useState<Record<FuelKey, boolean>>({
    p91: true,
    p95: true,
    p98: true,
  });
  const filtered = useMemo(() => {
    const count = rangeMonths[range];
    return Number.isFinite(count) ? prices.slice(-count) : prices;
  }, [range]);
  const [activeIndex, setActiveIndex] = useState(filtered.length - 1);
  const chartRef = useRef<SVGSVGElement>(null);
  const latest = prices.at(-1)!;
  const previous = prices.at(-2)!;

  useEffect(() => {
    setActiveIndex(filtered.length - 1);
  }, [filtered]);

  const active = filtered[Math.min(activeIndex, filtered.length - 1)];
  const width = 1200;
  const height = 430;
  const inset = { top: 26, right: 28, bottom: 48, left: 56 };
  const plotWidth = width - inset.left - inset.right;
  const plotHeight = height - inset.top - inset.bottom;
  const visibleValues = filtered.flatMap((point) =>
    fuels.filter((fuel) => visible[fuel.key]).map((fuel) => point[fuel.key]),
  );
  const fallbackValues = filtered.flatMap((point) => [
    point.p91,
    point.p95,
    point.p98,
  ]);
  const values = visibleValues.length ? visibleValues : fallbackValues;
  const low = Math.floor((Math.min(...values) - 0.18) * 2) / 2;
  const high = Math.ceil((Math.max(...values) + 0.18) * 2) / 2;
  const spread = Math.max(high - low, 0.5);
  const xFor = (index: number) =>
    inset.left +
    (index / Math.max(filtered.length - 1, 1)) * plotWidth;
  const yFor = (value: number) =>
    inset.top + ((high - value) / spread) * plotHeight;
  const activeX = xFor(Math.min(activeIndex, filtered.length - 1));
  const yTicks = Array.from({ length: 5 }, (_, index) =>
    Number((high - (spread * index) / 4).toFixed(2)),
  );
  const xTicks = Array.from({ length: 5 }, (_, index) =>
    Math.round(((filtered.length - 1) * index) / 4),
  );

  const moveActiveFromPointer = (clientX: number) => {
    const bounds = chartRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const local = ((clientX - bounds.left) / bounds.width) * width;
    const ratio = (local - inset.left) / plotWidth;
    setActiveIndex(
      Math.max(
        0,
        Math.min(filtered.length - 1, Math.round(ratio * (filtered.length - 1))),
      ),
    );
  };

  const toggleFuel = (key: FuelKey) => {
    setVisible((current) => {
      const enabledCount = Object.values(current).filter(Boolean).length;
      if (current[key] && enabledCount === 1) return current;
      return { ...current, [key]: !current[key] };
    });
  };

  return (
    <main>
      <nav className="topbar" aria-label="Primary navigation">
        <a className="identity" href="#top" aria-label="UAE Fuel Index home">
          <span className="identity-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>UAE Fuel Index</span>
        </a>
        <div className="topbar-meta">
          <span>Monthly retail record</span>
          <span className="live-dot">Updated Jul ’26</span>
          <button className="icon-button" onClick={downloadHistory}>
            <span>Export data</span>
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </nav>

      <div id="top" className="page-shell">
        <header className="hero">
          <div className="hero-copy">
            <p className="eyebrow">UNITED ARAB EMIRATES / AED PER LITRE</p>
            <h1>
              The price
              <br />
              at the pump.
            </h1>
          </div>
          <div className="hero-note">
            <span className="edition">01 / HISTORY</span>
            <p>
              A clear monthly record of the UAE’s three petrol grades—from
              market deregulation in August 2015 to the latest published rate.
            </p>
          </div>
        </header>

        <section className="chart-card" aria-labelledby="history-title">
          <div className="chart-header">
            <div>
              <p className="section-kicker">PRICE HISTORY</p>
              <h2 id="history-title">Retail petrol price</h2>
            </div>
            <div
              className="range-control"
              style={
                {
                  "--active-tab": rangeLabels.findIndex(
                    (item) => item.value === range,
                  ),
                } as React.CSSProperties
              }
              role="group"
              aria-label="Select historical range"
            >
              <span className="range-slider" aria-hidden="true" />
              {rangeLabels.map((item) => (
                <button
                  key={item.value}
                  className={range === item.value ? "active" : ""}
                  onClick={() => setRange(item.value)}
                  aria-pressed={range === item.value}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="fuel-filters" role="group" aria-label="Fuel grades">
            {fuels.map((fuel) => (
              <button
                key={fuel.key}
                className={visible[fuel.key] ? "fuel active" : "fuel"}
                onClick={() => toggleFuel(fuel.key)}
                aria-pressed={visible[fuel.key]}
              >
                <span
                  className="fuel-line"
                  style={{ backgroundColor: fuel.color }}
                  aria-hidden="true"
                />
                <span className="fuel-number">{fuel.number}</span>
                <span>{fuel.name}</span>
              </button>
            ))}
            <p className="gesture-note">
              <span aria-hidden="true">←</span> Drag or swipe the chart
              <span aria-hidden="true">→</span>
            </p>
          </div>

          <div className="chart-wrap">
            <div className="reading" aria-live="polite">
              <p>{monthLabel(active.date)}</p>
              <div>
                {fuels.map((fuel) => (
                  <span
                    key={fuel.key}
                    className={!visible[fuel.key] ? "muted" : ""}
                  >
                    <i style={{ background: fuel.color }} />
                    {fuel.number} <b>{active[fuel.key].toFixed(2)}</b>
                  </span>
                ))}
              </div>
            </div>

            <svg
              ref={chartRef}
              className="price-chart"
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label={`${monthLabel(active.date)}. E-Plus 91 ${active.p91.toFixed(2)}, Special 95 ${active.p95.toFixed(2)}, Super 98 ${active.p98.toFixed(2)} AED per litre.`}
              tabIndex={0}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                moveActiveFromPointer(event.clientX);
              }}
              onPointerMove={(event) => {
                if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                  moveActiveFromPointer(event.clientX);
                }
              }}
              onPointerUp={(event) => {
                event.currentTarget.releasePointerCapture(event.pointerId);
              }}
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft") {
                  event.preventDefault();
                  setActiveIndex((index) => Math.max(0, index - 1));
                }
                if (event.key === "ArrowRight") {
                  event.preventDefault();
                  setActiveIndex((index) =>
                    Math.min(filtered.length - 1, index + 1),
                  );
                }
                if (event.key === "Home") setActiveIndex(0);
                if (event.key === "End")
                  setActiveIndex(filtered.length - 1);
              }}
            >
              <g className="grid">
                {yTicks.map((tick, index) => {
                  const y = inset.top + (plotHeight * index) / 4;
                  return (
                    <g key={tick}>
                      <line
                        x1={inset.left}
                        x2={width - inset.right}
                        y1={y}
                        y2={y}
                      />
                      <text x={0} y={y + 4}>
                        {tick.toFixed(2)}
                      </text>
                    </g>
                  );
                })}
                {xTicks.map((tick) => (
                  <g key={`${filtered[tick].date}-${tick}`}>
                    <line
                      x1={xFor(tick)}
                      x2={xFor(tick)}
                      y1={inset.top}
                      y2={height - inset.bottom}
                    />
                    <text
                      x={xFor(tick)}
                      y={height - 15}
                      textAnchor={
                        tick === 0
                          ? "start"
                          : tick === filtered.length - 1
                            ? "end"
                            : "middle"
                      }
                    >
                      {shortFormatter.format(parseMonth(filtered[tick].date))}
                    </text>
                  </g>
                ))}
              </g>

              <g key={range} className="series-group">
                {fuels.map((fuel) => {
                  const points = filtered.map((point, index) => ({
                    x: xFor(index),
                    y: yFor(point[fuel.key]),
                  }));
                  return (
                    <path
                      key={fuel.key}
                      className={
                        visible[fuel.key]
                          ? "series"
                          : "series series-hidden"
                      }
                      d={buildSmoothPath(points)}
                      stroke={fuel.color}
                    />
                  );
                })}
              </g>

              <g className="active-guide">
                <line
                  x1={activeX}
                  x2={activeX}
                  y1={inset.top}
                  y2={height - inset.bottom}
                />
                {fuels.map((fuel) =>
                  visible[fuel.key] ? (
                    <g key={fuel.key}>
                      <circle
                        className="point-halo"
                        cx={activeX}
                        cy={yFor(active[fuel.key])}
                        r={7}
                      />
                      <circle
                        cx={activeX}
                        cy={yFor(active[fuel.key])}
                        r={3.5}
                        fill={fuel.color}
                      />
                    </g>
                  ) : null,
                )}
              </g>
            </svg>
          </div>

          <div className="chart-footer">
            <span>{filtered.length} monthly observations</span>
            <span>National pump price · all seven emirates</span>
          </div>
        </section>

        <section className="current-section" aria-labelledby="current-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">LATEST RECORDED</p>
              <h2 id="current-title">July 2026</h2>
            </div>
            <p>Effective nationwide · price per litre</p>
          </div>
          <div className="price-grid">
            {fuels.map((fuel, index) => {
              const change = latest[fuel.key] - previous[fuel.key];
              return (
                <article className="price-card" key={fuel.key}>
                  <div className="octane">
                    <span>{fuel.name}</span>
                    <b>{fuel.number}</b>
                  </div>
                  <div className="current-price">
                    <span>AED</span>
                    <strong>{latest[fuel.key].toFixed(2)}</strong>
                    <small>/ L</small>
                  </div>
                  <div className="price-change">
                    <span className="down">↓ {Math.abs(change).toFixed(2)}</span>
                    <span>from June</span>
                  </div>
                  <span
                    className="card-rule"
                    style={{ backgroundColor: fuel.color }}
                    aria-hidden="true"
                  />
                  <span className="card-index">0{index + 1}</span>
                </article>
              );
            })}
          </div>
        </section>

        <section className="moments" aria-labelledby="moments-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">THE LONG VIEW</p>
              <h2 id="moments-title">Three moments in the record</h2>
            </div>
            <p>Context behind the curve</p>
          </div>
          <div className="moment-grid">
            <article>
              <span className="moment-year">2015</span>
              <div>
                <h3>Prices meet the market</h3>
                <p>
                  Monthly fuel pricing begins in August, replacing the previous
                  fixed subsidy structure.
                </p>
              </div>
              <span className="moment-tag">DEREGULATION</span>
            </article>
            <article>
              <span className="moment-year">2020</span>
              <div>
                <h3>Nine months held still</h3>
                <p>
                  Prices settle at AED 1.72–1.91 per litre through the sharp
                  pandemic contraction.
                </p>
              </div>
              <span className="moment-tag">PRICE HOLD</span>
            </article>
            <article className="peak">
              <span className="moment-year">2022</span>
              <div>
                <h3>The all-time peak</h3>
                <p>
                  Super 98 reaches AED 4.63 per litre in July—the highest point
                  in the modern monthly record.
                </p>
              </div>
              <span className="moment-tag">JULY / 4.63</span>
            </article>
          </div>
        </section>
      </div>

      <footer>
        <div className="footer-identity">
          <span className="identity-mark light" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <p>UAE Fuel Index</p>
        </div>
        <p className="source-note">
          Historical series compiled from UAE Fuel Price Committee monthly
          announcements and published national records. AED per litre.
        </p>
        <div className="footer-links">
          <a
            href="https://www.moei.gov.ae/"
            target="_blank"
            rel="noreferrer"
          >
            Ministry source ↗
          </a>
          <button onClick={downloadHistory}>Download CSV ↓</button>
        </div>
      </footer>
    </main>
  );
}
