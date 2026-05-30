import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

/**
 * A single saved article. We keep just enough metadata to render a rich
 * reading-list card without needing to re-hit the content API — the reader can
 * browse their saved articles fully offline and jump back in with one tap.
 */
export interface Bookmark {
  slug: string;
  title: string;
  description?: string;
  readingTime?: string;
  /** Original article timestamp (ISO), if known. */
  timestamp?: string;
  /** When the reader saved it (epoch ms). Used for "recently saved" ordering. */
  savedAt: number;
}

const STORAGE_KEY = 'dsp:reading-list';

interface BookmarksContextValue {
  bookmarks: Bookmark[];
  /** Total saved count — handy for header badges. */
  count: number;
  isBookmarked: (slug: string) => boolean;
  /** Save (or refresh the metadata of) an article. */
  addBookmark: (bookmark: Omit<Bookmark, 'savedAt'> & { savedAt?: number }) => void;
  removeBookmark: (slug: string) => void;
  /** Convenience: save if absent, remove if present. Returns the new state. */
  toggleBookmark: (bookmark: Omit<Bookmark, 'savedAt'>) => boolean;
  clearBookmarks: () => void;
}

const BookmarksContext = createContext<BookmarksContextValue | null>(null);

const isBrowser = typeof window !== 'undefined';

const readStored = (): Bookmark[] => {
  if (!isBrowser) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Defensively keep only well-formed entries.
    return parsed
      .filter((b): b is Bookmark => b && typeof b.slug === 'string' && typeof b.title === 'string')
      .map((b) => ({ ...b, savedAt: typeof b.savedAt === 'number' ? b.savedAt : Date.now() }));
  } catch {
    return [];
  }
};

export const BookmarksProvider = ({ children }: { children: ReactNode }) => {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(readStored);

  // Persist on every change.
  useEffect(() => {
    if (!isBrowser) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
    } catch {
      // Storage full or unavailable (private mode) — fail silently.
    }
  }, [bookmarks]);

  // Keep multiple open tabs in sync.
  useEffect(() => {
    if (!isBrowser) return;
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setBookmarks(readStored());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const isBookmarked = useCallback(
    (slug: string) => bookmarks.some((b) => b.slug === slug),
    [bookmarks],
  );

  const addBookmark = useCallback<BookmarksContextValue['addBookmark']>((bookmark) => {
    setBookmarks((prev) => {
      const entry: Bookmark = { savedAt: Date.now(), ...bookmark };
      const rest = prev.filter((b) => b.slug !== entry.slug);
      // Newest saved first.
      return [entry, ...rest];
    });
  }, []);

  const removeBookmark = useCallback((slug: string) => {
    setBookmarks((prev) => prev.filter((b) => b.slug !== slug));
  }, []);

  const toggleBookmark = useCallback<BookmarksContextValue['toggleBookmark']>(
    (bookmark) => {
      let nowSaved = false;
      setBookmarks((prev) => {
        const exists = prev.some((b) => b.slug === bookmark.slug);
        if (exists) {
          nowSaved = false;
          return prev.filter((b) => b.slug !== bookmark.slug);
        }
        nowSaved = true;
        return [{ savedAt: Date.now(), ...bookmark }, ...prev];
      });
      return nowSaved;
    },
    [],
  );

  const clearBookmarks = useCallback(() => setBookmarks([]), []);

  const value = useMemo<BookmarksContextValue>(
    () => ({
      bookmarks,
      count: bookmarks.length,
      isBookmarked,
      addBookmark,
      removeBookmark,
      toggleBookmark,
      clearBookmarks,
    }),
    [bookmarks, isBookmarked, addBookmark, removeBookmark, toggleBookmark, clearBookmarks],
  );

  return <BookmarksContext.Provider value={value}>{children}</BookmarksContext.Provider>;
};

export const useBookmarks = (): BookmarksContextValue => {
  const ctx = useContext(BookmarksContext);
  if (!ctx) {
    throw new Error('useBookmarks must be used within a <BookmarksProvider>');
  }
  return ctx;
};
