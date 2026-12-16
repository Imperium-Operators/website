import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const installedPages = [
  "/", "/approach/", "/systems/", "/research/", "/about/",
  "/research/strategic-reasoning/", "/research/cognitive-modeling/",
  "/research/adaptive-interaction/", "/research/contextual-intelligence/",
  "/research/human-agent-coordination/", "/research/longitudinal-intelligence/",
];

for (const path of installedPages) {
  test(`loads, renders, and passes automated accessibility checks at ${path}`, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
    page.on("response", (response) => { if (response.status() >= 400) errors.push(response.url()); });
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("main h1")).toHaveCount(1);
    await expect(page.locator("head meta[name=description]")).toHaveAttribute("content", /.+/);
    await expect(page.locator("head meta[property='og:title']")).toHaveAttribute("content", /Imperium/);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("link")).toHaveCount(4);
    await expect(page.locator('a[href="/pricing"], a[href="/pricing/"]')).toHaveCount(0);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations).toEqual([]);
    expect(errors).toEqual([]);
    if (process.env.CAPTURE_SCREENSHOTS) await page.screenshot({ path: info.outputPath("page.jpg"), fullPage: true });
  });
}

test("pricing opens directly with two plans and stays out of the sitemap", async ({ page, request }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  const response = await page.goto("/pricing");
  expect(response?.status()).toBe(200);
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1, name: "Pricing" })).toBeVisible();
  const software = main.getByRole("region", { name: "Software", exact: true });
  const retainer = main.getByRole("region", { name: "Retainer" });
  await expect(main.locator(".pricing-offers").getByRole("region")).toHaveCount(2);
  await expect(software.getByText("$200", { exact: true })).toBeVisible();
  await expect(retainer.getByText("$1,500", { exact: true })).toBeVisible();
  await expect(software.getByRole("listitem")).toHaveText(["Full access to Imperium", "Workflows with approvals", "Specialized agents"]);
  await expect(retainer.getByRole("listitem")).toHaveText(["Organizational mapping and build plans", "Ongoing implementation support"]);
  await expect(retainer).toContainText("Includes Imperium Software");
  const softwareBottom = await software.evaluate((element) => element.getBoundingClientRect().bottom);
  const retainerTop = await retainer.evaluate((element) => element.getBoundingClientRect().top);
  expect(retainerTop).toBeGreaterThan(softwareBottom);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /\bnoindex\b/);
  await expect(main.getByText("Compare plans", { exact: true })).toHaveCount(0);
  const stories = main.getByRole("region", { name: "How it works" });
  await expect(stories.getByRole("heading", { level: 3 })).toHaveText([
    "Take a project from plan to action.",
    "Design how your organization works.",
    "What that looks like during a launch",
  ]);
  const storiesTop = await stories.evaluate((element) => element.getBoundingClientRect().top);
  const retainerBottom = await retainer.evaluate((element) => element.getBoundingClientRect().bottom);
  expect(storiesTop).toBeGreaterThan(retainerBottom);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(results.violations).toEqual([]);
  await page.setViewportSize({ width: 1280, height: 800 });
  const softwarePosition = await software.evaluate((element) => element.getBoundingClientRect().toJSON());
  const retainerPosition = await retainer.evaluate((element) => element.getBoundingClientRect().toJSON());
  expect(retainerPosition.top).toBe(softwarePosition.top);
  expect(retainerPosition.left).toBeGreaterThan(softwarePosition.left);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).not.toContain("/pricing");
});

test("links connect the homepage, research index, articles, and related work", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main h1")).toHaveText("Intelligence for complex work.");
  await expect(page.locator("main .research-index")).toHaveCount(0);
  await expect(page.getByRole("img", { name: /overlapping paper planes/ })).toBeVisible();
  await page.getByRole("link", { name: "Product overview" }).click();
  await expect(page).toHaveURL(/\/systems\/$/);
  await expect(page.getByText("Product in development", { exact: true })).toBeVisible();
  await page.getByRole("banner").getByRole("link", { name: "Imperium home" }).click();
  await expect(page.getByRole("heading", { name: "Working without a team" })).toBeVisible();
  await page.getByRole("link", { name: "Our approach" }).click();
  await expect(page).toHaveURL(/\/approach\/$/);
  await page.getByRole("banner").getByRole("link", { name: "Imperium home" }).click();
  await page.getByRole("region", { name: "Research" }).getByRole("link", { name: "Research" }).click();
  await expect(page).toHaveURL(/\/research\/$/);
  const indexLinks = page.locator("main .research-index h3 a");
  await expect(indexLinks).toHaveCount(6);
  await expect(page.locator("main .research-cover")).toHaveCount(3);
  expect(await indexLinks.evaluateAll((links) => links.map((link) => link.getAttribute("href")).sort()))
    .toEqual(installedPages.slice(5).sort());
  await indexLinks.first().click();
  await expect(page.locator("main h1")).toHaveText("Strategic reasoning under uncertainty");
  await page.getByRole("link", { name: "Cognitive operational modeling" }).click();
  await expect(page).toHaveURL(/\/research\/cognitive-modeling\/$/);
  await page.getByRole("link", { name: "Research index" }).click();
  await expect(page).toHaveURL(/\/research\/$/);
});

test("mobile menu, skip link, and keyboard dismissal work", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const menu = page.getByRole("button", { name: "Menu" });
  await menu.focus();
  await page.keyboard.press("Enter");
  const primary = page.getByRole("navigation", { name: "Primary" });
  await expect(primary).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(primary.getByRole("link", { name: "Product" })).toBeFocused();
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(results.violations).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(primary).toBeHidden();
  await expect(menu).toBeFocused();
  await menu.click();
  await primary.getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/\/about\/$/);
  await expect(primary).toBeHidden();
});

for (const [width, height] of [[390, 844], [768, 1024], [1024, 768], [1440, 900], [1920, 1080]]) {
  test(`homepage and interior layouts fit ${width} × ${height}`, async ({ page }, info) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const path of installedPages) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(width);
      if (process.env.CAPTURE_SCREENSHOTS && path === "/") {
        await page.screenshot({ path: info.outputPath("home.jpg") });
      }
    }
  });
}

test("custom 404 and discovery assets", async ({ page, request }) => {
  const response = await page.goto("/research/unlisted/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found." })).toBeVisible();
  await page.getByRole("link", { name: "Return to Imperium" }).click();
  await expect(page).toHaveURL(/\/$/);
  for (const path of ["/robots.txt", "/sitemap.xml", "/icon.svg", "/social-preview.png"]) {
    expect((await request.get(path)).ok(), path).toBe(true);
  }
});
