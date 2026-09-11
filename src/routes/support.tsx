import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AlertTriangle, PhoneCall, ShieldCheck, Users } from "lucide-react";
import { toast } from "sonner";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Support & Campus Counselor — Mindful Campus" },
      {
        name: "description",
        content: "Campus counseling, emergency support and crisis hotline information for students who need a human.",
      },
      { property: "og:title", content: "Support & Campus Counselor — Mindful Campus" },
      { property: "og:description", content: "Real human support: counselors, hotlines and trusted people." },
    ],
  }),
  component: SupportPage,
});

const HOTLINES = [
  { region: "India", name: "Tele-MANAS (24/7)", number: "14416" },
  { region: "India", name: "AASRA", number: "+91 98204 66726" },
  { region: "USA", name: "Suicide & Crisis Lifeline", number: "988" },
  { region: "UK", name: "Samaritans", number: "116 123" },
];

const ACTIONS = [
  {
    key: "counselor",
    icon: Users,
    title: "Contact Campus Counselor",
    body: "Free, confidential appointments for enrolled students. Usually within 2–3 working days.",
    cta: "Request an appointment",
    result:
      "Request sent (simulated). A counselor would normally email you within one working day at your campus address.",
  },
  {
    key: "emergency",
    icon: AlertTriangle,
    title: "Emergency Support",
    body: "For immediate risk to yourself or someone else — campus security and local emergency services.",
    cta: "Show emergency contacts",
    result:
      "Campus security: 100 (simulated) · Emergency services: 112 · Please stay with someone you trust while you call.",
  },
  {
    key: "trusted",
    icon: ShieldCheck,
    title: "Talk to Someone I Trust",
    body: "A friend, family member, professor or mentor. Sharing early makes things smaller.",
    cta: "Draft a message",
    result:
      "Draft ready: “Hey — I've been having a rough week and could use someone to talk to. Are you free later today?”",
  },
];

function SupportPage() {
  const [opened, setOpened] = useState<Record<string, boolean>>({});

  return (
    <PageShell
      eyebrow="Support"
      title="When you need a human, not an app"
      subtitle="Mindful Campus is a supportive companion. It does not replace counseling, therapy, diagnosis or emergency care."
    >
      <div className="soft-card mb-6 border-destructive/30 bg-destructive/5 p-6">
        <p className="flex items-start gap-3 text-sm">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-destructive" />
          <span>
            <strong>Important:</strong> If you are in danger or thinking about harming yourself, please contact a
            crisis line or emergency services right now. This assistant cannot provide crisis care.
          </span>
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {ACTIONS.map(({ key, icon: Icon, title, body, cta, result }) => (
          <div key={key} className="soft-card flex flex-col p-6">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Icon className="size-5" />
            </span>
            <h2 className="mt-4 text-lg font-semibold">{title}</h2>
            <p className="mt-2 flex-1 text-sm text-muted-foreground">{body}</p>
            <button
              type="button"
              onClick={() => {
                setOpened((o) => ({ ...o, [key]: true }));
                toast.success(`${title}: step completed (simulated).`);
              }}
              className="mt-4 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground"
            >
              {cta}
            </button>
            {opened[key] ? (
              <p className="mt-3 rounded-2xl bg-accent/50 p-4 text-sm text-accent-foreground">{result}</p>
            ) : null}
          </div>
        ))}
      </div>

      <div className="soft-card mt-6 p-6">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <PhoneCall className="size-5 text-primary" /> Crisis hotlines
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {HOTLINES.map((h) => (
            <div key={h.name} className="flex items-center justify-between rounded-xl bg-muted/60 px-4 py-3 text-sm">
              <span>
                <span className="font-medium">{h.name}</span>
                <span className="ml-2 text-xs text-muted-foreground">{h.region}</span>
              </span>
              <a href={`tel:${h.number.replace(/\s/g, "")}`} className="font-semibold text-primary">
                {h.number}
              </a>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
