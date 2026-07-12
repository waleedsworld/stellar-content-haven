import { describe, it, expect } from "vitest";
import { render, waitFor } from "@testing-library/react";
import MarkdownRenderer from "./MarkdownRenderer";

describe("MarkdownRenderer", () => {
  it("renders markdown headings and paragraphs as HTML", async () => {
    const { container } = render(
      <MarkdownRenderer content={"# Title\n\nSome **bold** copy."} />,
    );

    await waitFor(() => {
      expect(container.querySelector("h1")?.textContent).toBe("Title");
    });
    expect(container.querySelector("strong")?.textContent).toBe("bold");
  });

  it("renders GitHub-flavored markdown tables with styling classes", async () => {
    const table = ["| A | B |", "| - | - |", "| 1 | 2 |"].join("\n");
    const { container } = render(<MarkdownRenderer content={table} />);

    await waitFor(() => {
      expect(container.querySelector("table")).toBeTruthy();
    });
    expect(container.querySelector("table")?.classList.contains("w-full")).toBe(
      true,
    );
    expect(container.querySelector("th")?.classList.contains("bg-muted")).toBe(
      true,
    );
  });

  it("sanitizes dangerous markup, stripping script tags", async () => {
    const { container } = render(
      <MarkdownRenderer
        content={"Hello <script>window.__pwned = true;</script> world"}
      />,
    );

    await waitFor(() => {
      expect(container.textContent).toContain("Hello");
    });
    expect(container.querySelector("script")).toBeNull();
    expect(
      (window as unknown as Record<string, unknown>).__pwned,
    ).toBeUndefined();
  });

  it("applies the provided className to the wrapper", () => {
    const { container } = render(
      <MarkdownRenderer content="hi" className="custom-class" />,
    );
    expect(
      container.firstElementChild?.classList.contains("custom-class"),
    ).toBe(true);
  });
});
