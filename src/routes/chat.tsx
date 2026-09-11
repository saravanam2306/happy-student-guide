import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { generateReply, QUICK_ACTIONS, quickActionReply } from "@/lib/ai-replies";
import { useWellness } from "@/lib/wellness-store";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "AI Support Chat — Mindful Campus" },
      {
        name: "description",
        content: "A supportive, non-diagnostic chat companion for student stress, study pressure and low days.",
      },
      { property: "og:title", content: "AI Support Chat — Mindful Campus" },
      { property: "og:description", content: "Talk through student stress with a calm, supportive assistant." },
    ],
  }),
  component: ChatPage,
});

const WELCOME =
  "Hi, I'm glad you're here. I'm a supportive listener for student life — stress, exams, sleep, feeling low or just needing to vent. I'm not a therapist and I won't diagnose anything. What's on your mind today?";

function ChatPage() {
  const { state, hydrated, addMessage } = useWellness();
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const messages = state.messages;

  useEffect(() => {
    if (hydrated && messages.length === 0) addMessage("assistant", WELCOME);
  }, [hydrated, messages.length, addMessage]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, typing]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [typing]);

  function send(text: string, forcedReply?: string | null) {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    addMessage("user", trimmed);
    setInput("");
    setTyping(true);
    const reply = forcedReply ?? generateReply(trimmed);
    window.setTimeout(
      () => {
        addMessage("assistant", reply);
        setTyping(false);
      },
      700 + Math.random() * 700,
    );
  }

  return (
    <PageShell
      eyebrow="AI Support Chat"
      title="Talk it through"
      subtitle="A calm, judgement-free conversation. Nothing here is medical advice — if things feel serious, the Support page has real humans."
    >
      <div className="soft-card flex h-[62vh] min-h-[420px] flex-col overflow-hidden">
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.map((m) => (
            <div key={m.id} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
              <div
                className={
                  m.role === "user"
                    ? "max-w-[80%] rounded-3xl rounded-br-lg bg-primary px-4 py-3 text-sm text-primary-foreground"
                    : "max-w-[85%] text-sm leading-relaxed text-foreground"
                }
              >
                {m.text}
              </div>
            </div>
          ))}
          {typing ? <p className="animate-pulse text-sm text-muted-foreground">Thinking…</p> : null}
          <div ref={endRef} />
        </div>

        <div className="border-t border-border/60 p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {QUICK_ACTIONS.map((q) => (
              <button
                key={q.label}
                type="button"
                onClick={() => send(q.prompt, quickActionReply(q.label))}
                className="rounded-full border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium transition-colors hover:bg-primary/10 hover:text-primary"
              >
                {q.label}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type how you're feeling…"
              className="flex-1 rounded-full border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary/60"
            />
            <button
              type="submit"
              disabled={typing || !input.trim()}
              aria-label="Send message"
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground disabled:opacity-40"
            >
              <Send className="size-4" />
            </button>
          </form>
        </div>
      </div>
    </PageShell>
  );
}
