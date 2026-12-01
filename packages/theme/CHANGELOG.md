# @plainconceptsplatform/ui-theme

## 1.6.1

### Patch Changes

- First published version of the 1.6.0 changes below. 1.6.0 was never published, because its release build failed on docs pages whose previews landed in the next commit.

## 1.6.0

### Minor Changes

- Add the expressive tier for user pages. A page container with `data-surface="expressive"` gets a `#f7f8fb` page and white cards in light mode. Outside that scope nothing changes.
- Add the identity palette: eight hues (`violet`, `blue`, `pink`, `teal`, `sky`, `amber`, `green`, `orange`), each with a solid, a tint and an ink, for light and dark. Set `data-identity="<hue>"` on an element and use `bg-identity`, `bg-identity-tint`, `text-identity-ink` and `text-identity-on-solid` inside it. Every pair clears 4.5:1. Without `data-identity`, the identity is the brand blue.
- Add the inverse surface (`bg-inverse`, `text-inverse-foreground`, `text-inverse-muted-foreground`, `inverse-track`, `inverse-border`) for the one dark focal band of a user page.
- Add the `rounded-card` (18px) and `rounded-band` (24px) radii. `rounded-2xl` and `rounded-3xl` keep their Tailwind values.
- Add motion tokens: the `ease-emphasized` easing, `--duration-press`, `--duration-hover`, `--duration-enter`, `--duration-fill`, and the `animate-rise` (staggered with `--stagger`), `animate-fill` and `animate-ring` animations. The global reduced-motion rule covers them.
- Add `shadow-lift`, the only real shadow, for an interactive card on hover. The rest of the shadow scale stays transparent.

  Visual change: none for pages that do not opt in.

## 1.4.0

### Minor Changes

- Add 400, 600 and 900 steps to the error, warning, success and info ramps (`--pc-error-400` and so on). The 400 and 600 steps are interpolated for hover and pressed states; Figma still defines only 100/300/500/700.
- Light `--card` and `--popover` move from `neutral-0` (`#ffffff`) to `neutral-50` (`#fafafc`), so cards and popovers read as a surface against the white page, as they already do in dark mode. Apps that relied on cards being pure white will see the slight tint.

## 0.2.0

### Minor Changes

- 8cd0d65: Fix a hydration mismatch in `DataTable`, add the missing sidebar and chart token groups, and make "no shadows" true by construction.

  **ui-components**

  - `usePersistedState` no longer reads `localStorage` inside the `useState` initializer. The server had no storage and fell back to the default while the client's first render returned the stored value, so React hydrated a tree that did not match the server HTML. It now starts from the default and applies storage in an effect, gated so the write-back cannot overwrite the value before it is read.
  - The grouped-column drag handle is a `span` rather than a `button`. It wrapped the remove `Button`, and a button inside a button is invalid HTML that leaves the inner control unreachable for assistive tech.
  - Sortable headers now expose `aria-sort`. Fixed columns deliberately omit it rather than reporting `none`, which would advertise them as sortable.

  **ui-theme**

  - Adds the eight `--sidebar-*` tokens. The shadcn Sidebar consumes them and none existed, so the component rendered unstyled.
  - Adds a categorical `--chart-1` through `--chart-5` ramp. Every entry clears 3:1 against `--background` in both modes, and the two blue-family hues sit at opposite ends so adjacent series stay distinguishable.
  - Overrides the whole Tailwind shadow scale to a transparent value, so `shadow-*` classes on vendored shadcn components compile and paint nothing. Upstream component source can now be copied in unmodified. Focus rings are unaffected.
  - Honours `prefers-reduced-motion` globally in `base.css`.

  Visual change for consuming apps: shadows disappear on anything that relied on a `shadow-*` utility, and the sidebar picks up real surface colours. Both are the intended Platform look.
