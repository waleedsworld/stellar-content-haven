/**
 * A keyboard-only "skip to main content" link. It is visually hidden until it
 * receives focus (the first Tab press on a fresh page load), letting keyboard
 * and screen-reader users jump straight past the header/navigation to the page
 * body — a WCAG 2.4.1 (Bypass Blocks) requirement.
 */
const SkipToContent = () => (
  <a
    href="#main-content"
    className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
  >
    Skip to main content
  </a>
);

export default SkipToContent;
