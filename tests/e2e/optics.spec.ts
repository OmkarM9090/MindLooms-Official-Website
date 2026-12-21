import { test, expect } from "@playwright/test";

test("reduced motion keeps both hero destinations and all journey stages readable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("section[aria-labelledby='hero-title'] canvas")).not.toHaveAttribute("data-ready");
  const hero = page.locator("section[aria-labelledby='hero-title']");
  await expect(hero.getByRole("link", { name: /Mindlooms Property/ })).toHaveAttribute("href", "#platform");
  await expect(hero.getByRole("link", { name: /Immersive 3D websites/ })).toHaveAttribute("href", "#experiences");
  for (const title of ["Discover", "Design & Engineer", "Refine & Evolve"]) {
    await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
  }
  await expect(page.locator("footer address")).toContainText("Mumbai 400086");
});

test("a calendar failure offers recovery without a confirmation action", async ({ page }) => {
  await page.route("**/api/booking/availability**", route => route.fulfill({ status: 503 }));
  await page.goto("/contact");
  const trigger = page.getByRole("button", { name: /a discovery call/ });
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("button", { name: "Check again" })).toBeVisible();
  await expect(dialog.getByText("Continue", { exact: true })).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("booking rejects invalid timestamps before attempting delivery", async ({ request }) => {
  const res = await request.post("/api/booking", {
    data: {
      name: "QA Test", email: "qa@example.test", slotStart: "invalid",
      timezone: "Asia/Kolkata", submissionId: "invalid-time", elapsed: 3000,
    },
  });
  expect(res.status()).toBe(400);
  expect((await res.json()).fieldErrors.slotStart).toBeTruthy();
});

test("showcases advance without scrolling and allow manual selection", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("ml-intro", "1"));
  await page.goto("/");
  await expect(page.getByRole("button", { name: /Liquid Light/ })).toHaveCount(0);
  await page.getByRole("link", { name: "Explore what we build" }).click();
  const build = page.locator("#build");
  await expect(build.locator("[data-playing=true]")).toBeVisible();
  await expect(build.locator("[data-current] h3")).toHaveText("Immersive 3D websites", { timeout: 15000 });
  await build.getByRole("button", { name: /Automation/ }).click();
  await expect(build.locator("[data-current] h3")).toHaveText("Workflow automation");
  await expect(build.getByRole("button", { name: /Automatic playback/ })).toHaveAttribute("aria-pressed", "false");
  const process = page.locator("#process");
  await process.evaluate(el => el.scrollIntoView({ behavior: "instant" }));
  await expect(process.locator("[data-playing=true]")).toBeVisible();
  await expect(process.locator("#process-title .split-line").first()).toHaveCSS("opacity", "1");
  await process.getByRole("button", { name: /Refine/ }).click();
  await expect(process.locator("[data-current] h3")).toHaveText("Refine & Evolve");
});

test("footer chrome follows hover or tap then restores the original logo", async ({ page, isMobile }) => {
  await page.addInitScript(() => sessionStorage.setItem("ml-intro", "1"));
  await page.goto("/");
  const logo = page.locator("footer button");
  await logo.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
  if (isMobile) await logo.tap();
  else await logo.hover();
  await expect(logo.locator("canvas")).toHaveCSS("opacity", "1");
  if (!isMobile) await page.mouse.move(10, 10);
  await expect(logo.locator("canvas")).toHaveCSS("opacity", "0");
});
