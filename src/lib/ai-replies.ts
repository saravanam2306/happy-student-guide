import type { MoodKey } from "./wellness-store";

export type MoodGuidance = {
  headline: string;
  message: string;
  activities: string[];
};

export const MOOD_GUIDANCE: Record<MoodKey, MoodGuidance> = {
  happy: {
    headline: "That lightness is worth holding onto",
    message:
      "It sounds like today has some real brightness in it. Noticing what created that feeling makes it easier to return to on heavier days.",
    activities: ["Write a short gratitude note", "Share the good news with a friend", "Save a positive reflection"],
  },
  good: {
    headline: "Steady days matter too",
    message:
      "Feeling generally okay is a solid place to be. A little maintenance now — rest, movement, connection — helps keep the balance through busy weeks.",
    activities: ["Take a 10-minute walk", "Plan one small thing to look forward to", "Try the study break checklist"],
  },
  okay: {
    headline: "Neutral is allowed",
    message:
      "Not every day needs to be great. If things feel flat, gentle structure and small wins usually help more than pushing harder.",
    activities: ["Box breathing for 2 minutes", "Tidy your study space", "Message someone you like talking to"],
  },
  stressed: {
    headline: "Your load sounds heavy right now",
    message:
      "Deadlines and expectations stack up fast in college. Stress is a signal, not a failing — slowing your body down first usually makes the workload feel more approachable.",
    activities: ["Box breathing (4-4-4)", "Break your next task into 3 steps", "Take a real 15-minute study break"],
  },
  sad: {
    headline: "Thank you for being honest about this",
    message:
      "Sadness can be quiet and tiring. You don't have to fix it today — being kind to yourself and staying connected to one person can be enough for now.",
    activities: ["Guided relaxation exercise", "Reach out to someone you trust", "Step outside for daylight"],
  },
  anxious: {
    headline: "Let's help your nervous system settle",
    message:
      "Anxiety often speeds everything up — thoughts, breath, heartbeat. Grounding in the present moment can gently bring the volume down.",
    activities: ["Box breathing with the visual circle", "Name 5 things you can see", "Write down the worry, then park it"],
  },
};

const OPENERS = [
  "Thanks for telling me that.",
  "I hear you.",
  "That makes a lot of sense.",
  "I'm glad you shared this.",
];

const CLOSERS = [
  "What feels heaviest right now?",
  "Would it help to try a short breathing exercise together?",
  "What would make the next hour feel 10% easier?",
  "Do you want to talk more about it, or would a small distraction help?",
];

type Rule = { keywords: string[]; reply: string };

const RULES: Rule[] = [
  {
    keywords: ["exam", "test", "midterm", "final", "grade", "gpa"],
    reply:
      "Exams have a way of making everything feel like it's riding on one afternoon. It rarely is, even when it feels that way. Studying in 25-minute blocks with real breaks tends to hold up better than long cram sessions.",
  },
  {
    keywords: ["assignment", "deadline", "submit", "project", "homework"],
    reply:
      "Deadlines stacking up is genuinely stressful. Try listing everything out and picking only the next single step — your brain settles once the pile becomes a sequence.",
  },
  {
    keywords: ["sleep", "tired", "insomnia", "awake", "exhausted"],
    reply:
      "Running low on sleep makes every other problem louder. Even a wind-down routine — screens down, lights low, slow breathing — can shift things over a few nights.",
  },
  {
    keywords: ["lonely", "alone", "friends", "homesick", "miss"],
    reply:
      "Feeling disconnected on a busy campus is more common than people admit. One low-effort contact — a text, sitting with someone at lunch — usually helps more than waiting to feel better first.",
  },
  {
    keywords: ["anxious", "anxiety", "panic", "worry", "nervous"],
    reply:
      "Anxiety tends to speed up your breathing before you notice it. Let's slow that down: in for 4, hold for 4, out for 4. I can guide you through the visual circle if you'd like.",
  },
  {
    keywords: ["sad", "down", "depressed", "empty", "cry"],
    reply:
      "That heaviness is real and you don't have to explain or justify it. Small, kind things count right now — water, daylight, one message to someone safe.",
  },
  {
    keywords: ["stress", "overwhelmed", "pressure", "burnout", "too much"],
    reply:
      "Being overwhelmed usually means too many things are competing for the same attention. Naming the top one out loud often shrinks the rest a little.",
  },
  {
    keywords: ["family", "parents", "expectation", "money", "job"],
    reply:
      "Carrying other people's expectations alongside your own coursework is a lot. Your worth isn't a performance review — it's okay to want relief from that pressure.",
  },
  {
    keywords: ["thanks", "thank you", "better", "helped"],
    reply:
      "I'm really glad that landed. You did the harder part by putting words to it. I'm here whenever you want to check in again.",
  },
];

const CRISIS = ["suicide", "kill myself", "end it", "self harm", "hurt myself", "die"];

export function generateReply(input: string): string {
  const text = input.toLowerCase();

  if (CRISIS.some((k) => text.includes(k))) {
    return "I'm really glad you told me, and I want to be honest: this is beyond what I can support on my own. Please reach out right now to your campus counseling service, someone you trust, or a crisis line (India: Tele-MANAS 14416 · US: 988). You deserve real human support, and it's available.";
  }

  const rule = RULES.find((r) => r.keywords.some((k) => text.includes(k)));
  const opener = OPENERS[Math.floor(Math.random() * OPENERS.length)];
  const closer = CLOSERS[Math.floor(Math.random() * CLOSERS.length)];

  if (rule) return `${opener} ${rule.reply} ${closer}`;

  if (text.trim().length < 12) {
    return "I'm listening — tell me a bit more about what's going on for you today. Even a messy description is fine.";
  }

  return `${opener} It sounds like there's a lot moving under the surface of that. I'm not here to diagnose anything — just to think it through with you. ${closer}`;
}

export const QUICK_ACTIONS: { label: string; prompt: string }[] = [
  { label: "Breathing Exercise", prompt: "Can you walk me through a breathing exercise?" },
  { label: "Stress Relief", prompt: "I'm feeling really stressed and I don't know where to start." },
  { label: "Study Break", prompt: "I've been studying for hours and I can't focus anymore." },
  { label: "Talk More", prompt: "I'd like to talk more about how I've been feeling." },
  { label: "Contact Counselor", prompt: "How do I contact a campus counselor?" },
];

export function quickActionReply(label: string): string | null {
  switch (label) {
    case "Breathing Exercise":
      return "Let's do box breathing. Breathe in through your nose for 4 counts… hold for 4… out through your mouth for 4. Repeat four rounds. The Wellness page has an animated circle you can follow along with.";
    case "Study Break":
      return "Close the laptop for 15 minutes. Stand up, drink water, look at something more than 6 metres away, move your shoulders, and step outside if you can. Your focus comes back faster than you'd expect.";
    case "Contact Counselor":
      return "Your campus counseling centre is the right next step — appointments are usually free and confidential for students. You'll find a simulated booking flow and hotline numbers on the Support page.";
    default:
      return null;
  }
}
