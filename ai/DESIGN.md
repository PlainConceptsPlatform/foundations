---
name: Platform Foundations Design System
description: Design tokens and intent for PlainConcepts Platform apps (Platform styleguide).
source: "@plainconceptsplatform/ui-theme (src/theme.css is the source of truth)"
typography:
  family: Outfit
  scale:
    h1: { weight: 700, size: 20px, lineHeight: 25px }
    paragraph-l: { weight: 400, size: 16px, lineHeight: 24px }
    paragraph-m: { weight: 400, size: 14px, lineHeight: 24px }
    paragraph-s: { weight: 400, size: 12px, lineHeight: 15px }
color:
  primitives:
    blue: ["#f5f8ff", "#ebf0ff", "#dce6ff", "#5282ff", "#2f69ff", "#0043f0", "#0032b2"]
    neutral: ["#ffffff", "#fafafc", "#f2f3f7", "#e9eaf2", "#dfe1ec", "#8e8f95", "#6a6f74", "#4a4a4a", "#383838", "#0d0e0f"]
    error: { 100: "#fde1e6", 300: "#f99bac", 500: "#f33859", 700: "#c72e49" }
    warning: { 100: "#feeec6", 300: "#fddd8c", 500: "#fbc740", 700: "#a6842a" }
    success: { 100: "#d8f1ef", 300: "#9cdcd7", 500: "#3abaaf", 700: "#257770" }
    info: { 100: "#e3f8ff", 300: "#99e1f9", 500: "#00b5f1", 700: "#008ebd" }
  semantic-light:
    background: "#ffffff"
    foreground: "#0d0e0f"
    primary: "#2f69ff"
    primary-foreground: "#ffffff"
    secondary: "#f2f3f7"
    muted: "#f2f3f7"
    muted-foreground: "#6a6f74"
    accent: "#ebf0ff"
    accent-foreground: "#0032b2"
    destructive: "#f33859"
    border: "#e9eaf2"
    input: "#dfe1ec"
    ring: "#2f69ff"
    success: "#3abaaf"
    warning: "#fbc740"
    info: "#00b5f1"
  semantic-dark:
    background: "#0d0e0f"
    foreground: "#fafafc"
    card: "#17181b"
    primary: "#2f69ff"
    secondary: "#22242a"
    muted: "#22242a"
    muted-foreground: "#8e8f95"
    accent: "#17244a"
    accent-foreground: "#dce6ff"
    border: "#2a2c33"
    input: "#2a2c33"
    ring: "#5282ff"
spacing:
  system: "Tailwind default 4px scale (0.25rem step)"
radii:
  base: 0.375rem
  scale: { sm: "calc(base - 4px)", md: "calc(base - 2px)", lg: base, xl: "calc(base + 4px)" }
  expressive: { card: 1.125rem, band: 1.5rem }
  note: foundation-chosen; verify against Figma
breakpoints:
  system: "Tailwind defaults (sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1536)"
modes: [light, dark]
domain-palettes:
  note: "Special Days, Unit, Area, Teams palettes are app-specific data-viz sets. They live in the app, NOT in the shared theme."
---

# Design

The Platform styleguide, and the design intent behind it. This document is generated/updated from `@plainconceptsplatform/ui-theme`, `src/theme.css` is the source of truth; the tokens above mirror it for reference and tooling.

## Visual intent

A calm, information-dense, professional look for internal line-of-business tools. **Outfit** is the single typeface, geometric, friendly, highly legible at small sizes, which suits data-heavy screens. A confident **royal blue (`#2f69ff`)** carries brand and primary actions; everything else is a restrained cool-neutral ramp so data and status colors stand out rather than the chrome.

Two kinds of page share that system. **Admin and data-dense pages** (configuration, tables, audit, imports) stay calm and compact, as described here. **User pages**, the ones a person opens for themselves (their progress, a catalogue they choose from, a group they join, a path they work through), opt in to the **expressive tier** described below: the same font, blue and neutrals, with larger radii, one focal band, an identity colour per domain entity and a little purposeful motion.

Status is communicated through the **functional palette**, red for destructive/error, amber for warning, teal for success, cyan for info, each with a light background tint, a solid base, and a dark variant for text-on-tint.

## Working rules

- **Check the library first.** Before building a component, look for it in `@plainconceptsplatform/ui-components` (which publishes the shadcn/ui set) and the companion libraries in `ARCHITECTURE.md`. Do not recreate what exists.
- **Use semantic tokens, never hardcoded values.** `bg-primary`, `text-muted-foreground`, `border`, `rounded-lg`, not raw hex or pixel values.
- **Accessibility is a baseline, not a feature.** Meet WCAG 2.2 AA contrast; every interactive element is keyboard reachable with a visible focus ring (`ring`); label all inputs; respect `prefers-reduced-motion`.
- **Design every state.** Loading (skeletons), empty, success, and error states are required, not optional. Validate forms inline with clear messages.
- **Responsive by default.** Mobile-first; use the Tailwind breakpoints; verify at sm/md/lg.
- **Consistency over cleverness.** Prefer the theme's tokens and shadcn patterns to bespoke styling.

## Motion and elevation

A single contract, so nothing needs a bespoke hover and the whole surface feels deliberate rather than assembled. The expressive tier adds three exceptions, listed after the rules; everything else applies to both kinds of page.

- **Transition `color`, `background-color`, `border-color`, `opacity` and `transform` only.** Never `width`, `height`, `top`/`left`, or `box-shadow`; they force layout or paint work on every frame.
- **150ms, ease-out**, for anything triggered by hover, focus or a state change. Radix overlays keep their own enter/exit animations (`tw-animate-css`); do not add a second transition on top.
- **Motion follows a state change.** If nothing changed, nothing moves: no scroll-triggered reveals, parallax, auto-rotating carousels, count-up numbers, or typewriter text.
- **Always honour `prefers-reduced-motion: reduce`** by dropping to no transition.
- **Elevation is a border plus a surface**, `border-border` with `bg-card`, not a shadow. This is enforced by the theme, not by discipline: Tailwind's shadow scale is overridden to a transparent value, so `shadow-*` classes on vendored shadcn components compile but paint nothing, and upstream component source can be copied in unmodified. Focus rings are unaffected.
- **Expressive exceptions.** Inside `data-surface="expressive"` only: (1) an interactive card lifts on hover with `shadow-lift`, the one real shadow token, drawn on a pseudo-element whose opacity transitions, so `box-shadow` itself never animates; (2) content arriving counts as a state change, so a list may rise in once on mount (`animate-rise`, staggered 60ms with `--stagger`, capped at six items) and progress may fill once (`animate-fill`, `animate-ring`); (3) press is felt with a scale of 0.96 to 0.985 in 120ms, hover in 180ms, on the `ease-emphasized` curve. No scroll reveals, parallax or count-ups, still. The global reduced-motion rule covers all of it.

## Expressive tier

Opt in on the page container: `<main data-surface="expressive">`. Inside it the page is `#f7f8fb` and cards are white with the normal border, so cards read without a shadow. Outside it nothing changes.

| Need | Token or component |
|---|---|
| Card and band radius | `rounded-card` (18px), `rounded-band` (24px). Pills and avatars stay fully round, controls keep `rounded-md`. |
| The one dark focal band | `bg-inverse`, `text-inverse-foreground`, `text-inverse-muted-foreground`, `inverse-track`, `inverse-border`, or `HeroBand` |
| Colour of a domain entity | `data-identity="violet | blue | pink | teal | sky | amber | green | orange"`, then `bg-identity`, `bg-identity-tint`, `text-identity-ink`, `text-identity-on-solid` |
| Motion | `ease-emphasized`, `--duration-press` 120ms, `--duration-hover` 180ms, `--duration-enter` 500ms, `--duration-fill` 900ms, `animate-rise`, `animate-fill`, `animate-ring` |
| Components | `PageHeader`, `HeroBand`, `ProgressRing`, `Progress` (`tone`, `marker`), `FilterChips`, `AvatarGroupSlot`, `Timeline`, `InteractiveCard` |

**Identity is meaning, not decoration.** Each identity has a solid, a tint, an ink for text on the tint and a foreground for text on the solid; every pair clears 4.5:1 in both modes and the solid clears 3:1 on a card. An entity (a category, a team, a track) keeps the same identity on every page that shows it: the chip dot, the section icon, the card header, the tag, the hero. Identity never signals status (use the functional palette) and is never used to make a page "colourful".

### The feel

What separates a user page that feels designed from one that feels generated. Check every user page against these nine points.

1. **The data is the visual.** A level is a huge numeral, free places are empty seats, progress is a ring or a bar with the threshold marked, "you are here" is the current step of a timeline. Do not put a number in a table when a visual says it.
2. **One focal point, personal, with one action.** One `HeroBand` at most, for what this person should do next ("Continue where you left off" → Continue).
3. **Colour means identity.** The same entity has the same hue on every page.
4. **Flat and calm.** White cards, one border colour, no gradients, no glass, no emoji.
5. **Strong type contrast.** A 34 to 40px title, 14px meta text, display numerals of 64px and more.
6. **Copy written to the person.** Plain words that say what happens: "the capabilities land on your grid", "2 places left", "Stuck on a step?".
7. **State in words and colour together.** "Completed" with a check, "In progress" in a solid pill, "Not started" in grey next to the action that starts it.
8. **Motion that tells you something.** Rise once, fill once, lift on hover, press on click, all under half a second.
9. **Each page type has its own shape.** Catalogue: header, hero, filter chips, card grid grouped by identity. Detail: breadcrumb, identity hero with a ring, timeline, side panel. Groups: cards with avatar stacks and empty seats. Home: the hero and what is next.

### Never on a user page

- A row of generic stat tiles ("Total: 12") at the top.
- Decorative gradients, glass, blurred blobs, emoji, "Welcome back 👋".
- A table where a visual exists, or a grid of identical icon, title and description cards.
- Random colours per card, or a colour without a meaning. A purple gradient hero.
- Shadows at rest, floating or pulsing elements, scroll reveals, count-up numbers.
- Generic marketing copy ("Manage your resources efficiently").
- More than one primary action or more than one dark band.

## Data visualization

Use the shared categorical ramp `--chart-1` through `--chart-5` for series colour. Every entry clears 3:1 against `--background` in both modes, so thin lines and small legend swatches stay visible, and the two blue-family hues sit at opposite ends so adjacent series never collide. Do not use `--accent` or other tint tokens as a series colour; they are hover surfaces and disappear against a card. Domain-specific palettes (Special Days, Unit, Area, Teams) stay in the app that owns them.

## Application-specific vs shared

App-specific components stay in the app (in the slice that owns them). A component becomes a candidate for sharing **only** after the same real requirement appears in **multiple** apps, and even then it's reviewed before promotion. The shared layer owns tokens and conventions, not a component catalog. The expressive components (`PageHeader`, `HeroBand`, `ProgressRing`, `FilterChips`, `Timeline`, `InteractiveCard` and the `Progress` and `AvatarGroup` additions) are a deliberate exception decided by the platform owner: they carry the expressive tier, so every family app gets user pages at the same level instead of each team rebuilding them.

<!-- Last updated: 2026-12-01 -->
