import { ReactElement, ReactNode } from "react";
import { render, RenderOptions } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BookmarksProvider } from "@/hooks/use-bookmarks";

/**
 * Renders a component tree wrapped in the same providers the real app mounts
 * (react-query, router, theme, tooltips) so page-level flows can be exercised
 * end-to-end in jsdom.
 */
export function renderWithProviders(
  ui: ReactElement,
  { route = "/", ...options }: { route?: string } & RenderOptions = {},
) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  const Wrapper = ({ children }: { children: ReactNode }) => (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <BookmarksProvider>
            <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
          </BookmarksProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );

  return render(ui, { wrapper: Wrapper, ...options });
}

export * from "@testing-library/react";
