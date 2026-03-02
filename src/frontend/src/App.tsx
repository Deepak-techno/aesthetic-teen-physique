import { AestheticMindsetSection } from "@/components/AestheticMindsetSection";
import { AestheticPhysiqueSection } from "@/components/AestheticPhysiqueSection";
import { DashboardSection } from "@/components/DashboardSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { InspirationSection } from "@/components/InspirationSection";
import { MindsetJournalSection } from "@/components/MindsetJournalSection";
import { Navigation } from "@/components/Navigation";
import { NutritionSection } from "@/components/NutritionSection";
import { ProgressSection } from "@/components/ProgressSection";
import { WorkoutsSection } from "@/components/WorkoutsSection";
import { Toaster } from "@/components/ui/sonner";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useEffect } from "react";

export default function App() {
  const [isDark, setIsDark] = useLocalStorage<boolean>("atp_dark_mode", true);

  // Apply dark class to html element on mount and when toggled
  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add("dark");
      html.style.colorScheme = "dark";
    } else {
      html.classList.remove("dark");
      html.style.colorScheme = "light";
    }
  }, [isDark]);

  const toggleDark = () => setIsDark((prev) => !prev);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navigation isDark={isDark} onToggleDark={toggleDark} />

      <main>
        <HeroSection />
        <AestheticPhysiqueSection />
        <WorkoutsSection />
        <NutritionSection />
        <ProgressSection />
        <InspirationSection />
        <AestheticMindsetSection />
        <MindsetJournalSection />
        <DashboardSection />
      </main>

      <Footer />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "oklch(0.13 0.007 50)",
            border: "1px solid oklch(0.25 0.01 50)",
            color: "oklch(0.93 0.012 75)",
          },
        }}
      />
    </div>
  );
}
