import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookMarked, Trash2, X, ArrowRight, Clock } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useBookmarks } from '@/hooks/use-bookmarks';
import { formatDate } from '@/lib/utils';

const Bookmarks = () => {
  const { bookmarks, count, removeBookmark, clearBookmarks } = useBookmarks();

  useEffect(() => {
    document.title = 'Reading List · Digital Software Planet';
    return () => {
      document.title = 'Digital Software Planet';
    };
  }, []);

  return (
    <Layout>
      <section className="container mx-auto px-4 py-10 md:py-16 animate-fade-in">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-3">
                <span className="bg-primary/10 text-primary size-10 rounded-lg flex items-center justify-center">
                  <BookMarked className="h-5 w-5" />
                </span>
                <h1 className="font-display text-3xl md:text-4xl font-medium">Reading List</h1>
              </div>
              <p className="text-muted-foreground mt-3">
                {count > 0
                  ? `${count} article${count === 1 ? '' : 's'} saved for later.`
                  : 'Articles you save will show up here — ready when you are.'}
              </p>
            </div>

            {count > 0 && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" size="sm" className="rounded-full self-start">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Clear all
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Clear your reading list?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This removes all {count} saved article{count === 1 ? '' : 's'}. This can't be
                      undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={clearBookmarks}>Clear all</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>

          {count === 0 ? (
            <div className="text-center rounded-xl border border-dashed border-border py-16 px-6">
              <span className="mx-auto mb-4 bg-muted size-14 rounded-full flex items-center justify-center">
                <BookMarked className="h-6 w-6 text-muted-foreground" />
              </span>
              <h2 className="text-xl font-medium mb-2">Nothing saved yet</h2>
              <p className="text-muted-foreground max-w-sm mx-auto mb-6">
                Tap <span className="font-medium text-foreground">Save for later</span> on any
                article and it'll be waiting for you right here.
              </p>
              <Button asChild className="rounded-full">
                <Link to="/">
                  Browse articles
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          ) : (
            <ul className="space-y-4">
              {bookmarks.map((b) => (
                <li
                  key={b.slug}
                  className="group relative rounded-xl border border-border/60 bg-card p-5 transition-all hover:border-border hover:shadow-md animate-scale-in"
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeBookmark(b.slug)}
                    aria-label={`Remove ${b.title} from reading list`}
                    className="absolute right-2 top-2 h-8 w-8 text-muted-foreground opacity-60 hover:opacity-100"
                  >
                    <X className="h-4 w-4" />
                  </Button>

                  <Link to={`/${b.slug}`} className="block pr-8">
                    <h3 className="font-display text-xl font-medium line-clamp-2 group-hover:text-primary transition-colors">
                      {b.title}
                    </h3>
                    {b.description && (
                      <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
                        {b.description}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground mt-3">
                      {b.readingTime && (
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {b.readingTime}
                        </span>
                      )}
                      {b.readingTime && <span aria-hidden>•</span>}
                      <span>Saved {formatDate(new Date(b.savedAt).toISOString())}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Bookmarks;
