
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';
import { BlogPost } from '@/services/blogService';
import { Card, CardContent } from '@/components/ui/card';
import { formatDate } from '@/lib/utils';

interface BlogCardProps {
  post: BlogPost;
  variant?: 'default' | 'featured';
  className?: string;
  index?: number;
}

const BlogCard = ({ post, variant = 'default', className = '', index = 0 }: BlogCardProps) => {
  const isFeatured = variant === 'featured';

  // Staggered entrance keyed off grid position
  const animationDelay = `animate-delay-${(index % 5) * 100}`;

  return (
    <Link
      to={`/${post.slug}`}
      className={`group block outline-none ${className}`}
      aria-label={post.title}
    >
      <Card
        className={`relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card
          shadow-subtle transition-all duration-500 ease-out
          will-reveal animate-reveal-up ${animationDelay}
          group-hover:-translate-y-1.5 group-hover:shadow-float group-hover:border-primary/30
          group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-background`}
      >
        <div className={`relative overflow-hidden bg-muted ${isFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
          <img
            src={post.imageUrl}
            alt={post.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform [transition-duration:900ms] ease-out group-hover:scale-[1.06]"
            loading="lazy"
            decoding="async"
            width={isFeatured ? 1200 : 800}
            height={isFeatured ? 675 : 600}
          />
          {/* Legibility + reveal wash */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

          {/* Eyebrow chip */}
          <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-white/25 bg-black/35 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/95 backdrop-blur-md">
            {isFeatured ? 'Featured' : 'Article'}
          </span>

          {/* Corner action affordance */}
          <span className="absolute bottom-4 right-4 flex size-9 translate-y-2 items-center justify-center rounded-full bg-white/95 text-black opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="size-4" />
          </span>
        </div>

        <CardContent className={`flex flex-1 flex-col ${isFeatured ? 'p-6' : 'p-5'}`}>
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <time dateTime={post.timestamp}>{formatDate(post.timestamp)}</time>
            <span className="text-border">•</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3" />
              {post.readingTime}
            </span>
          </div>

          <h3
            className={`mt-3 font-display font-semibold leading-snug tracking-tight text-balance
              transition-colors duration-300 group-hover:text-primary line-clamp-2
              ${isFeatured ? 'text-2xl md:text-[1.7rem]' : 'text-lg'}`}
          >
            {post.title}
          </h3>

          <p className={`mt-2 text-pretty text-sm leading-relaxed text-muted-foreground ${isFeatured ? 'line-clamp-3' : 'line-clamp-2'}`}>
            {post.description}
          </p>

          <div className="mt-4 flex items-center gap-1.5 pt-1 text-sm font-semibold text-primary">
            <span
              className="bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_2px]"
              style={{ backgroundImage: 'linear-gradient(hsl(var(--brand)), hsl(var(--brand)))' }}
            >
              Read article
            </span>
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default BlogCard;
