# Fuel

**Every petrol price in the UAE since August 2015, and how closely it follows the price of oil.** In English and Arabic.

![This month's three petrol prices on yellow, above a chart of every month since 2015](docs/screenshot.jpg)

## The data

Both series are in [`app/prices.ts`](app/prices.ts) and end with petrol for **December 2026**. To add a month, add its petrol price and the oil price of the month before.

- **Petrol:** announcements of the UAE Fuel Price Committee, with VAT. This isn't an official source.
- **Oil:** U.S. Energy Information Administration, *Crude Oil Prices: Brent - Europe* ([MCOILBRENTEU](https://fred.stlouisfed.org/series/MCOILBRENTEU)), retrieved from FRED, Federal Reserve Bank of St. Louis, on 30 December 2026.

## Run it

Needs Node 22.13 or newer.

```sh
npm install
npm run dev
npm test      # builds, then checks the page, the data and the line
```

Built with React, TypeScript and [vinext](https://github.com/cloudflare/vinext). The charts are plain SVG. The type is [Barlow](https://github.com/jpt/barlow) and [Cairo](https://github.com/Gue3bara/Cairo), both open.
