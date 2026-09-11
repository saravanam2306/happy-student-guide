import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Check, Pause, Play, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { PageShell } from "@/components/PageShell";
import { useWellness } from "@/lib/wellness-store";

export const Route = createFileRoute("/wellness")({
  head: () => ({
    meta: [
      { title: "Wellness Activities — Mindful Campus" },
      {
        name: "description",
        content: "Box breathing with an animated circle, guided relaxation, a 5-step study break and reflection prompts.",
      },
      { property: "og:title", content: "Wellness Activities — Mindful Campus" },
      { property: "og:description", content: "Short, practical resets for stressed students." },
    ],
  }),
  component: WellnessPage,
});

const PHASES = [
  { label: "Inhale", seconds: 4, scale: "scale-100" },
  { label: "Hold", seconds: 4, scale: "scale-100" },
  { label: "Exhale", seconds: 4, scale: "scale-75" },
] as const;

function BreathingCard() {
  const { completeActivity } = useWellness();
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState(0);
  const [count, setCount] = useState(4);
  const [rounds, setRounds] = useState(0);
  const roundsRef = useRef(0);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setCount((c) => {
        if (c > 1) return c - 1;
        setPhase((p) => {
          const next = (p + 1) % PHASES.length;
          if (next === 0) {
            roundsRef.current += 1;
            setRounds(roundsRef.current);
            if (roundsRef.current === 4) {
              completeActivity("breathing");
              toast.success("Four rounds complete. Notice how your body feels now.");
            }
          }
          return next;
        });
        return PHASES[(phase + 1) % PHASES.length]!.seconds;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, phase, completeActivity]);

  const current = PHASES[phase]!;

  return (
    <div className="soft-card p-6">
      <h2 className="text-lg font-semibold">Box breathing</h2>
      <p className="mt-1 text-sm text-muted-foreground">Inhale 4s · Hold 4s · Exhale 4s. Follow the circle.</p>

      <div className="my-8 flex flex-col items-center">
        <div className="relative flex size-52 items-center justify-center">
          <div
            className={`absolute size-52 rounded-full bg-gradient-to-br from-primary/30 to-accent/70 transition-transform duration-[4000ms] ease-in-out ${
              running ? (current.label === "Exhale" ? "scale-75" : "scale-100") : "scale-90"
            }`}
          />
          <div className="relative text-center">
            <p className="text-2xl font-semibold">{running ? current.label : "Ready"}</p>
            <p className="mt-1 text-4xl font-light tabular-nums text-primary">{running ? count : "—"}</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">Rounds completed: {rounds}</p>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground"
        >
          {running ? <Pause className="size-4" /> : <Play className="size-4" />}
          {running ? "Pause" : "Start"}
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setPhase(0);
            setCount(4);
            setRounds(0);
            roundsRef.current = 0;
          }}
          className="flex items-center justify-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm"
        >
          <RotateCcw className="size-4" /> Reset
        </button>
      </div>
    </div>
  );
}

const RELAXATION = [
  "Settle into your chair and let your shoulders drop away from your ears.",
  "Unclench your jaw. Let your tongue rest softly behind your lower teeth.",
  "Breathe out slowly and feel your ribcage soften.",
  "Notice the weight of your feet on the floor — solid, supported.",
  "Let your hands rest open. Nothing to hold for the next minute.",
  "Take one deeper breath in… and a longer breath out.",
  "When you're ready, look up and slowly bring your attention back to the room.",
];

function RelaxationCard() {
  const { completeActivity } = useWellness();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => {
      setStep((s) => {
        if (s + 1 >= RELAXATION.length) {
          setPlaying(false);
          completeActivity("relaxation");
          toast.success("Relaxation complete — well done.");
          return s;
        }
        return s + 1;
      });
    }, 6000);
    return () => window.clearTimeout(id);
  }, [playing, step, completeActivity]);

  return (
    <div className="soft-card flex flex-col p-6">
      <h2 className="text-lg font-semibold">Guided relaxation</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        A slow 45-second body scan, read at a calm pace. Headphones optional.
      </p>

      <div className="my-6 flex-1 rounded-2xl bg-gradient-to-br from-accent/60 to-primary/10 p-6">
        <p className="text-lg leading-relaxed">{RELAXATION[step]!}</p>
        <p className="mt-4 text-xs text-muted-foreground">
          Step {step + 1} of {RELAXATION.length}
        </p>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground"
        >
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          {playing ? "Pause" : step === 0 ? "Begin" : "Continue"}
        </button>
        <button
          type="button"
          onClick={() => {
            setPlaying(false);
            setStep(0);
          }}
          className="rounded-full border border-border px-4 py-2.5 text-sm"
        >
          Restart
        </button>
      </div>
    </div>
  );
}

const STUDY_STEPS = [
  "Close the laptop and stand up",
  "Drink a full glass of water",
  "Stretch your neck, shoulders and wrists",
  "Look out a window for 60 seconds",
  "Write the one next task before returning",
];

function StudyBreakCard() {
  const { completeActivity } = useWellness();
  const [done, setDone] = useState<number[]>([]);

  function toggle(i: number) {
    setDone((d) => {
      const next = d.includes(i) ? d.filter((x) => x !== i) : [...d, i];
      if (next.length === STUDY_STEPS.length) {
        completeActivity("study-break");
        toast.success("Study break done — your focus will thank you.");
      }
      return next;
    });
  }

  return (
    <div className="soft-card p-6">
      <h2 className="text-lg font-semibold">5-step study break</h2>
      <p className="mt-1 text-sm text-muted-foreground">Five minutes, five small resets.</p>
      <ul className="mt-5 space-y-2">
        {STUDY_STEPS.map((s, i) => {
          const isDone = done.includes(i);
          return (
            <li key={s}>
              <button
                type="button"
                onClick={() => toggle(i)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition-colors ${
                  isDone ? "bg-primary/12 text-foreground" : "bg-muted/60 hover:bg-muted"
                }`}
              >
                <span
                  className={`flex size-5 shrink-0 items-center justify-center rounded-full border ${
                    isDone ? "border-primary bg-primary text-primary-foreground" : "border-border"
                  }`}
                >
                  {isDone ? <Check className="size-3" /> : null}
                </span>
                <span className={isDone ? "line-through opacity-70" : ""}>{s}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const PROMPTS = [
  "Name one thing that went okay today, however small.",
  "What's something you handled this week that past-you would be impressed by?",
  "Who made your day slightly lighter recently?",
  "What would you say to a friend feeling exactly how you feel?",
];

function ReflectionCard() {
  const { state, addReflection, completeActivity } = useWellness();
  const [prompt, setPrompt] = useState(0);
  const [text, setText] = useState("");

  return (
    <div className="soft-card p-6">
      <h2 className="text-lg font-semibold">Positive reflection</h2>
      <p className="mt-3 rounded-2xl bg-accent/50 p-4 text-sm text-accent-foreground">{PROMPTS[prompt]}</p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        placeholder="Write freely — only you see this."
        className="mt-3 w-full rounded-2xl border border-border bg-background p-4 text-sm outline-none focus:border-primary/60"
      />
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => {
            if (!text.trim()) {
              toast("Add a few words first.");
              return;
            }
            addReflection(text.trim());
            completeActivity("reflection");
            setText("");
            toast.success("Reflection saved.");
          }}
          className="flex-1 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground"
        >
          Save reflection
        </button>
        <button
          type="button"
          onClick={() => setPrompt((p) => (p + 1) % PROMPTS.length)}
          className="rounded-full border border-border px-4 py-2.5 text-sm"
        >
          New prompt
        </button>
      </div>

      {state.reflections.length > 0 ? (
        <div className="mt-5 space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Saved reflections</h3>
          {state.reflections
            .slice(-3)
            .reverse()
            .map((r) => (
              <p key={r.id} className="rounded-xl bg-muted/60 px-4 py-2.5 text-sm">
                {r.text}
              </p>
            ))}
        </div>
      ) : null}
    </div>
  );
}

function WellnessPage() {
  return (
    <PageShell
      eyebrow="Wellness Activities"
      title="Short resets that actually fit a student day"
      subtitle="Pick one. Two minutes is enough to change how the next hour feels."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <BreathingCard />
        <RelaxationCard />
        <StudyBreakCard />
        <ReflectionCard />
      </div>
    </PageShell>
  );
}
