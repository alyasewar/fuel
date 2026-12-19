"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type FuelKey = "p91" | "p95" | "p98";
type RangeKey = "1Y" | "5Y" | "ALL";
type Language = "en" | "ar";
type ViewMode = "atlas" | "tracker";
type VehicleKey = "ls430" | "altima" | "patrol";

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
  { date: "2026-08", p91: 3.41, p95: 3.49, p98: 3.6 },
  { date: "2026-09", p91: 3.61, p95: 3.69, p98: 3.8 },
  { date: "2026-10", p91: 4.21, p95: 4.28, p98: 4.4 },
  { date: "2026-11", p91: 3.97, p95: 4.04, p98: 4.16 },
  { date: "2026-12", p91: 3.09, p95: 3.16, p98: 3.28 },
];

const fuels: {
  key: FuelKey;
  number: string;
  name: string;
  nameAr: string;
  color: string;
}[] = [
  {
    key: "p91",
    number: "91",
    name: "E-Plus",
    nameAr: "إي بلس",
    color: "#131411",
  },
  {
    key: "p95",
    number: "95",
    name: "Special",
    nameAr: "خصوصي",
    color: "#3157d5",
  },
  {
    key: "p98",
    number: "98",
    name: "Super",
    nameAr: "سوبر",
    color: "#d84a32",
  },
];

const vehicles: {
  key: VehicleKey;
  make: string;
  model: string;
  year: string;
  detail: string;
  detailAr: string;
  tankLitres: number;
  fuelKey: FuelKey;
  image: string;
}[] = [
  {
    key: "ls430",
    make: "Lexus",
    model: "LS 430",
    year: "2004",
    detail: "V8 · Silver",
    detailAr: "V8 · فضي",
    tankLitres: 84,
    fuelKey: "p98",
    image: "/vehicles/lexus-ls430.png",
  },
  {
    key: "altima",
    make: "Nissan",
    model: "Altima SV",
    year: "2017",
    detail: "2.5 · Silver",
    detailAr: "2.5 · فضي",
    tankLitres: 68,
    fuelKey: "p91",
    image: "/vehicles/nissan-altima.png",
  },
  {
    key: "patrol",
    make: "Nissan",
    model: "Patrol Y62",
    year: "2015",
    detail: "V8 · Gold",
    detailAr: "V8 · ذهبي",
    tankLitres: 140,
    fuelKey: "p95",
    image: "/vehicles/nissan-patrol.png",
  },
];

const rangeMonths: Record<RangeKey, number> = {
  "1Y": 12,
  "5Y": 60,
  ALL: Number.POSITIVE_INFINITY,
};

const rangeLabels: { value: RangeKey; label: string; labelAr: string }[] = [
  { value: "1Y", label: "1Y", labelAr: "سنة" },
  { value: "5Y", label: "5Y", labelAr: "٥ سنوات" },
  { value: "ALL", label: "All time", labelAr: "كل المدة" },
];

function parseMonth(value: string) {
  return new Date(`${value}-01T00:00:00Z`);
}

/** New prices start on the 1st, so the next check follows the last month we have. */
function nextCheck(language: Language) {
  const [year, month] = prices[prices.length - 1].date.split("-").map(Number);
  return new Intl.DateTimeFormat(language === "ar" ? "ar-AE-u-nu-arab" : "en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month, 1)));
}

function monthLabel(value: string, language: Language) {
  return new Intl.DateTimeFormat(language === "ar" ? "ar-AE" : "en-AE", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parseMonth(value));
}

function shortMonthLabel(value: string, language: Language) {
  return new Intl.DateTimeFormat(language === "ar" ? "ar-AE" : "en-AE", {
    month: "short",
    year: "2-digit",
    timeZone: "UTC",
  }).format(parseMonth(value));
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

function FuelTrackerLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`fuel-logo ${compact ? "compact" : ""}`}>
      <svg
        className="fuel-logo-mark"
        viewBox="0 0 64 72"
        role="img"
        aria-label="Fuel Tracker"
      >
        <path
          d="M32 3C23 17 11 31 11 45c0 14 9.4 24 21 24s21-10 21-24C53 31 41 17 32 3Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M17 53c4.2 7.2 13 10.4 21 7.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M7 67 27 47"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="31" cy="43" r="9" fill="var(--color-canvas)" stroke="currentColor" strokeWidth="3" />
        <circle cx="31" cy="43" r="5" fill="var(--color-active)" />
      </svg>
      <span className="fuel-logo-type">Fuel Tracker</span>
    </span>
  );
}

function TrackerView({ language }: { language: Language }) {
  const [vehicleKey, setVehicleKey] = useState<VehicleKey>("ls430");
  const [fuelKey, setFuelKey] = useState<FuelKey>("p98");
  const [targetCost, setTargetCost] = useState(165);
  const [saved, setSaved] = useState(false);
  const isArabic = language === "ar";
  const latest = prices.at(-1)!;
  const previous = prices.at(-2)!;
  const vehicle = vehicles.find((item) => item.key === vehicleKey)!;
  const tankLitres = vehicle.tankLitres;
  const fuel = fuels.find((item) => item.key === fuelKey)!;
  const currentCost = latest[fuelKey] * tankLitres;
  const previousCost = previous[fuelKey] * tankLitres;
  const monthlyDelta = currentCost - previousCost;
  const targetDelta = currentCost - targetCost;
  const monthPercent = (monthlyDelta / previousCost) * 100;
  const signal =
    currentCost <= targetCost
      ? "fill"
      : monthlyDelta < 0
        ? "wait"
        : "soon";
  const signalFill = Math.max(
    58,
    Math.min(88, (targetCost / Math.max(currentCost, 1)) * 82),
  );

  useEffect(() => {
    const stored = window.localStorage.getItem("uae-fuel-tracker");
    if (!stored) return;
    try {
      const value = JSON.parse(stored) as {
        vehicleKey?: VehicleKey;
        fuelKey?: FuelKey;
        targetCost?: number;
      };
      const frame = window.requestAnimationFrame(() => {
        if (
          value.vehicleKey &&
          vehicles.some((item) => item.key === value.vehicleKey)
        ) {
          setVehicleKey(value.vehicleKey);
        }
        if (value.fuelKey && fuels.some((item) => item.key === value.fuelKey)) {
          setFuelKey(value.fuelKey);
        }
        if (typeof value.targetCost === "number") {
          setTargetCost(value.targetCost);
        }
      });
      return () => window.cancelAnimationFrame(frame);
    } catch {
      // Ignore malformed local preferences and keep the useful defaults.
    }
  }, []);

  const saveTracker = () => {
    window.localStorage.setItem(
      "uae-fuel-tracker",
      JSON.stringify({ vehicleKey, fuelKey, targetCost }),
    );
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };

  const chooseVehicle = (nextVehicle: (typeof vehicles)[number]) => {
    setVehicleKey(nextVehicle.key);
    setFuelKey(nextVehicle.fuelKey);
    setSaved(false);
  };

  const trackerCopy = isArabic
    ? {
        kicker: "٠٢ / حاسبة التعبئة الشخصية",
        title: "اعرف التكلفة قبل المضخة.",
        intro:
          "اختر سيارتك والوقود المناسب. يحوّل المتتبع سعة المصنع وكل تحديث شهري إلى قرار شخصي.",
        live: "إشارة السعر مباشرة",
        vehicle: "اختر سيارتك",
        factoryTank: "سعة المصنع",
        preferred: "الوقود المقترح",
        grade: "نوع الوقود",
        tank: "سعة الخزان",
        target: "الهدف",
        current: "تكلفة الخزان الآن",
        fullTank: "خزان ممتلئ اليوم",
        below: "أقل من هدفك المحفوظ",
        above: "أعلى من هدفك المحفوظ",
        signal: "إشارة التعبئة",
        versus: "مقارنة بالشهر الماضي",
        fill: "عبّئ الآن",
        wait: "انتظر إن استطعت",
        soon: "عبّئ قريباً",
        fillNote: "سعرك المستهدف أصبح في المتناول.",
        waitNote: "السعر ينخفض، لكنه ما زال أعلى من هدفك.",
        soonNote: "السعر يرتفع؛ التعبئة المبكرة قد تكون أوفر.",
        save: "احفظ المتتبع",
        saved: "تم الحفظ",
        next: `التحديث القادم / ${nextCheck(language)}`,
      }
    : {
        kicker: "02 / Personal fill-up calculator",
        title: "Know the cost before the pump.",
        intro:
          "Choose your car and preferred grade. The tracker uses its factory capacity to turn every UAE price update into a personal decision.",
        live: "Price signal is live",
        vehicle: "Choose your car",
        factoryTank: "Factory tank",
        preferred: "Suggested grade",
        grade: "Fuel grade",
        tank: "Tank capacity",
        target: "Target",
        current: "Current full tank",
        fullTank: "A full tank today",
        below: "below your saved target",
        above: "over your saved target",
        signal: "Fill signal",
        versus: "vs. last month",
        fill: "Fill now",
        wait: "Wait if you can",
        soon: "Fill soon",
        fillNote: "Your target is already within reach.",
        waitNote: "Prices are falling, but your target is not here yet.",
        soonNote: "Prices are moving up; filling earlier may cost less.",
        save: "Save tracker",
        saved: "Tracker saved",
        next: `Next check / ${nextCheck(language)}`,
      };

  const recommendation =
    signal === "fill"
      ? trackerCopy.fill
      : signal === "wait"
        ? trackerCopy.wait
        : trackerCopy.soon;
  const recommendationNote =
    signal === "fill"
      ? trackerCopy.fillNote
      : signal === "wait"
        ? trackerCopy.waitNote
        : trackerCopy.soonNote;

  return (
    <div className="tracker-shell view-enter">
      <header className="tracker-hero">
        <div className="tracker-hero-title">
          <p className="tracker-kicker">{trackerCopy.kicker}</p>
          <h1>{trackerCopy.title}</h1>
        </div>
        <div className="tracker-intro">
          <p>{trackerCopy.intro}</p>
          <span>
            <i aria-hidden="true" />
            {trackerCopy.live}
          </span>
        </div>
      </header>

      <section className="vehicle-selector" aria-label={trackerCopy.vehicle}>
        <div className="vehicle-stage">
          <div className="vehicle-stage-meta">
            <span>{trackerCopy.vehicle}</span>
            <strong>
              {vehicle.year} {vehicle.make} {vehicle.model}
            </strong>
            <small>
              {isArabic ? vehicle.detailAr : vehicle.detail} · {trackerCopy.factoryTank} {vehicle.tankLitres} L
            </small>
          </div>
          <div className="road-scene" aria-live="polite">
            <span className="road-dashes" aria-hidden="true" />
            <span className="fuel-beacon" aria-hidden="true">
              <i />
            </span>
            {/* The car cutouts are already optimized local assets. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={vehicle.key}
              className="moving-vehicle"
              src={vehicle.image}
              alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
            />
          </div>
        </div>
        <div className="vehicle-list" role="list">
          {vehicles.map((item, index) => (
            <button
              key={item.key}
              className={vehicleKey === item.key ? "active" : ""}
              onClick={() => chooseVehicle(item)}
              aria-pressed={vehicleKey === item.key}
            >
              <span>0{index + 1}</span>
              <strong>{item.model}</strong>
              <small>{item.year} · {isArabic ? item.detailAr : item.detail}</small>
              <b aria-hidden="true">↗</b>
            </button>
          ))}
        </div>
      </section>

      <section className="tracker-controls" aria-label={trackerCopy.grade}>
        <div className="tracker-grade-control">
          <span>{trackerCopy.grade}</span>
          <div role="group" aria-label={trackerCopy.grade}>
            {fuels.map((item) => (
              <button
                key={item.key}
                className={fuelKey === item.key ? "active" : ""}
                style={
                  {
                    "--fuel-color": item.color,
                  } as React.CSSProperties
                }
                onClick={() => setFuelKey(item.key)}
                aria-pressed={fuelKey === item.key}
              >
                {item.number}
              </button>
            ))}
          </div>
        </div>

        <div className="tank-control" aria-label={`${trackerCopy.tank}: ${tankLitres} L`}>
          <span>{trackerCopy.tank}</span>
          <div>
            <strong>{tankLitres} L</strong>
            <small>{trackerCopy.factoryTank}</small>
          </div>
        </div>

        <label className="target-control">
          <span>{trackerCopy.target}</span>
          <div>
            <small>AED</small>
            <input
              type="number"
              min="30"
              max="600"
              value={targetCost}
              onChange={(event) => setTargetCost(Number(event.target.value))}
            />
          </div>
        </label>
      </section>

      <section className="tracker-result">
        <div className="cost-panel">
          <div className="result-heading">
            <span>
              {trackerCopy.current} /{" "}
              {isArabic ? fuel.nameAr : fuel.name} {fuel.number}
            </span>
            <span>
              {tankLitres} L × AED {latest[fuelKey].toFixed(2)}
            </span>
          </div>
          <div className="current-cost" key={`${fuelKey}-${tankLitres}`}>
            <small>AED</small>
            <strong>{currentCost.toFixed(2)}</strong>
          </div>
          <div
            className={`target-delta ${targetDelta <= 0 ? "under" : "over"}`}
          >
            <strong>
              {targetDelta <= 0 ? "↓" : "↑"} AED{" "}
              {Math.abs(targetDelta).toFixed(2)}
            </strong>
            <span>
              {targetDelta <= 0 ? trackerCopy.below : trackerCopy.above}
            </span>
          </div>
        </div>

        <div className="signal-panel">
          <div className="result-heading">
            <span>{trackerCopy.signal}</span>
            <span>
              {trackerCopy.versus} {monthPercent > 0 ? "+" : ""}
              {monthPercent.toFixed(1)}%
            </span>
          </div>
          <div className="signal-core">
            <div className="signal-rail">
              <div
                className={`signal-fill signal-${signal}`}
                style={{ width: `${signalFill}%` }}
              >
                <span>{recommendation}</span>
              </div>
              <div className="signal-reserve" aria-hidden="true" />
            </div>
            <div className="signal-note">
              <p>{recommendationNote}</p>
              <small>
                {isArabic
                  ? "تتحدّث الإشارة مع كل إصدار شهري للأسعار."
                  : "Signal updates with every UAE monthly price release."}
              </small>
            </div>
          </div>
          <div className="signal-actions">
            <span>{trackerCopy.next}</span>
            <button onClick={saveTracker} className={saved ? "saved" : ""}>
              {saved ? trackerCopy.saved : trackerCopy.save}{" "}
              <b aria-hidden="true">{saved ? "✓" : "↗"}</b>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [viewMode, setViewMode] = useState<ViewMode>("tracker");
  const [range, setRange] = useState<RangeKey>("ALL");
  const [activeFuel, setActiveFuel] = useState<FuelKey>("p95");
  const [isInspecting, setIsInspecting] = useState(false);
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
  const isArabic = language === "ar";

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setActiveIndex(filtered.length - 1);
      setIsInspecting(false);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [filtered]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [isArabic, language]);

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
  const activeY = yFor(active[activeFuel]);
  const activeFuelMeta = fuels.find((fuel) => fuel.key === activeFuel)!;
  const tooltipFlips = activeX > width * 0.76;
  const yTicks = Array.from({ length: 5 }, (_, index) =>
    Number((high - (spread * index) / 4).toFixed(2)),
  );
  const xTicks = Array.from({ length: 5 }, (_, index) =>
    Math.round(((filtered.length - 1) * index) / 4),
  );

  const moveActiveFromPointer = (clientX: number, clientY?: number) => {
    const bounds = chartRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const local = ((clientX - bounds.left) / bounds.width) * width;
    const ratio = (local - inset.left) / plotWidth;
    const nextIndex = Math.max(
      0,
      Math.min(filtered.length - 1, Math.round(ratio * (filtered.length - 1))),
    );
    setActiveIndex(nextIndex);

    if (typeof clientY === "number") {
      const localY = ((clientY - bounds.top) / bounds.height) * height;
      const candidates = fuels.filter((fuel) => visible[fuel.key]);
      const nearest = candidates.reduce((closest, fuel) => {
        const distance = Math.abs(yFor(filtered[nextIndex][fuel.key]) - localY);
        return distance < closest.distance ? { fuel, distance } : closest;
      }, {
        fuel: candidates[0] ?? fuels[1],
        distance: Number.POSITIVE_INFINITY,
      });
      setActiveFuel(nearest.fuel.key);
    }

    setIsInspecting(true);
  };

  const toggleFuel = (key: FuelKey) => {
    setVisible((current) => {
      const enabledCount = Object.values(current).filter(Boolean).length;
      if (current[key] && enabledCount === 1) return current;
      return { ...current, [key]: !current[key] };
    });
  };

  const copy = isArabic
    ? {
        navLabel: "التنقل الرئيسي",
        brand: "مؤشر وقود الإمارات",
        atlas: "أطلس الأسعار التاريخي · درهم/لتر",
        eyebrow: "السجل الوطني · ٢٠١٥—٢٠٢٦ / ٠١",
        body: "السجل الشهري الرسمي لأسعار إي بلس 91، خصوصي 95، وسوبر 98 في دولة الإمارات.",
        swipe: "اسحب للاستكشاف",
        current: "السعر الحالي",
        vat: "شامل الضريبة",
        perLitre: "درهم/لتر",
        chartKicker: "المسار التاريخي / ٠٢",
        rangeLabel: "اختر المدة التاريخية",
        gradeLabel: "درجات الوقود",
        drag: "اسحب أو مرّر عبر الرسم لقراءة أي شهر",
        keyboard: "لوحة المفاتيح: ← → · Shift للتنقل ١٢ شهراً",
        source: "المصدر / لجنة أسعار الوقود الإماراتية",
        export: "تصدير CSV",
        title: "عقدٌ من أسعار الوقود.",
      }
    : {
        navLabel: "Primary navigation",
        brand: "UAE Fuel Index",
        atlas: "Historical price atlas · AED/L",
        eyebrow: "01 / National price record · 2015—2026",
        body: "Every official monthly price for E-Plus 91, Special 95 and Super 98—made tactile, comparable and quick to read.",
        swipe: "Swipe to explore",
        current: "Current price",
        vat: "VAT included",
        perLitre: "AED/L",
        chartKicker: "02 / Price path",
        rangeLabel: "Select historical range",
        gradeLabel: "Fuel grades",
        drag: "Drag or swipe across the plot to read any month",
        keyboard: "Keyboard: ← → · Shift for 12 months",
        source: "Source / UAE Fuel Price Committee",
        export: "Export CSV",
        title: "A decade at the pump.",
      };

  return (
    <main
      className={`fuel-atlas ${isArabic ? "is-arabic" : ""}`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <nav className="atlas-topbar" aria-label={copy.navLabel}>
        <a
          className="atlas-brand"
          href="#top"
          aria-label={copy.brand}
          dir="ltr"
        >
          <FuelTrackerLogo compact />
        </a>
        <div
          className={`mode-control ${viewMode === "tracker" ? "tracker-active" : ""}`}
          role="group"
          aria-label={isArabic ? "اختر العرض" : "Choose view"}
          dir="ltr"
        >
          <span className="mode-thumb" aria-hidden="true" />
          <button
            onClick={() => setViewMode("atlas")}
            aria-pressed={viewMode === "atlas"}
          >
            {isArabic ? "أطلس الأسعار" : "Price atlas"}
          </button>
          <button
            onClick={() => setViewMode("tracker")}
            aria-pressed={viewMode === "tracker"}
          >
            {isArabic ? "متتبع الخزان" : "Tank tracker"}
          </button>
        </div>
        <div
          className={`language-control ${isArabic ? "arabic-active" : ""}`}
          role="group"
          aria-label="Language"
          dir="ltr"
        >
          <span className="language-thumb" aria-hidden="true" />
          <button
            className={!isArabic ? "active" : ""}
            onClick={() => setLanguage("en")}
            aria-pressed={!isArabic}
          >
            EN
          </button>
          <button
            className={`arabic-label ${isArabic ? "active" : ""}`}
            onClick={() => setLanguage("ar")}
            aria-pressed={isArabic}
          >
            العربية
          </button>
        </div>
      </nav>

      {viewMode === "tracker" ? (
        <TrackerView language={language} />
      ) : (
      <div id="top" className="atlas-shell view-enter">
        <header className="atlas-hero">
          <div className="atlas-hero-copy">
            <div>
              <p className="atlas-kicker">{copy.eyebrow}</p>
              <h1>
                {isArabic ? (
                  <>
                    عقدٌ من أسعار
                    <br />
                    الوقود.
                  </>
                ) : (
                  <>
                    A decade at
                    <br />
                    the pump.
                  </>
                )}
              </h1>
            </div>
            <div className="atlas-intro">
              <p>{copy.body}</p>
              <span>
                {copy.swipe} <b aria-hidden="true">→</b>
              </span>
            </div>
          </div>

          <div className="latest-panel">
            <div className="latest-heading">
              <span>{monthLabel(latest.date, language)}</span>
              <span>{copy.vat}</span>
            </div>
            <div className="latest-list" role="group" aria-label={copy.gradeLabel}>
              {fuels.map((fuel) => (
                <button
                  key={fuel.key}
                  className={`latest-row ${
                    visible[fuel.key] ? "" : "is-muted"
                  }`}
                  style={
                    {
                      "--fuel-color": fuel.color,
                    } as React.CSSProperties
                  }
                  onClick={() => toggleFuel(fuel.key)}
                  aria-pressed={visible[fuel.key]}
                >
                  <span className="latest-name">
                    {isArabic ? fuel.nameAr : fuel.name}{" "}
                    <b>{fuel.number}</b>
                  </span>
                  <strong>{latest[fuel.key].toFixed(2)}</strong>
                  <small>{copy.perLitre}</small>
                </button>
              ))}
            </div>
          </div>
        </header>

        <section className="atlas-chart" aria-labelledby="history-title">
          <div className="chart-toolbar">
            <h2 id="history-title">{copy.chartKicker}</h2>

            <div
              className="grade-legend"
              role="group"
              aria-label={copy.gradeLabel}
            >
              {fuels.map((fuel) => (
                <button
                  key={fuel.key}
                  className={visible[fuel.key] ? "active" : ""}
                  style={
                    {
                      "--fuel-color": fuel.color,
                    } as React.CSSProperties
                  }
                  onClick={() => toggleFuel(fuel.key)}
                  aria-pressed={visible[fuel.key]}
                >
                  <i aria-hidden="true" />
                  <span>
                    {isArabic ? fuel.nameAr : fuel.name} {fuel.number}
                  </span>
                </button>
              ))}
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
              aria-label={copy.rangeLabel}
              dir="ltr"
            >
              <span className="range-slider" aria-hidden="true" />
              {rangeLabels.map((item) => (
                <button
                  key={item.value}
                  className={range === item.value ? "active" : ""}
                  onClick={() => {
                    setRange(item.value);
                    setIsInspecting(false);
                  }}
                  aria-pressed={range === item.value}
                >
                  {isArabic ? item.labelAr : item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="chart-plot">
            <div
              className={`point-tooltip ${
                isInspecting ? "is-visible" : ""
              } ${tooltipFlips ? "flip" : ""}`}
              style={
                {
                  "--tooltip-x": `${(activeX / width) * 100}%`,
                  "--tooltip-y": `${(activeY / height) * 100}%`,
                  "--fuel-color": activeFuelMeta.color,
                } as React.CSSProperties
              }
              aria-live="polite"
            >
              <p>{monthLabel(active.date, language)}</p>
              <div>
                <i aria-hidden="true" />
                <span>
                  {isArabic ? activeFuelMeta.nameAr : activeFuelMeta.name}{" "}
                  {activeFuelMeta.number}
                </span>
                <strong>{active[activeFuel].toFixed(2)}</strong>
                <small>{copy.perLitre}</small>
              </div>
            </div>

            <svg
              ref={chartRef}
              className="price-chart"
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label={`${monthLabel(active.date, language)}. ${active.p91.toFixed(2)}, ${active.p95.toFixed(2)}, ${active.p98.toFixed(2)} ${copy.perLitre}.`}
              tabIndex={0}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                moveActiveFromPointer(event.clientX, event.clientY);
              }}
              onPointerMove={(event) => {
                if (
                  event.pointerType === "mouse" ||
                  event.currentTarget.hasPointerCapture(event.pointerId)
                ) {
                  moveActiveFromPointer(event.clientX, event.clientY);
                }
              }}
              onPointerUp={(event) => {
                if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                  event.currentTarget.releasePointerCapture(event.pointerId);
                }
              }}
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft") {
                  event.preventDefault();
                  const step = event.shiftKey ? 12 : 1;
                  setActiveIndex((index) => Math.max(0, index - step));
                  setIsInspecting(true);
                }
                if (event.key === "ArrowRight") {
                  event.preventDefault();
                  const step = event.shiftKey ? 12 : 1;
                  setActiveIndex((index) =>
                    Math.min(filtered.length - 1, index + step),
                  );
                  setIsInspecting(true);
                }
                if (event.key === "Home") {
                  setActiveIndex(0);
                  setIsInspecting(true);
                }
                if (event.key === "End") {
                  setActiveIndex(filtered.length - 1);
                  setIsInspecting(true);
                }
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
                      {shortMonthLabel(filtered[tick].date, language)}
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
                          ? `series ${
                              isInspecting && activeFuel === fuel.key
                                ? "series-selected"
                                : ""
                            } ${
                              isInspecting && activeFuel !== fuel.key
                                ? "series-dimmed"
                                : ""
                            }`
                          : "series series-hidden"
                      }
                      d={buildSmoothPath(points)}
                      stroke={fuel.color}
                    />
                  );
                })}
              </g>

              <g
                className={`active-guide ${
                  isInspecting ? "is-visible" : ""
                }`}
              >
                <line
                  x1={activeX}
                  x2={activeX}
                  y1={inset.top}
                  y2={height - inset.bottom}
                />
                <circle
                  className="point-halo"
                  cx={activeX}
                  cy={activeY}
                  r={8}
                />
                <circle
                  cx={activeX}
                  cy={activeY}
                  r={4.25}
                  fill={activeFuelMeta.color}
                />
              </g>
            </svg>
          </div>

          <div className="chart-footer">
            <div className="swipe-instruction">
              <i aria-hidden="true" />
              <p>
                {copy.drag}
                <span>{copy.keyboard}</span>
              </p>
            </div>
            <div className="chart-actions">
              <a
                href="https://www.moei.gov.ae/"
                target="_blank"
                rel="noreferrer"
              >
                {copy.source}
              </a>
              <button onClick={downloadHistory}>
                {copy.export} <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        </section>
      </div>
      )}
    </main>
  );
}
