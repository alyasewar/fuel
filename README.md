# Fuel

**Every petrol price in the UAE since August 2015, as a road. Drag your car along it to see what a full tank cost.** In English and Arabic.

![A silver Lexus driving over columns of monthly petrol prices, with the price of its full tank above](docs/screenshot.jpg)

## What it does

- **The road.** Each column is one month. The car rolls over them, and the big number is your full tank at that month's price. Drag, tap, or use the arrow keys. Shift jumps a year.
- **Your car.** Pick one of three, or set any tank from 30 to 160 litres. Choose E-Plus 91, Special 95 or Super 98.
- **Your limit.** Set the most you want to pay for a tank. Months above it turn red, and it counts the ones within it.

![The months in which a tank cost more than the limit are red](docs/second.jpg)

- **What each year cost.** Say how often you fill up, and it adds every month at its own price.

![A bar for the cost of petrol in each year, with 2022 the highest](docs/years.jpg)

Your choices stay in your browser. All prices can be downloaded as CSV.

## What the data says

137 months of Special 95, with none missing:

| | Month | AED per litre |
|---|---|---|
| Cheapest | March 2016 | 1.36 |
| Dearest | July 2022 | 4.52 |
| Biggest rise | April 2026 | +0.80 |
| Biggest fall | December 2026 | −0.88 |

The price moves by 14 fils in an average month. It stayed exactly the same in 18 of the 136 changes from one month to the next.

## How it's made

The columns start at zero, so a column twice as tall is a price twice as high. The car stands on two points, one under each wheel. Each takes a weighted average of the months around it (a Gaussian), so the car rolls over a sudden rise and does not jump. The angle between the two points is the lean of the car.

The prices are in [`app/prices.ts`](app/prices.ts) and run to **December 2026**. To add a month, add a line. They follow the announcements of the UAE Fuel Price Committee; this isn't an official source.

## Run it

Needs Node 22.13 or newer.

```sh
npm install
npm run dev
npm test      # builds, then checks the page, the prices and the yearly sums
```

Built with React, TypeScript and [vinext](https://github.com/cloudflare/vinext), which runs Next.js apps on Vite and Cloudflare Workers. The type is [Barlow](https://github.com/jpt/barlow) and [Cairo](https://github.com/Gue3bara/Cairo), both open.
