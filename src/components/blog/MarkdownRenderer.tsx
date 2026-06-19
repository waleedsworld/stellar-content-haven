
import { useEffect, useRef } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

const MarkdownRenderer = ({ content, className = '' }: MarkdownRendererProps) => {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const renderMarkdown = async () => {
      if (contentRef.current) {
        // Configure marked options with valid properties according to MarkedOptions type
        marked.setOptions({
          breaks: true,
          gfm: true,
          // Note: We're removing 'headerIds', 'tables', and 'mangle' as they don't exist in MarkedOptions type
          // Tables will still be rendered as gfm is set to true (GitHub Flavored Markdown)
        });

        try {
          // Convert markdown to HTML and sanitize
          const rawHtml = await marked.parse(content);
          const sanitizedHtml = DOMPurify.sanitize(rawHtml);
          
          // Set the inner HTML
          contentRef.current.innerHTML = sanitizedHtml;

          // Perf + a11y: defer off-screen article images and let the browser
          // decode them off the main thread. Any image the author left without
          // alt text gets an empty alt so screen readers skip it as decorative
          // rather than announcing a raw URL.
          const images = contentRef.current.querySelectorAll('img');
          images.forEach((img) => {
            if (!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');
            if (!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
            if (!img.hasAttribute('alt')) img.setAttribute('alt', '');
          });

          // Security + a11y: harden external links against reverse-tabnabbing.
          const links = contentRef.current.querySelectorAll('a[href^="http"]');
          links.forEach((a) => {
            a.setAttribute('rel', 'noopener noreferrer');
          });

          // Add some basic styling for tables if they exist
          const tables = contentRef.current.querySelectorAll('table');
          if (tables.length > 0) {
            tables.forEach(table => {
              table.classList.add('w-full', 'border-collapse', 'my-4');

              // Wrap wide tables so they scroll inside their own container on
              // narrow screens instead of overflowing the whole page.
              if (!table.parentElement?.classList.contains('table-scroll')) {
                const wrapper = document.createElement('div');
                wrapper.className = 'table-scroll';
                table.parentNode?.insertBefore(wrapper, table);
                wrapper.appendChild(table);
              }

              // Style table headers
              const headers = table.querySelectorAll('th');
              headers.forEach(header => {
                header.classList.add('border', 'p-2', 'bg-muted', 'text-left');
              });

              // Style table cells
              const cells = table.querySelectorAll('td');
              cells.forEach(cell => {
                cell.classList.add('border', 'p-2');
              });
            });
          }

          // Make embedded images responsive and lazy-loaded so a large image
          // referenced in markdown can never blow out the mobile layout.
          contentRef.current.querySelectorAll('img').forEach(img => {
            img.classList.add('max-w-full', 'h-auto');
            img.setAttribute('loading', 'lazy');
            img.setAttribute('decoding', 'async');
          });
        } catch (error) {
          console.error('Error parsing markdown:', error);
          if (contentRef.current) {
            contentRef.current.innerHTML = '<p>Error rendering content</p>';
          }
        }
      }
    };

    renderMarkdown();
  }, [content]);

  return (
    <div 
      ref={contentRef} 
      className={`prose prose-lg prose-neutral dark:prose-invert mx-auto ${className}`}
    />
  );
};

export default MarkdownRenderer;
