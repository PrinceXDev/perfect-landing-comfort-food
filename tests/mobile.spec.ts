import { test, expect, devices } from "@playwright/test";

test.use({ ...devices["iPhone 13"] });

test("no horizontal overflow at mobile viewport", async ({ page }) => {
  await page.goto("/");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );
  expect(overflow).toBe(false);
});

test("header controls don't overlap the hero ambient note", async ({ page }) => {
  await page.goto("/");
  const header = await page.locator(".lit-toggle").boundingBox();
  const note = await page.locator(".hero__ambient-note").boundingBox();
  expect(note!.y).toBeGreaterThan(header!.y + header!.height);
});

test("fridge door opens on tap", async ({ page }) => {
  await page.goto("/");
  await page.locator("[data-pull-tab]").tap();
  await expect(page.locator("[data-door-status]")).toHaveText(
    "Fridge door open. Light spills into the kitchen."
  );
});

test("shelf items and reheat button meet the 24x24 minimum target size", async ({ page }) => {
  await page.goto("/");
  const item = page.locator('[data-shelf-act="top-shelf"] [data-shelf-item]').first();
  const itemBox = await item.boundingBox();
  expect(itemBox!.width).toBeGreaterThanOrEqual(24);
  expect(itemBox!.height).toBeGreaterThanOrEqual(24);

  await page.locator("[data-reheat]").scrollIntoViewIfNeeded();
  const reheatBox = await page.locator("[data-reheat]").boundingBox();
  expect(reheatBox!.width).toBeGreaterThanOrEqual(24);
  expect(reheatBox!.height).toBeGreaterThanOrEqual(24);
});

test("jar puzzle is fully operable by tap on mobile", async ({ page }) => {
  await page.goto("/");
  await page.locator("[data-jar-blocker]").nth(0).tap();
  await page.locator("[data-jar-blocker]").nth(1).tap();
  await expect(page.locator("[data-jar-item]")).toBeEnabled();
  await page.locator("[data-jar-item]").tap();
  await expect(page.locator("[data-story-panel]")).toBeVisible();
});
