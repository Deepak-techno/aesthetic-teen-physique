import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { useInView } from "@/hooks/useInView";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { getDaysToNextLevel, getLevel, levels } from "@/lib/fitnessData";
import { Flame, Scale, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface StreakData {
  streak: number;
  totalDays: number;
  lastLogDate: string | null;
}

interface WeightEntry {
  date: string;
  weight: number;
}

function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);

  const calculateBMI = () => {
    const h = Number.parseFloat(height) / 100;
    const w = Number.parseFloat(weight);
    if (h > 0 && w > 0) {
      setBmi(Math.round((w / (h * h)) * 10) / 10);
    }
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { label: "Underweight", color: "text-blue-400" };
    if (bmi < 25) return { label: "Normal weight", color: "text-green-400" };
    if (bmi < 30) return { label: "Overweight", color: "text-amber-400" };
    return { label: "Obese", color: "text-red-400" };
  };

  return (
    <div className="premium-card border border-border bg-card p-6">
      <div className="flex items-center gap-3 mb-5">
        <Scale className="h-5 w-5 text-muted-foreground" />
        <h3 className="font-bold text-foreground">BMI Calculator</h3>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <Label
            htmlFor="height"
            className="text-xs text-muted-foreground mb-2 block"
          >
            Height (cm)
          </Label>
          <Input
            id="height"
            type="number"
            placeholder="175"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="rounded-xl"
            min="100"
            max="250"
          />
        </div>
        <div>
          <Label
            htmlFor="weight-bmi"
            className="text-xs text-muted-foreground mb-2 block"
          >
            Weight (kg)
          </Label>
          <Input
            id="weight-bmi"
            type="number"
            placeholder="65"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="rounded-xl"
            min="30"
            max="200"
          />
        </div>
      </div>

      <Button
        onClick={calculateBMI}
        className="w-full rounded-xl bg-primary text-primary-foreground hover:opacity-90"
      >
        Calculate BMI
      </Button>

      {bmi !== null && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-4 rounded-xl bg-muted/40"
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm text-muted-foreground">Your BMI</span>
            <span className="text-2xl font-bold text-foreground">{bmi}</span>
          </div>
          <p className={`text-sm font-semibold ${getBMICategory(bmi).color}`}>
            {getBMICategory(bmi).label}
          </p>
          <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
            BMI is one metric — focus on how you feel and perform. Consistency
            and strength matter more than any number.
          </p>
        </motion.div>
      )}
    </div>
  );
}

function StreakCounter({
  streakData,
  onLog,
}: { streakData: StreakData; onLog: () => void }) {
  const today = new Date().toISOString().split("T")[0];
  const loggedToday = streakData.lastLogDate === today;

  return (
    <div className="premium-card border border-border bg-card p-6">
      <div className="flex items-center gap-3 mb-5">
        <Flame className="h-5 w-5 text-orange-400" />
        <h3 className="font-bold text-foreground">Workout Streak</h3>
      </div>

      <div className="text-center py-4">
        <div className="flame-pulse text-5xl mb-2">🔥</div>
        <div className="text-6xl font-bold font-display text-foreground mb-1">
          {streakData.streak}
        </div>
        <div className="text-sm text-muted-foreground">
          day{streakData.streak !== 1 ? "s" : ""} in a row
        </div>
        <div className="text-xs text-muted-foreground mt-1">
          Total workouts:{" "}
          <strong className="text-foreground">{streakData.totalDays}</strong>
        </div>
      </div>

      <Button
        onClick={onLog}
        disabled={loggedToday}
        className={`w-full rounded-xl mt-2 ${
          loggedToday
            ? "opacity-60 cursor-not-allowed"
            : "bg-orange-500 hover:bg-orange-400 text-white border-none"
        }`}
      >
        {loggedToday ? "✓ Logged Today!" : "Log Today's Workout"}
      </Button>

      {loggedToday && (
        <p className="text-xs text-center text-muted-foreground mt-2">
          Come back tomorrow to keep your streak alive!
        </p>
      )}
    </div>
  );
}

function WeightTracker() {
  const [entries, setEntries] = useLocalStorage<WeightEntry[]>(
    "atp_weight_log",
    [],
  );
  const [input, setInput] = useState("");

  const logWeight = () => {
    const w = Number.parseFloat(input);
    if (!w || w < 20 || w > 300) return;
    const today = new Date().toISOString().split("T")[0];
    const newEntry: WeightEntry = { date: today, weight: w };
    setEntries((prev) => {
      const filtered = prev.filter((e) => e.date !== today);
      return [...filtered, newEntry].slice(-10);
    });
    setInput("");
  };

  const chartData = entries.map((e) => ({
    date: e.date.slice(5), // MM-DD
    weight: e.weight,
  }));

  return (
    <div className="premium-card border border-border bg-card p-6">
      <div className="flex items-center gap-3 mb-5">
        <TrendingUp className="h-5 w-5 text-emerald-400" />
        <h3 className="font-bold text-foreground">Weight Tracker</h3>
      </div>

      <div className="flex gap-3 mb-6">
        <Input
          type="number"
          placeholder="Enter weight (kg)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="rounded-xl flex-1"
          min="20"
          max="300"
          step="0.1"
          onKeyDown={(e) => e.key === "Enter" && logWeight()}
        />
        <Button
          onClick={logWeight}
          className="rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white border-none"
        >
          Log
        </Button>
      </div>

      {entries.length > 0 ? (
        <ResponsiveContainer width="100%" height={200}>
          <LineChart
            data={chartData}
            margin={{ top: 5, right: 5, bottom: 5, left: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="oklch(0.5 0 0 / 0.1)"
            />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: "oklch(0.58 0.015 65)" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "oklch(0.58 0.015 65)" }}
              axisLine={false}
              tickLine={false}
              domain={["dataMin - 2", "dataMax + 2"]}
              width={40}
            />
            <Tooltip
              contentStyle={{
                background: "oklch(0.13 0.007 50)",
                border: "1px solid oklch(0.25 0.01 50)",
                borderRadius: "12px",
                fontSize: "12px",
              }}
              labelStyle={{ color: "oklch(0.93 0.012 75)" }}
              itemStyle={{ color: "oklch(0.72 0.14 72)" }}
            />
            <Line
              type="monotone"
              dataKey="weight"
              stroke="oklch(0.72 0.14 72)"
              strokeWidth={2.5}
              dot={{ fill: "oklch(0.72 0.14 72)", r: 4 }}
              activeDot={{ r: 6, fill: "oklch(0.85 0.1 72)" }}
            />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <div className="h-[200px] flex items-center justify-center text-sm text-muted-foreground">
          Log your first weight entry to see your progress graph.
        </div>
      )}

      <p className="text-xs text-muted-foreground mt-3">
        Showing last 10 entries. Weight naturally fluctuates — track weekly
        trends, not daily.
      </p>
    </div>
  );
}

export function ProgressSection() {
  const { ref, inView } = useInView();

  const [streakData, setStreakData] = useLocalStorage<StreakData>(
    "atp_streak",
    {
      streak: 0,
      totalDays: 0,
      lastLogDate: null,
    },
  );

  const logWorkout = useCallback(() => {
    const today = new Date().toISOString().split("T")[0];
    if (streakData.lastLogDate === today) return;

    setStreakData((prev) => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yStr = yesterday.toISOString().split("T")[0];

      const isConsecutive = prev.lastLogDate === yStr;
      return {
        streak: isConsecutive ? prev.streak + 1 : 1,
        totalDays: prev.totalDays + 1,
        lastLogDate: today,
      };
    });
  }, [streakData.lastLogDate, setStreakData]);

  // Listen for workout-complete events fired by WorkoutsSection when all exercises are ticked
  useEffect(() => {
    const handler = () => logWorkout();
    window.addEventListener("atp:workout-complete", handler);
    return () => window.removeEventListener("atp:workout-complete", handler);
  }, [logWorkout]);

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

  return (
    <section
      id="progress"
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
            Track Your Journey
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground mb-5 leading-[1.05]">
            Measure what
            <br />
            <span className="italic text-muted-foreground">matters.</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Progress is not linear. Show up consistently and trust the process.
          </p>
        </motion.div>

        {/* Motivational banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 p-6 rounded-2xl border border-amber-500/20 bg-gradient-to-r from-amber-500/10 to-transparent text-center"
        >
          <p className="font-display text-xl sm:text-2xl italic text-foreground">
            "Consistency builds confidence."
          </p>
        </motion.div>

        {/* Level display */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="premium-card border border-border bg-card p-6 mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                Current Level
              </p>
              <div className="flex items-center gap-3">
                <span className="text-3xl">{currentLevel.icon}</span>
                <span className={`text-2xl font-bold ${currentLevel.color}`}>
                  {currentLevel.name}
                </span>
              </div>
            </div>
            {daysToNext !== null && nextLevel && (
              <div className="text-right">
                <p className="text-xs text-muted-foreground mb-1">
                  Next: {nextLevel.name}
                </p>
                <p className="text-sm font-bold text-foreground">
                  {daysToNext} days to go
                </p>
              </div>
            )}
          </div>

          {nextLevel && (
            <div>
              <Progress value={progressPercent} className="h-2 shimmer-bar" />
              <p className="text-xs text-muted-foreground mt-2">
                {streakData.totalDays} / {nextLevel.min} workouts logged
              </p>
            </div>
          )}
          {!nextLevel && (
            <p className="text-sm text-amber-500 font-medium">
              👑 You've reached the highest level!
            </p>
          )}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <BMICalculator />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <StreakCounter streakData={streakData} onLog={logWorkout} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-2 xl:col-span-1"
          >
            <WeightTracker />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
