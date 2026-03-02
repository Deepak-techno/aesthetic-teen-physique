import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { BookOpen, Trash2 } from "lucide-react";
import { AnimatePresence, type Variants, motion } from "motion/react";
import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";

const DAILY_PROMPTS = [
  "What workout did you complete today, and how did it feel?", // Sunday
  "What's one thing your body did today that you're proud of?", // Monday
  "How are your energy levels? What could you improve tomorrow?", // Tuesday
  "What are you grateful for on your fitness journey?", // Wednesday
  "What's one habit you're building this week?", // Thursday
  "Describe how you feel mentally after today's training.", // Friday
  "What will you do differently next week to grow?", // Saturday
];

interface JournalEntry {
  id: string;
  date: string; // ISO
  prompt: string;
  text: string;
}

const STORAGE_KEY = "atp_journal_entries";

function loadEntries(): JournalEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as JournalEntry[]) : [];
  } catch {
    return [];
  }
}

function saveEntries(entries: JournalEntry[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

export function MindsetJournalSection() {
  const [entries, setEntries] = useState<JournalEntry[]>(loadEntries);
  const [text, setText] = useState("");

  const todayPrompt = useMemo(() => {
    const day = new Date().getDay(); // 0 = Sunday
    return DAILY_PROMPTS[day];
  }, []);

  const handleSave = useCallback(() => {
    if (!text.trim()) return;

    const newEntry: JournalEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      date: new Date().toISOString(),
      prompt: todayPrompt,
      text: text.trim(),
    };

    const updated = [newEntry, ...entries];
    setEntries(updated);
    saveEntries(updated);
    setText("");
    toast.success("Reflection saved 🌱");
  }, [text, entries, todayPrompt]);

  const handleDelete = useCallback(
    (id: string) => {
      const updated = entries.filter((e) => e.id !== id);
      setEntries(updated);
      saveEntries(updated);
      toast("Entry deleted", { description: "Reflection removed." });
    },
    [entries],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        handleSave();
      }
    },
    [handleSave],
  );

  return (
    <section
      id="journal"
      className="py-24 sm:py-32 relative overflow-hidden"
      aria-label="Mindset Journal"
    >
      {/* Decorative ambient glow */}
      <div
        className="absolute top-0 right-0 w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] pointer-events-none opacity-[0.04] dark:opacity-[0.06] rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(0.72 0.14 72) 0%, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
        aria-hidden="true"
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
            Daily Reflection
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground mb-6 leading-[1.05]">
            Mindset
            <br />
            <span className="italic text-muted-foreground">Journal.</span>
          </h2>

          {/* Accent underline */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[2px] w-12 bg-gold rounded-full" />
            <div className="h-[2px] w-4 bg-gold/40 rounded-full" />
          </div>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Write it down. Growth lives in the quiet moments of reflection —
            where you notice what's working, what needs changing, and why you
            keep going.{" "}
            <em className="text-foreground not-italic font-semibold">
              Consistency builds confidence.
            </em>
          </p>
        </motion.div>

        {/* Stat line */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-10 flex items-center gap-3"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card text-sm">
            <BookOpen className="h-4 w-4 text-gold" />
            <span className="text-muted-foreground">
              <span className="font-semibold text-foreground">
                {entries.length}
              </span>{" "}
              {entries.length === 1 ? "reflection" : "reflections"} written
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* Input panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 lg:sticky lg:top-24"
          >
            <div className="premium-card border border-border bg-card p-6 sm:p-8">
              {/* Today's prompt */}
              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold/80 mb-2">
                  Today's Prompt
                </p>
                <p className="text-sm sm:text-[15px] italic text-muted-foreground leading-relaxed border-l-2 border-gold/30 pl-4">
                  "{todayPrompt}"
                </p>
              </div>

              <label htmlFor="journal-textarea" className="sr-only">
                Your reflection
              </label>
              <Textarea
                id="journal-textarea"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Write your reflection here..."
                rows={5}
                className="resize-none bg-background/60 border-border placeholder:text-muted-foreground/50 focus-visible:ring-gold/40 text-sm leading-relaxed mb-4"
                aria-describedby="journal-hint"
              />
              <p
                id="journal-hint"
                className="text-xs text-muted-foreground/60 mb-4"
              >
                Press{" "}
                <kbd className="px-1.5 py-0.5 rounded bg-muted text-muted-foreground font-mono text-[10px]">
                  Ctrl+Enter
                </kbd>{" "}
                to save quickly
              </p>

              <Button
                onClick={handleSave}
                disabled={!text.trim()}
                className="w-full bg-gold text-background hover:bg-gold/90 disabled:opacity-40 font-semibold transition-all"
              >
                Save Entry
              </Button>
            </div>
          </motion.div>

          {/* Timeline of past entries */}
          <div className="lg:col-span-3">
            {entries.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center justify-center py-16 px-8 border border-dashed border-border rounded-2xl text-center"
              >
                <div className="w-14 h-14 rounded-full border border-border flex items-center justify-center mb-5">
                  <BookOpen className="h-6 w-6 text-muted-foreground/50" />
                </div>
                <p className="font-display text-lg font-semibold text-foreground mb-2">
                  No entries yet
                </p>
                <p className="text-sm text-muted-foreground max-w-xs">
                  Start reflecting today. Your first entry is the hardest — the
                  rest becomes a habit.
                </p>
              </motion.div>
            ) : (
              <motion.ol
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="relative space-y-4 list-none"
                aria-label="Past journal entries"
              >
                {/* Timeline line */}
                <div
                  className="absolute left-[1.125rem] top-5 bottom-5 w-px bg-border/50 hidden sm:block"
                  aria-hidden="true"
                />

                <AnimatePresence mode="popLayout">
                  {entries.map((entry) => (
                    <motion.li
                      key={entry.id}
                      variants={cardVariants}
                      exit="exit"
                      layout
                      className="relative sm:pl-10"
                    >
                      {/* Timeline dot */}
                      <div
                        className="absolute left-0 top-5 w-[0.625rem] h-[0.625rem] rounded-full bg-gold/60 border-2 border-background hidden sm:block"
                        aria-hidden="true"
                      />

                      <article className="premium-card border border-border bg-card p-5 sm:p-6 group">
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div>
                            <time
                              dateTime={entry.date}
                              className="text-xs font-semibold uppercase tracking-[0.2em] text-gold"
                            >
                              {formatDate(entry.date)}
                            </time>
                            <p className="text-[11px] text-muted-foreground/60 mt-0.5 italic leading-snug max-w-xs line-clamp-1">
                              {entry.prompt}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(entry.id)}
                            className="h-8 w-8 shrink-0 text-muted-foreground/40 hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-all"
                            aria-label={`Delete entry from ${formatDate(entry.date)}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>

                        <p className="text-sm text-foreground/85 leading-[1.8] whitespace-pre-wrap">
                          {entry.text}
                        </p>
                      </article>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ol>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
