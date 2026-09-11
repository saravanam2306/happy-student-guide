import { createFileRoute, Link } from "@tanstack/react-router";
import { HeartHandshake, MessageCircleHeart, Sparkle, Wind } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mindful Campus — A calm space for college students" },
      {
        name: "description",
        content:
          "Check in with your mood, talk it out with a supportive assistant, and try short wellness activities built for student life.",
      },
      { property: "og:title", content: "Mindful Campus — A calm space for college students" },
      {
        property: "og:description",
        content: "Mood check-ins, supportive chat and breathing exercises made for college students.",
      },
    ],
  }),
  component: Index,
});

const QUICK = [
  {
    to: "/chat" as const,
    label: "Start Conversation",
    desc: "Talk it through, judgement-free",
    icon: MessageCircleHeart,
  },
  { to: "/mood" as const, label: "Check My Mood", desc: "A 30-second check-in", icon: Sparkle },
  { to: "/wellness" as const, label: "Wellness Activities", desc: "Breathe, reset, reflect", icon: Wind },
];

function Index() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-14 sm:py-20">
      <section className="max-w-3xl">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/12 px-3 py-1 text-xs font-medium text-primary">
          <HeartHandshake className="size-3.5" /> Built for college students
        </p>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          A calmer place to check in with yourself.
        </h1>
        <p className="mt-5 text-lg text-muted-foreground">
          Between deadlines, exams and everything else, it's easy to stop noticing how you're actually doing.
          Mindful Campus is a quiet corner to pause, name what you're feeling, and find something that helps.
        </p>
        <p className="mt-4 rounded-2xl bg-accent/50 p-4 text-sm text-accent-foreground">
          Whatever you're carrying today, you don't have to explain it perfectly to deserve support.
        </p>
      </section>

      <section className="mt-10 grid gap-4 sm:grid-cols-3">
        {QUICK.map(({ to, label, desc, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="soft-card group p-6 transition-transform hover:-translate-y-1"
          >
            <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Icon className="size-5" />
            </span>
            <h2 className="mt-4 text-lg font-semibold">{label}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
            <span className="mt-4 inline-block text-sm font-medium text-primary group-hover:underline">
              Open →
            </span>
          </Link>
        ))}
      </section>

      <section className="soft-card mt-8 grid gap-6 p-7 sm:grid-cols-3">
        <div>
          <h3 className="font-semibold">You're not behind</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Most students feel stretched at some point in the term. Struggling isn't a character flaw.
          </p>
        </div>
        <div>
          <h3 className="font-semibold">Small steps count</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Two minutes of breathing, one honest message, one real break — these add up more than you'd think.
          </p>
        </div>
        <div>
          <h3 className="font-semibold">Humans stay in the loop</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            This assistant never diagnoses. It points you toward counselors and people who can truly help.
          </p>
        </div>
      </section>
    </main>
  );
}
