/**
 * A shimmering placeholder that mirrors the BlogCard layout so the grid never
 * collapses or flashes while content loads. Uses the `.shimmer` sweep utility.
 */
interface CardSkeletonProps {
  variant?: 'default' | 'featured';
}

const CardSkeleton = ({ variant = 'default' }: CardSkeletonProps) => {
  const isFeatured = variant === 'featured';

  return (
    <div
      className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-subtle"
      aria-hidden="true"
    >
      <div className={`shimmer ${isFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'}`} />
      <div className={`${isFeatured ? 'p-6' : 'p-5'} space-y-4`}>
        <div className="flex items-center gap-3">
          <div className="shimmer h-4 w-20 rounded-full" />
          <div className="shimmer h-4 w-16 rounded-full" />
        </div>
        <div className="space-y-2">
          <div className={`shimmer rounded-md ${isFeatured ? 'h-7' : 'h-5'} w-11/12`} />
          <div className={`shimmer rounded-md ${isFeatured ? 'h-7' : 'h-5'} w-2/3`} />
        </div>
        <div className="space-y-2 pt-1">
          <div className="shimmer h-3.5 w-full rounded-full" />
          <div className="shimmer h-3.5 w-5/6 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default CardSkeleton;
