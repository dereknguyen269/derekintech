# derekin.tech

Derek Nguyen’s personal portfolio, built with React 18 and Vite 5. The 2027 editorial refresh uses a cool cloud-white, midnight-blue, cobalt and mint palette, with an integrated New Year hero and local project previews.

## Development

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

`npm run build` checks English/Vietnamese translation parity and builds both HTML entries into `dist/`. Deploy `dist/` with the existing static hosting configuration.

## Features

- English at `/` and Vietnamese at `/vi/`, with separate SEO metadata and reciprocal language links.
- App showcase with Web app / Extension filters, followed by open-source work, background, and contact.
- Persistent light/dark theme, mobile navigation with Escape dismissal, keyboard focus styles, and reduced-motion support.
- Email copying and the existing Web3Forms contact integration, including validation, sending, success, and error states.
- Existing inbound anchors `#apps`, `#projects`, and `#skills` continue to work.
- Optional analytics through `VITE_GA_MEASUREMENT_ID`, documented in `.env.example`.

## Structure

- `src/components/` — navigation, hero, toolkit, app showcase, open source, about, contact, footer.
- `src/i18n.js` — English and Vietnamese copy, selected by the current path.
- `src/hooks/index.js` — theme preference.
- `src/index.css` — visual tokens and responsive styles.
- `public/assets/` — project images, portrait, favicon, and self-hosted Manrope fonts.

Manrope is licensed under SIL OFL; see `public/assets/OFL-Manrope.txt`. Georgia uses the visitor’s system font. MarkLens and Sound Pilot use the existing promotional artwork. Thetoolover and Sheetback use existing product screenshots. The 2027 greeting is contained in the hero component and can be replaced independently of the rest of the portfolio.
