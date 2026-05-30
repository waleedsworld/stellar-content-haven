import { Bookmark, BookmarkCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { useBookmarks, type Bookmark as BookmarkEntry } from '@/hooks/use-bookmarks';
import { cn } from '@/lib/utils';

interface BookmarkButtonProps {
  article: Omit<BookmarkEntry, 'savedAt'>;
  /** 'button' shows a labelled pill; 'icon' shows a compact icon-only toggle. */
  variant?: 'button' | 'icon';
  className?: string;
}

/**
 * A save-to-reading-list toggle. Persists the article to the reader's local
 * reading list (see use-bookmarks) so they can return to it later — no account,
 * no network, works offline.
 */
const BookmarkButton = ({ article, variant = 'button', className }: BookmarkButtonProps) => {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const saved = isBookmarked(article.slug);

  const onToggle = () => {
    const nowSaved = toggleBookmark(article);
    toast({
      title: nowSaved ? 'Saved to reading list' : 'Removed from reading list',
      description: nowSaved
        ? 'Find it any time under Reading List.'
        : undefined,
    });
  };

  if (variant === 'icon') {
    return (
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onToggle}
        aria-pressed={saved}
        aria-label={saved ? 'Remove from reading list' : 'Save to reading list'}
        className={className}
      >
        {saved ? (
          <BookmarkCheck className="h-4 w-4 text-primary" />
        ) : (
          <Bookmark className="h-4 w-4" />
        )}
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant={saved ? 'default' : 'outline'}
      size="sm"
      onClick={onToggle}
      aria-pressed={saved}
      className={cn('rounded-full', className)}
    >
      {saved ? (
        <>
          <BookmarkCheck className="mr-2 h-4 w-4" />
          Saved
        </>
      ) : (
        <>
          <Bookmark className="mr-2 h-4 w-4" />
          Save for later
        </>
      )}
    </Button>
  );
};

export default BookmarkButton;
