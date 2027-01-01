# Client Websites in Next.js

Two websites built for real clients in northern Poland. Both are live.

## Baltic Pearl: holiday apartments in Ustka

[apartamentybalticpearl.pl](https://www.apartamentybalticpearl.pl) · code in `baltic/`

![Baltic Pearl home page](docs/baltic-pearl.jpg)

**Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, Resend

- Offer, seasonal pricing, photo gallery and regulations
- Contact and availability forms that send email through a Next.js API route
- Cookie consent banner and privacy policy

## WaveBeats: stage technology company

[wavebeats.pl](https://www.wavebeats.pl) · code in `wavebeats/`

![WaveBeats home page](docs/wavebeats.jpg)

**Stack:** Next.js 15, React 19

- Services, photo gallery and contact section
- SEO: metadata, Open Graph, sitemap, `robots.txt` and structured data (JSON-LD)

The live sites may be newer than the code here.

## Run it

```bash
git clone https://github.com/Styneek/NextWebSite.git
cd NextWebSite/baltic   # or NextWebSite/wavebeats
npm install
npm run dev
```

To send email from the Baltic Pearl forms, set `RESEND_API_KEY`, `RESEND_FROM_EMAIL` and `RESEND_TO_EMAIL` in `baltic/.env.local`.

Logos, photos and text belong to the clients.
