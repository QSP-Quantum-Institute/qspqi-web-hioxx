---
name: HIOXX
description: Quiet paper instrument for QSP Quantum Institute calculations inside the portal iframe
colors:
  paper: "#ffffff"
  plate: "#ffffff"
  ink: "#182038"
  gold: "#d4b924"
  gold-bronze: "#b08010"
  dark: "#0a0e1a"
  red: "#e02020"
  green: "#009040"
typography:
  display:
    fontFamily: "Bebas, Impact, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.04em"
  headline:
    fontFamily: '"Source Sans 3", ui-sans-serif, system-ui, sans-serif'
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "normal"
  title:
    fontFamily: '"Source Sans 3", ui-sans-serif, system-ui, sans-serif'
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "normal"
  body:
    fontFamily: '"Source Sans 3", ui-sans-serif, system-ui, sans-serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: '"Source Sans 3", ui-sans-serif, system-ui, sans-serif'
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "normal"
rounded:
  plate: "1.5rem"
  control: "0.75rem"
  cta: "999px"
spacing:
  cluster: "0.5rem"
  control: "0.75rem"
  inset: "1rem"
  step: "1.5rem"
  section: "2rem"
  page: "3rem"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.cta}"
    padding: "8px 32px"
    typography: "{typography.body}"
  button-primary-hover:
    backgroundColor: "{colors.gold-bronze}"
    textColor: "{colors.ink}"
    rounded: "{rounded.cta}"
    padding: "8px 32px"
  button-primary-disabled:
    backgroundColor: "rgba(24, 32, 56, 0.1)"
    textColor: "rgba(24, 32, 56, 0.4)"
    rounded: "{rounded.cta}"
    padding: "8px 32px"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "8px 16px"
  input-underline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    padding: "12px 0"
    typography: "{typography.title}"
  plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plate}"
    padding: "32px"
  footer-sticky:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "12px 24px"
  progress:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.display}"
---

# Design System: HIOXX

## Overview

**Creative North Star: "The Quiet Paper Instrument"**

HIOXX is the calculator inside the QSP portal iframe. It reads as stationery on a daylight desk: white page, white plates, navy ink questions, gold used as metal (primary **Continuar**, 1px hairline, focus). Progress `n / 5` is ink, not gold. It is an Operate surface. The parent portal already carries the color lockup; this app does not.

Identity lives in layout, radius, type scale, and density — not in a dark shell, not in a 135° wash, not in a second house mark. `html`, `body`, and `#root` fill the iframe height (`height: 100%`, `min-height: 0`). Direct visits stay a paper blank. Spanish UI copy.

**Key Characteristics:**

- White page ground, white plates, ink type; gold only on primary Continuar, 1px hairlines, and focus
- Source Sans 3 questions at UI size (20px, 24px from `md`); Bebas for short strings (`n / 5`, `S1`/`S2` kickers, `Disponible`)
- Sticky named **Atrás** / **Continuar**; progress `{currentStep + 1} / {steps.length}` in Bebas ink
- No HIOXX logo, no portal lockup inside the iframe
- JWT deny and session hydrate: paper blank, no chrome
- Featured Pitagórico plate; forthcoming types as muted rows
- S1–S2 letter grid is the branded object on results

Operate invariants (shipped with the paper shell; keep them):

- Accents / `Ñ`: reject with a visible message; do not strip (`JOSÉ MARÍA` stays on the field)
- City search: accent-insensitive (`Bogota` finds Bogotá D.C.)
- Reload after results restores results (`phase=results`), not the last intake step
- After **Atrás**, location selects restore the persisted city, not empty placeholders
- Direct URL stays blank; unlock only via the portal iframe JWT
- Pitagórico S1–S2 math unchanged (canonical total 110 on `JULIO ERNESTO ARIAS BECERRA`); copy that claims fecha/ubicación for S1–S2 must match the name-only engine

## Colors

Restrained stationery: neutrals are white page + white plate + ink. One metal accent. Red is error (and the lockup bar, unused as a fill). Green exists in the sampled lockup file and is not UI chrome.

### Primary

- **Metal Gold** (`gold`): Primary CTA fill (**Continuar**, **Reiniciar**), 1px plate hairlines at 20% opacity, focus outline. Ink label on gold. Hover uses **Bronze** (`gold-bronze`). Not body text, not selected-row wash, not progress.

### Neutral

- **White Paper** (`paper`): Page, iframe, sticky footer, JWT deny, session hydrate. `#ffffff`. Not cream, not yellow.
- **White Plate** (`plate`): Nested reading surfaces — featured well, summary, map frame, results accordion, S1 name well, dropdown. Solid white, not `bg-white/60` glass.
- **Navy Ink** (`ink`): Body, questions, chrome words, Bebas progress `n / 5`, letter grids, selected-row check. Muted ink at 35–70% for placeholders, helpers, and forthcoming rows.
- **Ink-adjacent Dark** (`dark`): Token only. Not a page fill.

### Tertiary

- **Lockup Red** (`red`): Error text and invalid underline (`red` at 50% on the rule). Not a section fill. Optional 2px punctuation is a landing pattern, not used in this iframe.
- **Mark Green** (`green`): Outer ring of the QSP color lockup. Not HIOXX chrome.

### Named Rules

**The Paper Page Rule.** The page is white (`paper` = `#ffffff`). `dark` is not a fill. Drop every ink-inverted shell. Do not fill the page with cream or yellow.

**The Metal, Not Type Rule.** Gold is a capsule, a 1px hairline, or a focus ring. Never 16px gold text on white. Never gold/5–20 fills on plates. Progress is ink.

## Typography

**Display Font:** Bebas Regular (self-hosted `Bebas-Regular.ttf`, fallback Impact)
**Body Font:** Source Sans 3 (Google, weights 400 / 500 / 600)

**Character:** Bebas is caps, tight, short — kickers and counts. Source Sans 3 does the reading: questions, buttons, helpers, S1–S2 grids with `tabular-nums`.

### Hierarchy

- **Display** (400, 28px / 1.75rem, tracking ~0.04em; results kicker 36px from `md`): Progress `n / 5`, `Disponible`, `Cálculo Pitagórico`, S1 letters, `Suma total`. Caps, no wrap.
- **Headline** (600, 24px / 1.5rem from `md`): `StepTitle` and page titles on desktop (`text-2xl`).
- **Title** (600, 20px / 1.25rem): `StepTitle` and page titles on the base size (`text-xl`). Name field uses 18–20px (`text-lg` / `md:text-xl`), weight 400, centered.
- **Body** (400, 16px / 1rem, line-height 1.5): Helpers, descriptions, buttons (600 on primary, 500 on secondary), S1 numbers.
- **Label** (400, 14px / 0.875rem): Status, geocode, coordinates, error lines. 12px (`text-xs`) only for DMS captions.

### Named Rules

**The UI-Size Rule.** Questions are Source Sans 3 at 20–24px, ink, no rainbow `color` prop. Bebas never wraps a question. Forbidden: Cormorant Garamond, DM Sans, Inter, Plus Jakarta, Outfit, Space Grotesk, Instrument Sans.

## Layout

Operate density inside the iframe. One capture step at a time, centered in a scroll region (`flex-1 overflow-y-auto`) with page inset 24px mobile / 48px from `md`. Content measure: intake `max-w-4xl`, type select `max-w-3xl`, summary `max-w-lg`, results `max-w-5xl`.

**Shell.** `html, body, #root` are `height: 100%`. Screens use `h-full min-h-0`, never `min-h-screen` / `100vh` that overflows the portal’s 4rem header.

**Sticky footer (intake).** `sticky bottom-0`, paper, 1px `gold` at 20% on the top edge. Left: Bebas `n / 5`. Right: **Atrás** (from step 2) then **Continuar**. Visible label equals `aria-label`. Continuar stays on-screen at 1280×800 with the portal header (iframe inner height ~736px).

**Location.** Two columns from `lg`: selects left, map right. Map frame `h-60` (240px), plate radius. Stacked on smaller viewports. Empty and error map states keep the same 240px plate so Continuar does not drop.

**Type select.** Pitagórico is the featured plate. Estudio Cuántico, Hebreo, and Caldeo are muted forthcoming rows — not a matching three-card grid.

**Spacing rhythm.** 4-unit base (8 / 12 / 16 / 24 / 32 / 48). Tight inside a cluster (8–12). More space above a heading than below it. Footer padding 12px vertical.

**Favicon.** White square. Not a gold mark, not a white Q, not `vite.svg`.

## Elevation & Depth

Flat stationery. Depth is a white plate on a white page plus a 1px gold hairline at 20%, not shadow and not glass. No `box-shadow` on plates, buttons, or the footer. Dropdowns are white plates with the same hairline, stacked in z-index, not lifted.

Hover is a color shift (ink/20 on secondary borders, bronze fill on the capsule) with a 200ms color transition. Step changes fade opacity 0.2s. `prefers-reduced-motion` disables smooth scrolling.

### Named Rules

**The Paper-on-Paper Rule.** The page is white. Nested surfaces are solid white plates, not gold wash, not cream, and not `bg-white/60 backdrop-blur`. No 135° white–gold–blue wash.

## Shapes

Radius comes from the Q torus, not from Tailwind `rounded-md`.

- **Plate** (24px / 1.5rem): Featured calculation well, summary panel, results accordion, map frame, name plate on S1, S2 matrix clip.
- **Control** (12px / 0.75rem): Secondary buttons, select menu, summary-adjacent rows, forthcoming type rows, coordinate card.
- **CTA** (999px): Primary actions only — **Continuar**, **Reiniciar**, error-boundary retry. Not every chrome chip.

Hairline: 1px `gold` at 20% on plates; 1px `ink` at 10% on secondary buttons and underlines. Focus-visible: 2px gold outline, 2px offset. Underline fields use a 2px bottom rule (ink/10, gold on focus, red/50 on error) — not a boxed input.

Do not pill nav. This iframe has no nav.

## Components

### Buttons

- **Shape:** Capsule on primary (`rounded-cta`); 12px on secondary (`rounded-control`).
- **Primary:** Gold fill, ink 16px semibold, padding 8×32. Hover bronze. Disabled: ink at 10% fill, 40% label, not-allowed.
- **Secondary / hairline:** Paper, ink label, 16px medium, padding 8×16, ink/10 border, ink/20 border on hover. Used for **Atrás**, **Editar datos**, **Volver al resumen**, **Nuevo cálculo**.
- **Focus:** Global 2px gold ring, 2px offset.

### Cards / Containers

- **Corner Style:** Plate 24px
- **Background:** White plate
- **Shadow Strategy:** None
- **Border:** 1px gold at 20%
- **Internal Padding:** 24–32px on featured plates; 12px on coordinate cards

Featured Pitagórico plate is a whole-button well (`p-8`) with Bebas **Disponible**. Forthcoming rows are not buttons.

### Inputs / Fields

- **Style:** Transparent, centered, no box. 2px bottom rule. Source Sans 3 at 18–20px for the name; selects at 16–18px (`text-base` / `md:text-lg`).
- **Focus:** Rule turns gold; native select caret turns gold. Search field inside the menu is the same underline language.
- **Error:** Rule `red` at 50%; message 14px red, centered, 16px below. Accents are rejected, not stripped — the typed value stays visible.
- **Placeholder:** Ink at 35%.
- **Select menu:** Control radius, white plate, gold/20 hairline, max height 16rem. Selected row ink/8; check mark in ink.

### Navigation

None inside HIOXX. Progress is `n / 5` in the sticky footer, not a rainbow bar and not a step-dot strip. The portal header (color Q + Bebas `QSP` + **Inicio**) is parent chrome.

### Sticky intake footer

Signature chrome of the tool. Paper bar, gold/20 hairline on top, Bebas ink count on the left, named **Atrás** / **Continuar** on the right. Continuar is the capsule primary. Atrás is the hairline control.

### Access gate

Direct URL and failed JWT: a full-height paper `div` with `aria-label="Acceso denegado"`. No copy, no logo, no spinner. Session hydrate before the outlet is the same paper field.

### Results

Accordion plates (S1 Homólogo letra-número, S2 Estructura de Vibración Atómica with Núcleo / Protones / Neutrón, Espectros 1–9, Destinos y ciclos, Pináculos; a disabled **Calendario mensual** row). S1: name in a white plate with gold/20 hairline, Bebas letters, tabular numbers in control-radius wells. S2: word columns, `Suma total` spanning `grid-column: 1 / -1`, then three white plates for personalidad. Espectros: nine columns, counts 1–9. Destinos: white plates, ink type, gold 1px hairline only — Día / Mes / Año (primera reducción), crudo, **Destino** display (`10/1`, `11/2`, `22/4` when those compounds apply), then ciclo anual personal and año universal for the calculation year. Pináculos: four white plates (`rounded-plate`, `bg-plate`, 1px `gold/20` hairline), ink Bebas ordinal + value, Source Sans 3 age/year range; compounds `11/2` `22/4` never `10/1`. No gold body text, no cream fill. Footer actions: hairline **Nuevo cálculo**, capsule **Reiniciar**.

## Do's and Don'ts

### Do:

- **Do** keep `html, body, #root` on paper at iframe height 100%.
- **Do** set questions in Source Sans 3 at 20–24px ink, and progress in Bebas as `n / 5`.
- **Do** keep a sticky footer with visible **Atrás** / **Continuar** whose `aria-label` matches the label.
- **Do** give Pitagórico the featured plate; keep other types as muted **Próximamente** rows.
- **Do** reject accented names with the red message and leave the typed value in place.
- **Do** fold city search so `Bogota` matches Bogotá D.C., and restore persisted selects after **Atrás**.
- **Do** rehydrate `phase=results` on reload.
- **Do** leave a direct HIOXX URL as a paper blank.
- **Do** keep destinos/ciclos and pináculos results on white plates with ink figures; gold only as 1px hairline (and **Reiniciar**).

### Don't:

- **Don't** treat the discarded dark shell (Wave 1 / pre-paper PR #5 visual) as current.
- **Don't** invent a HIOXX logo or put the portal lockup inside the iframe.
- **Don't** use Cormorant, DM Sans, Inter, or 72px rainbow step titles.
- **Don't** paint `linear-gradient(135deg, white, gold, lightBlue)` or `lightBlue` as a page color (`lightBlue` is not a token here).
- **Don't** use `min-h-screen` / `100vh`, `rounded-md` SaaS cards, or glass stacks.
- **Don't** strip `josé maría` into `JOS MARA`.
- **Don't** preview a fake S1 grid or a real person’s numbers as marketing inside this tool’s type list.
- **Don't** write gold at 16px on white, wash plates with gold/5–20, fill the page with cream or yellow, or set progress `n / 5` in gold.
