import assert from "node:assert/strict";
import test from "node:test";
import { OIL, PRICES, change, follow, held } from "../app/prices.ts";

const templateRoot = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the page with the latest prices", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>Fuel[^<]*<\/title>/i);
  for (const price of ["3.09", "3.16", "3.28"]) assert.ok(html.includes(price), price);
  assert.match(html, /88 fils less than November/);
});

test("no month is missing and the grades keep their order", () => {
  PRICES.forEach((p, i) => {
    assert.ok(p.p91 < p.p95 && p.p95 < p.p98, p.date);
    if (!i) return;
    const [y, m] = PRICES[i - 1].date.split("-").map(Number);
    assert.equal(p.date, m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, "0")}`);
  });
});

test("there is one month of oil for every month of petrol", () => {
  assert.equal(OIL.length, PRICES.length);
  assert.ok(OIL.every((v) => v > 10 && v < 150));
});

test("the months the page calls lowest, highest, biggest rise and biggest fall are those", () => {
  const at = (date) => PRICES.findIndex((p) => p.date === date), all = PRICES.map((_, i) => i);
  for (const g of ["p91", "p95", "p98"]) {
    const v = PRICES.map((p) => p[g]), c = all.map((i) => change(i, g));
    assert.equal(v[at("2016-03")], Math.min(...v)); assert.equal(v[at("2022-07")], Math.max(...v));
    assert.equal(c[at("2026-04")], Math.max(...c)); assert.equal(c[at("2026-12")], Math.min(...c));
  }
  const months = PRICES.filter((p) => held(p.date));
  assert.equal(months.length, 11); assert.equal(new Set(months.map((p) => p.p95)).size, 1);
});

test("the straight line is the best one, and petrol stays close to it", () => {
  const { slope, start, r } = follow("p95"), miss = (a, b) => PRICES.reduce((s, p, i) => (held(p.date) ? s : s + (p.p95 - a - b * OIL[i]) ** 2), 0);
  for (const [a, b] of [[0.01, 0], [-0.01, 0], [0, 0.001], [0, -0.001]]) assert.ok(miss(start, slope) < miss(start + a, slope + b));
  assert.ok(r > 0.9 && r < 1);
});
