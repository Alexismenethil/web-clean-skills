# Component Recipes

Load this when implementing the reusable components.

## New Project Setup

For a Next.js App Router project with Tailwind v4, these dependencies are enough for the template:

```bash
npm install clsx tailwind-merge lucide-react
```

Copy `assets/next-tailwind-clean-premium/` into the app, then merge with any existing files instead of overwriting user work blindly.

Expected files:

- `src/app/globals.css`: tokens, motion, glass, reveal, sheen, aurora, scrollbar, reduced motion.
- `src/app/layout.tsx`: Inter setup and font variable.
- `src/app/page.tsx`: example landing composition.
- `src/lib/utils.ts`: `cn()` helper.
- `src/components/clean-premium/*`: header, buttons, motion helpers, spotlight, tilt.

## Header Recipe

Use `CleanHeader` as the base.

Adapt:

- `brand`: visible wordmark text.
- `nav`: section anchors with stable `id` values.
- `primaryCta` and `secondaryCta`: one strong action and one quiet action.

Keep:

- `ScrollProgress` fixed at the top.
- Scroll threshold at `window.scrollY > 16`.
- The scrolled island transition.
- Active section observer.
- Mobile menu body-scroll lock.

Example:

```tsx
<CleanHeader
  brand="Nimbo"
  nav={[
    { href: "/#features", id: "features", label: "Features" },
    { href: "/#pricing", id: "pricing", label: "Pricing" },
    { href: "/#contact", id: "contact", label: "Contact" },
  ]}
  primaryCta={{ href: "/signup", label: "Start free" }}
  secondaryCta={{ href: "/#demo", label: "View demo" }}
/>
```

## Button Recipe

Use one primary CTA per section. Pair it with a ghost or outline CTA if needed.

Variants:

- `primary`: blue/cyan main action.
- `warm`: secondary commercial action, publish, buy, contact, or highlight.
- `outline`: quiet bordered action.
- `ghost`: navigation-level action.
- `navy` or `white`: dark section support.

Keep the sheen on filled variants only. If a brand color is changed, update shadow colors to match.

## Reveal Recipe

Wrap section heads, cards, and hero secondary visuals with `Reveal`.

Use:

- `variant="up"` for text and simple cards.
- `variant="scale"` for product visuals, screenshots, and large feature cards.
- `delay={i * 80}` or `delay={i * 100}` for grids.

Never rely on reveal for critical accessibility. The CSS must reveal everything immediately under reduced motion.

## Aurora Recipe

Use `AuroraField` only in hero, dark footer, or one major featured section. It should be ambient, not decorative clutter.

Variants:

- `blue`: default hero.
- `warm`: commerce or creator CTA.
- `dark`: footer or dark sections.

Place it inside an `isolate overflow-hidden` section and keep it behind content with `-z-10`.

## Card Recipe

Use this card shell for premium repeated content:

```tsx
<article className="group relative overflow-hidden rounded-[1.5rem] border border-border bg-white p-6 shadow-soft transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-border-strong hover:shadow-card">
  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-soft text-primary">
    <Icon className="h-5 w-5" />
  </div>
  <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">Title</h3>
  <p className="mt-2 text-sm leading-6 text-ink-soft">Short useful description.</p>
</article>
```

Use `Spotlight` for a small number of feature cards, not every card.

## Section Head Recipe

Use a consistent section head helper:

```tsx
function SectionHead({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold text-primary">{eyebrow}</p>
      <h2 className="font-display mt-3 text-3xl font-semibold text-ink sm:text-5xl">{title}</h2>
      <p className="text-pretty mt-4 text-base leading-7 text-ink-soft sm:text-lg">{subtitle}</p>
    </div>
  );
}
```

Switch to left alignment when the section is paired with a visual or proof cards.

## Verification

After implementation:

1. Run the existing formatter/linter/build if available.
2. Start the dev server.
3. Use browser verification on desktop and mobile widths.
4. Scroll from top to mid-page and watch the header condense.
5. Check the mobile menu animation and body scroll lock.
6. Check that reduced motion does not leave hidden content.
