import { test, expect } from "@playwright/test";

test("fridge door opens via keyboard and announces state", async ({ page }) => {
  await page.goto("/");
  const pullTab = page.locator("[data-pull-tab]");

  await expect(pullTab).toHaveAttribute("aria-pressed", "false");

  await pullTab.focus();
  await page.keyboard.press("Enter");

  await expect(pullTab).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("[data-door-status]")).toHaveText(
    "Fridge door open. Light spills into the kitchen."
  );

  const intensity = await page.evaluate(() =>
    getComputedStyle(document.body).getPropertyValue("--light-intensity").trim()
  );
  expect(Number(intensity)).toBeGreaterThan(0.9);
});

test("fridge door closes again on a second activation", async ({ page }) => {
  await page.goto("/");
  const pullTab = page.locator("[data-pull-tab]");
  await pullTab.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Enter");
  await expect(pullTab).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("[data-door-status]")).toHaveText("Fridge door closed.");
});

test("reheat button closes the door and scrolls to the hero", async ({ page }) => {
  await page.goto("/");
  await page.locator("[data-pull-tab]").focus();
  await page.keyboard.press("Enter");

  await page.locator("[data-reheat]").scrollIntoViewIfNeeded();
  await page.locator("[data-reheat]").click();

  await expect(page.locator("[data-pull-tab]")).toHaveAttribute("aria-pressed", "false");
  await expect
    .poll(() => page.evaluate(() => window.scrollY), { timeout: 5000 })
    .toBeLessThan(50);
});
