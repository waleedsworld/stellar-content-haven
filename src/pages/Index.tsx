
import { useQuery } from '@tanstack/react-query';
import { fetchRecentBlogPosts } from '@/services/blogService';
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/hero/HeroSection';
import BlogCard from '@/components/blog/BlogCard';
import CardSkeleton from '@/components/blog/CardSkeleton';
import { Button } from '@/components/ui/button';
import { ArrowRight, Newspaper, RefreshCw, Inbox } from 'lucide-react';

const StateCard = ({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) => (
  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/40 p-12 text-center animate-fade-in">
    <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-background text-muted-foreground shadow-subtle">
      {icon}
    </div>
    <h3 className="font-display text-xl font-semibold">{title}</h3>
    <p className="mt-2 max-w-sm text-sm text-muted-foreground">{body}</p>
  </div>
);

const Index = () => {
  const { data: posts, isLoading, error } = useQuery({
    queryKey: ['recentPosts'],
    queryFn: fetchRecentBlogPosts,
  });

  const featuredPost = posts?.[0];
  const recentPosts = posts?.slice(1);

  return (
    <Layout>
      <HeroSection />

      {/* ── Featured ─────────────────────────────────────────── */}
      <section id="featured" className="border-t border-border/60 bg-accent/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="animate-slide-up">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Editor&apos;s pick</span>
              <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">Featured Content</h2>
              <p className="mt-2 text-muted-foreground">Explore our latest insights and articles.</p>
            </div>
            <Button asChild variant="outline" className="group animate-slide-up rounded-full">
              <a href="#recent" className="flex items-center gap-2">
                View all articles
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </div>

          {isLoading ? (
            <CardSkeleton variant="featured" />
          ) : error ? (
            <StateCard
              icon={<RefreshCw className="size-6" />}
              title="Unable to load content"
              body="Something went wrong reaching the server. Please refresh and try again in a moment."
            />
          ) : featuredPost ? (
            <BlogCard post={featuredPost} variant="featured" />
          ) : (
            <StateCard
              icon={<Inbox className="size-6" />}
              title="Nothing featured yet"
              body="New featured pieces will appear here as soon as they're published."
            />
          )}
        </div>
      </section>

      {/* ── Recent ───────────────────────────────────────────── */}
      <section id="recent" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 animate-slide-up">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Fresh off the press</span>
            <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">Recent Articles</h2>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[...Array(3)].map((_, i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          ) : error ? (
            <StateCard
              icon={<RefreshCw className="size-6" />}
              title="Unable to load content"
              body="Something went wrong reaching the server. Please refresh and try again in a moment."
            />
          ) : recentPosts?.length ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {recentPosts.map((post, index) => (
                <BlogCard key={post.id} post={post} index={index} />
              ))}
            </div>
          ) : (
            <StateCard
              icon={<Newspaper className="size-6" />}
              title="No articles found"
              body="Check back soon — new writing lands here regularly."
            />
          )}
        </div>
      </section>

      {/* ── About ────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-t border-border/60 bg-muted py-16 md:py-24 grain">
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="animate-slide-up font-display text-3xl font-semibold md:text-4xl">
              About Digital Software Planet
            </h2>
            <p className="animate-slide-up animate-delay-100 mt-6 text-lg text-pretty text-muted-foreground">
              We provide expert insights, analysis and resources for the ever-evolving
              world of software development — built to help professionals and enthusiasts
              stay ahead of the latest trends and innovations.
            </p>
            <Button asChild size="lg" className="animate-slide-up animate-delay-200 mt-8 rounded-full px-7">
              <a href="https://techrealm.pk" target="_blank" rel="noopener noreferrer">
                Learn more about techrealm.pk
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
