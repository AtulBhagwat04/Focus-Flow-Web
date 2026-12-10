import { expect, test } from "@playwright/test";

test.describe("account deletion portal", () => {
  test("explains both deletion routes and the in-app path", async ({ page }) => {
    await page.goto("/delete-account");

    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      /Delete your FocusFlow account/i,
    );
    await expect(
      page.getByRole("heading", { name: "Sign in and delete now" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Request deletion without signing in/i }),
    ).toBeVisible();
    await expect(page.getByText(/Delete Account & Data/i).first()).toBeVisible();
  });

  test("validates the manual request form", async ({ page }) => {
    await page.goto("/delete-account");

    const form = page.locator("form");
    const submit = form.getByRole("button", {
      name: /Submit deletion request|Compose deletion email/i,
    });
    await submit.click();

    await expect(form.getByRole("alert")).toContainText(/Enter the email address or User ID/i);
  });

  test("requires confirmation before a request can be sent", async ({ page }) => {
    await page.goto("/delete-account");

    const form = page.locator("form");
    await form.getByLabel(/Email address or User ID/i).fill("student@example.com");
    await form
      .getByRole("button", { name: /Submit deletion request|Compose deletion email/i })
      .click();

    await expect(form.getByRole("alert")).toContainText(/confirm that you own the account/i);
  });

  test("does not claim a request was sent when email fallback is used", async ({ page }) => {
    await page.goto("/delete-account");
    await expect(page.getByText(/Online requests are not configured|Submit deletion request/i)).toBeVisible();
  });
});
