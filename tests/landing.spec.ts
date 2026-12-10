import { expect, test } from "@playwright/test";

test.describe("landing page", () => {
  test("renders the hero, trust signals and feature explorer", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toContainText("Stay in flow");
    await expect(page.getByText("100% offline core", { exact: false })).toBeVisible();

    const features = page.locator("#features");
    await features.scrollIntoViewIfNeeded();
    await page.getByRole("tab", { name: "Study Mode" }).click();
    await expect(
      page.getByRole("heading", { name: /Keep the educational videos/i }),
    ).toBeVisible();
  });

  test("focus dial responds to keyboard input", async ({ page }) => {
    await page.goto("/");
    const dial = page.getByRole("slider", { name: "Focus duration" });
    await dial.scrollIntoViewIfNeeded();
    await dial.focus();
    await page.keyboard.press("End");
    await expect(dial).toHaveAttribute("aria-valuenow", "100");
    await page.keyboard.press("Home");
    await expect(dial).toHaveAttribute("aria-valuenow", "1");
    await page.keyboard.press("ArrowRight");
    await expect(dial).toHaveAttribute("aria-valuenow", "2");
  });

  test("OEM battery guide switches content", async ({ page }) => {
    await page.goto("/#permissions");
    const permissions = page.locator("#permissions");
    await permissions.scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: "Xiaomi / Redmi / Poco" }).click();
    await expect(page.getByText(/Autostart/i).first()).toBeVisible();
  });

  test("FAQ accordion expands an answer", async ({ page }) => {
    await page.goto("/#faq");
    const question = page.getByRole("button", {
      name: /Does FocusFlow work without an internet connection/i,
    });
    await question.click();
    await expect(page.getByText(/offline-first and stored locally/i).first()).toBeVisible();
  });

  test("store buttons degrade gracefully without a Play URL", async ({ page }) => {
    await page.goto("/");
    const cta = page.getByRole("button", { name: /Download on Google Play/i }).first();
    await expect(cta).toBeDisabled();
  });
});

test.describe("legal pages", () => {
  for (const [route, heading] of [
    ["/privacy", "Privacy Policy"],
    ["/terms", "Terms of Service"],
    ["/accessibility", "Accessibility Service Disclosure"],
  ] as const) {
    test(`${route} renders`, async ({ page }) => {
      await page.goto(route);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(heading);
    });
  }
});
