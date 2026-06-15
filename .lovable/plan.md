# Birthday Website for Avantika — Build Plan

A single-page, mobile-first, emotionally crafted birthday site. Hinglish copy verbatim from the brief. Soft blush/peach/lavender/cream palette, handwriting + clean type, gentle motion throughout.

## Visual direction

- **Palette (tokens in `src/styles.css`)**: blush `#FADADD`, peach `#FFD9B8`, warm lavender `#E6D7F2`, cream `#FFF8F0`, deep rose `#E8728C`, ink `#3B2A2F`. Define as `--background`, `--foreground`, `--primary` (deep rose), `--accent` (lavender), plus `--gradient-dream` and `--shadow-soft`.
- **Typography**: Dancing Script (headings/handwritten), Poppins (body). Loaded via `<link>` tags in `src/routes/__root.tsx` head (per Tailwind v4 rules), referenced in `@theme` as `--font-display` and `--font-sans`.
- **Ambient background (fixed, site-wide)**:
  - Falling rose petals (CSS-animated SVG petals, ~12 looping)
  - Floating hearts drifting upward (Framer Motion loop)
  - Soft sparkle/light particles (small blurred dots, slow opacity pulse)
  - Subtle radial gradient wash over everything

## Sections (in `src/routes/index.tsx`, each its own component)

1. **Hero** — `Happy Birthday, Avantika ✨` typed letter-by-letter (Framer Motion stagger). Subline fade-in. CSS/SVG cake with flickering candle flames. "Phoonk maar 🎂" button → `canvas-confetti` burst + animated popup "Wish aa gayi! ✨ Teri smile hi mera favorite part hai."
2. **You Are Different** — handwriting heading + 4 flip cards (Framer Motion `rotateY`), float-in stagger on scroll. Emojis 🌸 💫 🧠 🌙 with the exact copy provided.
3. **Handwritten Letter** — parchment texture (CSS layered gradients + noise), Dancing Script ink-style text, slow fade-in on scroll.
4. **Wishes** — "Meri duaayein tere liye 🤍" + 6 wishes sliding in one-by-one (`whileInView` stagger).
5. **Gift Box** — animated wrapped box (SVG). Tap → lid lifts, ribbon flies, confetti burst, message reveal with the exact copy.
6. **Closing** — full-screen rose→peach gradient, large pulsing glowing heart (SVG with `scale`/`box-shadow` loop), word-by-word reveal of closing message + "— Tere liye, dil se."

## Extras

- **Music toggle**: floating bottom-right button; muted by default; toggles a soft lo-fi piano loop. Use a royalty-free CC0 piano clip referenced by URL (no asset bundled unless user provides one) — if load fails, button silently no-ops.
- **Smooth scroll**: `html { scroll-behavior: smooth }`; small floating section-dots nav on desktop only.
- **SEO**: route head with title "Happy Birthday, Avantika 🤍", meta description, og tags.

## Files to create/modify

- `src/styles.css` — palette tokens, fonts, gradient/shadow tokens, petal/sparkle keyframes, parchment utility.
- `src/routes/__root.tsx` — add Google Fonts `<link>` (Dancing Script + Poppins) in head.
- `src/routes/index.tsx` — replace placeholder; compose sections; route `head()` SEO.
- `src/components/birthday/AmbientBackground.tsx` — petals + hearts + sparkles (fixed, pointer-events-none).
- `src/components/birthday/Hero.tsx` — typed title, cake SVG, blow button, confetti + popup.
- `src/components/birthday/Different.tsx` — 4 flip cards.
- `src/components/birthday/Letter.tsx` — parchment letter.
- `src/components/birthday/Wishes.tsx` — staggered wishes.
- `src/components/birthday/GiftBox.tsx` — interactive gift reveal.
- `src/components/birthday/Closing.tsx` — pulsing heart + word-by-word text.
- `src/components/birthday/MusicToggle.tsx` — audio toggle.

## Dependencies

- `framer-motion` — animations
- `canvas-confetti` + `@types/canvas-confetti` — bursts

## Notes / assumptions

- All copy used **exactly** as written in the brief (Hinglish preserved).
- No backend, no Cloud — pure frontend.
- Mobile-first; desktop scales up but design stays intimate (max content width ~520–640px).
- No user-uploaded photos of Avantika; if you'd like a photo in the hero or closing, share one and I'll weave it in.
