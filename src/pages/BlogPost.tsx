import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchBlogPost } from '@/services/blogService';
import Layout from '@/components/layout/Layout';
import MarkdownRenderer from '@/components/blog/MarkdownRenderer';
import ReadingProgress from '@/components/blog/ReadingProgress';
import BookmarkButton from '@/components/blog/BookmarkButton';
import TableOfContents from '@/components/blog/TableOfContents';
import { formatDate } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ExternalLink } from 'lucide-react';

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const { 
    data: post, 
    isLoading, 
    error 
  } = useQuery({
    queryKey: ['blogPost', slug],
    queryFn: () => fetchBlogPost(slug || ''),
    enabled: !!slug,
  });

  // Set page title, meta description, canonical URL and structured data
  useEffect(() => {
    // Create or reuse a meta tag (by name or property)
    const createMetaTag = (name: string, property?: string) => {
      const selector = property
        ? `meta[property="${property}"]`
        : `meta[name="${name}"]`;

      let tag = document.querySelector(selector) as HTMLMetaElement;

      if (!tag) {
        tag = document.createElement('meta');
        if (property) {
          tag.setAttribute('property', property);
        } else {
          tag.setAttribute('name', name);
        }
        document.head.appendChild(tag);
      }

      return tag;
    };

    // Create or reuse a <link rel="..."> element
    const createLinkTag = (rel: string) => {
      let tag = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement;
      if (!tag) {
        tag = document.createElement('link');
        tag.setAttribute('rel', rel);
        document.head.appendChild(tag);
      }
      return tag;
    };

    const JSONLD_ID = 'article-jsonld';

    if (post) {
      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      const canonicalUrl = `${origin}/${post.slug}`;

      // Document title
      document.title = post.title;

      // Description
      createMetaTag('description').setAttribute('content', post.description || '');

      // Canonical
      createLinkTag('canonical').setAttribute('href', canonicalUrl);

      // Open Graph — treat an article as an article
      createMetaTag('og:title', 'og:title').setAttribute('content', post.title);
      createMetaTag('og:description', 'og:description').setAttribute('content', post.description || '');
      createMetaTag('og:type', 'og:type').setAttribute('content', 'article');
      createMetaTag('og:url', 'og:url').setAttribute('content', canonicalUrl);
      if (post.imageUrl) {
        createMetaTag('og:image', 'og:image').setAttribute('content', post.imageUrl);
      }
      if (post.timestamp) {
        createMetaTag('article:published_time', 'article:published_time').setAttribute('content', post.timestamp);
      }
      createMetaTag('article:author', 'article:author').setAttribute('content', post.author || 'techrealm.pk');

      // Twitter
      createMetaTag('twitter:card').setAttribute('content', 'summary_large_image');
      createMetaTag('twitter:title').setAttribute('content', post.title);
      createMetaTag('twitter:description').setAttribute('content', post.description || '');
      if (post.imageUrl) {
        createMetaTag('twitter:image').setAttribute('content', post.imageUrl);
      }

      // Article structured data (JSON-LD)
      let jsonld = document.getElementById(JSONLD_ID) as HTMLScriptElement | null;
      if (!jsonld) {
        jsonld = document.createElement('script');
        jsonld.type = 'application/ld+json';
        jsonld.id = JSONLD_ID;
        document.head.appendChild(jsonld);
      }
      jsonld.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.description || '',
        image: post.imageUrl ? [post.imageUrl] : undefined,
        datePublished: post.timestamp || undefined,
        dateModified: post.timestamp || undefined,
        author: { '@type': 'Organization', name: post.author || 'techrealm.pk' },
        publisher: {
          '@type': 'Organization',
          name: 'Digital Software Planet',
          logo: { '@type': 'ImageObject', url: `${origin}/icon-512.png` },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
      });
    }

    return () => {
      // Reset title and site-level meta on unmount
      document.title = 'Digital Software Planet';

      const metaDescription = document.querySelector('meta[name="description"]');
      metaDescription?.setAttribute('content', 'A fast, clean reading experience for Digital Software Planet.');

      document.querySelector('meta[property="og:title"]')?.setAttribute('content', 'Digital Software Planet');
      document.querySelector('meta[property="og:description"]')?.setAttribute('content', 'Insights and innovations from the digital software world.');
      document.querySelector('meta[property="og:type"]')?.setAttribute('content', 'website');
      document.querySelector('meta[property="og:url"]')?.setAttribute('content', `${typeof window !== 'undefined' ? window.location.origin : ''}/`);
      document.querySelector('meta[property="og:image"]')?.setAttribute('content', `${typeof window !== 'undefined' ? window.location.origin : ''}/og-image.png`);

      const canonical = document.querySelector('link[rel="canonical"]');
      canonical?.setAttribute('href', `${typeof window !== 'undefined' ? window.location.origin : ''}/`);

      // Remove article-only tags so they don't leak onto the home page
      document.querySelector('meta[property="article:published_time"]')?.remove();
      document.querySelector('meta[property="article:author"]')?.remove();
      document.getElementById('article-jsonld')?.remove();
    };
  }, [post]);

  // Redirect to home if post not found
  useEffect(() => {
    if (!isLoading && !post && error) {
      navigate('/');
    }
  }, [post, isLoading, error, navigate]);

  if (isLoading) {
    return (
      <Layout>
        <article className="container mx-auto px-4 py-8 md:py-12">
          <div className="max-w-3xl mx-auto">
            <Button 
              variant="ghost" 
              size="sm" 
              className="mb-6"
              onClick={() => navigate('/')}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to home
            </Button>
            
            <Skeleton className="h-12 w-3/4 mb-4" />
            <div className="flex items-center gap-2 mb-8">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-5 w-5 rounded-full" />
              <Skeleton className="h-5 w-20" />
            </div>
            
            <Skeleton className="h-[30vh] w-full mb-8" />
            
            <div className="space-y-4">
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-5/6" />
              <Skeleton className="h-6 w-4/6" />
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-3/6" />
            </div>
          </div>
        </article>
      </Layout>
    );
  }

  if (!post) {
    return null; // Will redirect in the useEffect above
  }

  return (
    <Layout>
      <ReadingProgress />
      <TableOfContents />
      <article className="container mx-auto px-4 py-8 md:py-12 animate-fade-in">
        <div className="max-w-3xl mx-auto">
          <Button 
            variant="ghost" 
            size="sm" 
            className="mb-6"
            onClick={() => navigate('/')}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to home
          </Button>
          
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand">
            Article
          </span>

          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-balance mb-5">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <time dateTime={post.timestamp}>
                {formatDate(post.timestamp)}
              </time>
              <span className="text-border">•</span>
              <span>{post.readingTime}</span>
              <span className="text-border">•</span>
              <span>By {post.author}</span>
            </div>
            <BookmarkButton
              article={{
                slug: post.slug,
                title: post.title,
                description: post.description,
                readingTime: post.readingTime,
                timestamp: post.timestamp,
              }}
            />
          </div>

          {post.imageUrl && (
            <div className="relative aspect-video mb-10 overflow-hidden rounded-2xl shadow-elevated ring-1 ring-border/60">
              <img
                src={post.imageUrl}
                alt={post.title}
                width={1200}
                height={675}
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent" />
            </div>
          )}
          
          <MarkdownRenderer content={post.content} />
          
          {post.sourceUrl && (
            <div className="mt-10 pt-6 border-t">
              <a 
                href={post.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"
              >
                View original source
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </div>
          )}
        </div>
      </article>
    </Layout>
  );
};

export default BlogPost;
