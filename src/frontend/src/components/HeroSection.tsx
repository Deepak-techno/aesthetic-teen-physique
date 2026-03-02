import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";

export function HeroSection() {
  const scrollToWorkouts = () => {
    document.querySelector("#workouts")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-pushup.dim_1920x1080.jpg"
          alt="Teen doing push-ups in golden sunlight"
          className="w-full h-full object-cover object-center scale-105"
          loading="eager"
        />

        {/* Cinematic layered overlays */}
        {/* Base darkening */}
        <div className="absolute inset-0 bg-black/55" />
        {/* Vignette: bright center, dark edges — classic cinematic look */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 50% 45%, transparent 30%, rgba(0,0,0,0.55) 100%)",
          }}
        />
        {/* Bottom gradient for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
        {/* Warm cinematic color grade: subtle amber cast at bottom */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "linear-gradient(to top, oklch(0.45 0.08 55 / 0.4) 0%, transparent 40%)",
          }}
        />
        {/* Film grain */}
        <div
          className="absolute inset-0 opacity-[0.18] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "256px 256px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 sm:px-10 lg:px-16 max-w-[1400px] mx-auto">
        <div className="max-w-5xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.05 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="h-px w-8 bg-amber-400/60" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-amber-300/70">
              Natural · Disciplined · Aesthetic
            </p>
          </motion.div>

          {/* Main headline — cinematic stacked layout */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold leading-[0.92] tracking-tight mb-8"
            style={{ textShadow: "0 4px 32px rgba(0,0,0,0.5)" }}
          >
            {/* Line 1 */}
            <span className="block text-[clamp(3.5rem,10vw,7.5rem)] text-white/90">
              Build Your
            </span>
            {/* Line 2 — the hero word */}
            <span
              className="block text-[clamp(4.5rem,13vw,10rem)] italic"
              style={{
                background:
                  "linear-gradient(118deg, #f5f0e8 0%, #e8d5a0 35%, #c9a84c 65%, #f5e5b0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                filter: "drop-shadow(0 0 40px oklch(0.72 0.14 72 / 0.35))",
              }}
            >
              Aesthetic
            </span>
            {/* Line 3 */}
            <span className="block text-[clamp(3.5rem,10vw,7.5rem)] text-white/90">
              Body Naturally.
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg lg:text-xl text-white/50 font-light tracking-[0.05em] mb-10 max-w-md"
          >
            No steroids. No ego lifting. Just discipline.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex flex-col sm:flex-row items-start gap-4"
          >
            <Button
              onClick={scrollToWorkouts}
              size="lg"
              className="px-8 py-4 h-auto text-sm font-bold rounded-full bg-amber-500 hover:bg-amber-400 text-black border-none tracking-wide uppercase shadow-lg shadow-amber-500/30 transition-all duration-300 hover:shadow-amber-500/50 hover:scale-[1.03] active:scale-[0.98]"
            >
              Start My Transformation
            </Button>
            <button
              type="button"
              onClick={() =>
                document
                  .querySelector("#dashboard")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-2 py-4 text-sm text-white/40 hover:text-white/70 transition-colors underline underline-offset-4 decoration-white/20"
            >
              View my progress →
            </button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.85 }}
            className="flex items-center gap-10 mt-20"
          >
            {/* Divider line */}
            <div className="h-px flex-1 max-w-[60px] bg-white/15" />
            {[
              { value: "100%", label: "Natural" },
              { value: "Home", label: "Workouts" },
              { value: "Teen", label: "Focused" },
              { value: "0", label: "Equipment" },
            ].map((stat, i) => (
              <div key={stat.label} className="flex items-center gap-10">
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-white/75 font-display">
                    {stat.value}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-white/35 mt-0.5">
                    {stat.label}
                  </div>
                </div>
                {i < 3 && <div className="h-6 w-px bg-white/10" />}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="absolute bottom-8 right-8 sm:right-12 z-10 flex flex-col items-center gap-2"
      >
        <div className="h-10 w-px bg-white/20" />
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 2.5,
            ease: "easeInOut",
          }}
        >
          <ChevronDown className="h-4 w-4 text-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
