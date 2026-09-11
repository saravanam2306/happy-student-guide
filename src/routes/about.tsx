import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About & Design Thinking — Mindful Campus" },
      {
        name: "description",
        content: "How Mindful Campus was designed: empathise, define, ideate — and how the assistant works step by step.",
      },
      { property: "og:title", content: "About & Design Thinking — Mindful Campus" },
      { property: "og:description", content: "The design thinking behind a student wellness assistant." },
    ],
  }),
  component: AboutPage,
});

const PHASES = [
  {
    key: "Empathize",
    summary: "Listen before building",
    points: [
      "Students describe stress spikes around exams, placements and family expectations.",
      "Many delay seeking help because counseling feels formal, slow or stigmatised.",
      "Late-night hours are when support is needed most and least available.",
    ],
  },
  {
    key: "Define",
    summary: "Name the real problem",
    points: [
      "Students need a low-pressure first step, not a clinical intake form.",
      "The tool must never diagnose, and must always route serious cases to humans.",
      "Privacy is a precondition — nothing shared with the institution.",
    ],
  },
  {
    key: "Ideate",
    summary: "Explore what could help",
    points: [
      "A 30-second mood check-in instead of long questionnaires.",
      "An empathetic chat companion with quick-action support chips.",
      "Micro-activities: box breathing, guided relaxation, study breaks, reflection.",
      "A gentle 7-day trend so patterns become visible without judgement.",
    ],
  },
];

const FLOW = [
  { title: "Check in", body: "Pick a mood and write as much or as little as you want." },
  { title: "Reflect", body: "Get a supportive, non-diagnostic response with suggested activities." },
  { title: "Act", body: "Breathe, take a real break, or write a positive reflection." },
  { title: "Notice", body: "See your 7-day trend and stress indicators build up over time." },
  { title: "Escalate", body: "When patterns look heavy, the app points you to real human support." },
];

function AboutPage() {
  const [phase, setPhase] = useState(0);
  const [step, setStep] = useState(0);

  return (
    <PageShell
      eyebrow="About"
      title="Designed with students, for students"
      subtitle="Mindful Campus is a design-thinking project: a calm first step toward support, with humans firmly in the loop."
    >
      <div className="soft-card p-6">
        <h2 className="text-lg font-semibold">Design thinking process</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {PHASES.map((p, i) => (
            <button
              key={p.key}
              type="button"
              onClick={() => setPhase(i)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                phase === i ? "bg-primary text-primary-foreground" : "bg-muted/70 hover:bg-muted"
              }`}
            >
              {p.key}
            </button>
          ))}
        </div>
        <div className="mt-5 rounded-2xl bg-gradient-to-br from-accent/50 to-primary/10 p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
            {PHASES[phase]!.summary}
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {PHASES[phase]!.points.map((pt) => (
              <li key={pt} className="flex gap-2">
                <span className="text-primary">•</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="soft-card mt-6 p-6">
        <h2 className="text-lg font-semibold">How it works</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-5">
          {FLOW.map((f, i) => (
            <button
              key={f.title}
              type="button"
              onMouseEnter={() => setStep(i)}
              onClick={() => setStep(i)}
              className={`rounded-2xl border p-4 text-left transition-all ${
                step === i ? "border-primary bg-primary/10" : "border-border/70 bg-muted/40 hover:-translate-y-0.5"
              }`}
            >
              <span className="text-xs font-semibold text-primary">Step {i + 1}</span>
              <p className="mt-1 text-sm font-medium">{f.title}</p>
            </button>
          ))}
        </div>
        <p className="mt-5 rounded-2xl bg-muted/60 p-5 text-sm">{FLOW[step]!.body}</p>
      </div>

      <div className="soft-card mt-6 p-6">
        <h2 className="text-lg font-semibold">Boundaries we keep</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3 text-sm text-muted-foreground">
          <p>
            <strong className="text-foreground">No diagnosis.</strong> Reflections are supportive language, never
            clinical assessment.
          </p>
          <p>
            <strong className="text-foreground">No data sharing.</strong> Everything stays in your browser and can be
            deleted in one tap.
          </p>
          <p>
            <strong className="text-foreground">Human escalation.</strong> Crisis language always routes to counselors
            and hotlines.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
