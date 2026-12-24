import { test, expect } from "@playwright/test";

const url = process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:3017";

test("the welcome plays each of seven languages once at equal intervals", async ({ page }) => {
  // Restoring English during hydration used to reorder the running greeting animations.
  await page.addInitScript(() => localStorage.setItem("omar-language", "en"));
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  const playback = await page.locator(".portfolio-welcome").evaluate(overlay => {
    const words = [...overlay.querySelectorAll<HTMLSpanElement>(".portfolio-welcome-words span")];
    const animations = overlay.getAnimations({ subtree: true });
    for (const animation of animations) animation.pause();

    const settled = words.map((_, index) => {
      for (const animation of animations) animation.currentTime = index * 300 + 150;
      return words.filter(word => Number(getComputedStyle(word).opacity) === 1).map(word => word.lang);
    });
    const transitions = words.slice(1).map((_, index) => {
      for (const animation of animations) animation.currentTime = (index + 1) * 300 + 22.5;
      return words.filter(word => {
        const opacity = Number(getComputedStyle(word).opacity);
        return opacity > 0.4 && opacity < 0.6;
      }).map(word => word.lang);
    });
    return { settled, transitions };
  });
  expect(playback.settled).toEqual([["ar"], ["en"], ["fr"], ["es"], ["de"], ["it"], ["pt"]]);
  expect(playback.transitions).toEqual([["ar", "en"], ["en", "fr"], ["fr", "es"], ["es", "de"], ["de", "it"], ["it", "pt"]]);
});

test("the real portrait loads and the moving name stops for reduced-motion visitors", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(url);
  const portrait = page.locator(".portrait-image img");
  await expect(portrait).toHaveAttribute("src", /omar-abdullah\.webp/);
  await expect.poll(() => portrait.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator(".portrait-track")).toBeHidden();
  await expect(page.locator(".portrait-static-name")).toBeVisible();
  await expect(page.locator(".portrait-static-name")).toHaveText("عمر عبدالله");
});
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("omar-portfolio-tour-v1", "done"));
});

test("selected stories open the matching project and keep film playback under visitor control", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(url);
  await expect(page.locator(".featured-card")).toHaveCount(3);
  await page.locator(".featured-card").nth(1).click();
  const cafe = page.locator('[data-project="y-cafe-july"]');
  await expect(cafe.locator(".cafe-project-details")).toHaveAttribute("open", "");
  await expect(cafe.locator(".calendar-stage")).toBeVisible();
  await cafe.locator(".calendar-stage").click();
  await expect(cafe.locator(".gallery-full-image")).toHaveAttribute("src", /overview.webp/);
  await page.keyboard.press("Escape");
  await page.getByRole("tab", { name: "الرئيسية", exact: true }).click();
  await page.locator(".featured-card").first().click();
  const film = page.locator('[data-project="film-01"][data-category="creation"]');
  await expect(film.locator(".cafe-project-details")).toHaveAttribute("open", "");
  const player = film.locator("video[controls]");
  await expect(player).toBeVisible();
  expect(await player.evaluate((video: HTMLVideoElement) => video.paused)).toBe(true);
  await page.getByRole("tab", { name: "لنتحدث", exact: true }).click();
  await expect(page.locator(".contact-stage")).toBeVisible();
  expect(errors).toEqual([]);
});

test("desktop previews are silent and pause when the pointer leaves", async ({ page }) => {
  await page.goto(url);
  const featured = page.locator(".featured-card").first();
  await featured.hover();
  const preview = featured.locator("video");
  await expect.poll(() => preview.evaluate((video: HTMLVideoElement) => !video.paused && video.muted), { timeout: 15000 }).toBe(true);
  await page.getByRole("tab", { name: "معرض الأعمال", exact: true }).click();
  expect(await preview.evaluate((video: HTMLVideoElement) => video.paused)).toBe(true);
  await page.locator(".creative-category-summary").nth(1).click();
  const card = page.locator(".video-project").first();
  await card.locator(".video-thumbnail").hover();
  const filmPreview = card.locator('video[aria-hidden="true"]');
  await expect.poll(() => filmPreview.evaluate((video: HTMLVideoElement) => !video.paused && video.muted), { timeout: 15000 }).toBe(true);
  await page.mouse.move(5, 5);
  await expect.poll(() => filmPreview.evaluate((video: HTMLVideoElement) => video.paused)).toBe(true);
});

test("reduced-motion visitors get readable content and no autoplay previews", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(url);
  expect(await page.locator(".portrait-track").evaluate(element => getComputedStyle(element).display)).toBe("none");
  await page.locator(".featured-card").first().hover();
  await expect(page.locator(".featured-card video").first()).not.toHaveAttribute("src", /mp4/);
  await expect(page.locator(".featured-card").first()).toHaveCSS("opacity", "1");
});

test("English and Arabic galleries and contact scenes fit narrow screens", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);
  await page.getByRole("button", { name: "Switch to English" }).click();
  for (const tab of ["Home", "About", "My Work", "Portfolio", "Let’s Talk"]) {
    await page.getByRole("tab", { name: tab, exact: true }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  }
  await page.getByRole("tab", { name: "Portfolio", exact: true }).click();
  await page.locator(".creative-category-summary").first().click();
  await page.locator(".cafe-project-summary").first().click();
  await expect(page.locator(".calendar-stage").first()).toBeVisible();
  for (const tile of await page.locator('[data-project="y-cafe-july"] .cafe-tile').all()) {
    await tile.scrollIntoViewIfNeeded();
    await expect(tile).toHaveClass(/is-revealed/);
  }
  await page.evaluate(() => scrollTo(0, 0));
  await page.screenshot({ path: "test-results/studio-gallery-phone.png", fullPage: true, animations: "disabled" });
  await page.getByRole("button", { name: "التبديل إلى العربية" }).click();
  await page.getByRole("tab", { name: "لنتحدث", exact: true }).click();
  await page.screenshot({ path: "test-results/studio-contact-phone.png", fullPage: true, animations: "disabled" });
});
