import { expect, test } from "@playwright/test";

const phone = { width: 390, height: 844 };
const analytics = "https://analytics.cerberusrisk.io/script.js";

test.beforeEach(async ({ page }) => {
  await page.route(analytics, (route) =>
    route.fulfill({ contentType: "application/javascript", body: "" }),
  );
});

test("reading, navigation and skills work while analytics is pending", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize(phone);
  let release: () => void;
  const pending = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route(analytics, async (route) => {
    await pending;
    await route.fulfill({ contentType: "application/javascript", body: "" });
  });
  const requested = page.waitForRequest(analytics);
  await page.goto("/", { waitUntil: "commit" });
  await requested;
  try {
    await expect(page.locator("h1").locator("..")).toHaveCSS("opacity", "1");
    await page.locator("#mobile-menu-btn").click({ timeout: 3000 });
    await expect(page.locator(".mobile-nav-link").first()).toBeFocused();
    await page.keyboard.press("Escape");
    const toggle = page.locator(".skill-toggle").first();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.click();
    await expect(page.locator(".skill-content").first()).toBeVisible();
  } finally {
    release!();
  }
  await page.waitForLoadState();
  await page.locator(".skill-toggle").first().click();
  await expect(page.locator(".skill-content").first()).toBeHidden();
});

test("focus reveals an off-screen control immediately and permanently", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const skill = page.locator(".skill-accordion").last();
  await skill
    .locator("button")
    .evaluate((button) => button.focus({ preventScroll: true }));
  expect(await skill.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
  await page.keyboard.press("Shift+Tab");
  await expect(skill).toHaveCSS("opacity", "1");
});

test("the first and last menu links are reachable on short screens", async ({
  page,
}) => {
  await page.setViewportSize({ width: 550, height: 250 });
  await page.goto("/");
  await page.evaluate(() => scrollTo(0, 900));
  const button = page.locator("#mobile-menu-btn");
  await button.click();
  await expect(page.locator("#back-to-top")).toBeHidden();
  const links = page.locator(".mobile-nav-link");
  await links.first().click();
  await expect(page).toHaveURL(/#about$/);
  await button.click();
  await links.last().click();
  await expect(page).toHaveURL(/\/log\/$/);
});

test("the return link cannot cover the skills on a phone", async ({ page }) => {
  await page.setViewportSize(phone);
  await page.goto("/");
  const chevron = page.locator(".skill-chevron").first();
  // Position the chevron where a floating bottom-right button would be.
  await chevron.evaluate((el) => {
    const rect = el.getBoundingClientRect();
    scrollBy(0, rect.top + rect.height / 2 - innerHeight + 47);
  });
  await chevron.click();
  await expect(page.locator(".skill-toggle").first()).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await page.locator("#back-to-top").click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test("project tabs lead into their own panels", async ({ page }) => {
  await page.goto("/");
  const work = page.locator("#tab-work");
  await work.focus();
  await page.keyboard.press("Tab");
  await expect(page.locator("#projects-work")).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#tab-personal")).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page.locator("#projects-work")).toBeHidden();
  await page.keyboard.press("Tab");
  await expect(page.locator("#projects-personal")).toBeFocused();
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false, viewport: phone });
  test("navigation, projects and skills remain available", async ({ page }) => {
    await page.goto("/");
    await expect(
      page
        .locator("#mobile-menu-btn, #theme-toggle, [role=tablist]")
        .filter({ visible: true }),
    ).toHaveCount(0);
    await expect(page.locator(".skill-content").first()).toBeVisible();
    await page.locator('#mobile-menu a[href="/#projects"]').click();
    await expect(page).toHaveURL(/#projects$/);
    await expect(page.locator("#projects-work")).toBeVisible();
    await expect(page.locator("#projects-personal a").first()).toBeVisible();
  });
});

test("typing keeps the buttons stable and print shows the entire title", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 320, height: 600 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const position = () =>
    page
      .locator("main a")
      .first()
      .evaluate((el) => el.getBoundingClientRect().top);
  const before = await position();
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".static-title")).toHaveCSS("opacity", "1");
  await expect(page.locator(".typing-title")).toBeHidden();
  await expect(page.locator("#projects-personal")).toBeVisible();
  await expect(page.locator(".skill-content").first()).toBeVisible();
  await page.emulateMedia({ media: "screen" });
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          document.querySelector(".static-title")!.textContent ===
          document.querySelector(".typing-title")!.textContent,
      ),
    )
    .toBe(true);
  expect(await position()).toBeCloseTo(before, 0);
});
