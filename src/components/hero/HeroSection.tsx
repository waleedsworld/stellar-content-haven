import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useVariant } from '@/hooks/use-variant';

/**
 * Control hero (variant A) — centered, understated. This is the original
 * landing treatment and the default whenever no `?variant=b` is present.
 */
const HeroVariantA = () => (
  <section className="relative overflow-hidden grain" data-hero-variant="a">
    <div className="absolute inset-0 bg-aurora animate-aurora-drift pointer-events-none" />
    <div className="absolute inset-0 bg-dotgrid opacity-60 pointer-events-none [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]" />
    <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

    <div className="container relative z-10 mx-auto px-4 py-20 md:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <span className="will-reveal animate-reveal-up inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground shadow-subtle backdrop-blur">
          <Sparkles className="size-3.5 text-brand" />
          Insights from the software world
        </span>

        <h1 className="will-reveal animate-reveal-up animate-delay-100 mt-7 font-display text-5xl font-semibold leading-[1.03] tracking-tight text-balance md:text-6xl lg:text-7xl">
          Digital Software <span className="gradient-text">Planet</span>
        </h1>

        <p className="will-reveal animate-reveal-up animate-delay-200 mx-auto mt-6 max-w-xl text-lg text-pretty text-muted-foreground md:text-xl">
          A calm, fast reading experience for deep-dives on software
          development, digital transformation and the trends shaping technology.
        </p>

        <div className="will-reveal animate-reveal-up animate-delay-300 mt-9 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="group rounded-full px-7 shadow-glow">
            <a href="#featured" className="flex items-center gap-2">
              Latest Articles
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full px-7 backdrop-blur">
            <a href="https://techrealm.pk" target="_blank" rel="noopener noreferrer">
              About techrealm.pk
            </a>
          </Button>
        </div>
      </div>
    </div>
  </section>
);

/**
 * Experiment hero (variant B) — left-aligned, split layout with an eyebrow
 * badge, a benefit-led headline, a primary "Start reading" CTA and a set of
 * decorative stat cards. Deliberately distinct in copy, layout and CTA so the
 * A/B contrast is measurable.
 */
const HeroVariantB = () => (
  <section className="relative overflow-hidden border-b border-border/50" data-hero-variant="b">
    <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-background to-accent/40 pointer-events-none" />
    <div
      className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl pointer-events-none"
      aria-hidden="true"
    />
    <div className="container px-4 py-20 md:py-28 mx-auto relative z-10">
      <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center">
        <div className="animate-fade-in">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            Fresh writing on modern software
          </span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-6 leading-[1.05]">
            Sharper insight for the people who build software.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl">
            Deep dives, practical analysis, and the trends shaping development —
            distilled into articles you can actually use.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg" className="rounded-full px-7 group">
              <a href="#featured" className="flex items-center gap-2">
                Start reading
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button asChild variant="ghost" size="lg" className="rounded-full px-6">
              <a href="#recent">Browse recent</a>
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 animate-slide-up">
          {[
            { label: 'Latest', value: 'Featured', hint: 'Handpicked read' },
            { label: 'Topics', value: 'Software', hint: 'Dev & product' },
            { label: 'Format', value: 'Long-form', hint: 'No fluff' },
            { label: 'From', value: 'techrealm', hint: 'Since day one' },
          ].map((card) => (
            <div
              key={card.label}
              className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-5 shadow-sm"
            >
              <div className="text-xs uppercase tracking-wide text-muted-foreground mb-1">
                {card.label}
              </div>
              <div className="font-display text-xl font-medium">{card.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{card.hint}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/**
 * A/B hero switcher. Renders variant B when the URL carries `?variant=b`,
 * otherwise falls back to the control (variant A).
 */
const HeroSection = () => {
  const variant = useVariant();
  return variant === 'b' ? <HeroVariantB /> : <HeroVariantA />;
};

export default HeroSection;
