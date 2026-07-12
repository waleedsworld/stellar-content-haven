import { describe, it, expect } from "vitest";
import { renderWithProviders, screen, waitFor } from "@/test/test-utils";
import Index from "./Index";

// Index pulls its posts from fetchRecentBlogPosts, which returns seeded data
// (no network), so the reading flow can be asserted directly.

describe("Index page", () => {
  it("renders the hero heading and primary calls to action", () => {
    renderWithProviders(<Index />);
    expect(
      screen.getByRole("heading", { name: "Digital Software Planet", level: 1 }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Latest Articles/i }),
    ).toBeInTheDocument();
  });

  it("renders the featured post and recent article cards once loaded", async () => {
    renderWithProviders(<Index />);

    // Featured post (first seeded item).
    await waitFor(() => {
      expect(
        screen.getByText("Digital Software Planet Blog"),
      ).toBeInTheDocument();
    });

    // Recent posts (items 2 and 3) link to their slugs.
    await waitFor(() => {
      expect(
        screen.getByRole("link", { name: /Getting Started with Digital/i }),
      ).toHaveAttribute("href", "/getting-started");
    });
    expect(
      screen.getByRole("link", { name: /Best Practices for Software/i }),
    ).toHaveAttribute("href", "/best-practices");
  });
});
