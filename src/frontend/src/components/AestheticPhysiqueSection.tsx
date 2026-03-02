import { aestheticScienceFacts, mythsData } from "@/lib/fitnessData";
import type { Variants } from "motion/react";
import { motion } from "motion/react";

const proportions = [
  {
    label: "Shoulder-to-Waist Ratio",
    value: "1.6 : 1",
    description:
      "Wide shoulders, narrow waist = the golden V-taper. This is the single most recognisable trait of an aesthetic physique.",
    icon: "📐",
  },
  {
    label: "Body Fat Range",
    value: "10–15%",
    description:
      "This range reveals muscle definition without looking depleted or unhealthy. Sustainable and achievable through diet + training.",
    icon: "🎯",
  },
  {
    label: "Symmetry First",
    value: "50 / 50",
    description:
      "Both sides of your body should look equally developed. Avoid dominant-side imbalances — they're more noticeable than low body fat.",
    icon: "⚖️",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export function AestheticPhysiqueSection() {
  return (
    <section id="aesthetic-physique" className="py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-3xl section-heading-glow"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-4">
            The Science of Form
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground mb-6 leading-[1.05]">
            What Is An
            <br />
            <span className="italic text-muted-foreground">
              Aesthetic Physique?
            </span>
          </h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed max-w-2xl">
            <p>
              An aesthetic physique isn't about size — it's about{" "}
              <strong className="text-foreground">
                proportions, symmetry, and the V-taper shape
              </strong>
              . The silhouette where broad shoulders taper to a narrow waist,
              paired with visible muscle definition and low body fat.
            </p>
            <p>
              It's NOT about being the biggest person in the room, but the most{" "}
              <strong className="text-foreground">
                balanced and proportional
              </strong>
              . A lean 160 lbs with great proportions looks far more impressive
              than a bulky 200 lbs with poor symmetry.
            </p>
            <p>
              For teens, this is the natural sweet spot. Your hormones, recovery
              ability, and muscle responsiveness are at their peak right now.
              Training smart — not hard — is how you lock in results that last.
            </p>
          </div>
        </motion.div>

        {/* Proportions breakdown */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20"
        >
          {proportions.map((item) => (
            <motion.div
              key={item.label}
              variants={cardVariants}
              className="premium-card border border-border bg-card p-6 flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold mb-2">
                    {item.label}
                  </p>
                  <p className="font-display text-3xl font-bold text-foreground">
                    {item.value}
                  </p>
                </div>
                <span className="text-3xl flex-shrink-0">{item.icon}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Muscle Science grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-4">
            Muscle Architecture
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-8 leading-tight">
            The 5 Muscles That Define
            <br />
            <span className="italic text-muted-foreground">
              an Aesthetic Physique
            </span>
          </h3>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10"
        >
          {aestheticScienceFacts.map((fact) => (
            <motion.div
              key={fact.muscle}
              variants={cardVariants}
              className="premium-card border border-border bg-card p-5 flex flex-col gap-3"
            >
              <h4 className="font-bold text-foreground text-sm leading-tight">
                {fact.muscle}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed flex-1">
                {fact.role}
              </p>
              <div className="pt-2 border-t border-border">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold mb-1">
                  Train it with
                </p>
                <p className="text-xs text-foreground font-medium">
                  {fact.exercise}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Callout box */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-24 p-6 sm:p-8 rounded-2xl border border-amber-500/30 bg-amber-500/5 relative overflow-hidden"
        >
          <div
            className="absolute inset-0 opacity-5"
            style={{
              background:
                "radial-gradient(ellipse 60% 60% at 80% 50%, oklch(0.75 0.15 72) 0%, transparent 70%)",
            }}
          />
          <p className="relative text-sm sm:text-base text-foreground leading-relaxed text-center max-w-2xl mx-auto">
            💪 <strong>The good news?</strong> Every one of these muscle groups
            can be trained at home with zero equipment. That's exactly what this
            site is built for — turning your bedroom floor into the foundation
            of your best physique.
          </p>
        </motion.div>

        {/* Myths Debunked */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-4">
            Setting the Record Straight
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-3 leading-tight">
            Common Myths
            <br />
            <span className="italic text-muted-foreground">Debunked.</span>
          </h3>
          <p className="text-muted-foreground text-sm max-w-lg leading-relaxed mb-10">
            The fitness industry is full of misinformation. Here's what actually
            matters for building an aesthetic physique as a teen.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {mythsData.map((item) => (
            <motion.div
              key={item.myth}
              variants={cardVariants}
              className="premium-card border border-border bg-card p-6 flex flex-col gap-3"
            >
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center">
                  <span className="text-red-400 text-[10px] font-bold">✕</span>
                </span>
                <p className="text-sm text-muted-foreground line-through leading-relaxed">
                  {item.myth}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                  <span className="text-emerald-400 text-[10px] font-bold">
                    ✓
                  </span>
                </span>
                <p className="text-sm text-foreground font-medium leading-relaxed">
                  {item.reality}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
