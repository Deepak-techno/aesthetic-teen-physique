import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/useInView";
import { workoutPlans } from "@/lib/fitnessData";
import {
  Check,
  ChevronDown,
  ExternalLink,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

const DATE_KEY = "atp_last_reset_date";

// Returns today's date string e.g. "2026-03-01"
function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function clearCompletedKeys() {
  for (const k of Object.keys(localStorage)) {
    if (k.startsWith("atp_completed_")) {
      localStorage.removeItem(k);
    }
  }
}

function ExerciseVideoPanel({ videoUrl }: { videoUrl: string }) {
  return (
    <motion.div
      key="video-panel"
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden"
    >
      <div className="mt-2 mb-1 rounded-xl overflow-hidden border border-border/60 bg-background/60">
        <div className="aspect-video w-full">
          <iframe
            width="100%"
            height="100%"
            src={videoUrl}
            title="Exercise form guide"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
            className="border-0"
          />
        </div>
      </div>
    </motion.div>
  );
}

function WorkoutCard({
  plan,
  index,
}: { plan: (typeof workoutPlans)[0]; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const [openVideo, setOpenVideo] = useState<string | null>(null);

  const storageKey = `atp_completed_${plan.id}`;

  const [completedExercises, setCompletedExercises] = useState<Set<string>>(
    () => {
      try {
        // Auto-reset if last save was on a different calendar day
        const lastDate = localStorage.getItem(DATE_KEY);
        if (lastDate !== todayStr()) {
          clearCompletedKeys();
          localStorage.setItem(DATE_KEY, todayStr());
          return new Set<string>();
        }
        const saved = localStorage.getItem(storageKey);
        return saved ? new Set<string>(JSON.parse(saved)) : new Set<string>();
      } catch {
        return new Set<string>();
      }
    },
  );

  // Also check for midnight crossing while the page is open
  useEffect(() => {
    const checkMidnight = () => {
      try {
        const lastDate = localStorage.getItem(DATE_KEY);
        if (lastDate !== todayStr()) {
          clearCompletedKeys();
          localStorage.setItem(DATE_KEY, todayStr());
          setCompletedExercises(new Set<string>());
        }
      } catch {
        // ignore
      }
    };
    // Check every minute
    const interval = setInterval(checkMidnight, 60_000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify(Array.from(completedExercises)),
      );
      localStorage.setItem(DATE_KEY, todayStr());
    } catch {
      // localStorage unavailable — silently ignore
    }
  }, [completedExercises, storageKey]);

  const toggleExercise = useCallback((name: string) => {
    setCompletedExercises((prev) => {
      const next = new Set(prev);
      if (next.has(name)) {
        next.delete(name);
      } else {
        next.add(name);
      }
      return next;
    });
  }, []);

  const totalExercises = plan.exercises.length;
  const doneCount = plan.exercises.filter((ex) =>
    completedExercises.has(ex.name),
  ).length;
  const allDone = doneCount === totalExercises && totalExercises > 0;
  const progressPercent =
    totalExercises > 0 ? (doneCount / totalExercises) * 100 : 0;

  // Auto-log streak when all exercises are completed for the first time today
  useEffect(() => {
    if (!allDone) return;
    try {
      const streakRaw = localStorage.getItem("atp_streak");
      const streak = streakRaw ? JSON.parse(streakRaw) : null;
      const today = todayStr();
      // Only fire if not already logged today
      if (streak?.lastLogDate === today) return;
      window.dispatchEvent(new CustomEvent("atp:workout-complete"));
      toast.success("Workout logged! 🔥 Streak updated.");
    } catch {
      // ignore
    }
  }, [allDone]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="premium-card border border-border bg-card overflow-hidden"
    >
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
        aria-expanded={expanded}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div
              className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center text-2xl flex-shrink-0`}
            >
              {plan.icon}
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground mb-1">
                {plan.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {plan.description}
              </p>
              {doneCount > 0 && (
                <p className="text-xs text-emerald-500 font-medium mt-1">
                  {doneCount}/{totalExercises} done
                </p>
              )}
            </div>
          </div>
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="flex-shrink-0 mt-1"
          >
            <ChevronDown className="h-5 w-5 text-muted-foreground" />
          </motion.div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6">
              <div className="border-t border-border pt-5 mb-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
                  Exercises
                </p>
                <div className="space-y-1.5">
                  {plan.exercises.map((ex) => {
                    const isDone = completedExercises.has(ex.name);
                    const isVideoOpen = openVideo === ex.name;
                    return (
                      <div key={ex.name}>
                        <div
                          className={`w-full flex items-center justify-between py-2.5 px-4 rounded-xl border transition-colors ${
                            isDone
                              ? "bg-emerald-500/10 border-emerald-500/25 dark:bg-emerald-500/10 dark:border-emerald-500/20"
                              : "bg-muted/30 dark:bg-white/[0.03] border-transparent dark:border-white/[0.04]"
                          }`}
                        >
                          {/* Left: checkbox + name — clickable to toggle done */}
                          <motion.button
                            type="button"
                            onClick={() => toggleExercise(ex.name)}
                            className="flex items-center gap-3 flex-1 min-w-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
                            whileTap={{ scale: 0.98 }}
                          >
                            {/* Circular checkbox */}
                            <div
                              className={`relative flex-shrink-0 w-5 h-5 rounded-full border-2 transition-all duration-200 ${
                                isDone
                                  ? "bg-emerald-500 border-emerald-500"
                                  : "bg-transparent border-muted-foreground/40"
                              }`}
                            >
                              <AnimatePresence>
                                {isDone && (
                                  <motion.span
                                    key="checkmark"
                                    initial={{ opacity: 0, scale: 0.4 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.4 }}
                                    transition={{
                                      duration: 0.2,
                                      ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="absolute inset-0 flex items-center justify-center"
                                  >
                                    <Check className="h-3 w-3 text-white stroke-[3]" />
                                  </motion.span>
                                )}
                              </AnimatePresence>
                            </div>
                            <span
                              className={`text-sm font-medium transition-all duration-200 truncate ${
                                isDone
                                  ? "line-through text-muted-foreground"
                                  : "text-foreground"
                              }`}
                            >
                              {ex.name}
                            </span>
                          </motion.button>

                          {/* Right: sets badge + watch form */}
                          <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                            {ex.sets > 0 && (
                              <span
                                className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md transition-colors duration-200 ${
                                  isDone
                                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                                    : "bg-gold/10 text-gold"
                                }`}
                              >
                                {ex.sets}×{ex.reps}
                              </span>
                            )}
                            {ex.videoUrl && (
                              <motion.button
                                type="button"
                                onClick={() =>
                                  setOpenVideo(isVideoOpen ? null : ex.name)
                                }
                                aria-label={
                                  isVideoOpen
                                    ? "Close video"
                                    : "Watch form guide"
                                }
                                className={`inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                                  isVideoOpen
                                    ? "bg-amber-500/20 text-amber-500"
                                    : "bg-muted/50 text-muted-foreground hover:bg-amber-500/15 hover:text-amber-500"
                                }`}
                                whileTap={{ scale: 0.93 }}
                              >
                                {isVideoOpen ? (
                                  <X className="h-3 w-3" />
                                ) : (
                                  <Play className="h-3 w-3 fill-current" />
                                )}
                                {isVideoOpen ? "Hide" : "Form"}
                              </motion.button>
                            )}
                          </div>
                        </div>

                        {/* Inline video panel */}
                        <AnimatePresence>
                          {isVideoOpen && ex.videoUrl && (
                            <ExerciseVideoPanel videoUrl={ex.videoUrl} />
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>

                {/* Progress bar */}
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {doneCount} / {totalExercises} done
                    </span>
                    {doneCount > 0 && !allDone && (
                      <span className="text-xs text-muted-foreground">
                        {Math.round(progressPercent)}%
                      </span>
                    )}
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-muted/40 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-emerald-500"
                      initial={false}
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>

                  <AnimatePresence>
                    {allDone && (
                      <motion.div
                        key="complete"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex items-center gap-2 pt-1"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />
                        <span className="text-xs font-semibold text-emerald-500">
                          Workout complete! Great work.
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                  Learn Proper Form
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://www.youtube.com/@athleanx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2"
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-full text-xs gap-1.5 hover:border-amber-500/50 hover:text-foreground"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Athlean-X
                    </Button>
                  </a>
                  <a
                    href="https://www.youtube.com/@JeffNippard"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2"
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-full text-xs gap-1.5 hover:border-amber-500/50 hover:text-foreground"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Jeff Nippard
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function WorkoutsSection() {
  const { ref, inView } = useInView();

  return (
    <section
      id="workouts"
      className="py-24 sm:py-32"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-2xl section-heading-glow"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-4">
            Home Workouts
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground mb-5 leading-[1.05]">
            Four Plans.
            <br />
            <span className="italic text-muted-foreground">One Mission.</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            All workouts are designed to be done at home with zero equipment.
            The exercises specifically target the muscle groups that create an
            aesthetic physique — wide shoulders, a defined back, and a tight
            core. Consistency over intensity — every single time.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {workoutPlans.map((plan, i) => (
            <WorkoutCard key={plan.id} plan={plan} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 p-6 rounded-2xl border border-amber-500/20 bg-amber-500/5"
        >
          <p className="text-sm text-center text-muted-foreground">
            💡 <strong className="text-foreground">Beginner tip:</strong> Start
            with Lean Bulk Plan 3×/week. Give your body 8–12 weeks of
            consistency before judging results. Patience is the most underrated
            fitness tool.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
