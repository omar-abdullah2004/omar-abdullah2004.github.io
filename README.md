# Omar — Creative Portfolio

AI design, AI video creation, video editing, and motion graphics, with an optional animated tour.

## Languages

Arabic is the default language, including the static HTML exported for GitHub Pages.
The header language switch supports English and remembers the visitor's choice locally.
Arabic translations live in `src/i18n/ar.json`; the shared provider controls language and text direction.
Cairo is bundled locally for Arabic alongside League Spartan for English.

## Browser checks

Serve the static export on port 3017, then run `npx playwright test` (uses installed Chrome).
Set `PORTFOLIO_TEST_URL` to check another preview or the deployed website.

## Studio interactions

The home screen opens with Omar’s real portrait, a curved greeting reveal and a moving name that visitors can pause. The hero respects reduced-motion preferences. Selected project stories link directly into their collections. `StudioExperience.tsx` handles scroll reveals, pointer interactions and the character scenes.

Film previews are muted, requested only after a desktop hover, and paused when leaving or closing a category. Touch visitors open the full player directly. Reduced-motion preferences disable ambient animation, pointer transforms, and preview autoplay.

## Local preview

Run `npm ci`, then `npm run dev`.

## Publishing

The GitHub Pages workflow builds and publishes changes pushed to `main`.
The site is designed for the root of the account's `username.github.io` repository.
Set `GITHUB_PAGES=true` when building a static export locally; the finished website is written to `.next-publish`.

Media included in this portfolio belongs to its respective creators and brands.
