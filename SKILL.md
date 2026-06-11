---
name: web-clean-skills
description: Design and implementation guide for clean premium web projects inspired by the current SubeYA site. Use when Codex needs to build, restyle, or scaffold a Next.js/Tailwind landing page, product site, dashboard entry, or marketing surface with Apple-like whitespace, blue/cyan gradient accents, a glass sticky header that condenses on scroll, active section navigation, scroll progress, subtle aurora backgrounds, reveal-on-scroll, polished buttons/cards, mobile menu animation, or the user's requested "limpio premium" / "animacion fluida del header" style.
---

# Web Clean Skills

Use this skill to recreate the clean, premium, calm-but-alive web style from the SubeYA project in future apps. Preserve the user's brand/content, but reuse the visual language: white space, refined typography, restrained color, fluid glass header, gentle motion, and product-first sections.

## Workflow

1. Inspect the target project before editing. Identify framework, routing, CSS system, icon library, existing brand colors, and whether the page is a landing, app shell, dashboard, or hybrid.
2. Load [references/design-system.md](references/design-system.md) when choosing colors, spacing, typography, surfaces, or motion values.
3. Load [references/component-recipes.md](references/component-recipes.md) when implementing the header, reveal animations, buttons, cards, aurora fields, or scroll progress.
4. For a new Next.js/Tailwind project, copy from `assets/next-tailwind-clean-premium/` and adapt names, copy, routes, and brand palette.
5. Implement the header first. It is the signature: transparent at top, then a compact glass island after scroll; active section underline; thin scroll progress; animated mobile menu.
6. Build the first viewport as a usable product/brand experience, not a generic marketing splash. Show the actual product, UI, venue, offer, or object as early as possible.
7. Add motion last and keep it subtle. Use the standard premium curve `cubic-bezier(0.16, 1, 0.3, 1)`, reveal once on viewport entry, and respect `prefers-reduced-motion`.
8. Verify visually in desktop and mobile. Check that the header transition, mobile menu, buttons, cards, and section spacing feel smooth without layout jumps.

## Non-Negotiables

- Keep the page bright, spacious, and product-led. Avoid noisy gradients, decorative blobs, crowded cards, and generic SaaS filler.
- Use one dominant neutral surface system: white, off-white, hairline borders, soft shadows, and very restrained accent color.
- Prefer blue/cyan gradients for the premium accent unless the user's brand clearly requires another mapping.
- Use lucide icons for interface actions when available.
- Keep cards purposeful. Do not nest cards inside cards. Do not turn every section into a floating panel.
- Use rounded pills for header/buttons, but keep repeated content cards at moderate radii unless the local design system already differs.
- Do not copy SubeYA names, mascot, screenshots, or Ayacucho-specific copy into another product unless the user explicitly asks for that brand.

## Resource Map

- `references/design-system.md`: visual principles, tokens, spacing, typography, section composition, and motion specs.
- `references/component-recipes.md`: implementation recipes for Next.js/Tailwind components and verification.
- `assets/next-tailwind-clean-premium/`: starter files for a clean premium Next.js App Router page with the signature header and motion helpers.
