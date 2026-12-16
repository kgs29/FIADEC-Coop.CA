# FIADEC public-site animation system

This layer enhances the public-facing FIADEC pages while keeping the cooperative's institutional identity and existing business features unchanged.

## Motion patterns

- **Route transitions:** a short fade/vertical transition between public routes, implemented with `AnimatePresence` from Motion for React.
- **Scroll progress:** a thin top-of-page progress line linked to page scroll using `useScroll` and a spring. The installed `motion` package is used; no additional animation dependency is needed.
- **Section reveals:** semantic sections marked with `data-fiad-reveal` are revealed once when they enter the viewport. One shared `IntersectionObserver` handles all marked sections and observes newly mounted content after client-side navigation.
- **Card interactions:** cards marked with `fiadec-motion-card` lift slightly and receive a clearer shadow on pointer hover.
- **CTA feedback:** buttons/links marked with `fiadec-interactive-button` receive a subtle lift and a restrained light sweep.
- **Homepage hero:** carousel imagery has a slow, subtle camera-like drift.
- **Dynamic content:** the Services grid animates filtering/reordering with layout transitions; FAQ answers expand/collapse smoothly.
- **Mobile navigation:** the menu opens and closes with a short height/fade transition.

## Accessibility and performance

All effects use transform/opacity-oriented movement wherever possible and are disabled or reduced when the visitor requests `prefers-reduced-motion`. Hover lift is limited to devices that support hover; touch layouts do not depend on hover effects. The reveal system uses a single observer rather than one scroll listener per section.

## Seasonal Christmas behavior

The annual Christmas gate is unchanged. Christmas-only effects are still controlled by `isChristmasPeriod()` in `src/components/custum/ChristmasEffects.tsx` and the December date check in `src/app/web/layout.tsx`. The general interaction and navigation animations described above are available year-round; Santa decorations, snow, garlands and seasonal glows remain December-only.

## Adding a reveal to a new public section

Add `data-fiad-reveal` to its opening `<section>` element. The shared observer will handle it automatically.

## Adding hover treatment to a new card or CTA

Use `fiadec-motion-card` for a card and `fiadec-interactive-button` for an important call-to-action. Avoid applying these classes to dense tables, long forms or every small button.
