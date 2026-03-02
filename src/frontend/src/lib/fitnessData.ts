export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  videoUrl?: string;
}

export interface WorkoutPlan {
  id: string;
  title: string;
  description: string;
  icon: string;
  exercises: Exercise[];
  color: string;
}

export interface MealCard {
  name: string;
  description: string;
  protein: string;
  carbs: string;
  fats: string;
  calories: string;
  emoji: string;
}

export const workoutPlans: WorkoutPlan[] = [
  {
    id: "lean-bulk",
    title: "Lean Bulk Plan",
    description:
      "Perfect for beginners building their foundation. Focus on form, not weight.",
    icon: "🔥",
    color: "from-amber-500/10 to-orange-500/5",
    exercises: [
      {
        name: "Push-Ups",
        sets: 4,
        reps: "15",
        videoUrl: "https://www.youtube.com/embed/IODxDxX7oi4",
      },
      {
        name: "Pike Push-Ups",
        sets: 3,
        reps: "12",
        videoUrl: "https://www.youtube.com/embed/x7_I5SUAd00",
      },
      {
        name: "Chair Dips",
        sets: 3,
        reps: "10",
        videoUrl: "https://www.youtube.com/embed/0326dy_-CzM",
      },
      {
        name: "Plank Hold",
        sets: 3,
        reps: "45s",
        videoUrl: "https://www.youtube.com/embed/pSHjTRCQxIw",
      },
      {
        name: "Bodyweight Squats",
        sets: 4,
        reps: "20",
        videoUrl: "https://www.youtube.com/embed/aclHkVaku9U",
      },
    ],
  },
  {
    id: "bodyweight-aesthetic",
    title: "Bodyweight Aesthetic Routine",
    description:
      "The classic calisthenics blueprint for a lean, defined physique.",
    icon: "⚡",
    color: "from-blue-500/10 to-indigo-500/5",
    exercises: [
      {
        name: "Pull-Ups",
        sets: 4,
        reps: "8",
        videoUrl: "https://www.youtube.com/embed/2QkEN4n90so",
      },
      {
        name: "Diamond Push-Ups",
        sets: 3,
        reps: "12",
        videoUrl: "https://www.youtube.com/embed/IODxDxX7oi4",
      },
      {
        name: "Inverted Rows",
        sets: 3,
        reps: "10",
        videoUrl: "https://www.youtube.com/embed/8-MgqrXOAoQ",
      },
      {
        name: "Hanging Leg Raises",
        sets: 3,
        reps: "15",
        videoUrl: "https://www.youtube.com/embed/hdng3Nm1x_E",
      },
      {
        name: "Superman Hold",
        sets: 3,
        reps: "30s",
        videoUrl: "https://www.youtube.com/embed/cc6UVRS7PW4",
      },
    ],
  },
  {
    id: "abs-v-taper",
    title: "Abs & V-Taper Builder",
    description:
      "Sculpt the midsection and obliques for that coveted athletic silhouette.",
    icon: "🎯",
    color: "from-emerald-500/10 to-teal-500/5",
    exercises: [
      {
        name: "Hanging Knee Raises",
        sets: 4,
        reps: "15",
        videoUrl: "https://www.youtube.com/embed/hdng3Nm1x_E",
      },
      {
        name: "Bicycle Crunches",
        sets: 3,
        reps: "20 each",
        videoUrl: "https://www.youtube.com/embed/1we3bh9uhqY",
      },
      {
        name: "Side Planks",
        sets: 3,
        reps: "45s each",
        videoUrl: "https://www.youtube.com/embed/pSHjTRCQxIw",
      },
      {
        name: "Flutter Kicks",
        sets: 3,
        reps: "30s",
        videoUrl: "https://www.youtube.com/embed/ANVdMDaC7Ks",
      },
      {
        name: "V-Ups",
        sets: 3,
        reps: "12",
        videoUrl: "https://www.youtube.com/embed/iP2fjvG0g3w",
      },
    ],
  },
  {
    id: "weekly-split",
    title: "Weekly Split (PPL – Home)",
    description:
      "A structured 3-day push/pull/legs split designed entirely for home training.",
    icon: "📅",
    color: "from-violet-500/10 to-purple-500/5",
    exercises: [
      {
        name: "Mon – Push: Push-Ups, Pike Press, Dips",
        sets: 3,
        reps: "10–15",
        videoUrl: "https://www.youtube.com/embed/IODxDxX7oi4",
      },
      {
        name: "Wed – Pull: Rows, Chin-Ups, Curls",
        sets: 3,
        reps: "8–12",
        videoUrl: "https://www.youtube.com/embed/2QkEN4n90so",
      },
      {
        name: "Fri – Legs: Squats, Lunges, Calf Raises",
        sets: 3,
        reps: "15–20",
        videoUrl: "https://www.youtube.com/embed/aclHkVaku9U",
      },
      { name: "Tue/Thu/Sat – Active Recovery + Core", sets: 2, reps: "15 min" },
      { name: "Sun – Complete Rest", sets: 0, reps: "Rest" },
    ],
  },
];

export const mealCards: MealCard[] = [
  {
    name: "Grilled Chicken + Rice + Avocado",
    description:
      "The classic lean muscle meal. Simple, satisfying, and easy to prep.",
    protein: "45g",
    carbs: "52g",
    fats: "14g",
    calories: "520",
    emoji: "🍗",
  },
  {
    name: "Greek Yogurt + Berries + Oats",
    description:
      "A powerful breakfast bowl that keeps you full and fueled for hours.",
    protein: "28g",
    carbs: "48g",
    fats: "6g",
    calories: "360",
    emoji: "🫐",
  },
  {
    name: "Eggs + Whole Wheat Toast + Spinach",
    description:
      "High-quality protein with iron-rich greens. The builder's breakfast.",
    protein: "22g",
    carbs: "30g",
    fats: "12g",
    calories: "320",
    emoji: "🥚",
  },
  {
    name: "Tuna + Sweet Potato + Broccoli",
    description:
      "Omega-3s, complex carbs, and micronutrients in one perfect bowl.",
    protein: "38g",
    carbs: "42g",
    fats: "4g",
    calories: "360",
    emoji: "🐟",
  },
  {
    name: "Pre-Workout Snack: Banana + Peanut Butter + Honey Rice Cake",
    description:
      "Quick carbs + healthy fat for energy. Eat 30–45 mins before training.",
    protein: "8g",
    carbs: "45g",
    fats: "9g",
    calories: "290",
    emoji: "🍌",
  },
  {
    name: "Post-Workout Recovery: Chocolate Milk + Mixed Nuts",
    description:
      "Fast protein + carbs for muscle repair. Drink within 30 mins of finishing.",
    protein: "18g",
    carbs: "38g",
    fats: "12g",
    calories: "330",
    emoji: "🥛",
  },
];

export const quotes = [
  {
    text: "Train for the body. Stay for the mindset.",
    author: "ATP Philosophy",
  },
  {
    text: "Patience is the most underrated fitness tool.",
    author: "Natural Growth",
  },
  {
    text: "Your 16-year-old self will thank you.",
    author: "Future You",
  },
  {
    text: "Natural growth takes time. That's what makes it worth it.",
    author: "Aesthetic Teen Physique",
  },
  {
    text: "You're not behind. You're building.",
    author: "ATP Philosophy",
  },
  {
    text: "Aesthetics are earned in the dark, early, and alone.",
    author: "Discipline",
  },
  {
    text: "The best physique is the one you built honestly.",
    author: "Natural Growth",
  },
  {
    text: "Comparison is the thief of gains. Run your own race.",
    author: "ATP Mindset",
  },
  {
    text: "Every rep is a vote for the person you're becoming.",
    author: "Future You",
  },
  {
    text: "No shortcut outlasts a long game.",
    author: "Aesthetic Teen Physique",
  },
];

export const levels = [
  { name: "Beginner", min: 0, max: 6, icon: "🌱", color: "text-green-500" },
  { name: "Disciplined", min: 7, max: 29, icon: "💪", color: "text-blue-500" },
  { name: "Aesthetic", min: 30, max: 89, icon: "⚡", color: "text-amber-500" },
  {
    name: "Elite",
    min: 90,
    max: Number.POSITIVE_INFINITY,
    icon: "👑",
    color: "text-yellow-500",
  },
];

export interface Myth {
  myth: string;
  reality: string;
}

export interface AestheticScienceFact {
  muscle: string;
  role: string;
  exercise: string;
}

export const mythsData: Myth[] = [
  {
    myth: "You need protein supplements",
    reality:
      "Whole food protein beats pills at your age. Supplements are optional extras, not essentials.",
  },
  {
    myth: "Cardio kills your gains",
    reality:
      "Light cardio (LISS) speeds up recovery, burns fat, and improves heart health without touching muscle.",
  },
  {
    myth: "You need a gym to get aesthetic",
    reality:
      "The V-taper, shoulder caps, and core definition you want all come from calisthenics and bodyweight mastery.",
  },
  {
    myth: "More is better — train every day",
    reality:
      "Muscle grows during rest. 3–4 sessions a week with quality sleep builds more than 7 days of grinding.",
  },
  {
    myth: "Aesthetic = big muscles",
    reality:
      "Aesthetic means proportional. Defined shoulders, visible abs, and a narrow waist beat sheer mass every time.",
  },
];

export const aestheticScienceFacts: AestheticScienceFact[] = [
  {
    muscle: "Shoulders (Deltoids)",
    role: "Create the wide upper body that defines the V-taper silhouette",
    exercise: "Pike Push-Ups, Handstand Practice",
  },
  {
    muscle: "Lats (Back)",
    role: "The 'wings' — widen your back for that tapered look",
    exercise: "Pull-Ups, Inverted Rows",
  },
  {
    muscle: "Abs & Core",
    role: "Visible abs signal low body fat and control. Foundation of all movement",
    exercise: "Hanging Raises, Planks, V-Ups",
  },
  {
    muscle: "Arms (Biceps + Triceps)",
    role: "Triceps make up 2/3 of arm size. Both add definition",
    exercise: "Diamond Push-Ups, Chair Dips, Chin-Ups",
  },
  {
    muscle: "Chest (Pectorals)",
    role: "Full chest with definition separates beginner from aesthetic",
    exercise: "Push-Up Variations, Decline Push-Ups",
  },
];

export function getLevel(totalDays: number) {
  return (
    levels.find((l) => totalDays >= l.min && totalDays <= l.max) ?? levels[0]
  );
}

export function getDaysToNextLevel(totalDays: number) {
  const current = levels.findIndex(
    (l) => totalDays >= l.min && totalDays <= l.max,
  );
  if (current === -1 || current === levels.length - 1) return null;
  return levels[current + 1].min - totalDays;
}
