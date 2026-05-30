# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
npm run dev          # Start dev server (Turbopack) — http://localhost:3000
npm run build        # Production build — verifies TypeScript + generates static pages
npm run lint         # ESLint
```

No test framework is configured. Verify changes with `npm run build` (catches TS errors and static generation failures).

## Architecture

**Stack**: Next.js 16.2.6 (App Router), React 19, TypeScript, Tailwind CSS v4, Motion for React (`motion/react`), lucide-react icons. No component libraries.

**Routing**: Route-based i18n via `app/[locale]/`. Three locales: `fr` (default, LTR), `en` (LTR), `ar` (RTL). The `params` object is a Promise in Next.js 16 — must be awaited in both `page.tsx` and `layout.tsx`.

**i18n**: `lib/i18n.ts` exports a typed `Dictionary` object, `getDictionary(locale)`, `isValidLocale()`, `getDirection()`, and the `locales` array. No external i18n library. Server layout sets `<html lang dir>` based on locale.

**Styling**: Tailwind v4 with `@theme inline` in `globals.css` for design tokens. All custom colors (violet, teal, emerald, etc.) and spacing values are defined there and referenced as Tailwind utilities. Background animation keyframes also live in `globals.css`.

**Fonts**: Inter (Latin, via `next/font/google`) and Cairo (Arabic). Font variable classes applied conditionally by locale in `app/[locale]/layout.tsx`.

**Component categories**:
- `components/sections/` — Page sections (Hero, Solutions, Security, etc.)
- `components/fx/` — Animation/visual components (BackgroundFX, SectionReveal, Logo3D)
- `components/ui/` — Reusable primitives (Button, Card, SectionHeader, LocaleSwitcher)
- `components/layout/` — Navbar

**Key patterns**:
- `BackgroundFX` renders once in layout (fixed, pointer-events-none, z behind content). Three CSS layers: aurora mesh (animated gradient drift), dot grid (static, masked), grain (noise.svg at low opacity).
- `Logo3D` is a pure SVG component (no canvas) with frosted-glass gradient fill, animated sheen streak, frost grain filter, cursor-responsive bloom, and slow CSS rotation. Keyframes are inlined via `<style dangerouslySetInnerHTML>`.
- Hero uses a full-width centered layout with the logo positioned as a background visual in the bottom-end corner (uses `insetInlineEnd` for RTL). Entrance animation uses Motion variants with `staggerChildren`.
- `Button` has a two-part hover: animated gradient background-position shift + diagonal sheen streak (primary), or subtle fill (secondary). CSS `motion-safe`/`motion-reduce` utilities gate animations.
- Client components use `”use client”` directive; keep server components where possible.
- Motion animations use `motion/react` (not old `framer-motion` package name). When typing ease arrays, cast as `[number, number, number, number]` to satisfy TypeScript.
- RTL support uses CSS logical properties (`insetInlineEnd`, `start`/`end`) where applicable.
- `lib/utils.ts` exports `cn()` (clsx + tailwind-merge).
- `lib/motion.ts` exports shared transition presets.
- Reduced motion: respected everywhere. CSS via `@media (prefers-reduced-motion: reduce)` in globals.css. Components check `window.matchMedia` and conditionally disable JS animations.

**Current build progress**: Foundation + Navbar + Hero section implemented. Remaining sections (Solutions through Footer) are commented out in `app/[locale]/page.tsx`.

---

You are building the Novaxium Website Redesign.

This is not an open-ended creative task. Implement the specification exactly. Do not redesign, reinterpret, simplify, replace, reorder, remove, or “improve” anything unless I explicitly ask.

PROJECT SUMMARY
Novaxium is an AI-powered accounting automation and augmented finance platform for Moroccan enterprises.

The website must clearly explain:
- what Novaxium does
- who it serves
- what problems it solves
- the main product features
- the benefits for finance teams
- the importance of data sovereignty in Morocco
- how visitors can book a demo

Target users:
- CFOs
- finance directors
- auditors
- accounting firms
- enterprise finance teams
- Moroccan companies

Main focus areas:
- supplier invoice automation
- OCR document extraction
- compliance controls
- payment validation
- audit trails
- business automation
- AI-assisted accounting workflows
- secure data hosting in Morocco

LOCKED TECH STACK
Use:
- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Motion for React
- next/font
- lucide-react only for simple icons
- No shadcn/ui
- No component libraries
- No UI templates
- No Bootstrap
- No Chakra
- No Material UI
- No canvas animation unless explicitly requested
- No particles
- No confetti

Use Motion for React from the modern `motion` package, not old Framer Motion package naming.

Use CSS for continuous ambient background motion.
Use Motion for React for scroll reveals, hero microinteractions, OCR demo transitions, counters, and small UI animations.

DESIGN DIRECTION
The website must feel premium, dark, calm, sovereign, technical, and enterprise-grade.

Visual principles:
- Near-black background, not pure black.
- White/off-white primary text.
- Muted gray secondary text.
- Violet, indigo, teal accent system.
- Low-opacity glass cards.
- Large rounded corners.
- Generous spacing.
- Large confident typography.
- Slow high-end background motion.
- No childish animations.
- No aggressive gradients.
- No overloaded screens.
- One clear idea per viewport.
- Typography and spacing should carry the design.

REFERENCE STYLE
Do not copy the reference websites directly. Extract principles only:
- Layout and typography inspiration: helloaria.eu
- Color and mood inspiration: evervault.com

GLOBAL DESIGN TOKENS
Use these values exactly unless I approve changes:

Background:
--color-bg: #0a0a0f;
--color-bg-soft: #0c0c12;

Text:
--color-text-primary: #f5f5f7;
--color-text-muted: #a1a1aa;
--color-text-faint: rgba(255,255,255,0.45);

Surfaces:
--color-surface: rgba(255,255,255,0.03);
--color-surface-hover: rgba(255,255,255,0.055);
--color-border: rgba(255,255,255,0.09);
--color-border-hover: rgba(255,255,255,0.18);

Accents:
--color-violet: #7c3aed;
--color-indigo: #4f46e5;
--color-teal: #0d9488;
--color-emerald: #10b981;

Radii:
--radius-card: 24px;
--radius-panel: 32px;
--radius-pill: 999px;

Layout:
--container-width: 1200px;
--section-padding-desktop: 140px;
--section-padding-tablet: 110px;
--section-padding-mobile: 80px;

TYPOGRAPHY
Use:
- Inter for French and English
- Cairo or Noto Sans Arabic for Arabic

Typography scale:
- Hero heading desktop: clamp(3.7rem, 7vw, 6.5rem)
- Section heading: clamp(2.4rem, 4.5vw, 4.5rem)
- Body text: 1rem to 1.125rem
- Body line height: 1.55 to 1.7
- Section labels: text-xs or text-sm, muted, letter-spaced
- No decorative fonts
- No uppercase body text
- Use sentence case

LAYOUT RULES
- Max container width: 1200px.
- Major sections: 120px to 160px vertical padding on desktop.
- Mobile spacing remains generous, never cramped.
- Hero uses two columns on desktop, stacked on mobile.
- Cards use 24px to 32px internal padding.
- Card gaps: 24px to 32px.
- Use CSS logical properties where needed for RTL.
- Arabic must render right-to-left correctly.
- Do not use hardcoded left/right spacing where logical spacing is required.

BUTTON STYLE
Primary button:
- Rounded pill
- Light text/button contrast
- Clean and confident
- No heavy gradient
- Padding around 14–18px vertical and 24–32px horizontal
- Hover: subtle glow and small lift
- Active: scale 0.97 or 0.98

Secondary button:
- Transparent
- border-white/[0.10] to border-white/[0.15]
- Hover border-white/[0.20]
- Soft background change

CARD STYLE
Cards must use:
- bg-white/[0.03]
- border border-white/[0.09]
- rounded-[24px] or rounded-2xl
- backdrop-blur-sm
- hover:border-white/[0.18]
- hover:-translate-y-1 maximum
- no heavy shadows
- no solid colored card backgrounds
- no skeuomorphic effects

MOTION RULES
Motion must feel expensive, slow, and controlled.

Global motion:
- One fixed BackgroundFX component rendered once.
- Background has slow aurora/mesh gradients.
- Background cycle duration: 60s to 120s.
- Use CSS animations for continuous motion.
- Animate transform, opacity, and background position.
- Avoid animating expensive blur/filter constantly.

Section motion:
- Use one reusable SectionReveal component.
- Default reveal:
  - opacity: 0 to 1
  - y: 28px to 0
  - optional blur: 6px to 0px
  - duration: 0.7s
  - stagger: 0.08s
  - easing: cubic-bezier(0.22, 1, 0.36, 1)

Interaction rules:
- Never animate more than two focal elements in one viewport.
- No bouncing icons.
- No confetti.
- No particle systems.
- No aggressive parallax.
- No fast spinning.
- Text must remain stable and readable.
- Hover scale range: 0.98 to 1.02 only.
- Desktop parallax only if subtle.
- Respect prefers-reduced-motion.
- On reduced motion, disable orbits, marquee autoplay, scan lines, long background motion, and parallax.

I18N RULES
The site must support:
- /fr
- /en
- /ar

Use route-based locale structure:
app/[locale]/layout.tsx
app/[locale]/page.tsx

Do not rely only on client-side context for lang/dir.
The server-rendered html must have:
- lang="fr" dir="ltr" for French
- lang="en" dir="ltr" for English
- lang="ar" dir="rtl" for Arabic

Use a typed dictionary:
lib/i18n.ts

Do not use next-intl or i18next unless I explicitly ask.
Use a simple typed translations object.

Important:
Arabic text must display correctly in RTL. If Arabic appears visually reversed because of source extraction, fix the stored Arabic string so it renders correctly naturally in RTL. Do not visually reverse text with CSS hacks.

CLAIM SAFETY RULES
Do not invent facts.
Do not invent client logos.
Do not invent testimonials.
Do not generate fake founder photos.
Do not claim partnerships unless provided.
Do not claim certification unless copy says “in progress” or I confirm certification.

For trust logos, use text-only placeholders unless I provide approved logo assets.
For founder photos, use approved real photos or elegant initials placeholders.
For stats, use the provided values but structure the code so labels can be changed later.

SECTION ORDER
Use this exact page order:

1. Navbar
2. Hero
3. SolutionsSection
4. SecuritySection
5. ComparisonSection
6. FusionSection
7. VisionSection
8. TeamSection
9. PartnersSection
10. StatsSection
11. TrustSection
12. CTASection
13. Footer

Do not change this order.

Reason:
The product demo must appear immediately after the Hero so visitors understand the value quickly.

PROJECT STRUCTURE
Create this exact structure:

novaxium/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── globals.css
│   └── metadata.ts
├── components/
│   ├── sections/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── SolutionsSection.tsx
│   │   ├── SecuritySection.tsx
│   │   ├── ComparisonSection.tsx
│   │   ├── FusionSection.tsx
│   │   ├── VisionSection.tsx
│   │   ├── TeamSection.tsx
│   │   ├── PartnersSection.tsx
│   │   ├── StatsSection.tsx
│   │   ├── TrustSection.tsx
│   │   ├── CTASection.tsx
│   │   └── Footer.tsx
│   ├── fx/
│   │   ├── BackgroundFX.tsx
│   │   ├── SectionReveal.tsx
│   │   ├── AnimatedGradientBorder.tsx
│   │   ├── MagneticButton.tsx
│   │   ├── FloatingPanel.tsx
│   │   ├── ScanLine.tsx
│   │   └── CountUp.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── SectionHeader.tsx
│       └── LocaleSwitcher.tsx
├── lib/
│   ├── i18n.ts
│   ├── motion.ts
│   ├── utils.ts
│   └── demo-data.ts
├── public/
│   ├── images/
│   ├── founders/
│   └── noise.svg
└── next.config.ts

BUILD ORDER
Build in this exact order:

1. App setup and folder structure.
2. app/globals.css with Tailwind v4 import, theme tokens, base styles, background keyframes, and reduced-motion rules.
3. lib/utils.ts.
4. lib/motion.ts.
5. lib/i18n.ts typed dictionary.
6. app/metadata.ts.
7. app/[locale]/layout.tsx with fonts, lang, dir, BackgroundFX, and metadata wiring.
8. components/fx/BackgroundFX.tsx.
9. components/fx/SectionReveal.tsx.
10. components/ui/Button.tsx.
11. components/ui/Card.tsx.
12. components/ui/SectionHeader.tsx.
13. components/ui/LocaleSwitcher.tsx.
14. components/sections/Navbar.tsx.
15. components/sections/Hero.tsx.
16. lib/demo-data.ts.
17. components/fx/ScanLine.tsx.
18. components/sections/SolutionsSection.tsx.
19. components/sections/SecuritySection.tsx.
20. components/sections/ComparisonSection.tsx.
21. components/sections/FusionSection.tsx.
22. components/sections/VisionSection.tsx.
23. components/fx/CountUp.tsx.
24. components/sections/TeamSection.tsx.
25. components/sections/PartnersSection.tsx.
26. components/sections/StatsSection.tsx.
27. components/sections/TrustSection.tsx.
28. components/sections/CTASection.tsx.
29. components/sections/Footer.tsx.
30. Final responsive, RTL, accessibility, motion, and performance QA.

Do not skip ahead.

GLOBAL BACKGROUND REQUIREMENTS
BackgroundFX must include:
- fixed inset-0
- pointer-events-none
- z-index behind all content
- base near-black background
- large blurred radial gradients
- one slow conic or aurora motion layer
- faint grid or dot layer at 3–5% opacity
- subtle noise layer
- mask/fade so background does not overpower text

Do not render BackgroundFX inside every section.
Render it once at layout level.

HERO REQUIREMENTS
Hero must include:
- location/kicker badge: Rabat Agdal · Maroc / Morocco
- massive headline
- rotating word:
  FR: finance / comptabilité / conformité
  EN: finance / accounting / compliance
  AR: المالية / المحاسبة / الامتثال
- subtitle
- two CTA buttons
- sovereignty badge
- scroll cue
- right-column premium AI document visual

Hero visual:
- do not use generic stock images
- create the visual with CSS/SVG/HTML panels
- show document processing, scan line, AI pipeline, extracted data panels
- violet/teal glow
- subtle floating motion
- no childish animation
- no particles

SOLUTIONS REQUIREMENTS
SolutionsSection is the main product section and must appear immediately after Hero.

It must include:
- section label
- title
- flagship OCR·SAGE card
- product tag
- headline
- description
- tech badges
- fake OCR demo panel
- three secondary solution cards

OCR demo:
This is a client-side simulation only.
No API calls.
No real file processing.
No backend.
No upload endpoint.

State machine:
idle → uploading → reading → ocr → classification → extraction → controls → result

Each stage should take around 800ms to 1200ms.
Use progress bar.
Show stage labels.
Show extracted fields.
Show compliance checks.
Final verdict appears with teal glow.
Reset button restarts demo.
Add a visible label like “Demo preview” or “Simulation” so users understand it is a preview.

SECURITY REQUIREMENTS
SecuritySection must feel serious and bank-grade.
It must include:
- 7 numbered security items
- shield SVG or CSS illustration
- AES-256 · CNDP · ISO 27001 text
- subtle data stream only if not distracting
- no playful icons
- no exaggerated claims

COMPARISON REQUIREMENTS
ComparisonSection must include:
- three columns:
  Novaxium
  Foreign solutions
  Manual
- six rows:
  Data sovereignty
  Frontier AI
  Accounting expertise
  Moroccan compliance
  Automation
  Optimized cost (MAD)
- use check, warning, and x states
- restrained animation only
- mobile must not break; use horizontal scroll or stacked cards if needed

FUSION REQUIREMENTS
FusionSection must include:
- section label
- title
- body paragraph
- three pillar cards:
  Accounting
  Intelligence
  Sovereignty
- center orb labeled Novaxium
- fusion label
- three orbiting nodes or connected elements
- pure CSS/SVG/Motion
- no canvas

Orb motion:
- slow orbit: 30s to 45s
- subtle pulse every 4s to 6s
- disable orbit on reduced motion

VISION REQUIREMENTS
VisionSection must include:
- manifesto title
- three numbered statements
- signature line
- typographic layout
- no heavy visuals
- this section should feel editorial and confident

TEAM REQUIREMENTS
TeamSection must include:
- section label
- title
- body paragraph
- two founder cards:
  Mohamed Ennaciri
  Samir Brahmi
- badges
- domain
- headline
- tagline
- markers
- stat counters

Do not generate fake photos.
Use approved images if available.
If no images are available, use premium initials placeholders.

PARTNERS REQUIREMENTS
PartnersSection must include:
- 8 partner/stack cards
- use text monograms unless official approved SVG logos are supplied
- callout explaining multi-model strategy
- do not fake partner endorsement
- do not imply official partnership unless confirmed

STATS REQUIREMENTS
StatsSection must include:
- 99.4%
- <30s
- 22
- 0
- count-up animation only when section enters viewport
- respect reduced motion
- make data easy to edit later

TRUST REQUIREMENTS
TrustSection must be cautious.
Use text-only marquee unless official client logos are supplied.
Do not create fake logos.
Do not invent trust claims.

Marquee:
- slow loop: 35s to 50s
- pause on hover
- fade edges with mask-image
- disable autoplay on reduced motion

CTA REQUIREMENTS
CTASection must include:
- headline
- subtitle
- four fields:
  name
  email
  company
  phone
- submit button
- three states:
  idle
  sending
  success
- city tags:
  Rabat
  Casablanca
  Tanger
  Marrakech

No backend unless I ask.
Use client-side fake submit state for now.

FOOTER REQUIREMENTS
Footer must include:
- logo/tagline
- legal info block
- contact line
- four link columns
- copyright bar
- badges

Keep placeholders visible only if real values are not provided:
- ICE 00XXXX
- +212 5 22 00 00 00

FINAL QA CHECKLIST
Before finishing, verify:

Design:
- Near-black background.
- Premium glass cards.
- No generic template look.
- Large confident typography.
- Generous spacing.
- No clutter.
- Product demo appears right after hero.

Motion:
- Background is slow and subtle.
- No particles.
- No confetti.
- No bouncing.
- No aggressive parallax.
- Reduced motion works.

Responsive:
- Mobile hero stacks correctly.
- Mobile nav works.
- Comparison section is readable.
- CTA form works on mobile.
- Footer stacks cleanly.

RTL:
- Arabic route uses dir="rtl".
- Navbar alignment flips correctly.
- Hero layout works in Arabic.
- CTA form works in Arabic.
- Footer columns work in Arabic.
- Arabic text is not visually reversed.

Accessibility:
- Buttons have focus states.
- Forms have labels or accessible labels.
- Color contrast is strong.
- Motion respects prefers-reduced-motion.
- Semantic sections are used.

Performance:
- No large animation libraries beyond Motion.
- No canvas background.
- No heavy image assets.
- Background uses CSS efficiently.
- Avoid unnecessary client components.

Do not mark the project complete until all QA items pass.
3. Commands Claude should use

Use these as the initial setup commands.

npx create-next-app@latest novaxium
cd novaxium
npm install motion lucide-react clsx tailwind-merge

During setup, choose:

TypeScript: Yes
ESLint: Yes
Tailwind CSS: Yes
src directory: No
App Router: Yes
Turbopack: Yes
Import alias: Yes
Alias: @/*

Why this stack: the official Next.js App Router docs cover modern app structure, layouts, routing, Server Components, and project setup; Tailwind v4 uses CSS theme variables with @theme; Motion for React is the modern Motion package for React animation.

4. Exact first task to give Claude

After pasting the master prompt, give Claude this first task only:

Task 1:

Create the project structure exactly as specified.

Then implement only these files:

1. app/globals.css
2. lib/utils.ts
3. lib/motion.ts
4. lib/i18n.ts
5. app/metadata.ts
6. app/[locale]/layout.tsx
7. app/[locale]/page.tsx with placeholder section imports commented out

Do not build any visual sections yet.

Requirements:
- Use Tailwind CSS v4.
- Put design tokens in globals.css using @theme.
- Add base body styles.
- Add reduced-motion rules.
- Add route-based locale support for fr, en, ar.
- Server-render html lang and dir correctly.
- Add Inter for Latin and Cairo or Noto Sans Arabic for Arabic.
- Add typed dictionary structure with placeholder section keys.
- Do not use next-intl.
- Do not add a component library.
- Do not change the folder structure.

This forces Claude to build the foundation before touching visuals.

5. Exact second task
Task 2:

Implement only these shared foundation components:

1. components/fx/BackgroundFX.tsx
2. components/fx/SectionReveal.tsx
3. components/ui/Button.tsx
4. components/ui/Card.tsx
5. components/ui/SectionHeader.tsx
6. components/ui/LocaleSwitcher.tsx

Do not implement sections yet.

Requirements:
- BackgroundFX must be fixed, subtle, premium, and rendered once from layout.
- Use slow aurora/mesh background movement.
- No particles.
- No canvas.
- No confetti.
- SectionReveal must use Motion for React.
- Button must support primary and secondary variants.
- Card must use the locked glass-card style.
- SectionHeader must support section number, eyebrow, title, subtitle.
- LocaleSwitcher must preserve current route and switch fr/en/ar.
- All components must support RTL.
6. Exact third task
Task 3:

Implement Navbar.tsx and Hero.tsx only.

Do not implement other sections.

Navbar requirements:
- Logo
- Navigation links
- Language switcher
- CTA button
- Mobile menu
- Glass effect
- Sticky or fixed behavior
- Correct RTL behavior

Hero requirements:
- Kicker badge
- Massive heading
- Rotating word animation
- Subtitle
- Two CTA buttons
- Sovereignty badge
- Scroll cue
- Right-column AI document processing visual made with HTML/CSS/SVG
- Subtle scan line
- Subtle floating panels
- No stock image
- No particles
- No canvas
- Respect reduced motion
7. Exact fourth task
Task 4:

Implement lib/demo-data.ts and SolutionsSection.tsx only.

This is the most important product section.

Requirements:
- Place SolutionsSection immediately after Hero in page.tsx.
- Implement OCR·SAGE flagship card.
- Implement fake OCR demo panel.
- The demo must be client-side only.
- No API calls.
- No real upload.
- No backend.
- Use this state machine:
  idle → uploading → reading → ocr → classification → extraction → controls → result
- Each stage lasts around 800ms to 1200ms.
- Show progress bar.
- Show current stage label.
- Show detected document type.
- Show confidence.
- Show extracted fields.
- Show compliance checks.
- Show final verdict.
- Show reset button.
- Add “Demo preview” or “Simulation” label.
- Add three secondary solution cards:
  AI-augmented audit
  Automated compliance
  Intelligent reporting
- Use premium motion, not playful animation.
- Respect reduced motion.
8. Exact fifth task
Task 5:

Implement SecuritySection.tsx and ComparisonSection.tsx only.

SecuritySection:
- 7 numbered security features.
- Serious bank-grade visual style.
- SVG shield illustration.
- AES-256 · CNDP · ISO 27001 text.
- No playful visuals.
- No exaggerated claims.

ComparisonSection:
- Three columns:
  Novaxium
  Foreign solutions
  Manual
- Six rows:
  Data sovereignty
  Frontier AI
  Accounting expertise
  Moroccan compliance
  Automation
  Optimized cost (MAD)
- Use check/warning/x visual states.
- Must be readable on mobile.
- Use restrained animation only.
9. Exact sixth task
Task 6:

Implement FusionSection.tsx and VisionSection.tsx only.

FusionSection:
- Section label
- Title
- Body paragraph
- Three pillar cards
- Center Novaxium orb
- Fusion label
- Orbiting or connected nodes
- Pure CSS/SVG/Motion
- No canvas
- Slow movement only
- Disable orbit on reduced motion

VisionSection:
- Editorial manifesto layout
- Three numbered statements
- Signature line
- Typography-focused
- No heavy illustration
10. Exact seventh task
Task 7:

Implement CountUp.tsx, TeamSection.tsx, PartnersSection.tsx, and StatsSection.tsx.

TeamSection:
- Two founder cards.
- Do not generate fake founder photos.
- Use real provided images if available.
- If images are not available, use premium initials placeholders.
- Include founder names, badges, domains, headlines, taglines, and markers.

PartnersSection:
- Use stack/partner cards.
- Use monograms only unless official approved SVG logos are provided.
- Do not imply official endorsement.
- Include multi-model callout.

StatsSection:
- Four stat cards:
  99.4%
  <30s
  22
  0
- Count-up on viewport entry.
- Respect reduced motion.
- Keep labels editable.
11. Exact eighth task
Task 8:

Implement TrustSection.tsx, CTASection.tsx, and Footer.tsx.

TrustSection:
- Text-only marquee.
- Slow loop.
- Pause on hover.
- Fade edges.
- No fake logos.
- No fake testimonials beyond provided copy.
- Disable autoplay on reduced motion.

CTASection:
- Headline
- Subtitle
- Form fields:
  Name
  Work email
  Company
  Phone
- Submit button states:
  idle
  sending
  success
- Client-side fake submit only.
- City tags:
  Rabat
  Casablanca
  Tanger
  Marrakech

Footer:
- Logo/tagline
- Legal info
- Contact line
- Four link columns
- Copyright bar
- Badges
- Keep placeholders if real values are unavailable.
12. Exact final QA task
Task 9:

Run a full QA pass.

Do not add new features.

Check and fix only bugs related to:

1. Responsive design
2. RTL Arabic rendering
3. Reduced motion
4. Accessibility
5. Visual consistency
6. Broken imports
7. TypeScript errors
8. Hydration errors
9. Mobile navigation
10. Performance issues

After fixes, report:
- files changed
- issues found
- issues fixed
- remaining placeholders
- whether the site matches the locked specification
13. Non-negotiable rules to repeat to Claude

Paste this whenever Claude starts changing things:

Stop. Do not reinterpret the brief.

Follow the locked specification exactly.

Do not:
- change the section order
- change the stack
- add a UI library
- simplify the motion system
- remove RTL support
- move the product demo lower
- invent logos
- invent testimonials
- generate fake founder photos
- remove the premium background motion
- replace the design system with a template style

Continue only within the approved specification.
14. Final locked website structure

The final homepage must be:

Navbar

Hero
- premium headline
- rotating word
- CTA buttons
- sovereignty badge
- animated document/AI visual

SolutionsSection
- OCR·SAGE flagship product
- fake OCR/payment validation demo
- extracted fields
- compliance controls
- secondary products

SecuritySection
- bank-grade controls
- Moroccan sovereignty
- CNDP / AES-256 / ISO 27001 in-progress language where needed

ComparisonSection
- Novaxium vs foreign solutions vs manual

FusionSection
- accounting + intelligence + sovereignty
- Novaxium orb

VisionSection
- manifesto

TeamSection
- founders
- credibility

PartnersSection
- open stack
- multi-model callout

StatsSection
- operational metrics

TrustSection
- cautious trust marquee
- testimonial block

CTASection
- demo booking form

Footer
- legal/company/contact/navigation