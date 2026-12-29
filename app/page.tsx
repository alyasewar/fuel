"use client";

import { useEffect, useMemo, useState } from "react";
import { Against, History } from "./charts";
import { GRADES, OIL, PRICES, change, follow, type Grade } from "./prices";

type Language = "en" | "ar";
const LAST = PRICES.length - 1, DATES = PRICES.map((p) => p.date), YEARS = [...new Set(DATES.map((d) => d.slice(0, 4)))].reverse();
const EVENTS = ["2015-08", "2016-03", "2020-04", "2022-07", "2026-04", "2026-12"].map((d) => DATES.indexOf(d));

const WORDS = {
  en: {
    title: "Petrol prices in the UAE", language: "Language", grade: "Petrol", litre: "dirhams a litre",
    up: (n: number, m: string) => `${n} fils more than ${m}`, down: (n: number, m: string) => `${n} fils less than ${m}`, same: (m: string) => `Same as ${m}`,
    history: "Since 2015", historySay: "Petrol price by month",
    events: ["Petrol starts to follow the world market. Before this the government set the price.", "The lowest price so far, after oil fell to about $32 a barrel.", "Held at one price for 11 months during the pandemic.", "The highest price so far, five months after Russia invaded Ukraine.", "The biggest rise in one month. War closed the Strait of Hormuz and oil passed $100.", "The biggest fall in one month, as oil came back below $100."],
    oil: "It follows oil, a month late",
    oilText: (fils: number, r: string) => [`A committee sets the price at the end of each month, from the world price of oil in that month. So December's petrol is November's oil.`, `Each dot is one month. When a barrel costs $10 more, a litre costs about ${fils} fils more the month after.`, `The dots sit close to the line: the correlation is ${r}, where 1 would be a perfect match. The hollow dots are the months when the price was held, and are left out of the sum.`],
    reading: (m: string, oil: string, price: string) => `${m}: ${price} a litre, after oil at $${oil}`,
    across: "Brent oil the month before, a barrel", upAxis: "Dirhams a litre", oilSay: "Petrol price against the price of oil the month before",
    all: "Every price", low: "Lowest", high: "Highest", year: "Year", csv: "Download as CSV",
    source: "Petrol prices as announced by the UAE Fuel Price Committee, with VAT. Oil is the monthly average of Brent from the U.S. Energy Information Administration. This is not an official page.",
  },
  ar: {
    title: "أسعار البنزين في الإمارات", language: "اللغة", grade: "البنزين", litre: "درهم للتر",
    up: (n: number, m: string) => `أكثر بـ ${n} فلساً من ${m}`, down: (n: number, m: string) => `أقل بـ ${n} فلساً من ${m}`, same: (m: string) => `مثل ${m}`,
    history: "منذ 2015", historySay: "سعر البنزين شهرياً",
    events: ["بدأ سعر البنزين يتبع السوق العالمي. قبل ذلك كانت الحكومة تحدد سعراً ثابتاً.", "أدنى سعر حتى الآن، بعد أن هبط النفط إلى نحو 32 دولاراً للبرميل.", "ثُبّت السعر 11 شهراً خلال الجائحة.", "أعلى سعر حتى الآن، بعد خمسة أشهر من الغزو الروسي لأوكرانيا.", "أكبر ارتفاع في شهر واحد. أغلقت الحرب مضيق هرمز وتجاوز النفط 100 دولار.", "أكبر انخفاض في شهر واحد، مع عودة النفط إلى ما دون 100 دولار."],
    oil: "يتبع النفط بعد شهر",
    oilText: (fils: number, r: string) => [`تحدد لجنة السعر في نهاية كل شهر بحسب سعر النفط العالمي في ذلك الشهر. فبنزين ديسمبر هو نفط نوفمبر.`, `كل نقطة تمثل شهراً. عندما يزيد البرميل 10 دولارات، يزيد اللتر نحو ${fils} فلساً في الشهر التالي.`, `النقاط قريبة من الخط: معامل الارتباط ${r}، والتطابق التام هو 1. النقاط المفرغة هي أشهر تثبيت السعر، ولا تدخل في الحساب.`],
    reading: (m: string, oil: string, price: string) => `${m}: ${price} للتر، بعد نفط بسعر ${oil} دولاراً`,
    across: "نفط برنت في الشهر السابق، للبرميل", upAxis: "درهم للتر", oilSay: "سعر البنزين مقابل سعر النفط في الشهر السابق",
    all: "كل الأسعار", low: "الأدنى", high: "الأعلى", year: "السنة", csv: "تنزيل بصيغة CSV",
    source: "أسعار البنزين كما أعلنتها لجنة متابعة أسعار الوقود في الإمارات، شاملة الضريبة. النفط هو المتوسط الشهري لخام برنت من إدارة معلومات الطاقة الأمريكية. هذه ليست صفحة رسمية.",
  },
};

function monthName(date: string, language: Language, style: "full" | "month" | "short" = "full") {
  const options: Intl.DateTimeFormatOptions = style === "full" ? { month: "long", year: "numeric" } : { month: style === "month" ? "long" : "short" };
  return new Intl.DateTimeFormat(language === "ar" ? "ar-AE-u-nu-latn" : "en-GB", { ...options, timeZone: "UTC" }).format(new Date(`${date}-01T00:00:00Z`));
}
function download() {
  const rows = ["Month,E-Plus 91 (AED/L),Special 95 (AED/L),Super 98 (AED/L),Brent the month before (USD/barrel)", ...PRICES.map((p, i) => [p.date, p.p91, p.p95, p.p98, OIL[i]].join(","))];
  const url = URL.createObjectURL(new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8" })), a = document.createElement("a");
  a.href = url; a.download = "uae-petrol-prices.csv"; a.click(); URL.revokeObjectURL(url);
}
/** White at the lowest price, through yellow, to red at the highest. */
function heat(t: number) {
  const stops = [[255, 250, 219], [255, 214, 10], [240, 130, 30], [196, 42, 22]], p = Math.min(2.999, Math.max(0, t) * 3), i = Math.floor(p);
  return { background: `rgb(${stops[i].map((v, k) => Math.round(v + (stops[i + 1][k] - v) * (p - i))).join(" ")})`, color: t > 0.82 ? "#fff" : undefined };
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("en"), [grade, setGrade] = useState<Grade>("p95"), [at, setAt] = useState(LAST);
  const t = WORDS[language], values = useMemo(() => PRICES.map((p) => p[grade]), [grade]), fit = useMemo(() => follow(grade), [grade]);
  const low = Math.min(...values), high = Math.max(...values), name = monthName(DATES[at], language), g = GRADES.find((q) => q.key === grade)!;
  useEffect(() => { document.documentElement.lang = language; document.documentElement.dir = language === "ar" ? "rtl" : "ltr"; }, [language]);

  const moved = (i: number, key: Grade) => { const by = change(i, key), before = i ? monthName(DATES[i - 1], language, "month") : ""; return !i ? "" : by > 0 ? t.up(by, before) : by < 0 ? t.down(-by, before) : t.same(before); };
  return (
    <main>
      <section className="top">
        <header><h1>{t.title}</h1><button className="plain" lang={language === "ar" ? "en" : "ar"} onClick={() => setLanguage(language === "ar" ? "en" : "ar")}>{language === "ar" ? "English" : "العربية"}</button></header>
        <p className="month">{monthName(DATES[LAST], language)}</p>
        <div className="grades" role="group" aria-label={t.grade}>{GRADES.map((q) => (
          <button key={q.key} aria-pressed={q.key === grade} onClick={() => setGrade(q.key)}>
            <span className="name">{q.name[language]} {q.number}</span><b>{PRICES[LAST][q.key].toFixed(2)}</b><span>{t.litre}</span><span className="moved">{moved(LAST, q.key)}</span>
          </button>
        ))}</div>
      </section>

      <section>
        <div className="head"><h2>{t.history}</h2><p className="reading"><span>{g.name[language]} {g.number}{language === "ar" ? "، " : ", "}{name}</span> <b>{values[at].toFixed(2)}</b> <span>{moved(at, grade)}</span></p></div>
        <History values={values} dates={DATES} at={at} onPick={setAt} marks={EVENTS} label={t.historySay} say={`${name}, ${values[at].toFixed(2)} ${t.litre}`} />
        <ol className="events">{EVENTS.map((i, k) => <li key={i}><button aria-pressed={i === at} onClick={() => setAt(i)}><span className="when">{monthName(DATES[i], language)}</span><b>{values[i].toFixed(2)}</b><span>{t.events[k]}</span></button></li>)}</ol>
      </section>

      <section className="oil">
        <div><h2>{t.oil}</h2>{t.oilText(Math.round(fit.slope * 1000), fit.r.toFixed(2)).map((p) => <p key={p}>{p}</p>)}</div>
        <div><p className="reading" aria-live="polite">{t.reading(name, OIL[at].toFixed(0), values[at].toFixed(2))}</p>
          <Against values={values} dates={DATES} at={at} onPick={setAt} line={fit} label={t.oilSay} across={t.across} up={t.upAxis} /></div>
      </section>

      <section>
        <div className="head"><h2>{t.all}</h2><p className="scale"><span>{t.low} {low.toFixed(2)}</span><i /><span>{t.high} {high.toFixed(2)}</span></p></div>
        <table>
          <thead><tr><th><span className="unseen">{t.year}</span></th>{Array.from({ length: 12 }, (_, m) => <th key={m} scope="col"><span className="wide">{monthName(`2026-${String(m + 1).padStart(2, "0")}`, language, "short")}</span><span className="narrow" aria-hidden="true">{m + 1}</span></th>)}</tr></thead>
          <tbody>{YEARS.map((year) => <tr key={year}><th scope="row">{year}</th>{Array.from({ length: 12 }, (_, m) => {
            const i = DATES.indexOf(`${year}-${String(m + 1).padStart(2, "0")}`);
            return <td key={m} className={i === at ? "here" : ""} style={i < 0 ? undefined : heat((values[i] - low) / (high - low))} onPointerEnter={i < 0 ? undefined : () => setAt(i)}>{i < 0 ? "" : values[i].toFixed(2)}</td>;
          })}</tr>)}</tbody>
        </table>
        <footer><p>{t.source}</p><button className="plain" onClick={download}>{t.csv}</button></footer>
      </section>
    </main>
  );
}
