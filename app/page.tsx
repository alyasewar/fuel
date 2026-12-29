"use client";

import { useEffect, useMemo, useState } from "react";
import { Drive, type Car } from "./drive";
import { GRADES, PRICES, years, type Grade } from "./prices";

type Language = "en" | "ar";
const CARS: (Car & { id: string; name: string; year: string; litres: number; grade: Grade })[] = [
  { id: "ls430", name: "Lexus LS 430", year: "2004", litres: 84, grade: "p98", src: "/vehicles/lexus-ls430.webp", tall: 0.301, wheels: [0.235, 0.838] },
  { id: "altima", name: "Nissan Altima", year: "2017", litres: 68, grade: "p91", src: "/vehicles/nissan-altima.webp", tall: 0.304, wheels: [0.218, 0.812] },
  { id: "patrol", name: "Nissan Patrol", year: "2015", litres: 140, grade: "p95", src: "/vehicles/nissan-patrol.webp", tall: 0.394, wheels: [0.216, 0.835] },
];
const LAST = PRICES.length - 1, DATES = PRICES.map((p) => p.date), KEY = "uae-fuel";

const WORDS = {
  en: {
    title: "Fuel", drag: "Drag the car back through the years.", cars: "Car", grade: "Petrol", tank: "Tank", limit: "My limit for a tank", none: "None", history: "Petrol price by month",
    full: (l: number, g: string) => `A full tank of ${l} litres of ${g}`, litre: "a litre", first: "The first month of prices that follow the market.",
    less: (a: string, m: string) => `${a} less than in ${m}`, more: (a: string, m: string) => `${a} more than in ${m}`, same: (m: string) => `The same as in ${m}`,
    within: (n: number) => `Within your limit in ${n} of ${PRICES.length} months.`, by: "What each year cost", if: "Filling up", times: "times a month", most: "cost the most", months: (n: number) => `${n} months`, range: "Lowest and highest price a litre",
    csv: "Download all prices (CSV)", source: "Prices as announced by the UAE Fuel Price Committee, VAT included. This is not an official source.", fewer: "Fewer", moreTimes: "More", language: "Language",
  },
  ar: {
    title: "وقود", drag: "اسحب السيارة لتعود عبر السنين.", cars: "السيارة", grade: "البنزين", tank: "الخزان", limit: "حدّي لتعبئة الخزان", none: "بلا حد", history: "سعر البنزين شهرياً",
    full: (l: number, g: string) => `خزان كامل، ${l} لتراً من ${g}`, litre: "للتر", first: "أول شهر تتبع فيه الأسعار السوق.",
    less: (a: string, m: string) => `أقل بـ ${a} من ${m}`, more: (a: string, m: string) => `أكثر بـ ${a} من ${m}`, same: (m: string) => `مثل ${m}`,
    within: (n: number) => `ضمن حدّك في ${n} من أصل ${PRICES.length} شهراً.`, by: "كم كلّفت كل سنة", if: "عند التعبئة", times: "مرات في الشهر", most: "الأغلى", months: (n: number) => `${n} أشهر`, range: "أدنى وأعلى سعر للتر",
    csv: "تنزيل كل الأسعار (CSV)", source: "الأسعار كما أعلنتها لجنة متابعة أسعار الوقود في الإمارات، شاملة الضريبة. هذا ليس مصدراً رسمياً.", fewer: "أقل", moreTimes: "أكثر", language: "اللغة",
  },
};

function monthName(date: string, language: Language, short = false) { return new Intl.DateTimeFormat(language === "ar" ? "ar-AE-u-nu-latn" : "en-GB", { month: short ? "short" : "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}-01T00:00:00Z`)); }
function money(v: number, language: Language, digits = 2) { const n = v.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits }); return language === "ar" ? `${n} درهم` : `AED ${n}`; }
function download() {
  const rows = ["Month,E-Plus 91 (AED/L),Special 95 (AED/L),Super 98 (AED/L)", ...PRICES.map((p) => [p.date, p.p91, p.p95, p.p98].join(","))], url = URL.createObjectURL(new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8" })), a = document.createElement("a");
  a.href = url; a.download = "uae-petrol-prices.csv"; a.click(); URL.revokeObjectURL(url);
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("en"), [carId, setCarId] = useState("ls430"), [grade, setGrade] = useState<Grade>("p98"), [litres, setLitres] = useState(84), [limit, setLimit] = useState(0), [fills, setFills] = useState(4), [at, setAt] = useState(LAST), [ready, setReady] = useState(false);
  const t = WORDS[language], car = CARS.find((c) => c.id === carId) ?? CARS[0], g = GRADES.find((q) => q.key === grade) ?? GRADES[2], values = useMemo(() => PRICES.map((p) => p[grade]), [grade]);

  // What was chosen last time comes back. A stored value is only used when it still makes sense.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const v = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, unknown>, number = (n: unknown, low: number, high: number) => typeof n === "number" && n >= low && n <= high;
        if (CARS.some((c) => c.id === v.carId)) setCarId(v.carId as string); if (GRADES.some((q) => q.key === v.grade)) setGrade(v.grade as Grade); if (number(v.litres, 30, 160)) setLitres(v.litres as number); if (number(v.limit, 0, 900)) setLimit(v.limit as number); if (number(v.fills, 1, 12)) setFills(v.fills as number); if (v.language === "ar") setLanguage("ar");
      } catch { /* nothing usable was stored */ }
      setReady(true);
    }); return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify({ carId, grade, litres, limit, fills, language })); } catch { /* private window */ } }, [ready, carId, grade, litres, limit, fills, language]);
  useEffect(() => { document.documentElement.lang = language; document.documentElement.dir = language === "ar" ? "rtl" : "ltr"; }, [language]);

  const price = values[at], total = price * litres, other = at === LAST ? LAST - 1 : LAST, gap = total - values[other] * litres, against = monthName(DATES[other], language), compare = Math.abs(gap) < 0.005 ? t.same(against) : (gap < 0 ? t.less : t.more)(money(Math.abs(gap), language), against);
  const low = values.indexOf(Math.min(...values)), high = values.indexOf(Math.max(...values)), marks = [low, high].map((i) => ({ at: i, text: `${values[i].toFixed(2)}  \u2068${monthName(DATES[i], language, true)}\u2069` }));
  const list = useMemo(() => years(grade, litres, fills).reverse(), [grade, litres, fills]), most = Math.max(...list.map((y) => y.cost)), dearest = list.find((y) => y.cost === most), within = limit ? values.filter((v) => v * litres <= limit).length : 0;
  const cap = Math.ceil((Math.max(...values) * litres) / 10) * 10 + 10;

  return (
    <main>
      <section className="now">
        <header>
          <h1>{t.title}</h1>
          <div className="grades" role="group" aria-label={t.grade}>{GRADES.map((q) => <button key={q.key} aria-pressed={q.key === grade} onClick={() => setGrade(q.key)}><b>{q.number}</b>{q.name[language]}</button>)}</div>
          <button className="plain" lang={language === "ar" ? "en" : "ar"} onClick={() => setLanguage(language === "ar" ? "en" : "ar")}>{language === "ar" ? "English" : "العربية"}</button>
        </header>
        <div className="pump">
          <div className="read">
            <p className="month">{monthName(DATES[at], language)}</p>
            <p className="total" dir="ltr"><small>AED</small>{total.toFixed(2)}</p>
            <p className="what">{t.full(litres, `${g.name[language]} ${g.number}`)}{language === "ar" ? "، " : ", "}<b>{price.toFixed(2)}</b> {t.litre}. {compare}.</p>
          </div>
          <div className="set">
            <div className="cars" role="group" aria-label={t.cars}>{CARS.map((c) => (
              // eslint-disable-next-line @next/next/no-img-element
              <button key={c.id} aria-pressed={c.id === carId} onClick={() => { setCarId(c.id); setLitres(c.litres); setGrade(c.grade); }}><img src={c.src} alt="" /><span>{c.name}</span></button>
            ))}</div>
            <label className="slide"><span>{t.tank}</span><input type="range" min={30} max={160} value={litres} onChange={(e) => setLitres(Number(e.target.value))} /><output>{litres} L</output></label>
            <label className="slide"><span>{t.limit}</span><input type="range" min={0} max={cap} step={5} value={Math.min(limit, cap)} onChange={(e) => setLimit(Number(e.target.value))} /><output>{limit ? money(limit, language, 0) : t.none}</output></label>
          </div>
        </div>
        <p className="hint">{limit ? t.within(within) : t.drag}</p>
        <Drive values={values} dates={DATES} limit={limit ? limit / litres : null} at={at} car={car} marks={marks} label={t.history} say={`${monthName(DATES[at], language)}, ${price.toFixed(2)} ${t.litre}, ${money(total, language)}`} onMove={setAt} />
      </section>

      <section className="years">
        <div className="ask"><h2>{t.by}</h2>
          <p>{t.if} <span className="step"><button aria-label={t.fewer} disabled={fills <= 1} onClick={() => setFills(fills - 1)}>−</button><b aria-live="polite">{fills}</b><button aria-label={t.moreTimes} disabled={fills >= 12} onClick={() => setFills(fills + 1)}>+</button></span> {t.times}</p></div>
        <table><thead className="unseen"><tr><th>{language === "ar" ? "السنة" : "Year"}</th><th>{language === "ar" ? "التكلفة" : "Cost"}</th><th>{t.by}</th><th>{t.range}</th></tr></thead><tbody>{list.map((y) => (
          <tr key={y.year} className={y === dearest ? "most" : ""}><th scope="row">{y.year}</th><td className="cost">{money(y.cost, language, 0)}</td><td className="bar"><i style={{ width: `${(y.cost / most) * 100}%` }} />{y.months < 12 ? <em>{t.months(y.months)}</em> : null}</td><td className="range" dir="ltr">{y.low.toFixed(2)} – {y.high.toFixed(2)}</td></tr>
        ))}</tbody></table>
        <footer><p>{t.source}</p><button className="plain" onClick={download}>{t.csv}</button></footer>
      </section>
    </main>
  );
}
