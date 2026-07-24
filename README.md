# Savanna Café — savanna-la-mar.site

Single-page marketing + ordering site for **Savanna Café**, 10 Lewis Street,
Savanna-la-Mar, Westmoreland, Jamaica. EAT | MEET | CONNECT.

React + Vite + Tailwind CSS 4 + react-three-fiber. Static build, no backend —
ordering hands off to WhatsApp (`wa.me/18763778962`).

## Develop

```sh
npm install
npm run dev
```

## Build & deploy (Cloudflare Pages)

```sh
npm run build   # outputs dist/
```

Cloudflare Pages settings: build command `npm run build`, output directory
`dist`. No environment variables needed.

## Content

- `src/data/menu.json` — single source of truth for shakes and food.
  Shaped for a later CMS/API swap: `shakes[]` and `food[]` with
  `id / name / price / available` plus per-shake 3D config
  (`liquid / straw / cream / garnish` colours).
  - `price: null` renders as "Price at counter" and keeps prices out of the
    WhatsApp order text. Fill in real numbers as the café confirms them.
  - `placeholder: true` marks sample items — badged in the UI and blocked
    from the cart. The confirmed shakes are blueberry, double dark
    chocolate, vanilla and banana split.
- `src/lib/hours.ts` — opening hours (computed live in America/Jamaica time).
- Flavour photos live in `public/shakes/*.webp`. Regenerate from originals
  with `npm run images` (drop full-size images into `scripts/originals/`,
  named `<flavour-id>.png|jpeg`).

## 3D shake

`src/components/ShakeCanvas.tsx` builds the cup procedurally (lathe cup,
dome lid, straw, tinted liquid, orbiting garnish sprites) — no external
models. It is lazy-loaded below the fold, and any WebGL/mount failure falls
back to the flavour photo, so the shake list stays orderable no matter what.
Test the no-3D path by blocking WebGL or the chunk in devtools.

## Later

- Swap `menu.json` for a CMS/API endpoint (shape is already API-ready).
- Add the café's real Instagram / Facebook URLs in `src/components/Footer.tsx`.
- Replace the banana split "photo coming soon" tile when the render arrives.
