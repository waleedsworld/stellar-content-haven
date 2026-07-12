import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// Unmount React trees between tests so DOM assertions stay isolated.
afterEach(() => {
  cleanup();
});

// jsdom does not implement matchMedia; several UI primitives (and next-themes)
// touch it on mount. Provide a minimal, inert stub.
if (!window.matchMedia) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }),
  });
}

// jsdom lacks IntersectionObserver / ResizeObserver, used by lazy images and
// some Radix primitives.
class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
// @ts-expect-error - assigning test stub
window.IntersectionObserver = window.IntersectionObserver || NoopObserver;
// @ts-expect-error - assigning test stub
window.ResizeObserver = window.ResizeObserver || NoopObserver;

// jsdom's window.scrollTo throws "Not implemented"; replace it outright.
// @ts-expect-error - assigning test stub
window.scrollTo = vi.fn();

// cmdk calls scrollIntoView on the active item; jsdom does not implement it.
if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = vi.fn();
}
