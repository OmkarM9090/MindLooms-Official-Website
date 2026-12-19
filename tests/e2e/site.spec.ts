import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = ["/products", "/products/society-management", "/experiences", "/about", "/contact", "/privacy"];

test.describe("core experience", () => {
  test("home communicates the core message, 7-area consolidated structure, and skip link", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1, name: /Technology, thoughtfully woven/ })).toBeVisible();
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeAttached();
    await expect(page.getByRole("link", { name: "Start a conversation" }).first()).toBeAttached();

    // Consolidated 7-area structure: removed standalone sections must not be on /
    await expect(page.locator("#philosophy")).toHaveCount(0);
    await expect(page.locator("#technology")).toHaveCount(0);
    await expect(page.locator("#vision")).toHaveCount(0);

    // Protected & consolidated sections present
    await expect(page.locator("#platform")).toHaveCount(1);
    await expect(page.locator("#experiences")).toHaveCount(1);
    await expect(page.locator("#why")).toHaveCount(1);
    await expect(page.locator("#why")).toContainText("Built in India. Designed for a connected world.");
    await expect(page.locator("#process ol > li")).toHaveCount(3);
    await expect(page.locator("#contact")).toHaveCount(1);
    await expect(page.locator("#faq ul > li")).toHaveCount(4);
  });

  for (const route of routes) {
    test(`route ${route} renders with a single h1`, async ({ page }) => {
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
    });
  }

  test("no horizontal overflow on any page at 375px", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    for (const route of ["/", ...routes]) {
      await page.goto(route);
      await page.waitForTimeout(600);
      const o = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
      expect(o.sw, `overflow on ${route}`).toBeLessThanOrEqual(o.cw);
    }
  });

  test("brand intro plays once per tab session and then stays out of the way", async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "hardwareConcurrency", { get: () => 8 });
    });
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-intro", "play");
    await expect(page.locator("html")).toHaveAttribute("data-intro", "done", { timeout: 5000 });
    await page.goto("/about");
    await expect(page.locator("html")).toHaveAttribute("data-intro", "skip");
  });

  test("reduced motion skips the intro and shows content immediately", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-intro", "skip");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await ctx.close();
  });
});

test.describe("contact form", () => {
  test("shows inline errors and moves focus to the first invalid field", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: /Send inquiry/ }).click();
    await expect(page.getByText("Please enter your full name.")).toBeVisible();
    await expect(page.getByText("Choose the area you are interested in.")).toBeVisible();
    await expect(page.locator("#name")).toBeFocused();
    await expect(page.locator("#name")).toHaveAttribute("aria-invalid", "true");
  });

  test("preselects the area of interest from the URL", async ({ page }) => {
    await page.goto("/contact?interest=immersive-3d");
    await expect(page.locator("#interest")).toHaveValue("immersive-3d");
  });

  test("a valid submission is accepted by the server-side provider", async ({ page }) => {
    await page.goto("/contact");
    await page.locator("#name").fill("QA Tester");
    await page.locator("#email").fill("qa-e2e@example.test");
    await page.locator("#interest").selectOption("society-management");
    await page.locator("#message").fill("Automated end-to-end test inquiry — please ignore.");
    await page.waitForTimeout(2800); // minimum fill time (anti-bot)
    await page.getByRole("button", { name: /Send inquiry/ }).click();
    await expect(page.getByRole("heading", { name: /your message has been received/ })).toBeVisible({ timeout: 15000 });
  });

  test("API rejects malformed, honeypot and non-JSON requests (no fake success)", async ({ request }) => {
    const bad = await request.post("/api/contact", { data: { name: "x" } });
    expect(bad.status()).toBe(400);
    expect((await bad.json()).ok).toBe(false);

    const bot = await request.post("/api/contact", {
      data: {
        name: "Bot Name",
        email: "bot@example.test",
        interest: "other",
        message: "This is a long enough spam message body.",
        website: "http://spam.example",
        submissionId: "00000000-bot-test",
        elapsed: 9000,
      },
    });
    expect(bot.status()).toBeGreaterThanOrEqual(400);
    expect((await bot.json()).ok).toBe(false);

    const wrongType = await request.post("/api/contact", { headers: { "content-type": "text/plain" }, data: "hello" });
    expect(wrongType.status()).toBe(415);
  });
});

test.describe("accessibility (axe, WCAG 2.2 AA rules)", () => {
  // Reduced motion removes mid-animation opacity states, which axe would otherwise flag as low contrast.
  test.use({ reducedMotion: "reduce" });
  for (const route of ["/", "/products", "/products/society-management", "/experiences", "/about", "/contact", "/privacy"]) {
    test(`no serious or critical violations on ${route}`, async ({ page }) => {
      await page.goto(route);
      await page.waitForTimeout(500);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const blocking = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(
        blocking.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`),
      ).toEqual([]);
    });
  }
});
