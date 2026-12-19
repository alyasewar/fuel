# UAE Fuel Index

**What petrol has cost in the UAE every month since August 2015, and what it means for your tank.** In English and Arabic.

![The tank tracker: pick a car and a fuel grade to see what a full tank costs](docs/screenshot.jpg)

![The price atlas: every monthly price for the three grades](docs/second.jpg)

## Two views

- **Price atlas.** E-Plus 91, Special 95 and Super 98 on one chart. Choose the range, switch grades on and off, and download the history as CSV.
- **Tank tracker.** Pick a car and a grade. It works out a full tank at the latest price, compares it with last month, and tells you whether you're under the target you set. Your choices are remembered in the browser.

The prices are stored in `app/page.tsx` and run to **December 2026**. To add a month, append a line to `prices`. They follow the announcements of the UAE Fuel Price Committee; this isn't an official source.

## Run it

Needs Node 22.13 or newer.

```sh
npm install
npm run dev
npm test      # builds, then checks the rendered page
```

Built with React, TypeScript and [vinext](https://github.com/cloudflare/vinext), which runs Next.js apps on Vite and Cloudflare Workers.
