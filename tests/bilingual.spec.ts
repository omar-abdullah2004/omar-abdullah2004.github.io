import { test, expect } from "@playwright/test";

const url = process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:3017";

test("Arabic default, translated galleries and tour, persistent English switch", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.addInitScript(() => localStorage.setItem("omar-portfolio-tour-v1", "true"));
  await page.goto(url);
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("tab", { name: "الرئيسية", exact: true })).toBeVisible();
  await expect(page.locator("h1")).toContainText("عمر عبدالله");
  await page.getByRole("tab", { name: "معرض الأعمال", exact: true }).click();
  await page.locator(".creative-category-summary").first().click();
  await page.locator(".cafe-project-summary").first().click();
  await expect(page.locator(".cafe-caption").first()).toContainText("روح العلامة");
  await page.locator(".cafe-tile").first().click();
  await expect(page.getByRole("dialog").filter({ has: page.locator(".gallery-controls") })).toBeVisible();
  await expect(page.locator(".gallery-full-image").first()).toHaveAttribute("alt", /شعار/);
  await page.getByRole("button", { name: "التصميم التالي", exact: true }).first().click();
  await expect(page.locator(".gallery-controls p").first()).toContainText("دفقة من الألوان");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "إعادة جولة الموقع" }).click();
  await expect(page.locator("#tour-title")).toHaveText("أهلاً، أنا عمر!");
  await page.getByRole("button", { name: "لنبدأ الجولة" }).click();
  await expect(page.getByRole("tab", { name: "عنّي", exact: true })).toHaveAttribute("aria-selected", "true");
  await page.getByRole("button", { name: "تخطّي الجولة" }).click();
  await page.getByRole("tab", { name: "عنّي", exact: true }).click();
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  await expect(page.getByRole("tab", { name: "About", exact: true })).toHaveAttribute("aria-selected", "true");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.getByRole("tab", { name: "Portfolio", exact: true }).click();
  await page.locator(".creative-category-summary").nth(1).click();
  await page.locator(".video-project .cafe-project-summary").first().click();
  await expect(page.locator(".video-project video:not([aria-hidden])").first()).toHaveAttribute("controls", "");
  expect(errors).toEqual([]);
});

for (const width of [360, 768, 1440]) {
  test(`Arabic layout fits at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.addInitScript(() => localStorage.setItem("omar-portfolio-tour-v1", "true"));
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    for (const tab of ["الرئيسية", "عنّي", "مشاريعي", "معرض الأعمال", "لنتحدث"]) {
      await page.getByRole("tab", { name: tab, exact: true }).click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    }
    await page.getByRole("tab", { name: "الرئيسية", exact: true }).click();
    for (const card of await page.locator("#panel-home .reveal-item").all()) {
      await card.scrollIntoViewIfNeeded();
      await expect(card).toHaveClass(/is-revealed/);
    }
    await page.evaluate(() => scrollTo(0, 0));
    await page.screenshot({ path: `test-results/arabic-${width}.png`, fullPage: true, animations: "disabled" });
  });
}

test("Arabic character tour remains usable on a small phone through every step", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto(url);
  await page.getByRole("button", { name: "إعادة جولة الموقع" }).click();
  await expect(page.locator(".welcome-tour")).toBeVisible();
  for (let step = 0; step < 7; step++) {
    await expect(page.locator(".tour-progress")).toHaveAttribute("aria-label", `الخطوة ${step + 1} من 7`);
    const next = page.locator(".tour-next");
    const bounds = await next.boundingBox();
    expect(bounds).not.toBeNull();
    expect(bounds!.y).toBeGreaterThanOrEqual(0);
    expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(640);
    if (step === 0) await page.screenshot({ path: "test-results/arabic-tour-phone.png", animations: "disabled" });
    await next.click();
  }
  await expect(page.locator(".welcome-tour")).not.toBeVisible();
  await expect(page.getByRole("tab", { name: "معرض الأعمال", exact: true })).toHaveAttribute("aria-selected", "true");
});
