import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import BlogCard from "./BlogCard";
import type { BlogPost } from "@/services/blogService";

const post: BlogPost = {
  id: "1",
  slug: "hello-world",
  title: "Hello World",
  description: "A friendly greeting to the digital software planet",
  content: "...",
  timestamp: "2023-01-01T00:00:00.000Z",
  author: "techrealm.pk",
  readingTime: "5 min read",
  imageUrl: "https://picsum.photos/seed/1/800/400",
};

const renderCard = (props: Partial<React.ComponentProps<typeof BlogCard>> = {}) =>
  render(
    <MemoryRouter>
      <BlogCard post={post} {...props} />
    </MemoryRouter>,
  );

describe("BlogCard", () => {
  it("renders the post title and description", () => {
    renderCard();
    expect(screen.getByText("Hello World")).toBeInTheDocument();
    expect(
      screen.getByText("A friendly greeting to the digital software planet"),
    ).toBeInTheDocument();
  });

  it("links to the post by slug", () => {
    renderCard();
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/hello-world");
  });

  it("shows the formatted date and reading time", () => {
    renderCard();
    expect(screen.getByText("Jan 1, 2023")).toBeInTheDocument();
    expect(screen.getByText("5 min read")).toBeInTheDocument();
  });

  it("renders the cover image with the title as alt text", () => {
    renderCard();
    const img = screen.getByAltText("Hello World");
    expect(img).toHaveAttribute("src", post.imageUrl);
  });

  it("shows the 'Read article' call-to-action on both card variants", () => {
    const { rerender } = renderCard({ variant: "featured" });
    expect(screen.getByText("Read article")).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <BlogCard post={post} variant="default" />
      </MemoryRouter>,
    );
    expect(screen.getByText("Read article")).toBeInTheDocument();
  });
});
