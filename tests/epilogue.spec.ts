import { test, expect } from "@playwright/test";

async function scrollPastFreezer(page: import("@playwright/test").Page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  const steps = 20;
  for (let i = 1; i <= steps; i++) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.round((height / steps) * i));
  }
}

test("keyboard-only visit that solves the jar gets the keyboard+jar line", async ({ page }) => {
  await page.goto("/");

  await page.locator("[data-pull-tab]").focus();
  await page.keyboard.press("Enter");

  const jarBlockers = page.locator("[data-jar-blocker]");
  await jarBlockers.nth(0).focus();
  await page.keyboard.press("Enter");
  await jarBlockers.nth(1).focus();
  await page.keyboard.press("Enter");

  const jar = page.locator("[data-jar-item]");
  await jar.focus();
  await page.keyboard.press("Enter");
  await page.locator("[data-story-close]").focus();
  await page.keyboard.press("Enter");

  await scrollPastFreezer(page);
  const epilogue = page.locator("[data-epilogue]");

  await expect(epilogue).toHaveText(
    "You never touched a mouse, and you still found the jar. That was always meant for someone patient."
  );
});

test("scrolling straight through without opening anything gets the did-nothing line", async ({
  page,
}) => {
  await page.goto("/");

  await scrollPastFreezer(page);
  const epilogue = page.locator("[data-epilogue]");

  await expect(epilogue).toHaveText(
    "You didn't open anything tonight. Some nights you just want to see the light on."
  );
});
