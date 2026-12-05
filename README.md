<p align="center"><img src="public/favicon.svg" width="64" alt="" /></p>

<h1 align="center">Who do I need?</h1>

<p align="center">Check who can legally do a home job in England, from Gas Safe and Part P to building regulations and party walls, with official sources.<br/>A free, open-source tool for homeowners, from <a href="https://www.trademigo.co.uk">TradeMigo</a>.</p>

<p align="center">
  <a href="https://www.trademigo.co.uk/tools/who-do-i-need"><strong>Use it free on trademigo.co.uk</strong></a> ·
  <a href="#run-it-yourself">Run it yourself</a> ·
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

<p align="center">
  <a href="https://github.com/TradeMigo/who-do-i-need/actions/workflows/ci.yml"><img src="https://github.com/TradeMigo/who-do-i-need/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <img src="https://img.shields.io/badge/licence-MIT-06265D" alt="MIT licence" />
  <img src="https://img.shields.io/badge/data%20sent-none-EF243B" alt="No data sent" />
</p>

## What it does

- Search common home jobs, from a new boiler to a loft conversion
- See who can legally do each job, what to check before they start and the paperwork to keep
- Every legal point links to an official source
- Each answer has its own link (for example `#new-boiler`) so it can be shared

## Privacy

Everything runs in the browser. There's no server, no sign-in, no cookies and no analytics, and nothing anyone types is sent or saved. That's a rule for every contribution too: see [SECURITY.md](SECURITY.md).

## The rules behind it

- Rules are for England. Sources include [HSE](https://www.hse.gov.uk/gas/domestic/faqownerocc.htm), [GOV.UK competent person schemes](https://www.gov.uk/building-regulations-competent-person-schemes), the [Planning Portal](https://www.planningportal.co.uk/) and [GOV.UK party wall guidance](https://www.gov.uk/party-walls-building-works)
- All the content lives in `src/lib/jobs.ts`, so adding a job or fixing a rule is a one-file change

This tool is a guide, not professional advice.

## Run it yourself

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
git clone https://github.com/TradeMigo/who-do-i-need.git
cd who-do-i-need
npm install
npm run dev
```

`npm test` runs the unit tests and `npm run build` builds a static site in `dist/` you can host anywhere. The included GitHub Pages workflow publishes a demo copy when it's switched on in **Settings > Pages**.

## Contributing

Found a wrong number, an out-of-date rule or a bug? [Open an issue](https://github.com/TradeMigo/who-do-i-need/issues/new/choose) or send a pull request. Rules and calculations live in `src/lib/` with tests next to them. Read [CONTRIBUTING.md](CONTRIBUTING.md) first; it's short.

## More free tools from TradeMigo

| For homeowners | For tradespeople |
|---|---|
| [Quote comparer](https://github.com/TradeMigo/quote-comparer) | [CIS calculator](https://github.com/TradeMigo/cis-calculator) |
| [Who do I need?](https://github.com/TradeMigo/who-do-i-need) | [Invoice and quote generator](https://github.com/TradeMigo/invoice-generator) |
| [Job brief builder](https://github.com/TradeMigo/job-brief-builder) | [Day rate and VAT calculator](https://github.com/TradeMigo/day-rate-calculator) |

## Licence

Code: [MIT](LICENSE). The TradeMigo name and logo aren't covered by the licence: see [TRADEMARKS.md](TRADEMARKS.md).

TradeMigo is a product of Wye Analytics Ltd. Contact: hello@trademigo.co.uk
