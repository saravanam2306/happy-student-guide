import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageShell } from "@/components/PageShell";
import { MOOD_GUIDANCE } from "@/lib/ai-replies";
import { MOODS, useWellness, type MoodKey } from "@/lib/wellness-store";

export const Route = createFileRoute("/mood")({
  head: () => ({
    meta: [
      { title: "Mood Check-In — Mindful Campus" },
      {
        name: "description",
        content: "Pick how you feel, jot a quick journal note, and get gentle non-diagnostic guidance and activities.",
      },
      { property: "og:title", content: "Mood Check-In — Mindful Campus" },
      { property: "og:description", content: "A 30-second mood check-in with supportive suggestions." },
    ],
  }),
  component: MoodPage,
});

function MoodPage() {
  const { addMood } = useWellness();
  const [selected, setSelected] = useState<MoodKey | null>(null);
  const [note, setNote] = useState("");
  const [result, setResult] = useState<MoodKey | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  function analyze() {
    if (!selected) {
      toast("Pick a mood first — whichever is closest.");
      return;
    }
    setAnalyzing(true);
    window.setTimeout(() => {
      addMood(selected, note.trim());
      setResult(selected);
      setAnalyzing(false);
      toast.success("Check-in saved to your mood history.");
    }, 800);
  }

  const guidance = result ? MOOD_GUIDANCE[result] : null;

  return (
    <PageShell
      eyebrow="Mood Check-In"
      title="How are you, really?"
      subtitle="No right answer. Choose what's closest, add a line if you want, and I'll respond with something supportive — never a diagnosis."
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="soft-card p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Today's mood</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {MOODS.map((m) => (
              <button
                key={m.key}
                type="button"
                onClick={() => setSelected(m.key)}
                className={`rounded-2xl border bg-gradient-to-br p-4 text-left transition-all ${m.tint} ${
                  selected === m.key
                    ? "border-primary ring-2 ring-primary/30"
                    : "border-border/70 hover:-translate-y-0.5"
                }`}
              >
                <span className="text-2xl">{m.emoji}</span>
                <p className="mt-2 text-sm font-medium">{m.label}</p>
              </button>
            ))}
          </div>

          <label htmlFor="journal" className="mt-6 block text-sm font-medium">
            What's behind that feeling? (optional)
          </label>
          <textarea
            id="journal"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={5}
            placeholder="Three deadlines this week and I slept four hours…"
            className="mt-2 w-full rounded-2xl border border-border bg-background p-4 text-sm outline-none focus:border-primary/60"
          />

          <button
            type="button"
            onClick={analyze}
            disabled={analyzing}
            className="mt-4 w-full rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity disabled:opacity-60"
          >
            {analyzing ? "Reading your check-in…" : "Analyze My Mood"}
          </button>
        </div>

        <div className="soft-card p-6">
          {!guidance ? (
            <div className="flex h-full flex-col justify-center text-center text-muted-foreground">
              <p className="text-sm">
                Your reflection will appear here — a short supportive note plus a few activities that tend to help.
              </p>
            </div>
          ) : (
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Reflection</p>
              <h2 className="mt-2 text-xl font-semibold">{guidance.headline}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{guidance.message}</p>

              <h3 className="mt-6 text-sm font-semibold">Suggested next steps</h3>
              <ul className="mt-2 space-y-2">
                {guidance.activities.map((a) => (
                  <li key={a} className="rounded-xl bg-muted/60 px-4 py-2.5 text-sm">
                    {a}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                <Link
                  to="/wellness"
                  className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                >
                  Try an activity
                </Link>
                <Link to="/chat" className="rounded-full border border-border px-4 py-2 text-sm font-medium">
                  Talk about it
                </Link>
              </div>

              <p className="mt-6 text-xs text-muted-foreground">
                This is supportive reflection, not a clinical assessment. If distress persists, please reach out to
                a campus counselor.
              </p>
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}
