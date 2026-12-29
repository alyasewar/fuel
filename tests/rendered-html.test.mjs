import assert from "node:assert/strict";
import test from "node:test";
import { PRICES, road, years } from "../app/prices.ts";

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

test("server-renders the page with the latest tank", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>Fuel[^<]*<\/title>/i);
  assert.match(html, /275\.52/);
  assert.match(html, /What each year cost/);
});

test("no month is missing and the grades keep their order", () => {
  PRICES.forEach((p, i) => {
    assert.ok(p.p91 < p.p95 && p.p95 < p.p98, p.date);
    if (!i) return;
    const [y, m] = PRICES[i - 1].date.split("-").map(Number);
    assert.equal(p.date, m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, "0")}`);
  });
});

test("a year is the sum of its months, and the first year is partial", () => {
  const list = years("p98", 84, 4), last = list.at(-1), first = list[0];
  assert.equal(first.months, 12 - Number(PRICES[0].date.slice(5)) + 1);
  const sum = PRICES.filter((p) => p.date.startsWith(last.year)).reduce((s, p) => s + p.p98 * 84 * 4, 0);
  assert.ok(Math.abs(last.cost - sum) < 1e-6);
});

test("the road stays between the prices around the wheel", () => {
  const h = [1, 2, 5, 3, 3];
  for (let at = 0; at <= 4; at += 0.1) assert.ok(road(h, at) >= 1 && road(h, at) <= 5);
  assert.equal(road([2, 2, 2], 1.4), 2);
});
