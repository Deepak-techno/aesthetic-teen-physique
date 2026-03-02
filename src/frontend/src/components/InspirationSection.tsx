import { useInView } from "@/hooks/useInView";
import { quotes } from "@/lib/fitnessData";
import { motion } from "motion/react";

function YouTubeCard({
  title,
  channel,
  embedUrl,
  delay,
}: {
  title: string;
  channel: string;
  embedUrl: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className="premium-card border border-border bg-card overflow-hidden"
    >
      <div className="aspect-video w-full">
        <iframe
          width="100%"
          height="100%"
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
          className="border-0"
        />
      </div>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-1">
          {channel}
        </p>
        <h3 className="font-bold text-foreground">{title}</h3>
      </div>
    </motion.div>
  );
}

function QuoteCard({
  quote,
  index,
}: { quote: (typeof quotes)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="quote-card premium-card border border-border bg-card p-7 min-h-[140px] flex flex-col justify-between"
    >
      <p className="font-display text-lg sm:text-xl italic font-bold text-foreground leading-snug relative z-10">
        "{quote.text}"
      </p>
      <p className="text-[10px] text-gold font-semibold uppercase tracking-[0.2em] mt-5">
        — {quote.author}
      </p>
    </motion.div>
  );
}

export function InspirationSection() {
  const { ref, inView } = useInView();

  return (
    <section
      id="inspiration"
      className="py-24 sm:py-32 bg-muted/20"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: heading + decorative image + quotes */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="mb-12 section-heading-glow"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-4">
                Stay Motivated
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground mb-5 leading-[1.05]">
                The mindset
                <br />
                <span className="italic text-muted-foreground">
                  is the muscle.
                </span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Every great physique was built in the quiet moments — when
                nobody was watching and discipline showed up anyway. The
                creators below have spent years breaking down the science of
                natural aesthetics into content that actually helps. Let their
                work educate and inspire, not compare or pressure.
              </p>
            </motion.div>

            {/* Decorative pull-up image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="rounded-2xl overflow-hidden mb-8 aspect-video"
            >
              <img
                src="/assets/generated/inspiration-pullup.dim_800x600.jpg"
                alt="Teen doing pull-up at golden hour"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>

            {/* Quotes grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {quotes.map((quote, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: static quotes list
                <QuoteCard key={i} quote={quote} index={i} />
              ))}
            </div>
          </div>

          {/* Right: YouTube embeds */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-6">
                Featured Creators
              </p>
            </motion.div>
            <YouTubeCard
              title="Complete Calisthenics Workout – No Equipment"
              channel="Chris Heria"
              embedUrl="https://www.youtube.com/embed/yfkEiXaGLN4"
              delay={0.1}
            />
            <YouTubeCard
              title="The Most Effective Science-Based Full Body Workout"
              channel="Jeremy Ethier"
              embedUrl="https://www.youtube.com/embed/qCNhQEbUMds"
              delay={0.2}
            />
            <YouTubeCard
              title="Beginner Calisthenics – Get Started Right"
              channel="Calisthenics Movement"
              embedUrl="https://www.youtube.com/embed/1f8yoFFdkcY"
              delay={0.3}
            />
            <YouTubeCard
              title="How to Get Your First Pull-Up"
              channel="FitnessFAQs"
              embedUrl="https://www.youtube.com/embed/2QkEN4n90so"
              delay={0.4}
            />
            <YouTubeCard
              title="Push-Ups Every Day – What Happens?"
              channel="Hybrid Calisthenics"
              embedUrl="https://www.youtube.com/embed/IODxDxX7oi4"
              delay={0.5}
            />

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="p-6 rounded-2xl border border-amber-500/20 bg-amber-500/5"
            >
              <p className="text-sm text-muted-foreground leading-relaxed">
                🎯{" "}
                <strong className="text-foreground">
                  These creators changed thousands of lives.
                </strong>{" "}
                They share one common message: natural, consistent, patient
                training beats shortcuts every time. Let their content inspire —
                not pressure — you.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
