import { test, expect } from "@playwright/test";

test("clicking a shelf item opens its story and Escape returns focus", async ({ page }) => {
  await page.goto("/");
  const item = page.locator('[data-shelf-act="top-shelf"] [data-shelf-item]').first();
  const label = await item.getAttribute("data-label");

  await item.click();
  await expect(page.locator("[data-story-panel]")).toBeVisible();
  await expect(page.locator("[data-story-title]")).toHaveText(label ?? "");
  await expect(page.locator("[data-story-close]")).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(page.locator("[data-story-panel]")).toBeHidden();
  await expect(item).toBeFocused();
});

test("arrow keys move focus through a shelf grid (roving tabindex)", async ({ page }) => {
  await page.goto("/");
  const grid = page.locator('[data-shelf-act="top-shelf"] [data-shelf-grid]');
  const items = grid.locator("[data-shelf-item]");

  await items.nth(0).focus();
  await expect(items.nth(0)).toHaveAttribute("tabindex", "0");
  await expect(items.nth(1)).toHaveAttribute("tabindex", "-1");

  await page.keyboard.press("ArrowRight");
  await expect(items.nth(1)).toBeFocused();
  await expect(items.nth(1)).toHaveAttribute("tabindex", "0");
  await expect(items.nth(0)).toHaveAttribute("tabindex", "-1");
});

test("jar-in-the-back puzzle stays disabled until both blockers move", async ({ page }) => {
  await page.goto("/");
  const jar = page.locator("[data-jar-item]");
  await expect(jar).toBeDisabled();

  const blockers = page.locator("[data-jar-blocker]");
  await blockers.nth(0).click();
  await expect(jar).toBeDisabled();

  await blockers.nth(1).click();
  await expect(jar).toBeEnabled();
  await expect(page.locator("[data-jar-status]")).toHaveText(
    "The jar at the back is reachable now."
  );

  await jar.click();
  await expect(page.locator("[data-story-panel]")).toBeVisible();
});
