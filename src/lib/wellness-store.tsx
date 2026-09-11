import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type MoodKey = "happy" | "good" | "okay" | "stressed" | "sad" | "anxious";

export type MoodEntry = {
  id: string;
  mood: MoodKey;
  note: string;
  createdAt: string;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  createdAt: string;
};

export type Reflection = {
  id: string;
  text: string;
  createdAt: string;
};

export type WellnessState = {
  consent: boolean;
  storageEnabled: boolean;
  moods: MoodEntry[];
  messages: ChatMessage[];
  reflections: Reflection[];
  activities: Record<string, number>;
};

const STORAGE_KEY = "mind-campus-state-v1";

const initialState: WellnessState = {
  consent: true,
  storageEnabled: true,
  moods: [],
  messages: [],
  reflections: [],
  activities: {},
};

type Ctx = {
  state: WellnessState;
  hydrated: boolean;
  addMood: (mood: MoodKey, note: string) => void;
  addMessage: (role: ChatMessage["role"], text: string) => void;
  setMessages: (messages: ChatMessage[]) => void;
  addReflection: (text: string) => void;
  completeActivity: (key: string) => void;
  setConsent: (value: boolean) => void;
  setStorageEnabled: (value: boolean) => void;
  clearAll: () => void;
};

const WellnessContext = createContext<Ctx | null>(null);

export function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function WellnessProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<WellnessState>(initialState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setState({ ...initialState, ...(JSON.parse(raw) as WellnessState) });
    } catch {
      /* ignore corrupted storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (state.storageEnabled && state.consent) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      /* storage unavailable */
    }
  }, [state, hydrated]);

  const addMood = useCallback((mood: MoodKey, note: string) => {
    setState((s) => ({
      ...s,
      moods: [...s.moods, { id: uid(), mood, note, createdAt: new Date().toISOString() }],
    }));
  }, []);

  const addMessage = useCallback((role: ChatMessage["role"], text: string) => {
    setState((s) => ({
      ...s,
      messages: [...s.messages, { id: uid(), role, text, createdAt: new Date().toISOString() }],
    }));
  }, []);

  const setMessages = useCallback((messages: ChatMessage[]) => {
    setState((s) => ({ ...s, messages }));
  }, []);

  const addReflection = useCallback((text: string) => {
    setState((s) => ({
      ...s,
      reflections: [...s.reflections, { id: uid(), text, createdAt: new Date().toISOString() }],
    }));
  }, []);

  const completeActivity = useCallback((key: string) => {
    setState((s) => ({ ...s, activities: { ...s.activities, [key]: (s.activities[key] ?? 0) + 1 } }));
  }, []);

  const setConsent = useCallback((value: boolean) => setState((s) => ({ ...s, consent: value })), []);
  const setStorageEnabled = useCallback(
    (value: boolean) => setState((s) => ({ ...s, storageEnabled: value })),
    [],
  );

  const clearAll = useCallback(() => {
    setState((s) => ({ ...initialState, consent: s.consent, storageEnabled: s.storageEnabled }));
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      state,
      hydrated,
      addMood,
      addMessage,
      setMessages,
      addReflection,
      completeActivity,
      setConsent,
      setStorageEnabled,
      clearAll,
    }),
    [
      state,
      hydrated,
      addMood,
      addMessage,
      setMessages,
      addReflection,
      completeActivity,
      setConsent,
      setStorageEnabled,
      clearAll,
    ],
  );

  return <WellnessContext.Provider value={value}>{children}</WellnessContext.Provider>;
}

export function useWellness() {
  const ctx = useContext(WellnessContext);
  if (!ctx) throw new Error("useWellness must be used inside WellnessProvider");
  return ctx;
}

export const MOODS: {
  key: MoodKey;
  label: string;
  emoji: string;
  score: number;
  tint: string;
}[] = [
  { key: "happy", label: "Happy", emoji: "😄", score: 5, tint: "from-amber-200/70 to-amber-100/40" },
  { key: "good", label: "Good", emoji: "🙂", score: 4, tint: "from-emerald-200/70 to-emerald-100/40" },
  { key: "okay", label: "Okay", emoji: "😐", score: 3, tint: "from-sky-200/70 to-sky-100/40" },
  { key: "stressed", label: "Stressed", emoji: "😣", score: 2, tint: "from-orange-200/70 to-orange-100/40" },
  { key: "sad", label: "Sad", emoji: "😔", score: 2, tint: "from-indigo-200/70 to-indigo-100/40" },
  { key: "anxious", label: "Anxious", emoji: "😰", score: 1, tint: "from-violet-200/70 to-violet-100/40" },
];

export function moodMeta(key: MoodKey) {
  return MOODS.find((m) => m.key === key) ?? MOODS[2]!;
}
