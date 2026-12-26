import { expect, test } from "@playwright/test";

test.use({
  launchOptions: {
    firefoxUserPrefs: {
      "font.size.variable.x-western": 32,
      "font.size.monospace.x-western": 32,
    },
  },
});
test("the menu fits and archive targets clear the header", async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== "firefox", "Uses Firefox font preferences");
  await page.setViewportSize({ width: 320, height: 680 });
  await page.route("https://analytics.cerberusrisk.io/**", (route) =>
    route.abort(),
  );
  await page.goto("/");
  await expect(page.locator("html")).toHaveCSS("font-size", "32px");
  await expect(page.locator("#mobile-menu-btn")).toBeInViewport({ ratio: 1 });
  await page.locator("#mobile-menu-btn").click();
  await page.locator('#mobile-menu a[href="/log/"]').click();
  await expect(page).toHaveURL(/\/log\/$/);
  await page.waitForLoadState();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator("article time").first().click();
  const target = page.locator("article:target time");
  await expect(target).toBeInViewport();
  expect(
    await target.evaluate(
      (el) =>
        el.getBoundingClientRect().top >=
        document.querySelector("header")!.getBoundingClientRect().bottom,
    ),
  ).toBe(true);
  for (const path of ["/", "/log/", "/log/archive/"]) {
    await page.goto(path);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});
