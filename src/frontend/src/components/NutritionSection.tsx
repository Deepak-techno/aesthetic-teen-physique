import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/useInView";
import { mealCards } from "@/lib/fitnessData";
import { Droplets, ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

function HydrationTracker() {
  const today = new Date().toISOString().split("T")[0];
  const storageKey = `atp_hydration_${today}`;

  const [glasses, setGlasses] = useState<number>(() => {
    try {
      return Number.parseInt(localStorage.getItem(storageKey) ?? "0", 10);
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, glasses.toString());
    } catch {
      // silently fail
    }
  }, [glasses, storageKey]);

  const handleGlassClick = (index: number) => {
    setGlasses(glasses === index + 1 ? index : index + 1);
  };

  return (
    <div className="premium-card border border-border bg-card p-6">
      <div className="flex items-center gap-3 mb-5">
        <Droplets className="h-5 w-5 text-blue-400" />
        <h3 className="font-bold text-foreground">Daily Hydration</h3>
        <span className="ml-auto text-sm font-mono font-bold text-blue-400">
          {glasses}/8 glasses
        </span>
      </div>

      <div className="flex gap-2 flex-wrap mb-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <button
            // biome-ignore lint/suspicious/noArrayIndexKey: water glasses are positional
            key={i}
            type="button"
            onClick={() => handleGlassClick(i)}
            aria-label={`Glass ${i + 1}${i < glasses ? " (filled)" : " (empty)"}`}
            className={`w-10 h-14 rounded-xl border-2 transition-all duration-300 relative overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              i < glasses
                ? "border-blue-400 bg-blue-400/10"
                : "border-border bg-muted/30 hover:border-blue-300/50"
            }`}
          >
            {i < glasses && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: "70%" }}
                className="absolute bottom-0 left-0 right-0 bg-blue-400/40 rounded-b-lg water-fill"
              />
            )}
            <span className="relative z-10 text-sm">💧</span>
          </button>
        ))}
      </div>

      <p className="text-xs text-muted-foreground">
        {glasses >= 8
          ? "🎉 Goal reached! Great hydration today."
          : `${8 - glasses} more glasses to reach your daily goal. Click to track.`}
      </p>
    </div>
  );
}

export function NutritionSection() {
  const { ref, inView } = useInView();

  return (
    <section
      id="nutrition"
      className="py-24 sm:py-32 bg-muted/20"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="mb-12 section-heading-glow"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-4">
                Fuel Your Growth
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground mb-5 leading-[1.05]">
                Eat with
                <br />
                <span className="italic text-muted-foreground">Purpose.</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                No crash diets. No extreme protocols. Just real food, smart
                habits, and sustainable energy for growth.
              </p>
            </motion.div>

            {/* Meal cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {mealCards.map((meal, i) => (
                <motion.div
                  key={meal.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="premium-card border border-border bg-card p-5"
                >
                  <div className="text-3xl mb-3">{meal.emoji}</div>
                  <h4 className="text-sm font-bold text-foreground mb-1">
                    {meal.name}
                  </h4>
                  <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                    {meal.description}
                  </p>
                  <div className="grid grid-cols-4 gap-1 text-center">
                    {[
                      { label: "Cal", value: meal.calories },
                      { label: "P", value: meal.protein },
                      { label: "C", value: meal.carbs },
                      { label: "F", value: meal.fats },
                    ].map((macro) => (
                      <div
                        key={macro.label}
                        className="rounded-lg bg-muted/40 dark:bg-white/[0.04] border border-transparent dark:border-white/[0.04] px-1 py-1.5"
                      >
                        <div className="text-xs font-bold text-foreground">
                          {macro.value}
                        </div>
                        <div className="text-[10px] text-muted-foreground">
                          {macro.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Calorie tracking links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap gap-3"
            >
              <a
                href="https://www.myfitnesspal.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  className="rounded-full gap-2 hover:border-amber-500/50"
                >
                  <ExternalLink className="h-4 w-4" />
                  Track Calories – MyFitnessPal
                </Button>
              </a>
              <a
                href="https://www.healthline.com/nutrition"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  className="rounded-full gap-2 hover:border-amber-500/50"
                >
                  <ExternalLink className="h-4 w-4" />
                  Nutrition Guide – Healthline
                </Button>
              </a>
            </motion.div>
          </div>

          {/* Right: tips + tracker */}
          <div className="space-y-6">
            {/* Decorative image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl overflow-hidden aspect-video"
            >
              <img
                src="/assets/generated/nutrition-meal.dim_800x600.jpg"
                alt="Healthy meal prep for muscle building"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>

            {/* Protein guide */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="premium-card border border-border bg-card p-6"
            >
              <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                🥩 Protein Guide for Teens
              </h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>
                  Target{" "}
                  <strong className="text-foreground">
                    0.7–1g of protein per lb of bodyweight
                  </strong>{" "}
                  daily. Focus on whole food sources.
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    "Chicken Breast",
                    "Eggs",
                    "Greek Yogurt",
                    "Lentils",
                    "Canned Tuna",
                    "Whole Milk",
                    "Cottage Cheese",
                    "Salmon",
                    "Tofu",
                    "Edamame",
                  ].map((s) => (
                    <span
                      key={s}
                      className="text-center text-xs py-2 px-3 rounded-xl bg-muted/50 font-medium text-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <p className="text-xs italic">
                  ⚠️ Under 16? No protein supplements needed. Whole foods are
                  superior.
                </p>
              </div>
            </motion.div>

            {/* Clean bulking tips */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="premium-card border border-border bg-card p-6"
            >
              <h3 className="font-bold text-foreground mb-4">
                🌿 Clean Bulking Tips
              </h3>
              <div className="space-y-3">
                {[
                  "Eat 200–300 calories above your maintenance level",
                  "Prioritize 8–9 hours of sleep — this is when you grow",
                  "Avoid processed 'dirty bulk' foods. Quality > quantity",
                  "Stay consistent for 3+ months before measuring results",
                  "Time your carbs around workouts for maximum energy and muscle glycogen",
                  "Don't fear healthy fats — avocado, eggs, nuts support hormone production",
                ].map((tip, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: static ordered list
                  <div key={i} className="flex items-start gap-3 text-sm">
                    <span className="text-amber-500 font-bold mt-0.5 flex-shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-muted-foreground">{tip}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Hydration tracker */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <HydrationTracker />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
