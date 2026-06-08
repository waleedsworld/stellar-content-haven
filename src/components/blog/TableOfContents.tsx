import { useCallback, useEffect, useRef, useState } from 'react';
import { List } from 'lucide-react';

interface TocItem {
  id: string;
  text: string;
  level: number; // 2 for h2, 3 for h3
}

/**
 * An auto-generated, scroll-synced table of contents for the current article.
 *
 * It is fully self-contained: it reads the rendered article headings straight
 * from the DOM (so it works with the innerHTML-based MarkdownRenderer without
 * touching it), assigns stable slug ids where missing, keeps itself in sync via
 * a MutationObserver as content streams in, and highlights the section the
 * reader is currently viewing using an IntersectionObserver.
 *
 * Shown as a sticky rail on xl+ screens and a collapsible panel on smaller
 * viewports. Renders nothing when the article has fewer than two headings.
 */
const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-') || 'section';

const TableOfContents = () => {
  const [items, setItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const buildToc = useCallback(() => {
    const article = document.querySelector('article');
    if (!article) return;

    const headings = Array.from(
      article.querySelectorAll<HTMLHeadingElement>('.prose h2, .prose h3')
    );

    const seen = new Map<string, number>();
    const next: TocItem[] = headings.map((el) => {
      const text = (el.textContent || '').trim();
      let id = el.id;
      if (!id) {
        const base = slugify(text);
        const count = seen.get(base) ?? 0;
        seen.set(base, count + 1);
        id = count === 0 ? base : `${base}-${count}`;
        el.id = id;
      }
      // Offset anchor so the sticky header doesn't cover the heading on jump.
      el.style.scrollMarginTop = '6rem';
      return { id, text, level: el.tagName === 'H3' ? 3 : 2 };
    });

    setItems((prev) => {
      const same =
        prev.length === next.length &&
        prev.every((p, i) => p.id === next[i].id && p.text === next[i].text);
      return same ? prev : next;
    });
  }, []);

  // Build once mounted and re-build as the markdown content is injected/changes.
  useEffect(() => {
    buildToc();
    const article = document.querySelector('article');
    if (!article) return;

    const mo = new MutationObserver(() => buildToc());
    mo.observe(article, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [buildToc]);

  // Scroll-spy: highlight the heading currently in view.
  useEffect(() => {
    if (items.length === 0) return;

    observerRef.current?.disconnect();
    const visible = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });
        // Pick the first heading (in document order) that is currently visible.
        const firstVisible = items.find((it) => visible.has(it.id));
        if (firstVisible) setActiveId(firstVisible.id);
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: 0 }
    );

    items.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) observer.observe(el);
    });

    observerRef.current = observer;
    return () => observer.disconnect();
  }, [items]);

  const handleJump = useCallback(
    (e: React.MouseEvent, id: string) => {
      e.preventDefault();
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveId(id);
      setMobileOpen(false);
      // Reflect the section in the URL without triggering a scroll jump.
      history.replaceState(null, '', `#${id}`);
    },
    []
  );

  if (items.length < 2) return null;

  const linkList = (
    <ul className="space-y-1.5 text-sm">
      {items.map((it) => {
        const isActive = it.id === activeId;
        return (
          <li key={it.id} className={it.level === 3 ? 'pl-4' : ''}>
            <a
              href={`#${it.id}`}
              onClick={(e) => handleJump(e, it.id)}
              aria-current={isActive ? 'location' : undefined}
              className={[
                'block border-l-2 py-0.5 pl-3 leading-snug transition-colors',
                isActive
                  ? 'border-primary text-primary font-medium'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground/40',
              ].join(' ')}
            >
              {it.text}
            </a>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      {/* Desktop: sticky rail to the right of the article column. */}
      <nav
        aria-label="Table of contents"
        className="hidden xl:block fixed top-28 right-[max(1.5rem,calc((100vw-48rem)/2-17rem))] w-56 z-40"
      >
        <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          <List className="h-3.5 w-3.5" />
          On this page
        </p>
        <div className="max-h-[70vh] overflow-y-auto pr-1">{linkList}</div>
      </nav>

      {/* Mobile / tablet: floating button + collapsible panel. */}
      <div className="xl:hidden fixed bottom-20 right-4 z-40">
        {mobileOpen && (
          <div className="mb-3 w-64 max-h-[60vh] overflow-y-auto rounded-lg border bg-background/95 backdrop-blur p-4 shadow-lg animate-fade-in">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              On this page
            </p>
            {linkList}
          </div>
        )}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label="Toggle table of contents"
          className="flex h-11 w-11 items-center justify-center rounded-full border bg-background shadow-md text-foreground hover:bg-accent transition-colors"
        >
          <List className="h-5 w-5" />
        </button>
      </div>
    </>
  );
};

export default TableOfContents;
