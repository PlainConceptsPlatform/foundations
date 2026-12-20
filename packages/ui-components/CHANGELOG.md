# @plainconceptsplatform/ui-components

## 1.18.0

### Minor Changes

- New `useChangelogUnread` hook on the changelog sub-path: `import { useChangelogUnread } from "@plainconceptsplatform/ui-components/changelog"`. `useChangelogUnread(entries, { storageKey })` returns `unreadCount`, `hasUnread` and `markAllSeen`. It keeps the ids of the seen entries in `localStorage` under `storageKey`. On the first visit every entry is unread, and entries that a new version adds are unread until the next `markAllSeen`. A storage failure does not throw: the hook keeps the seen set in memory. The hook reads storage after the first render, so it is safe for a server render.
- `Changelog` takes an optional `unreadCount` prop. When it is more than 0 and the `Button` slot is passed, the trigger shows a small `bg-primary` dot, and its accessible name adds the text from the new optional `texts.unread` (default `` `${count} new` ``).

  Migration notes: none are required. Without `unreadCount`, `Changelog` works as before.

## 1.17.0

### Minor Changes

- New `DocumentLibrary` component, on its own sub-path: `import { DocumentLibrary } from "@plainconceptsplatform/ui-components/document-library"`. It shows a folder tree with counts, a search box, filters for type, status and approval, quick chips, sortable columns, an approval column with approver initials and a lock marker, and paging. The data comes from a `source` adapter (`loadFolders`, `loadDocuments`), so the component has no API client and no data-fetching library.
- Each app configures it: `mode` (`view` hides every create and change action, `manage` shows New document, Register and New folder and row selection), `showFolders`, `rootPath` (the tree and the list only show that subtree), `columns` and `filters`. `resolveEdit` says where a document is edited: `local` calls `onEdit`, `external` shows a link that opens the app that owns the document.
- New `DocumentLibraryFlyout` on the same sub-path. It opens the library in a side panel from any page, and renders nothing when `allowed` is `false`.
- The components use theme tokens only and add no peer dependency. Their texts come from an optional `texts` prop with English defaults.

  Migration notes: none are required. This release adds components and changes nothing that exists.

## 1.16.0

### Minor Changes

- New `DocumentTextPreview` component, on its own sub-path: `import { DocumentTextPreview } from "@plainconceptsplatform/ui-components/document-text-preview"`. It shows the text of one document and scrolls a highlighted passage into view. The text comes from the `loadText` prop, so the component has no API client and no data-fetching library. The passage comes from character offsets, or from a clause reference or a text snippet that the component searches for.
- The component uses theme tokens only (`bg-card`, `border-border`, `text-muted-foreground`, `bg-warning`, `text-destructive`) and adds no peer dependency. Its texts come from an optional `texts` prop with English defaults.

  Migration notes: none are required. This release adds a component and changes nothing that exists.

## 1.15.0

### Minor Changes

- `DataTable` filters from the column headers in the same way as the Capacity tool. A column with `filter` shows a funnel next to its title. The funnel opens a list of options with checkboxes, Clear and Apply, and a search box when there are more than eight options. Every header filter is multi-select: a row stays when it matches any selected value of every filtered column. The funnel is in the primary colour while its filter is on, and each active filter shows as a chip above the table with a button to remove it and a "Clear filters" button. The chip also shows when the column is hidden.
- `DataTable` can filter on the server. `filters` and `onFiltersChange` let the page keep the filters, and `manualFiltering` tells the table that the rows arrive filtered. With `manualFiltering`, a column is filterable only when its `filter` has `options`, because the API decides what it can filter and the options must not come from one page of rows. Use this for paged lists instead of a select above the table for each column.
- New optional slots `Popover`, `PopoverTrigger`, `PopoverContent`, `Checkbox` and `Input`, a new optional icon `IconFilter`, and new optional texts under `texts.filter`, with English defaults.

  Migration notes: none are required. A table without the new slots and icon shows no funnel and works as before.

## 1.14.0

### Minor Changes

- New components for user pages that opt in to the expressive tier (ui-theme 1.6.1 or later): `PageHeader`, `HeroBand`, `ProgressRing`, `FilterChips`, `Timeline` and `InteractiveCard`, each on its own sub-path, for example `import { HeroBand } from "@plainconceptsplatform/ui-components/hero-band"`.
- `Progress` takes `tone` (`default`, `identity`, `success`) and `marker` with `markerLabel`, which draws a threshold mark on the bar. With `tone` set, the bar fills once on mount.
- `AvatarGroupSlot` draws an empty, dashed seat in an `AvatarGroup`, for free places.

  Migration notes: none are required. Without `tone` and `marker`, `Progress` renders as before. The new components need ui-theme 1.6.1 for their tokens.

## 1.13.0

### Minor Changes

- The package now publishes the themed shadcn/ui components, one sub-path per component, for example `import { Slider } from "@plainconceptsplatform/ui-components/slider"`. These are the same 59 components that the docs site previews, with `toaster` and `use-toast` as extra sub-paths for the Radix toast. Before, apps copied each component from shadcn, and agents searched the docs site for components that the package did not export.
- `Slider` uses `bg-background` for the thumb, so the thumb follows dark mode. The shadcn source uses `bg-white`.
- `radix-ui` and `lucide-react` are new peer dependencies. `cmdk`, `vaul`, `embla-carousel-react`, `react-day-picker`, `recharts`, `input-otp`, `react-resizable-panels`, `@radix-ui/react-toast` and `@shadcn/react` are optional peer dependencies. Install one only if you import the component that needs it.

  Migration notes: none are required. Copies in an app's `shared/ui` keep working. To move to the package, change the import from `@/shared/ui/<name>` to `@plainconceptsplatform/ui-components/<name>` and delete the copy. Keep a copy only when the app changed it. Tailwind must scan the package `dist`, as for the other components.

## 1.12.0

### Minor Changes

- `DataTable` sorts from the column headers in the same way as the Capacity tool. Every sortable header now shows an arrow. The arrow is muted while the column is not sorted. While the column sorts, the arrow is in the primary color and points up for ascending and down for descending. Before, an unsorted column showed no icon at all, so nothing told the user that the header was clickable.

- `DataTable` can sort on the server. Three new props control this. `sort` and `onSortChange` let the page keep the sort state, and `manualSorting` tells the table that the rows arrive sorted, so the table does not reorder them. With `manualSorting`, a column is sortable only when it has `sortable: true`, because the API decides which fields it can sort. A click cycles ascending, descending and off, and `onSortChange` receives `null` for off. Use this for paged lists instead of a "Sort by" select above the table. Without `manualSorting` the table sorts on the client as before.

- `IconArrowsSort` is now optional and deprecated, because the table no longer renders it. Migration notes: none are required. To match the Capacity look, pass a plain up arrow as `IconSortAscending` and a plain down arrow as `IconSortDescending` (for example Tabler `IconArrowNarrowUp` and `IconArrowNarrowDown`, or Lucide `ArrowUp` and `ArrowDown`).

## 1.11.0

### Minor Changes

- New `cookie-consent` sub-path for the public Platform sites that load Google Tag Manager. `consentHeadScript(gtmId)` is the one inline script for `<head>`: it sets Google Consent Mode v2 defaults with analytics and advertising storage denied, re-applies a choice the visitor made on an earlier visit, and loads the container with the standard GTM snippet. `<CookieConsent />` is the banner, with Accept and Reject of equal weight and an optional `policyHref`; it shows until the visitor chooses and again whenever `openCookieSettings()` is called, so a "Cookie settings" link can reopen it. `gtmNoScriptSrc(gtmId)` gives the standard `<noscript>` iframe URL. GTM still loads before consent, but no tag that needs storage fires until the visitor accepts. The choice is kept in localStorage under `pc-cookie-consent`.

## 1.9.0

### Minor Changes

- `Changelog`'s structural slots (`DialogHeader`, `DialogTitle`, `DialogDescription`) are now optional, and `Button` is optional with no default. Previously every consumer passed six one-line passthrough adapters even though none of them carries behavior, and apps that open the dialog from their own shell (a sidebar action, say) passed `Button: () => null` just to suppress the built-in trigger, which rendered unconditionally. Now `slots={{ Dialog, DialogContent }}` renders a complete, styled dialog: the interior containers fall back to a plain `div`, `h2` and `p` carrying the platform classes the component already passed as classNames, and omitting `Button` renders no trigger at all, replacing the `() => null` hack. `Dialog` and `DialogContent` stay the required slots, because dialog behavior (portal, focus management, Escape, backdrop click, scroll lock) lives in the app's `DialogContent`, not its `Dialog` root: a Radix root renders no DOM and gates nothing, so a default `div` content would render the entry list unconditionally, open or closed. A package-owned dialog would be a separate change with its own accessibility review. One consequence to know: an uncontrolled render (no `open` prop) without a `Button` is inert, by design, because the affordance that opens the dialog belongs to the app.

- The dialog title and description classes are now owned by the component: `text-lg leading-none font-semibold` on the title and `text-sm text-muted-foreground` on the description. Before, the component styled the content container and header but not the title and description, so their look depended on the consumer's primitives: shadcn apps got shadcn's baked-in classes while plain-`h2`/`p` apps got browser defaults, and the same component rendered differently per app. The values match shadcn's `DialogTitle`/`DialogDescription` base classes, so shadcn-based consumers pass them through `cn(base, className)` and render byte-identical output. Design principle behind both changes: inert containers inside the dialog get platform-styled defaults; app-facing affordances (the trigger, the close button) never do. `showCloseButton` already models the close button this way, as a hint passed to `DialogContent` rather than a rendered element. If your `DialogContent` is Radix-based, pass its matching `DialogTitle` too: Radix links the dialog to its title through `aria-labelledby` and warns when the title is missing, and the default `h2` fallback cannot wire into that context. Migration notes: none; every slot you pass keeps its exact contract, and the only additions to the rendered tree are the two `className` props on the title and description. Visual change for non-shadcn apps: a `DialogTitle` or `DialogDescription` that is a plain `h2` or `p` now renders with the platform classes; shadcn-based apps render unchanged.

- The `open` and `onOpenChange` props form a controlled/uncontrolled pair: `open` without `onOpenChange` is now a type error. A controlled dialog with no change callback could never close (Escape, backdrop click and the close button all route through `onOpenChange`), and the loose optional-on-optional types let that ship without warning. Existing uncontrolled consumers are unaffected; anyone currently passing `open` alone was already shipping a stuck dialog.

## 1.8.0

### Minor Changes

- The theme peer dependency is a range instead of an exact pin. It was declared `workspace:*`, which `pnpm publish` replaced with the exact current version, so the published package demanded one theme version and would conflict with any newer one. It is now `workspace:^`, which publishes as `^1.4.0`: consumers get any theme from 1.4.0 up to 2.0.0 and the delivery-measurements app can drop its npm override, which existed only to work around this (#58).

- New `SegmentedControl`, exported from the `@plainconceptsplatform/ui-components/segmented-control` sub-path (not the root barrel, like every other client component). One row of buttons where exactly one is selected: a theme picker, a date filter (Before / On date / After), any choice over a short list. It is controlled and generic over the option values, so `onChange` hands back your own union: pass `options` as an array of `{ value, label, icon? }`, plus `value` and `onChange`. An option renders its `icon` when you pass one and its `label` as visible text otherwise; `label` is the accessible name in both cases, the selected button carries `aria-pressed`, and the `fieldset` keeps the no-preflight reset the sidebar toggle already had. One style set on the general tokens (`hover:bg-muted`, selected `bg-accent text-accent-foreground`), so it renders on any themed surface, not only the sidebar.

  `AppSidebarThemeToggle` is now a thin adapter over it: same name, props and `app-sidebar` sub-path, so sidebar consumers change nothing. Two visual shifts follow from the shared classes: hover is `bg-muted` rather than `bg-sidebar-hover` (one step lighter), and the selected segment is `text-accent-foreground` with no border tint. The surface does not move, because `--accent` and `--sidebar-accent` carry the same values. Migration notes: none for the sidebar; any app with its own local copy of a segmented control can delete it and use the sub-path import.

## 1.7.0

### Minor Changes

- New section feature flag pieces, from the `@plainconceptsplatform/ui-components/feature-flags` sub-path (not the root barrel, like every other client component with hooks). A flag in a Platform app is a menu section that is not finished yet; the API decides what is on for the signed-in person (`GET /me/features`) and these pieces only show it. There is no data fetching, no i18n library and no router dependency: the app owns its API client, its DI and its strings. See "Section feature flags" in `ai/ARCHITECTURE.md` for the convention.

  `FeatureProvider` takes `features` (the keys that are on, `undefined` while loading) and `children`, and is context only. `useFeature(key)` returns a boolean and `useFeatures()` returns `{ features, isLoading, has(key) }`. All of it fails closed: while the list is loading, for an unknown key, or with no provider, a feature is off, never on. `FeatureGate` (`feature`, `fallback?`, `children`) renders its children only when the feature is on, for menu items and buttons. `FeatureGuard` (`feature`, `notFound`, `loading?`, `children`) wraps a route and renders the not-found page you pass when the feature is off, never a "no access" message, because a section that is off must look like it does not exist.

  `FeatureFlagsAdmin` is the administration table. It takes `flags` (key, name, description, `state` of `off`, `on` or `selected`, `roles`, `people`, row `version`, and optionally `updatedAt`, `updatedBy`, `removeBy`, `forcedOff` and `hasMcpTools`), the available `roles`, and `onSave(key, { state, roles, people, version })`, which returns a promise. A state selector, role chips shown for `selected`, and a plain editable list of people (or your own picker through `renderPeoplePicker`); a confirmation step that names the roles and people losing access; a "forced off by configuration" badge that locks the row; an overdue indicator once `removeBy` has passed; a warning on a section with MCP tools; row-level saving, saved and error states (throw `FeatureFlagConflictError` from `onSave` for a 409); and loading, empty and load-error states through `isLoading`, `loadError` and `onRetry`. Every string comes from the required `texts` prop. It uses native elements and the theme tokens, so it adds no dependency.

  Migration notes: none. Nothing existing changed, and the new sub-path is only loaded when imported. Tailwind must scan the package as for any other component (`@source` pointing at the package `dist`), or the table renders unstyled.

## 1.6.0

### Minor Changes

- The sidebar root is `sticky`, which creates a stacking context, and it had no `z-index`. The user card's dropdown is `position: fixed` with `z-index: 200` when the sidebar is collapsed, but that value only counted inside the sidebar's own stacking context, so a positioned element later in the DOM (a `position: relative` card in the page) painted over the open dropdown wherever the two overlapped. Consumers could only see it with the sidebar collapsed, because the expanded dropdown stays inside the sidebar column and overlaps nothing. The root now carries `z-40`, which lifts the whole sidebar subtree above page content while staying below the layers consumers use for portals and overlays (shadcn's popover/dialog ranges and above).

- `AppSidebarUserMenuItem` takes **`isActive`**, mirroring `AppSidebarNavItem`. Pass it on the entry that points at the open route (My profile, Settings) and it reads as selected while that route is active, with the same tokens an active nav item uses (`bg-sidebar-accent text-sidebar-primary font-medium`). Both components now also set `aria-current="page"` when active, so screen readers announce the selected destination. Wrong-name note as with the nav item: the prop is `isActive`, not `active`; with the wrong name nothing is highlighted and nothing reports a problem.

## 1.5.0

### Minor Changes

- The sidebar renders correctly in apps that do not ship Tailwind preflight. The theme toggle's `<fieldset>` carries its own reset (`border-none m-0 min-w-0`) instead of showing the browser default groove border, the nav item and brand anchors no longer rely on consumer styles for text decoration or a focus outline, and the sidebar root applies `font-sans`, so it uses the Platform font stack rather than the consuming app's family. The README documents the no-preflight recipe, including the contract that unlayered global rules such as `a { color }` beat `@layer utilities` in the cascade no matter what specificity the package's utilities use, and the expectation of a 16px html root because the spacing utilities are rem-based.

- New composable app shell, from the `@plainconceptsplatform/ui-components/app-layout` sub-path: `AppLayout`, `AppLayoutSidebar` and `AppLayoutContent`. The provider is embedded in `AppLayout`, so collapse persistence and Ctrl+B work with no consumer wiring. The grid is `auto minmax(0,1fr)` with `min-w-0` on the content cell, so the sidebar sizes its own column (no width token mirrored in two places) and wide tables cannot blow out the content track. Desktop only in this version; a shared header stays the app's responsibility for now. It is exported through its sub-path only, not the root barrel, like every other client component with hooks.

- `AppSidebarUserCard` now renders an initials avatar derived from `name` when no `avatar` is passed, so apps without a photo URL from the identity provider get a populated circle instead of a gap. The `avatar` prop still overrides it, and the derivation is exported as the pure util `getInitials` from `@plainconceptsplatform/ui-components/app-sidebar`. Migration notes: if you relied on the sidebar inheriting your app font, pin your own styles now that it applies `font-sans`; if you were passing no `avatar`, you get initials with nothing to do.

## 1.4.0

### Minor Changes

- New `Tour` component, exported from the `@plainconceptsplatform/ui-components/tour` sub-path (not the root barrel, like every other client component with hooks). A declarative product tour on top of driver.js, which becomes a dependency (pinned 1.9.0). Steps attach to the page by spreading `tourAnchor("main-nav")` onto any element; a step whose anchor is not on the page is skipped instead of erroring, so one tour serves several screens. Whether a tour was already seen is remembered by its `id` in `localStorage` and storage failures are ignored, in which case the tour starts at most once per page load; version the id (`welcome-v2`) when a tour should show again, and export `hasSeenTour` / `markTourSeen` / `forgetTour` to build a "replay the tour" control. Automatic start is gated by `enabled` and can wait for a late-rendered anchor (`waitFor` plus `waitTimeoutMs`, default 4 s). `onEnd` receives why it ended (`finished` or `dismissed`) and focus returns to `returnFocusTo` (default `#main-content`). All button and progress strings come from a `texts` prop, and the popover styles are injected at runtime, so the consumer imports no stylesheet.

## 1.3.1

### Patch Changes

- `DataTable` columns can be resized by dragging the handle on the right edge of each header. A user-set width wins over the column's static `width`; string widths are parsed and anything unresolved falls back to 160 px, with a floor of 60 px. Widths persist per table (`dt:<tableId>:widths` in `localStorage`) across reloads, drag-to-reorder is suspended while a column is being resized, and the focused column's width can be nudged with the arrow keys. The handle's accessible name and tooltip default to "Drag to resize column" and can be overridden with the new optional `texts.resizeColumn`.

## 1.3.0

### Minor Changes

- `AppSidebar` now matches the Atlas shell it was modelled on: header actions beside the brand, an avatar element in the user card, a dropdown carrying the theme toggle and sign-out, and corrected collapsed-state styling.

- `AppSidebarNavItem` takes a new optional **`iconClassName`**. The icon wrapper forced `text-muted-foreground` when inactive and the accent colour when active, which is right for an icon that only identifies a destination and wrong for one whose colour carries meaning — the violet that marks every AI feature, for instance. Passing `iconClassName` keeps that colour in both states. Default behaviour is unchanged.

Two notes for anyone consuming this package, because both failed silently rather than erroring:

- The nav item prop is **`isActive`**, not `active`. With the wrong name no item is ever highlighted and nothing reports a problem.
- **`AppSidebarProvider` renders no element of its own**, so it accepts no `className`. Wrap it in your own layout element.

Also worth knowing if the components look almost-but-not-quite right in your app: Tailwind must be told to scan this package, or any class used only inside it is never generated. The element carries the class and nothing applies.

```css
@source "../node_modules/@plainconceptsplatform/ui-components/dist/**/*.js";
```

## 1.0.0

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

### Patch Changes

- Updated dependencies [8cd0d65]
  - @plainconceptsplatform/ui-theme@0.2.0
