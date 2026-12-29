# Fuel

**Every petrol price in the UAE since August 2015, and how closely it follows the price of oil.** In English and Arabic.

![This month's three petrol prices on yellow, above a chart of every month since 2015](docs/screenshot.jpg)

## What the page shows

- **This month.** E-Plus 91, Special 95 and Super 98, and how much each changed. Click one to see its history.
- **Since 2015.** One line for all 137 months, with the six that explain it: the start of market prices, the lowest, the pandemic hold, the record of 2022, and the biggest rise and fall, both in 2026.
- **Petrol against oil.** Each month as a dot, with a line through them.
- **Every price.** All the numbers in one table, coloured from lowest to highest. You can download them as CSV.

Point at a month anywhere and it is marked everywhere.

## What the data says

For Special 95:

| | Month | Dirhams a litre |
|---|---|---|
| Lowest | March 2016 | 1.36 |
| Highest | July 2022 | 4.52 |
| Biggest rise | April 2026 | +0.80 |
| Biggest fall | December 2026 | −0.88 |

**Petrol follows oil, one month late.** The price for a month is set at the end of the month before. I compared petrol with the average price of Brent crude in that earlier month:

![Petrol price against oil the month before: the dots sit close to a rising line](docs/oil.jpg)

- The correlation is **0.96** (Pearson's r).
- A barrel that costs $10 more goes with a litre that costs about **32 fils** more the month after (least-squares line).
- April 2020 to February 2021 is left out. Petrol was held at one price then, whatever oil did.

This describes the past; it isn't a forecast. Refining, delivery and tax also shape the price, and two series that both drift over years look more alike than their monthly changes do. For the changes from one month to the next, r is 0.82.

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
