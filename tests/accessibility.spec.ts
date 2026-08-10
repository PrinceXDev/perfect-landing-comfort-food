import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("home page has no axe violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("accessibility page has no axe violations", async ({ page }) => {
  await page.goto("/accessibility");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("home page has no axe violations with the fridge door open", async ({ page }) => {
  await page.goto("/");
  await page.locator("[data-pull-tab]").focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(400);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("home page has no axe violations with a story panel open", async ({ page }) => {
  await page.goto("/");
  await page.locator('[data-shelf-act="top-shelf"] [data-shelf-item]').first().click();
  await expect(page.locator("[data-story-panel]")).toBeVisible();
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("home page has no axe violations in lit (high-contrast) mode", async ({ page }) => {
  await page.goto("/");
  await page.locator("[data-lit-toggle]").click();
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("accessibility page has no axe violations in lit (high-contrast) mode", async ({ page }) => {
  await page.goto("/");
  await page.locator("[data-lit-toggle]").click();
  await page.goto("/accessibility");
  await expect(page.locator("html")).toHaveAttribute("data-lit", "true");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("respects prefers-reduced-motion: the door opens without an animated swing", async ({
  browser,
}) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");
  const angle = await page.evaluate(() =>
    getComputedStyle(document.body).getPropertyValue("--door-angle").trim()
  );
  expect(angle).toBe("100deg");
  await context.close();
});
