---
name: Platform Foundations Design System
description: Design tokens and intent for PlainConcepts Platform apps — a calm, information-dense, professional look for internal line-of-business tools.
framework:
  css: Tailwind CSS v4
  componentLibrary: shadcn/ui (new-york style)
  primitives: Radix UI
  icons: Lucide
  overlayAnimations: tw-animate-css
  iconLibrary: lucide
  darkMode: class-based (html.dark)
modes: [light, dark]

color:
  primitives:
    blue:
      50: "#f5f8ff"
      100: "#ebf0ff"
      200: "#dce6ff"
      400: "#5282ff"
      500: "#2f69ff"
      600: "#0043f0"
      700: "#0032b2"
    neutral:
      0: "#ffffff"
      50: "#fafafc"
      100: "#f2f3f7"
      200: "#e9eaf2"
      300: "#dfe1ec"
      400: "#8e8f95"
      500: "#6a6f74"
      600: "#4a4a4a"
      700: "#383838"
      900: "#0d0e0f"
    error:
      100: "#fde1e6"
      300: "#f99bac"
      400: "#f66a82"
      500: "#f33859"
      600: "#dd3351"
      700: "#c72e49"
      900: "#9b2439"
    warning:
      100: "#feeec6"
      300: "#fddd8c"
      400: "#fcd266"
      500: "#fbc740"
      600: "#d1a635"
      700: "#a6842a"
      900: "#514114"
    success:
      100: "#d8f1ef"
      300: "#9cdcd7"
      400: "#6bcbc3"
      500: "#3abaaf"
      600: "#309990"
      700: "#257770"
      900: "#103431"
    info:
      100: "#e3f8ff"
      300: "#99e1f9"
      400: "#4dcbf5"
      500: "#00b5f1"
      600: "#00a2d7"
      700: "#008ebd"
      900: "#006789"

  semantic:
    light:
      background: "#ffffff"
      foreground: "#0d0e0f"
      card: "#fafafc"
      card-foreground: "#0d0e0f"
      popover: "#fafafc"
      popover-foreground: "#0d0e0f"
      primary: "#2f69ff"
      primary-foreground: "#ffffff"
      secondary: "#f2f3f7"
      secondary-foreground: "#383838"
      muted: "#f2f3f7"
      muted-foreground: "#6a6f74"
      accent: "#ebf0ff"
      accent-foreground: "#0032b2"
      destructive: "#f33859"
      destructive-foreground: "#ffffff"
      border: "#e9eaf2"
      input: "#dfe1ec"
      ring: "#2f69ff"
      success: "#3abaaf"
      success-foreground: "#ffffff"
      warning: "#fbc740"
      warning-foreground: "#0d0e0f"
      info: "#00b5f1"
      info-foreground: "#ffffff"
      sidebar: "#f2f3f7"
      sidebar-foreground: "#0d0e0f"
      sidebar-primary: "#2f69ff"
      sidebar-primary-foreground: "#ffffff"
      sidebar-accent: "#ebf0ff"
      sidebar-accent-foreground: "#0032b2"
      sidebar-border: "#e9eaf2"
      sidebar-ring: "#2f69ff"
      sidebar-hover: "#e9eaf2"
      chart-1: "#2f69ff"
      chart-2: "#a6842a"
      chart-3: "#257770"
      chart-4: "#f33859"
      chart-5: "#008ebd"
    dark:
      background: "#0d0e0f"
      foreground: "#fafafc"
      card: "#17181b"
      card-foreground: "#fafafc"
      popover: "#17181b"
      popover-foreground: "#fafafc"
      primary: "#2f69ff"
      primary-foreground: "#ffffff"
      secondary: "#22242a"
      secondary-foreground: "#fafafc"
      muted: "#22242a"
      muted-foreground: "#8e8f95"
      accent: "#17244a"
      accent-foreground: "#dce6ff"
      destructive: "#f33859"
      destructive-foreground: "#ffffff"
      border: "#2a2c33"
      input: "#2a2c33"
      ring: "#5282ff"
      success: "#3abaaf"
      success-foreground: "#06231f"
      warning: "#fbc740"
      warning-foreground: "#0d0e0f"
      info: "#00b5f1"
      info-foreground: "#04222c"
      sidebar: "#17181b"
      sidebar-foreground: "#fafafc"
      sidebar-primary: "#2f69ff"
      sidebar-primary-foreground: "#ffffff"
      sidebar-accent: "#17244a"
      sidebar-accent-foreground: "#dce6ff"
      sidebar-border: "#2a2c33"
      sidebar-ring: "#5282ff"
      sidebar-hover: "#2a2c33"
      chart-1: "#5282ff"
      chart-2: "#fbc740"
      chart-3: "#3abaaf"
      chart-4: "#f33859"
      chart-5: "#00b5f1"

typography:
  fontFamily: '"Outfit", ui-sans-serif, system-ui, sans-serif'
  smoothing: antialiased
  rendering: optimizeLegibility
  scale:
    h1:
      weight: 700
      size: "1.25rem"
      sizePx: 20
      lineHeight: "1.5625rem"
      lineHeightPx: 25
    paragraph-l:
      weight: 400
      size: "1rem"
      sizePx: 16
      lineHeight: "1.5rem"
      lineHeightPx: 24
    paragraph-m:
      weight: 400
      size: "0.875rem"
      sizePx: 14
      lineHeight: "1.5rem"
      lineHeightPx: 24
    paragraph-s:
      weight: 400
      size: "0.75rem"
      sizePx: 12
      lineHeight: "0.9375rem"
      lineHeightPx: 15

spacing:
  system: Tailwind default 4px scale (0.25rem step)

radii:
  base: "0.375rem"
  sm: "calc(0.375rem - 4px)"
  md: "calc(0.375rem - 2px)"
  lg: "0.375rem"
  xl: "calc(0.375rem + 4px)"
  note: Foundation-chosen; measured from Figma buttons/cards.

breakpoints:
  sm: 640
  md: 768
  lg: 1024
  xl: 1280
  2xl: 1536

elevation:
  philosophy: "Elevation is a border plus a surface, not a shadow."
  implementation: >
    All Tailwind shadow, inset-shadow, drop-shadow, and text-shadow utilities
    are overridden to a fully transparent value (0 0 #0000). The utilities
    compile and are valid CSS, but paint nothing, so upstream shadcn/ui
    component source can be copied in unmodified and still look correct.
    Focus rings are unaffected because they use a transparent shadow value
    composed into the same box-shadow declaration.
  shadows:
    2xs: "0 0 #0000"
    xs: "0 0 #0000"
    sm: "0 0 #0000"
    md: "0 0 #0000"
    lg: "0 0 #0000"
    xl: "0 0 #0000"
    2xl: "0 0 #0000"
  insetShadows:
    2xs: "0 0 #0000"
    xs: "0 0 #0000"
    sm: "0 0 #0000"
  dropShadows:
    xs: "0 0 #0000"
    sm: "0 0 #0000"
    md: "0 0 #0000"
    lg: "0 0 #0000"
    xl: "0 0 #0000"
    2xl: "0 0 #0000"
  textShadows:
    2xs: "0 0 #0000"
    xs: "0 0 #0000"
    sm: "0 0 #0000"
    md: "0 0 #0000"
    lg: "0 0 #0000"

motion:
  duration: 150ms
  easing: ease-out
  properties: [color, background-color, border-color, opacity, transform]
  forbiddenProperties: [width, height, top, left, box-shadow]
  triggers: [hover, focus, state-change]
  rules:
    - "Transition color, background-color, border-color, opacity and transform only."
    - "Never transition width, height, top/left, or box-shadow — they force layout or paint work on every frame."
    - "150ms ease-out for anything triggered by hover, focus or a state change."
    - "Radix overlays keep their own enter/exit animations; do not add a second transition on top."
    - "Motion follows a state change. If nothing changed, nothing moves."
    - "No scroll-triggered reveals, parallax, auto-rotating carousels, count-up numbers, or typewriter text."
  reducedMotion:
    animationDuration: 1ms
    animationIterationCount: 1
    transitionDuration: 1ms
    scrollBehavior: auto

expressive:
  scope: 'data-surface="expressive" on the page container of a user page; admin and data-dense pages do not opt in'
  page: { light: "#f7f8fb", dark: "#0d0e0f" }
  card: { light: "#ffffff", dark: "#17181b" }
  radii: { card: 1.125rem, band: 1.5rem }
  inverse: { light: "#0b1230", dark: "#141d45", foreground: "#ffffff", mutedForeground: "#c5cbe3", track: "#252e57", border: "#2a3360" }
  shadowLift: "0 14px 30px -14px rgb(15 23 42 / 0.28), only under an interactive card on hover, on a pseudo-element whose opacity transitions"
  motion:
    easing: "cubic-bezier(0.2, 0.8, 0.2, 1)"
    press: 120ms
    hover: 180ms
    enter: 500ms
    fill: 900ms
    stagger: 60ms
    rules:
      - "A list rises in once on mount, staggered, capped at six items."
      - "Progress fills once on mount."
      - "No scroll reveals, parallax or count-ups."
  identity:
    usage: 'data-identity="<hue>" then bg-identity, bg-identity-tint, text-identity-ink, text-identity-on-solid'
    contrastRule: "ink on tint and foreground on solid clear 4.5:1; solid clears 3:1 on a card, in both modes"
    light:
      violet: { solid: "#6d4aff", tint: "#f1ecff", ink: "#4c2fd6" }
      blue: { solid: "#0b63ce", tint: "#e3eefc", ink: "#0a4fa6" }
      pink: { solid: "#d6336c", tint: "#fde8f0", ink: "#a61e4d" }
      teal: { solid: "#0b7a75", tint: "#def5f2", ink: "#0b5e5a" }
      sky: { solid: "#0277b5", tint: "#e0f2fe", ink: "#075985" }
      amber: { solid: "#b45309", tint: "#fdf0d5", ink: "#7a4a00" }
      green: { solid: "#17804a", tint: "#e6f6ec", ink: "#17663a" }
      orange: { solid: "#c2410c", tint: "#ffedd5", ink: "#9a3412" }
    dark:
      violet: { solid: "#9c85ff", tint: "#231b4d", ink: "#d3c9ff" }
      blue: { solid: "#5b9cf0", tint: "#10264a", ink: "#c4dcfb" }
      pink: { solid: "#f06595", tint: "#3d1324", ink: "#fbc6d8" }
      teal: { solid: "#2fb5ad", tint: "#0d2e2c", ink: "#b2ece7" }
      sky: { solid: "#38b2f0", tint: "#0b2a3d", ink: "#bfe7fb" }
      amber: { solid: "#e0a03a", tint: "#3a2a0d", ink: "#f8dcae" }
      green: { solid: "#4cc47f", tint: "#0f2e1d", ink: "#bdebcf" }
      orange: { solid: "#f08a4b", tint: "#3d1f0d", ink: "#fbd2b5" }

dataVisualization:
  categoricalRamp:
    light: ["#2f69ff", "#a6842a", "#257770", "#f33859", "#008ebd"]
    dark: ["#5282ff", "#fbc740", "#3abaaf", "#f33859", "#00b5f1"]
  contrastRule: "Every entry clears 3:1 against the background in both modes, so thin lines and small legend swatches stay visible."
  orderingRule: "The two blue-family hues sit at opposite ends of the ramp so adjacent series never collide."
  seriesColorRule: "Never use accent or other tint tokens as a series colour; they are hover surfaces and disappear against a card."
  domainPalettes: "Special Days, Unit, Area, Teams palettes are app-specific data-viz sets. They live in the consuming app, not in the shared theme."
---

# Design

## Visual intent

A calm, information-dense, professional look for internal line-of-business tools. **Outfit** is the single typeface — geometric, friendly, highly legible at small sizes, which suits data-heavy screens. A confident **royal blue (`#2f69ff`)** carries brand and primary actions; everything else is a restrained cool-neutral ramp so data and status colors stand out rather than the chrome.

Two kinds of page share that system. **Admin and data-dense pages** (configuration, tables, audit, imports) stay calm and compact, as described here. **User pages**, the ones a person opens for themselves (their progress, a catalogue they choose from, a group they join, a path they work through), opt in to the **expressive tier** described below: the same font, blue and neutrals, with larger radii, one focal band, an identity colour per domain entity and a little purposeful motion.

Status is communicated through the **functional palette**: red for destructive/error, amber for warning, teal for success, cyan for info. Each has a light background tint, a solid base, and a dark variant for text-on-tint.

## Working rules

- **Check the library first.** Before building a component, look for it in shadcn/ui and the companion libraries in ARCHITECTURE.md. Do not recreate what exists.
- **Use semantic tokens, never hardcoded values.** `bg-primary`, `text-muted-foreground`, `border`, `rounded-lg` — not raw hex or pixel values.
- **Accessibility is a baseline, not a feature.** Meet WCAG 2.2 AA contrast; every interactive element is keyboard reachable with a visible focus ring; label all inputs; respect `prefers-reduced-motion`.
- **Design every state.** Loading (skeletons), empty, success, and error states are required, not optional. Validate forms inline with clear messages.
- **Responsive by default.** Mobile-first; use the Tailwind breakpoints; verify at sm/md/lg.
- **Consistency over cleverness.** Prefer the theme's tokens and shadcn patterns to bespoke styling.

## Motion and elevation

A single contract, so nothing needs a bespoke hover and the whole surface feels deliberate rather than assembled. The expressive tier adds three exceptions, listed after the rules; everything else applies to both kinds of page.

- **Transition `color`, `background-color`, `border-color`, `opacity` and `transform` only.** Never `width`, `height`, `top`/`left`, or `box-shadow`; they force layout or paint work on every frame.
- **150ms, ease-out**, for anything triggered by hover, focus or a state change. Radix overlays keep their own enter/exit animations; do not add a second transition on top.
- **Motion follows a state change.** If nothing changed, nothing moves: no scroll-triggered reveals, parallax, auto-rotating carousels, count-up numbers, or typewriter text.
- **Always honour `prefers-reduced-motion: reduce`** by dropping to no transition.
- **Elevation is a border plus a surface**, `border-border` with `bg-card`, not a shadow. This is enforced by the theme, not by discipline: the shadow scale is overridden to a transparent value, so `shadow-*` classes on vendored components compile but paint nothing, and upstream component source can be copied in unmodified. Focus rings are unaffected.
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

Use the shared categorical ramp (chart-1 through chart-5) for series colour. Every entry clears 3:1 against the background in both modes, so thin lines and small legend swatches stay visible, and the two blue-family hues sit at opposite ends so adjacent series never collide. Do not use `--accent` or other tint tokens as a series colour; they are hover surfaces and disappear against a card. Domain-specific palettes (Special Days, Unit, Area, Teams) stay in the app that owns them.

## Application-specific vs shared

App-specific components stay in the app (in the slice that owns them). A component becomes a candidate for sharing **only** after the same real requirement appears in **multiple** apps, and even then it's reviewed before promotion. The shared layer owns tokens and conventions, not a component catalog. The expressive components (`PageHeader`, `HeroBand`, `ProgressRing`, `FilterChips`, `Timeline`, `InteractiveCard` and the `Progress` and `AvatarGroup` additions) are a deliberate exception decided by the platform owner: they carry the expressive tier, so every family app gets user pages at the same level instead of each team rebuilding them.

<!-- Last updated: 2026-12-01 -->
