import { describe, it, expect } from "vitest";
import { cn, formatDate, truncateText } from "./utils";

describe("cn", () => {
  it("joins class names", () => {
    expect(cn("a", "b")).toBe("a b");
  });

  it("drops falsy values", () => {
    const skip = false as boolean;
    expect(cn("a", skip && "b", null, undefined, "c")).toBe("a c");
  });

  it("merges conflicting tailwind classes (last wins)", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
  });
});

describe("formatDate", () => {
  it("formats a valid ISO date as 'Mon D, YYYY'", () => {
    expect(formatDate("2023-01-01T00:00:00.000Z")).toBe("Jan 1, 2023");
  });

  it("returns 'Invalid date' for an unparseable string", () => {
    expect(formatDate("not-a-date")).toBe("Invalid date");
  });

  it("returns 'Invalid date' for an empty string", () => {
    expect(formatDate("")).toBe("Invalid date");
  });
});

describe("truncateText", () => {
  it("leaves short text untouched", () => {
    expect(truncateText("hello", 10)).toBe("hello");
  });

  it("leaves text of exactly the max length untouched", () => {
    expect(truncateText("hello", 5)).toBe("hello");
  });

  it("truncates and appends an ellipsis when over the limit", () => {
    expect(truncateText("hello world", 5)).toBe("hello...");
  });
});
