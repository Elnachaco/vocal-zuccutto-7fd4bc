# AGENTS.md

## Project overview

Single-page marketing site for SmartShop, a local tech/phone repair shop and official DIGI dealer in
El Campello (Alicante, Spain). Built with TanStack Start (React 19 + Vite + TanStack Router) and deployed
on Netlify. No backend beyond a Netlify Forms-powered contact form — everything else is static content.

## Tech stack

| Layer | Technology |
|---|---|
| Framework | TanStack Start (file-based routing) |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 (`@theme` tokens in `src/styles.css`) |
| Icons | lucide-react |
| Forms | Netlify Forms |
| Language | TypeScript 5 (strict mode) |
| Deployment | Netlify |

## Directory structure

```
public/
  __forms.html        # Static skeleton so Netlify's build bot detects the contact form
  favicon.ico
src/
  components/          # One component per landing-page section, composed in routes/index.tsx
    Header.tsx          # Sticky nav, language switcher, mobile menu
    Hero.tsx
    Services.tsx
    Honesty.tsx          # "Reparar no siempre significa gastar más" dark section
    Digi.tsx             # DIGI dealer section
    Products.tsx
    Why.tsx
    Reviews.tsx
    About.tsx
    Contact.tsx          # Contact form + map + editable business info
    Footer.tsx
    WhatsAppFloat.tsx    # Floating WhatsApp/call buttons (mobile + desktop)
  data/
    content.ts           # All copy in Spanish/English/French, keyed by section
    site-config.ts       # Editable business details: address, phone, WhatsApp, email, social links
  images/                # Real photos of the physical store (facade, counter)
  lib/
    lang-context.tsx     # React context providing the active language + translated strings
  routes/
    __root.tsx           # HTML shell, fonts, SEO meta tags
    index.tsx             # Composes all sections for the single page
  styles.css             # Tailwind import + design tokens (colors, fonts, shadows, animations)
```

## Content & language

All visible copy lives in `src/data/content.ts`, one object per language (`es`, `en`, `fr`). Components
never hardcode text — they read from `useLang()` (`src/lib/lang-context.tsx`), which exposes the active
language and its translation object `t`. To edit copy, change it in `content.ts` for all three languages
so they stay in sync. To add a new UI string, add the key under all three language blocks with matching
shape (TypeScript will fail with a helpful error if a key is missing).

## Business details

Phone number, WhatsApp number, address, email, opening hours, Google Maps links and social links are
centralized in `src/data/site-config.ts`. These are placeholders — update them with the real values
before launch (there is no other place these are duplicated).

## Forms

The contact form (`src/components/Contact.tsx`) submits via AJAX to Netlify Forms. Because this is a
client-rendered SPA, Netlify's build-time bot cannot see the form directly — `public/__forms.html` is a
hidden static duplicate that only exists so Netlify registers the `contacto` form and its fields at build
time. If you add or rename a form field in `Contact.tsx`, update `public/__forms.html` to match, or
submissions will silently fail.

## Conventions

- Components are one per landing-page section, function components, no class components.
- Tailwind utility classes only — no CSS modules. Custom design tokens (colors, fonts) are defined via
  `@theme` in `styles.css` and used as `bg-navy`, `text-turquoise`, `font-display`, etc.
- Import paths use the `@/` alias for `src/`.
- Real photos of the shop live in `src/images/` and are imported like normal assets (Vite handles hashing).
