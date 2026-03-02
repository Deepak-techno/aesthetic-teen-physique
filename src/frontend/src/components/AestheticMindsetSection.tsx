import type { Variants } from "motion/react";
import { motion } from "motion/react";

const blocks = [
  {
    icon: "⏳",
    title: "Patience Over Perfection",
    body: "The teen years are the perfect time to build — but not because results come fast. They come RIGHT. A 16-year-old training naturally for 2 years will have better proportions, joint health, and muscle quality than someone who rushed it with shortcuts at 25. Trust the slow build. Every week you stay consistent, your body is quietly recomposing itself.",
  },
  {
    icon: "🌱",
    title: "Natural Growth Is a Superpower",
    body: "Testosterone and growth hormone are naturally elevated in your teen years. This means your body responds incredibly well to training stimulus without any supplements. The muscle you build now — built slowly, naturally — is dense, quality tissue that lasts decades. Shortcuts like steroids interrupt this natural hormonal environment and come with risks that last a lifetime.",
  },
  {
    icon: "🪞",
    title: "Healthy Body Image",
    body: "An aesthetic physique is a personal standard, not a social competition. Comparing your week-3 to someone's year-3 is one of the most common reasons teens quit. This site promotes training for your best self — not chasing someone else's highlight reel. A healthy body image means appreciating your progress, respecting the process, and treating your body with the care it deserves.",
  },
];

const stats = [
  {
    value: "8–9 hrs",
    label: "Sleep is when muscle actually grows",
  },
  {
    value: "3–4x / week",
    label: "Optimal training frequency for teens",
  },
  {
    value: "3–6 months",
    label: "When first real visible results appear with consistency",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function AestheticMindsetSection() {
  return (
    <section
      id="mindset"
      className="py-24 sm:py-32 bg-muted/10 relative overflow-hidden"
    >
      {/* Subtle decorative background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            oklch(0.65 0.12 72) 0px,
            oklch(0.65 0.12 72) 1px,
            transparent 1px,
            transparent 80px
          )`,
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-3xl section-heading-glow"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-4">
            Mind Before Muscle
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground mb-6 leading-[1.05]">
            The Aesthetic
            <br />
            <span className="italic text-muted-foreground">Mindset.</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Your body follows your mind. Before you ever see visible results,
            your daily choices — waking up and training, choosing the right
            foods, sleeping 8 hours, saying no to shortcuts — these{" "}
            <em className="text-foreground not-italic font-semibold">ARE</em>{" "}
            the transformation. The physical change is just the receipt.
          </p>
        </motion.div>

        {/* Editorial content blocks */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {blocks.map((block) => (
            <motion.div
              key={block.title}
              variants={itemVariants}
              className="premium-card border border-border bg-card p-7 flex flex-col gap-5"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-2xl flex-shrink-0">
                {block.icon}
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-foreground mb-3 leading-snug">
                  {block.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-muted-foreground leading-[1.75]">
                  {block.body}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-2xl border border-border bg-card overflow-hidden"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.value}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="px-8 py-8 text-center"
              >
                <p className="font-display text-3xl sm:text-4xl font-bold text-gold mb-2">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground leading-snug max-w-[180px] mx-auto">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
