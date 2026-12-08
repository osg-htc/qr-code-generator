# QR Code Generator

A single static page, in OSG branding, that shows the text in its URL as a QR code. The code is drawn in the browser and the text never leaves it, which makes the page suitable for secrets such as MFA setup keys.

## Usage

Put the text to encode in the URL fragment:

```
https://<host>/#text=<url-encoded text>
https://<host>/#<url-encoded text>
```

`?text=<url-encoded text>` also works, but prefer the fragment for anything secret: browsers never send the part after `#` to the server, whereas a query string reaches the server and can end up in its access logs. When both are present, the fragment wins.

With neither, the page explains how to supply the text.

## Development

[Install pnpm](https://pnpm.io/installation), then:

```shell
pnpm install
pnpm run dev
```

Or, with Docker, run `docker compose up` and open http://localhost:3000.

The pnpm version is pinned by the `packageManager` field in `package.json`; CI and Docker use the same one.

`pnpm run build` writes the static site to `out/`. `pnpm run lint` runs ESLint.

## Layout

- `app/page.tsx` — the page: background, card, privacy and security notices, and the OSG logo.
- `app/view.tsx` — reads the text from the URL and draws the QR code (client component).
- `components/GridBackground/` — the orange grid and glow behind the page.
- `app/icon.svg` — the favicon (OSG logo).
- `site.config.ts` — the site's name, description and contact email.

## Stack

- [Next.js](https://nextjs.org/), as a static export.
- [Material UI](https://mui.com/), styled with the `sx` prop, using the OSG theme from [CHTC Web Components](https://github.com/CHTC/web-components).
- [qrcode.react](https://github.com/zpao/qrcode.react) for the QR code.

Code standards for this repository are in `.ai/instructions.md`.
