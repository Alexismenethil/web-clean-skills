# Clean Premium Design System

Load this when deciding how a future web project should look and feel.

## Essence

The source project feels premium because it is restrained, not because it is empty. It combines:

- A bright Apple-like base with generous white space.
- A small set of confident accents, usually blue and cyan.
- Real product visuals or product-like UI in the first viewport.
- Motion that explains state changes: header condenses, sections reveal, buttons lift, cards glow.
- Soft depth: hairline borders, translucent glass, blurred light fields, and shadows that stay low contrast.

## Color

Use this as the default palette, then remap accent colors to the user's brand.

```css
:root {
  --background: #ffffff;
  --foreground: #1d1d1f;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-clean);

  --color-primary: #0a84ff;
  --color-primary-dark: #005ecb;
  --color-primary-soft: #eaf2ff;

  --color-cyan: #32ade6;
  --color-cyan-light: #64d2ff;
  --color-cyan-soft: #e6f7ff;

  --color-warm: #ff9500;
  --color-warm-dark: #e07c00;
  --color-warm-soft: #fff4e5;

  --color-ink: #1d1d1f;
  --color-ink-soft: #4a4a4f;
  --color-ink-muted: #86868b;

  --color-surface: #ffffff;
  --color-surface-muted: #f5f5f7;
  --color-border: #ececf0;
  --color-border-strong: #d8d8de;

  --shadow-soft: 0 1px 2px rgba(20,24,31,0.04), 0 8px 24px rgba(20,24,31,0.05);
  --shadow-card: 0 2px 8px rgba(20,24,31,0.04), 0 18px 48px rgba(20,24,31,0.08);
  --shadow-lift: 0 10px 30px rgba(20,24,31,0.08), 0 44px 90px rgba(20,24,31,0.14);
}
```

Use red, orange, green, or violet as supporting accents only when a feature needs semantic contrast. Avoid making the whole UI one-note blue or one-note beige.

## Typography

Use Inter or a similar modern grotesk, then fall back to platform UI fonts. For offline-safe starters, do not depend on `next/font/google`; keep the system stack and add Inter later if the build environment can fetch or bundle it.

```tsx
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

<body
  className="font-sans antialiased"
  style={{
    "--font-clean":
      'var(--font-inter), "SF Pro Display", "SF Pro Text", "Helvetica Neue", system-ui, sans-serif',
  } as React.CSSProperties}
>
```

Rules:

- Body copy should feel calm: `leading-7` or `leading-8`, medium gray, no cramped text.
- Display type should use tighter tracking and line-height: `.font-display { letter-spacing: -0.028em; line-height: 1.05; }`.
- Do not scale text with viewport width. Use responsive breakpoints and `clamp()` only for decorative wordmarks or rare hero cases.
- Keep letter spacing at 0 or slightly negative only for large display text; avoid negative spacing in small labels.

## Header Signature

This is the most important reusable pattern.

Top state:

- Sticky at top, transparent background.
- Height around `64px`.
- Wide max width (`max-w-7xl`), normal horizontal padding.
- Logo and nav feel part of the page, not boxed.

Scrolled state:

- Outer wrapper adds `px-3 pt-2.5 sm:px-5`.
- Inner header becomes a compact island: `h-[54px] max-w-5xl rounded-full`.
- Use `.glass`: `rgba(255,255,255,0.72)`, `backdrop-filter: blur(20px) saturate(180%)`.
- Add a soft border and shadow: `border-border/70` plus a shadow with low alpha.
- Transition padding and shape over `500ms cubic-bezier(0.16,1,0.3,1)`.

Navigation:

- Track active section with `IntersectionObserver`.
- Use `rootMargin: "-45% 0px -50% 0px"` and thresholds `[0, 0.25, 0.5]`.
- Active item gets ink text and a 2px blue-to-cyan underline that scales from center.
- Hover background should be barely visible: `hover:bg-ink/[0.045]`.

Mobile:

- Button morphs between Menu and X with rotate, scale, and opacity.
- Mobile menu opens as a glass card below the header with staggered item delays.
- Lock body scroll while open.
- Add a translucent backdrop that closes the menu when tapped.

## Motion

Core curve:

```css
cubic-bezier(0.16, 1, 0.3, 1)
```

Recommended timings:

- Header shape/padding: `500ms`.
- Buttons/cards hover: `300ms` to `500ms`.
- Reveal-on-scroll: `800ms`, `translateY(26px)`.
- Scale reveal: `translateY(34px) scale(0.965)`.
- Aurora background drift: `17s` and `23s`.
- Marquee/cinema ribbons: `42s` to `48s linear infinite`, pause on hover.

Use `prefers-reduced-motion` to make content immediately visible and remove long transitions.

## Surfaces

Use a small hierarchy:

- Main background: white.
- Alternating bands: `#f5f5f7` or a very light blue-white gradient.
- Glass: translucent white with blur.
- Cards: white, 1px border, soft shadow, moderate radius.
- Dark footer/closing CTA: deep navy/black with subtle blue/cyan radial light.

Avoid heavy drop shadows and black overlays unless the section is intentionally dark.

## Section Composition

Hero:

- First viewport should show brand/product/object immediately.
- Use `min-h-[calc(100vh-60px)]`, max width `max-w-7xl`, and a 2-column grid on desktop.
- Use one short eyebrow pill, a direct headline, supporting copy, 1-2 CTAs, and a real product visual or high-fidelity UI mock.
- Leave a hint of the next section visible on common desktop/mobile heights.

Sections:

- Use full-width bands for major sections, not floating outer cards.
- Repeated cards should be scannable, with icon container, short heading, and 1-2 lines of text.
- Use horizontal snap on mobile when showing multiple product screens.
- Use image/product evidence wherever the page is about a real product, place, service, or object.

Footer:

- A dark footer can carry the final premium feeling.
- Add a subtle top hairline gradient, a CTA row, columns, social icon buttons, and a faded oversized wordmark only if it fits the brand.

## Interaction Details

- Buttons lift `-translate-y-0.5` on hover and compress to `scale-[0.97]` on active.
- Solid buttons get a sheen sweep behind text on hover.
- Cards can use cursor-follow spotlight, but only on mouse pointer.
- Tilt effects should be rare and product-focused. Disable for touch and reduced motion.
- Numeric counters should use tabular numbers to prevent layout shift.

## Visual QA

Before finishing a project that uses this style:

- Check top-of-page header and scrolled header on desktop and mobile.
- Open and close mobile nav; confirm no body scroll leak.
- Confirm reveal animations do not hide content permanently.
- Confirm text never overlaps, especially CTA buttons and nav labels.
- Confirm the page does not read as a single flat color theme.
- Confirm product visuals or real imagery load and are not cropped beyond recognition.
