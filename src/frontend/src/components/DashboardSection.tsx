import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useInView } from "@/hooks/useInView";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { getDaysToNextLevel, getLevel, levels } from "@/lib/fitnessData";
import { Crown, Lock, Sprout, Target, Trophy, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

interface StreakData {
  streak: number;
  totalDays: number;
  lastLogDate: string | null;
}

interface Badges {
  streak7: boolean;
  streak30: boolean;
  visibleAbs: boolean;
}

const levelIcons: Record<string, React.ReactNode> = {
  Beginner: <Sprout className="h-8 w-8" />,
  Disciplined: <Zap className="h-8 w-8" />,
  Aesthetic: <Target className="h-8 w-8" />,
  Elite: <Crown className="h-8 w-8" />,
};

const levelGradients: Record<string, string> = {
  Beginner: "from-green-500/20 to-emerald-500/10",
  Disciplined: "from-blue-500/20 to-indigo-500/10",
  Aesthetic: "from-amber-500/20 to-orange-500/10",
  Elite: "from-yellow-400/20 to-amber-500/10",
};

const levelTextColors: Record<string, string> = {
  Beginner: "text-green-500",
  Disciplined: "text-blue-500",
  Aesthetic: "text-amber-500",
  Elite: "text-yellow-400",
};

interface BadgeCardProps {
  icon: string;
  title: string;
  description: string;
  unlocked: boolean;
  onUnlock?: () => void;
  showButton?: boolean;
}

function BadgeCard({
  icon,
  title,
  description,
  unlocked,
  onUnlock,
  showButton,
}: BadgeCardProps) {
  return (
    <motion.div
      whileHover={unlocked ? { scale: 1.02 } : {}}
      className={`relative rounded-2xl border p-6 text-center transition-all duration-300 ${
        unlocked
          ? "border-amber-500/40 bg-gradient-to-b from-amber-500/10 to-card badge-unlocked"
          : "border-border bg-card badge-locked"
      }`}
    >
      {!unlocked && (
        <div className="absolute top-3 right-3">
          <Lock className="h-4 w-4 text-muted-foreground/50" />
        </div>
      )}
      <div className="text-4xl mb-3">{icon}</div>
      <h4 className="font-bold text-sm text-foreground mb-1">{title}</h4>
      <p className="text-xs text-muted-foreground leading-relaxed mb-3">
        {description}
      </p>

      {unlocked ? (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-500">
          <Trophy className="h-3 w-3" /> Unlocked
        </span>
      ) : showButton && onUnlock ? (
        <Button
          onClick={onUnlock}
          size="sm"
          variant="outline"
          className="text-xs rounded-full hover:border-amber-500/50"
        >
          I can see my abs!
        </Button>
      ) : (
        <span className="text-xs text-muted-foreground">Keep going...</span>
      )}
    </motion.div>
  );
}

export function DashboardSection() {
  const { ref, inView } = useInView();

  const [streakData] = useLocalStorage<StreakData>("atp_streak", {
    streak: 0,
    totalDays: 0,
    lastLogDate: null,
  });

  const [badges, setBadges] = useLocalStorage<Badges>("atp_badges", {
    streak7: false,
    streak30: false,
    visibleAbs: false,
  });

  // Compute badge unlock status based on streak
  const streak7Unlocked = badges.streak7 || streakData.streak >= 7;
  const streak30Unlocked = badges.streak30 || streakData.streak >= 30;

  const unlockedCount = [
    streak7Unlocked,
    streak30Unlocked,
    badges.visibleAbs,
  ].filter(Boolean).length;

  const currentLevel = getLevel(streakData.totalDays);
  const daysToNext = getDaysToNextLevel(streakData.totalDays);
  const currentLevelIndex = levels.findIndex(
    (l) => l.name === currentLevel.name,
  );
  const nextLevel = levels[currentLevelIndex + 1];

  const progressPercent = nextLevel
    ? Math.round(
        ((streakData.totalDays - currentLevel.min) /
          (nextLevel.min - currentLevel.min)) *
          100,
      )
    : 100;

  const handleAbsUnlock = () => {
    setBadges((prev) => ({ ...prev, visibleAbs: true }));
    toast.success(
      "🎉 'First Visible Abs' badge unlocked! That's a milestone worth celebrating.",
    );
  };

  const summaryStats = [
    { label: "Day Streak", value: streakData.streak, icon: "🔥" },
    { label: "Total Workouts", value: streakData.totalDays, icon: "💪" },
    {
      label: "Current Level",
      value: currentLevel.name,
      icon: currentLevel.icon,
    },
    { label: "Badges Earned", value: `${unlockedCount}/3`, icon: "🏆" },
  ];

  return (
    <section
      id="dashboard"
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
            Your Dashboard
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground mb-5 leading-[1.05]">
            You're building
            <br />
            <span className="italic text-muted-foreground">
              something real.
            </span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Every logged workout is a brick. You're building a version of
            yourself that most people never become.
          </p>
        </motion.div>

        {/* Stats summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {summaryStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="premium-card border border-border bg-card p-5 text-center"
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Level badge display */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`rounded-2xl border border-border bg-gradient-to-br ${levelGradients[currentLevel.name]} p-8`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground mb-6">
              Current Level
            </p>
            <div className="flex items-center gap-6 mb-8">
              <div
                className={`w-20 h-20 rounded-2xl bg-card/80 flex items-center justify-center ${levelTextColors[currentLevel.name]} shadow-soft`}
              >
                {levelIcons[currentLevel.name]}
              </div>
              <div>
                <div
                  className={`text-3xl font-bold font-display ${levelTextColors[currentLevel.name]}`}
                >
                  {currentLevel.name}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {streakData.totalDays} workout
                  {streakData.totalDays !== 1 ? "s" : ""} logged
                </div>
              </div>
            </div>

            {nextLevel ? (
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">
                    Progress to {nextLevel.name}
                  </span>
                  <span className="font-bold text-foreground">
                    {progressPercent}%
                  </span>
                </div>
                <Progress value={progressPercent} className="h-2 mb-3" />
                <p className="text-xs text-muted-foreground">
                  {daysToNext !== null &&
                    `${daysToNext} more workout${daysToNext !== 1 ? "s" : ""} to reach ${nextLevel.name}`}
                </p>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-card/60">
                <p className="text-sm font-medium text-yellow-400">
                  👑 Maximum level reached. You're Elite.
                </p>
              </div>
            )}

            {/* All levels */}
            <div className="grid grid-cols-4 gap-2 mt-6">
              {levels.map((lvl) => {
                const isActive = lvl.name === currentLevel.name;
                const isPast = levels.indexOf(lvl) < currentLevelIndex;
                return (
                  <div
                    key={lvl.name}
                    className={`text-center p-2 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? "bg-card/80 text-foreground font-bold"
                        : isPast
                          ? "text-muted-foreground bg-card/40"
                          : "text-muted-foreground/40"
                    }`}
                  >
                    <div className="text-lg mb-1">{lvl.icon}</div>
                    <div>{lvl.name}</div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Badge collection */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground mb-6">
              Badge Collection
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <BadgeCard
                icon="🗓️"
                title="7-Day Streak"
                description="Log workouts 7 days in a row"
                unlocked={streak7Unlocked}
              />
              <BadgeCard
                icon="📅"
                title="30-Day Consistency"
                description="Log workouts 30 days in a row"
                unlocked={streak30Unlocked}
              />
              <BadgeCard
                icon="✨"
                title="First Visible Abs"
                description="Your hard work is paying off. You can see them."
                unlocked={badges.visibleAbs}
                showButton={!badges.visibleAbs}
                onUnlock={handleAbsUnlock}
              />
            </div>

            {unlockedCount === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6 p-5 rounded-2xl border border-border bg-muted/30 text-center"
              >
                <p className="text-sm text-muted-foreground">
                  Start logging workouts in the{" "}
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .querySelector("#progress")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="text-foreground underline underline-offset-2 hover:text-gold transition-colors"
                  >
                    Progress section
                  </button>{" "}
                  to unlock your first badge.
                </p>
              </motion.div>
            )}

            {unlockedCount === 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 p-5 rounded-2xl border border-amber-500/30 bg-amber-500/10 text-center gold-glow"
              >
                <p className="text-sm font-semibold text-amber-500">
                  🏆 All badges unlocked! You're a true inspiration.
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
