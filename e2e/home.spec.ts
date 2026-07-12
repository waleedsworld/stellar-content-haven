import { test, expect } from "@playwright/test";

test.describe("Digital Software Planet reading UI", () => {
  test("home page renders the hero and featured content", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: "Digital Software Planet", level: 1 }),
    ).toBeVisible();

    // The seeded featured post should appear as a card heading.
    await expect(
      page.getByRole("heading", { name: "Digital Software Planet Blog" }),
    ).toBeVisible();

    // Recent article cards link out by slug.
    await expect(
      page.getByRole("link", { name: /Getting Started with Digital/i }),
    ).toHaveAttribute("href", "/getting-started");
  });

  test("clicking a recent article navigates to its slug route", async ({
    page,
  }) => {
    await page.goto("/");
    await page
      .getByRole("link", { name: /Best Practices for Software/i })
      .click();
    await expect(page).toHaveURL(/\/best-practices$/);
  });

  test("multi-segment unknown routes render the 404 page", async ({ page }) => {
    // A path with multiple segments falls through to the catch-all NotFound
    // route (single-segment paths are treated as article slugs).
    await page.goto("/no/such/page");
    await expect(
      page.getByRole("heading", { name: "404" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Return to Home/i }),
    ).toHaveAttribute("href", "/");
  });

  test("the theme toggle switches the document color scheme", async ({
    page,
  }) => {
    await page.goto("/");
    const html = page.locator("html");

    // The theme toggle exposes an explicit light/dark aria-label.
    const toggle = page
      .getByRole("button", { name: /Switch to (dark|light) mode/i })
      .first();
    await expect(toggle).toBeVisible();
    const before = await html.getAttribute("class");
    await toggle.click();

    await expect
      .poll(async () => html.getAttribute("class"))
      .not.toBe(before);
  });
});
