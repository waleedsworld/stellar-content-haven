import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Menu, Search, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import SearchDialog from "@/components/blog/SearchDialog";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openSearch = () => {
    setIsMenuOpen(false);
    setIsSearchOpen(true);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-md border-b border-border/50 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="text-foreground font-display font-medium text-xl flex items-center gap-2 transition-opacity hover:opacity-80"
          >
            <span className="bg-primary text-primary-foreground size-8 rounded-md flex items-center justify-center">
              DSP
            </span>
            <span className="hidden md:inline">Digital Software Planet</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-1">
            <Button variant="ghost" asChild>
              <Link to="/">Home</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link to="/blog">Blog</Link>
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
        <div className="md:hidden bg-background/98 backdrop-blur-md border-b border-border animate-fade-in">
          <nav className="container mx-auto px-4 py-4 flex flex-col space-y-2">
            <Button variant="ghost" asChild className="justify-start">
              <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
            </Button>
            <Button variant="ghost" asChild className="justify-start">
              <Link to="/blog" onClick={() => setIsMenuOpen(false)}>Blog</Link>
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
