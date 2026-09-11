import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageShell } from "@/components/PageShell";
import { moodMeta, useWellness } from "@/lib/wellness-store";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "Mood History — Mindful Campus" },
      {
        name: "description",
        content: "A 7-day mood trend, stress indicators and the wellness activities you've completed.",
      },
      { property: "og:title", content: "Mood History — Mindful Campus" },
      { property: "og:description", content: "See how your week has actually felt." },
    ],
  }),
  component: HistoryPage,
});

const DAY_MS = 86_400_000;

function HistoryPage() {
  const { state, hydrated } = useWellness();

  const today = new Date();
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today.getTime() - (6 - i) * DAY_MS);
    const key = d.toISOString().slice(0, 10);
    const entries = state.moods.filter((m) => m.createdAt.slice(0, 10) === key);
    const score = entries.length
      ? entries.reduce((sum, e) => sum + moodMeta(e.mood).score, 0) / entries.length
      : null;
    return {
      day: d.toLocaleDateString(undefined, { weekday: "short" }),
      score: score === null ? null : Number(score.toFixed(1)),
      entries: entries.length,
    };
  });

  const scored = days.filter((d) => d.score !== null);
  const average = scored.length
    ? (scored.reduce((s, d) => s + (d.score as number), 0) / scored.length).toFixed(1)
    : "—";
  const stressCount = state.moods.filter((m) =>
    ["stressed", "anxious", "sad"].includes(m.mood),
  ).length;
  const stressRate = state.moods.length ? Math.round((stressCount / state.moods.length) * 100) : 0;
  const activitiesDone = Object.values(state.activities).reduce((a, b) => a + b, 0);

  const stats = [
    { label: "Check-ins logged", value: String(state.moods.length) },
    { label: "Average mood (1–5)", value: average },
    { label: "Low / stressed days", value: `${stressRate}%` },
    { label: "Activities completed", value: String(activitiesDone) },
  ];

  return (
    <PageShell
      eyebrow="Mood History"
      title="Your week at a glance"
      subtitle="Patterns are easier to see than single days. This is reflection data, not a clinical measure."
    >
      <div className="grid gap-4 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="soft-card p-5">
            <p className="text-2xl font-semibold text-primary">{s.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="soft-card mt-6 p-6">
        <h2 className="text-lg font-semibold">7-day mood trend</h2>
        <p className="mt-1 text-sm text-muted-foreground">Higher is lighter. Gaps are days without a check-in.</p>
        <div className="mt-6 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={days} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="moodFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={12} />
              <YAxis domain={[0, 5]} ticks={[1, 2, 3, 4, 5]} tickLine={false} axisLine={false} fontSize={12} />
              <Tooltip
                contentStyle={{
                  borderRadius: 16,
                  border: "1px solid var(--color-border)",
                  background: "var(--color-card)",
                  fontSize: 12,
                }}
              />
              <Area
                type="monotone"
                dataKey="score"
                stroke="var(--color-primary)"
                strokeWidth={3}
                fill="url(#moodFill)"
                connectNulls
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        {hydrated && state.moods.length === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">
            No check-ins yet.{" "}
            <Link to="/mood" className="font-medium text-primary underline">
              Log your first mood
            </Link>{" "}
            and this chart will fill in.
          </p>
        ) : null}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="soft-card p-6">
          <h2 className="text-lg font-semibold">Stress indicators</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center justify-between rounded-xl bg-muted/60 px-4 py-3">
              <span>Stressed or anxious check-ins</span>
              <span className="font-semibold">{stressCount}</span>
            </li>
            <li className="flex items-center justify-between rounded-xl bg-muted/60 px-4 py-3">
              <span>Days with a check-in this week</span>
              <span className="font-semibold">{scored.length} / 7</span>
            </li>
            <li className="flex items-center justify-between rounded-xl bg-muted/60 px-4 py-3">
              <span>Chat messages exchanged</span>
              <span className="font-semibold">{state.messages.length}</span>
            </li>
          </ul>
          {stressRate >= 50 && state.moods.length >= 3 ? (
            <p className="mt-4 rounded-2xl bg-accent/50 p-4 text-sm text-accent-foreground">
              A lot of your recent check-ins have been heavy. That's worth talking to a real person about —{" "}
              <Link to="/support" className="font-medium underline">
                campus support is here
              </Link>
              .
            </p>
          ) : null}
        </div>

        <div className="soft-card p-6">
          <h2 className="text-lg font-semibold">Recent check-ins</h2>
          {state.moods.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">Nothing logged yet.</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {state.moods
                .slice(-6)
                .reverse()
                .map((m) => {
                  const meta = moodMeta(m.mood);
                  return (
                    <li key={m.id} className="rounded-xl bg-muted/60 px-4 py-3 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">
                          {meta.emoji} {meta.label}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(m.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      {m.note ? <p className="mt-1 text-muted-foreground">{m.note}</p> : null}
                    </li>
                  );
                })}
            </ul>
          )}
        </div>
      </div>
    </PageShell>
  );
}
