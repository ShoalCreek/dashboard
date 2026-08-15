import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { defaultLinks, type LinkItem } from "../data/topics";
import { useAuth } from "./AuthContext";

interface AppState {
  notes: Record<string, string>;
  checked: Record<string, Record<number, boolean>>;
  favorites: string[];
  links: LinkItem[];
}

const EMPTY_STATE: AppState = {
  notes: {},
  checked: {},
  favorites: [],
  links: defaultLinks,
};

function storageKey(email: string) {
  return `leaderdash:state:${email}`;
}

function loadState(email: string): AppState {
  try {
    const raw = localStorage.getItem(storageKey(email));
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      notes: parsed.notes ?? {},
      checked: parsed.checked ?? {},
      favorites: parsed.favorites ?? [],
      links: parsed.links ?? defaultLinks,
    };
  } catch {
    return EMPTY_STATE;
  }
}

interface AppStateContextValue {
  state: AppState;
  setNote: (topicId: string, text: string) => void;
  toggleCheck: (topicId: string, promptIndex: number) => void;
  toggleFavorite: (topicId: string) => void;
  progressFor: (topicId: string, total: number) => number;
  addLink: (link: Omit<LinkItem, "id">) => void;
  removeLink: (id: string) => void;
}

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const { email } = useAuth();
  const [state, setState] = useState<AppState>(() =>
    email ? loadState(email) : EMPTY_STATE,
  );

  useEffect(() => {
    setState(email ? loadState(email) : EMPTY_STATE);
  }, [email]);

  useEffect(() => {
    if (!email) return;
    try {
      localStorage.setItem(storageKey(email), JSON.stringify(state));
    } catch {
      // ignore write failures (e.g. storage full or unavailable)
    }
  }, [email, state]);

  const setNote = useCallback((topicId: string, text: string) => {
    setState((prev) => ({ ...prev, notes: { ...prev.notes, [topicId]: text } }));
  }, []);

  const toggleCheck = useCallback((topicId: string, promptIndex: number) => {
    setState((prev) => {
      const topicChecks = { ...(prev.checked[topicId] ?? {}) };
      topicChecks[promptIndex] = !topicChecks[promptIndex];
      return { ...prev, checked: { ...prev.checked, [topicId]: topicChecks } };
    });
  }, []);

  const toggleFavorite = useCallback((topicId: string) => {
    setState((prev) => {
      const isFav = prev.favorites.includes(topicId);
      return {
        ...prev,
        favorites: isFav
          ? prev.favorites.filter((id) => id !== topicId)
          : [...prev.favorites, topicId],
      };
    });
  }, []);

  const progressFor = useCallback(
    (topicId: string, total: number) => {
      if (total === 0) return 0;
      const topicChecks = state.checked[topicId];
      if (!topicChecks) return 0;
      const done = Object.values(topicChecks).filter(Boolean).length;
      return Math.round((done / total) * 100);
    },
    [state.checked],
  );

  const addLink = useCallback((link: Omit<LinkItem, "id">) => {
    setState((prev) => ({
      ...prev,
      links: [...prev.links, { ...link, id: crypto.randomUUID() }],
    }));
  }, []);

  const removeLink = useCallback((id: string) => {
    setState((prev) => ({ ...prev, links: prev.links.filter((l) => l.id !== id) }));
  }, []);

  const value = useMemo(
    () => ({ state, setNote, toggleCheck, toggleFavorite, progressFor, addLink, removeLink }),
    [state, setNote, toggleCheck, toggleFavorite, progressFor, addLink, removeLink],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used within an AppStateProvider");
  return ctx;
}
