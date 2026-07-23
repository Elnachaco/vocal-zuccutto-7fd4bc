# SmartShop El Campello

Single-page marketing website for SmartShop, a local technology, phone repair and DIGI mobile plans shop
in El Campello (Alicante, Spain). Built to build trust and drive WhatsApp messages, calls and store visits.

## What's included

- Hero, services, an "honest repairs" section, a DIGI dealer section, product categories, reasons to
  trust the shop, customer reviews, an about section, and a contact section with a form and map.
- Full content in Spanish, English and French, switchable from the header.
- Floating WhatsApp/call button, repeated call-to-action buttons throughout.
- A contact form that submits through Netlify Forms.
- Real photos of the physical store (facade and counter).

## Tech stack

TanStack Start (React 19 + Vite + TanStack Router), Tailwind CSS 4, lucide-react icons, Netlify Forms.

## Running locally

```bash
npm install
npm run dev
```

The dev server runs on port 3000. For full Netlify feature emulation (forms, redirects), use the Netlify
CLI instead:

```bash
netlify dev
```

## Editing content

- All copy (in all three languages) lives in `src/data/content.ts`.
- Business details (address, phone, WhatsApp, email, hours, map, social links) live in
  `src/data/site-config.ts` — update these placeholders with the real values before launch.

See `AGENTS.md` for a full breakdown of the project structure.
