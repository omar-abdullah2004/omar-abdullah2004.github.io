# Omar — Creative Portfolio

AI design, AI video creation, video editing, and motion graphics, with a first-visit animated tour.

## Languages

Arabic is the default language, including the static HTML exported for GitHub Pages.
The header language switch supports English and remembers the visitor's choice locally.
Arabic translations live in `src/i18n/ar.json`; the shared provider controls language and text direction.
Cairo is bundled locally for Arabic alongside League Spartan for English.

## Browser checks

Serve the static export on port 3017, then run `npx playwright test` (uses installed Chrome).
Set `PORTFOLIO_TEST_URL` to check another preview or the deployed website.

## Local preview

Run `npm ci`, then `npm run dev`.

## Publishing

The GitHub Pages workflow builds and publishes changes pushed to `main`.
The site is designed for the root of the account's `username.github.io` repository.
Set `GITHUB_PAGES=true` when building a static export locally; the finished website is written to `.next-publish`.

Media included in this portfolio belongs to its respective creators and brands.
