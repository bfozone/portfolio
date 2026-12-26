import { expect, test } from "@playwright/test";

test("the generated CSP covers the first script and style on every page", async ({
  page,
}) => {
  await page.route("https://analytics.cerberusrisk.io/**", (route) =>
    route.fulfill({ body: "", contentType: "application/javascript" }),
  );
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() =>
    document.addEventListener("securitypolicyviolation", (event) => {
      throw new Error(event.effectiveDirective);
    }),
  );
  for (const path of ["/", "/log/", "/log/archive/", "/missing-page"]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(path === "/missing-page" ? 404 : 200);
    const html = await response!.text();
    const policy = html.indexOf('<meta http-equiv="content-security-policy"');
    expect(policy).toBeGreaterThan(0);
    expect(policy).toBeLessThan(html.indexOf("<script"));
    expect(policy).toBeLessThan(html.indexOf("<style"));
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("#theme-toggle")).toBeVisible();
    expect(
      await page.evaluate(async () => {
        await document.fonts.ready;
        return [...document.fonts].some(
          (font) => font.status === "loaded" && font.family.includes("Hack"),
        );
      }),
    ).toBe(true);
  }
  expect(errors).toEqual([]);
});

test("RSS entries resolve to archive anchors in order", async ({
  page,
  request,
}) => {
  const feed = await request.get("/rss.xml");
  expect(feed.ok()).toBe(true);
  await page.route("https://analytics.cerberusrisk.io/**", (route) =>
    route.abort(),
  );
  await page.goto("/log/archive/");
  const links = await page.evaluate(
    (xml) => {
      const doc = new DOMParser().parseFromString(xml, "application/xml");
      return [...doc.querySelectorAll("item > link")].map(
        (link) => link.textContent,
      );
    },
    await feed.text(),
  );
  const anchors = await page.locator("article[id]").evaluateAll((articles) => {
    const url = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    )!.href;
    return articles.map((el) => new URL("#" + el.id, url).href);
  });
  expect(anchors.length).toBeGreaterThan(0);
  expect(links).toEqual(anchors);
});

test("nginx applies cache and security headers to canonical paths", async ({
  request,
}) => {
  test.skip(!process.env.PLAYWRIGHT_BASE_URL, "Requires the nginx image");
  for (const path of [
    "/",
    "/log/",
    "/log/archive/",
    "/index.html",
    "/favicon.svg",
  ]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()["cache-control"]).toBe(
      path.endsWith(".svg") ? "max-age=86400" : "max-age=3600",
    );
    expect(response.headers()["content-security-policy"]).toContain(
      "frame-ancestors 'self'",
    );
  }
  expect((await request.get("/50x.html")).status()).toBe(404);
});
