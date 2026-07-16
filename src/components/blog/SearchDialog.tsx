import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, CornerDownLeft } from 'lucide-react';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// A few evergreen jumping-off points people commonly look for.
const SUGGESTIONS = [
  { label: 'Getting started', slug: 'getting-started' },
  { label: 'Best practices', slug: 'best-practices' },
  { label: 'Digital Software Planet blog', slug: 'your-product-slug' },
];

/**
 * A slug-aware quick search. Digital Software Planet resolves articles by slug,
 * so the search box lets a reader jump straight to any article by name — type a
 * slug and hit enter, or pick one of the suggestions.
 */
const SearchDialog = ({ open, onOpenChange }: SearchDialogProps) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  // Open with the ⌘K / Ctrl+K shortcut from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onOpenChange]);

  const go = (slug: string) => {
    const clean = slug.trim().toLowerCase().replace(/\s+/g, '-');
    if (!clean) return;
    onOpenChange(false);
    setQuery('');
    navigate(`/${clean}`);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput
        placeholder="Search articles by slug…"
        value={query}
        onValueChange={setQuery}
      />
      <CommandList>
        <CommandEmpty>
          <div className="py-6 text-center text-sm">
            <p className="text-muted-foreground">No suggestion matches “{query}”.</p>
            {query.trim() && (
              <button
                type="button"
                onClick={() => go(query)}
                className="mt-3 inline-flex items-center gap-2 text-primary hover:underline"
              >
                Jump to “{query.trim().toLowerCase().replace(/\s+/g, '-')}”
                <CornerDownLeft className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </CommandEmpty>
        <CommandGroup heading="Suggested reads">
          {SUGGESTIONS.map((s) => (
            <CommandItem key={s.slug} value={s.label} onSelect={() => go(s.slug)}>
              <Search className="mr-2 h-4 w-4" />
              <span>{s.label}</span>
              <span className="ml-auto text-xs text-muted-foreground">/{s.slug}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};

export default SearchDialog;
