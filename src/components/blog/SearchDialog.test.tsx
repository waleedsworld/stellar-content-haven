import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route, useLocation } from "react-router-dom";
import SearchDialog from "./SearchDialog";

// Surfaces the router's current path so navigation can be asserted.
const LocationProbe = () => {
  const location = useLocation();
  return <div data-testid="location">{location.pathname}</div>;
};

const renderDialog = () =>
  render(
    <MemoryRouter initialEntries={["/"]}>
      <LocationProbe />
      <Routes>
        <Route
          path="*"
          element={<SearchDialog open onOpenChange={vi.fn()} />}
        />
      </Routes>
    </MemoryRouter>,
  );

describe("SearchDialog", () => {
  it("lists the suggested reads when open", async () => {
    renderDialog();
    await waitFor(() => {
      expect(screen.getByText("Getting started")).toBeInTheDocument();
    });
    expect(screen.getByText("Best practices")).toBeInTheDocument();
  });

  it("navigates to a suggestion's slug when selected", async () => {
    const user = userEvent.setup();
    renderDialog();

    await waitFor(() => {
      expect(screen.getByText("Getting started")).toBeInTheDocument();
    });
    await user.click(screen.getByText("Getting started"));

    await waitFor(() => {
      expect(screen.getByTestId("location")).toHaveTextContent(
        "/getting-started",
      );
    });
  });

  it("normalizes a free-text query into a slug when jumping", async () => {
    const user = userEvent.setup();
    renderDialog();

    const input = screen.getByPlaceholderText("Search articles by slug…");
    await user.type(input, "Hello World");

    const jump = await screen.findByRole("button", { name: /Jump to/i });
    await user.click(jump);

    await waitFor(() => {
      expect(screen.getByTestId("location")).toHaveTextContent("/hello-world");
    });
  });
});
