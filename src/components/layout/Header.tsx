import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { BookMarked, Menu, Search, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import SearchDialog from "@/components/blog/SearchDialog";
import { useBookmarks } from "@/hooks/use-bookmarks";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { count: bookmarkCount } = useBookmarks();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keep the mobile menu from getting "stuck" open: close it on Escape and
  // whenever the viewport grows to the desktop breakpoint (e.g. on rotate).
  useEffect(() => {
    if (!isMenuOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    const mql = window.matchMedia('(min-width: 768px)');
    const onDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setIsMenuOpen(false);
    };

    document.addEventListener('keydown', onKey);
    mql.addEventListener('change', onDesktop);
    return () => {
      document.removeEventListener('keydown', onKey);
      mql.removeEventListener('change', onDesktop);
    };
  }, [isMenuOpen]);

  const openSearch = () => {
    setIsMenuOpen(false);
    setIsSearchOpen(true);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/70 backdrop-blur-xl border-b border-border/60 py-3 shadow-subtle'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="group text-foreground font-display font-semibold text-xl flex items-center gap-2.5 transition-opacity hover:opacity-90"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-brand text-primary-foreground text-[0.8rem] font-bold tracking-tight shadow-glow transition-transform duration-300 group-hover:-rotate-6">
              DSP
            </span>
            <span className="hidden tracking-tight md:inline">Digital Software Planet</span>
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center space-x-1">
            <Button variant="ghost" asChild>
              <Link to="/">Home</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link to="/blog">Blog</Link>
            </Button>
            <Button variant="ghost" asChild className="relative">
              <Link to="/bookmarks" className="flex items-center gap-2">
                Reading List
                {bookmarkCount > 0 && (
                  <span className="min-w-5 h-5 px-1.5 rounded-full bg-primary text-primary-foreground text-xs font-medium flex items-center justify-center">
                    {bookmarkCount}
                  </span>
                )}
              </Link>
            </Button>
            <Button variant="ghost" asChild>
              <a href="https://techrealm.pk" target="_blank" rel="noopener noreferrer">
                About
              </a>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="ml-2"
              onClick={openSearch}
              aria-label="Search articles"
            >
              <Search className="h-4 w-4" />
              <span className="sr-only">Search</span>
            </Button>
            <ThemeToggle className="ml-1" />
          </nav>

          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              asChild
              aria-label="Reading list"
              className="relative"
            >
              <Link to="/bookmarks">
                <BookMarked className="h-5 w-5" />
                {bookmarkCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 min-w-4 h-4 px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-medium flex items-center justify-center">
                    {bookmarkCount}
                  </span>
                )}
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={openSearch}
              aria-label="Search articles"
            >
              <Search className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
              <span className="sr-only">Menu</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div id="mobile-menu" className="md:hidden bg-background/98 backdrop-blur-md border-b border-border animate-fade-in">
          <nav aria-label="Mobile" className="container mx-auto px-4 py-4 flex flex-col space-y-2">
            <Button variant="ghost" asChild className="justify-start">
              <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
            </Button>
            <Button variant="ghost" asChild className="justify-start">
              <Link to="/blog" onClick={() => setIsMenuOpen(false)}>Blog</Link>
            </Button>
            <Button variant="ghost" asChild className="justify-start">
              <Link
                to="/bookmarks"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-2"
              >
                <BookMarked className="h-4 w-4" />
                Reading List
                {bookmarkCount > 0 && (
                  <span className="ml-auto min-w-5 h-5 px-1.5 rounded-full bg-primary text-primary-foreground text-xs font-medium flex items-center justify-center">
                    {bookmarkCount}
                  </span>
                )}
              </Link>
            </Button>
            <Button variant="ghost" asChild className="justify-start">
              <a
                href="https://techrealm.pk"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </a>
            </Button>
            <div className="pt-2">
              <Button variant="outline" className="w-full justify-start" onClick={openSearch}>
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
          </nav>
        </div>
      )}

      <SearchDialog open={isSearchOpen} onOpenChange={setIsSearchOpen} />
    </header>
  );
};

export default Header;
