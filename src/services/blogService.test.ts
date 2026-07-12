import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { fetchBlogPost, fetchRecentBlogPosts } from "./blogService";

// The service surfaces failures through the toast system; stub it so tests can
// assert error handling without a real UI.
const toastMock = vi.fn();
vi.mock("@/components/ui/use-toast", () => ({
  toast: (...args: unknown[]) => toastMock(...args),
}));

const apiItem = {
  slug: "hello-world",
  content: "one two three four five six",
  meta_tags: {
    title: "Hello World",
    description: "A friendly greeting",
  },
  timestamp: "2023-01-01T00:00:00.000Z",
  url: "https://example.com/hello-world",
};

describe("fetchBlogPost", () => {
  beforeEach(() => {
    toastMock.mockReset();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("maps a successful API response to a BlogPost", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [apiItem],
      }),
    );

    const post = await fetchBlogPost("hello-world");

    expect(post).not.toBeNull();
    expect(post).toMatchObject({
      id: "hello-world",
      slug: "hello-world",
      title: "Hello World",
      description: "A friendly greeting",
      content: "one two three four five six",
      sourceUrl: "https://example.com/hello-world",
      author: "techrealm.pk",
    });
    // 6 words at 200 wpm rounds up to 1 minute.
    expect(post?.readingTime).toBe("1 min read");
    // Image seed is derived from the slug for stability.
    expect(post?.imageUrl).toContain("hello-world");
    expect(toastMock).not.toHaveBeenCalled();
  });

  it("requests the correct endpoint with the slug", async () => {
    const fetchSpy = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [apiItem],
    });
    vi.stubGlobal("fetch", fetchSpy);

    await fetchBlogPost("some-slug");

    expect(fetchSpy).toHaveBeenCalledWith(
      expect.stringContaining("slug=some-slug"),
    );
  });

  it("returns null and toasts on a non-ok response", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 500, json: async () => [] }),
    );

    const post = await fetchBlogPost("boom");

    expect(post).toBeNull();
    expect(toastMock).toHaveBeenCalledWith(
      expect.objectContaining({ variant: "destructive" }),
    );
  });

  it("returns null when the API yields an empty array", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => [] }),
    );

    const post = await fetchBlogPost("empty");

    expect(post).toBeNull();
    expect(toastMock).toHaveBeenCalled();
  });

  it("returns null and toasts when fetch rejects", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network down")));

    const post = await fetchBlogPost("unreachable");

    expect(post).toBeNull();
    expect(toastMock).toHaveBeenCalled();
  });
});

describe("fetchRecentBlogPosts", () => {
  it("returns the seeded list of posts", async () => {
    const posts = await fetchRecentBlogPosts();
    expect(posts).toHaveLength(3);
    expect(posts.every((p) => p.slug && p.title && p.imageUrl)).toBe(true);
  });

  it("returns posts ordered newest first", async () => {
    const posts = await fetchRecentBlogPosts();
    const times = posts.map((p) => new Date(p.timestamp).getTime());
    expect(times[0]).toBeGreaterThanOrEqual(times[1]);
    expect(times[1]).toBeGreaterThanOrEqual(times[2]);
  });
});
