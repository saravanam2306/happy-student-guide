import { createFileRoute } from "@tanstack/react-router";
import { Lock, ShieldCheck, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageShell } from "@/components/PageShell";
import { useWellness } from "@/lib/wellness-store";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Privacy & Consent — Mindful Campus" },
      {
        name: "description",
        content: "Control what Mindful Campus stores on your device, review consent, and clear your chat and mood history.",
      },
      { property: "og:title", content: "Privacy & Consent — Mindful Campus" },
      { property: "og:description", content: "Your data stays on your device, and you can erase it anytime." },
    ],
  }),
  component: ProfilePage,
});

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${checked ? "bg-primary" : "bg-muted-foreground/30"}`}
    >
      <span
        className={`absolute top-1 size-5 rounded-full bg-background transition-all ${checked ? "left-6" : "left-1"}`}
      />
    </button>
  );
}

function ProfilePage() {
  const { state, setConsent, setStorageEnabled, clearAll } = useWellness();

  return (
    <PageShell
      eyebrow="Privacy First • User Consent • Human Oversight"
      title="Your data, your call"
      subtitle="Everything you write stays in this browser. Nothing is uploaded, sold or shared with your college."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="soft-card p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <ShieldCheck className="size-5 text-primary" /> Consent & storage
          </h2>

          <div className="mt-5 space-y-4">
            <div className="flex items-start justify-between gap-4 rounded-2xl bg-muted/60 p-4">
              <div>
                <p className="text-sm font-medium">I consent to using this wellness tool</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  You can withdraw consent anytime; saved data is removed immediately.
                </p>
              </div>
              <Toggle checked={state.consent} onChange={setConsent} label="Consent" />
            </div>

            <div className="flex items-start justify-between gap-4 rounded-2xl bg-muted/60 p-4">
              <div>
                <p className="text-sm font-medium">Save my check-ins on this device</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Turn off to use the app in session-only mode with no history kept.
                </p>
              </div>
              <Toggle checked={state.storageEnabled} onChange={setStorageEnabled} label="Local storage" />
            </div>
          </div>

          <p className="mt-5 flex items-start gap-2 text-xs text-muted-foreground">
            <Lock className="mt-0.5 size-3.5 shrink-0" />
            Status:{" "}
            {state.consent && state.storageEnabled
              ? "consent given, history saved locally."
              : "history is not being stored."}
          </p>
        </div>

        <div className="soft-card p-6">
          <h2 className="text-lg font-semibold">What's stored right now</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex justify-between rounded-xl bg-muted/60 px-4 py-3">
              <span>Mood check-ins</span> <span className="font-semibold">{state.moods.length}</span>
            </li>
            <li className="flex justify-between rounded-xl bg-muted/60 px-4 py-3">
              <span>Chat messages</span> <span className="font-semibold">{state.messages.length}</span>
            </li>
            <li className="flex justify-between rounded-xl bg-muted/60 px-4 py-3">
              <span>Saved reflections</span> <span className="font-semibold">{state.reflections.length}</span>
            </li>
          </ul>

          <button
            type="button"
            onClick={() => {
              clearAll();
              toast.success("Chat and mood history cleared.");
            }}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-destructive px-4 py-3 text-sm font-medium text-destructive-foreground"
          >
            <Trash2 className="size-4" /> Clear chat & mood history
          </button>

          <p className="mt-4 text-xs text-muted-foreground">
            Human oversight: this assistant never diagnoses and always defers to campus counselors for anything
            serious.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
