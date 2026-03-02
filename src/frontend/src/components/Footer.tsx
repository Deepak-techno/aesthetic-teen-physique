import { Heart } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  return (
    <footer className="border-t border-border py-12 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="font-display font-bold text-lg text-foreground mb-1">
              Aesthetic Teen Physique
            </div>
            <p className="text-sm text-muted-foreground max-w-sm">
              Promoting patience, natural growth, mental strength, and healthy
              body image for teens everywhere.
            </p>
          </div>

          <div className="text-center md:text-right space-y-2">
            <div className="flex items-center justify-center md:justify-end gap-4 text-xs text-muted-foreground">
              {[
                { label: "Home", id: "#home" },
                { label: "Workouts", id: "#workouts" },
                { label: "Progress", id: "#progress" },
              ].map(({ label, id }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() =>
                    document
                      .querySelector(id)
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="hover:text-foreground transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              © {year}. Built with{" "}
              <Heart className="h-3 w-3 inline text-red-400 fill-red-400" />{" "}
              using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/60 hover:text-foreground transition-colors underline underline-offset-2"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground text-center leading-relaxed max-w-2xl mx-auto">
            ⚠️ <strong>Health disclaimer:</strong> This website is for
            informational purposes only. Always consult a healthcare
            professional before starting any fitness or nutrition program. The
            advice here is meant to encourage healthy habits, not replace
            medical guidance.
          </p>
        </div>
      </div>
    </footer>
  );
}
