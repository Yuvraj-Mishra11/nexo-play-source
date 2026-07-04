import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Challenge } from "@/lib/challenges";

const NICK_ADJ = ["Foxtrot", "Nova", "Echo", "Zenith", "Ember", "Vortex", "Lunar", "Cobalt", "Rogue", "Solar"];
const NICK_NOUN = ["Falcon", "Comet", "Panda", "Otter", "Wolf", "Ghost", "Fox", "Tiger", "Sparrow", "Hawk"];

function generateNickname() {
  const a = NICK_ADJ[Math.floor(Math.random() * NICK_ADJ.length)];
  const n = NICK_NOUN[Math.floor(Math.random() * NICK_NOUN.length)];
  const num = Math.floor(Math.random() * 900 + 100);
  return `${a}_${n}${num}`;
}

function initials(nick: string) {
  const parts = nick.replace(/[0-9_]/g, " ").trim().split(/\s+/);
  return (parts[0]?.[0] ?? "N") + (parts[1]?.[0] ?? "P");
}

export interface CompletedEntry {
  id: string;
  title: string;
  category: string;
  points: number;
  at: number;
}

interface GameState {
  nickname: string;
  avatar: string;
  isGuest: boolean;
  points: number;
  streak: number;
  lastPlayedAt: number | null;
  currentChallenge: Challenge | null;
  history: CompletedEntry[];
  spins: number;
  ensureProfile: () => void;
  claimAccount: (nickname: string) => void;
  setChallenge: (c: Challenge | null) => void;
  completeChallenge: (c: Challenge) => void;
  skipChallenge: () => void;
  incSpins: () => void;
  reset: () => void;
}

export const useGame = create<GameState>()(
  persist(
    (set, get) => ({
      nickname: "",
      avatar: "NP",
      isGuest: true,
      points: 0,
      streak: 0,
      lastPlayedAt: null,
      currentChallenge: null,
      history: [],
      spins: 0,
      ensureProfile: () => {
        if (!get().nickname) {
          const nick = generateNickname();
          set({ nickname: nick, avatar: initials(nick) });
        }
      },
      claimAccount: (nickname) => {
        const clean = nickname.trim() || generateNickname();
        set({ nickname: clean, avatar: initials(clean), isGuest: false });
      },
      setChallenge: (c) => set({ currentChallenge: c }),
      incSpins: () => set((s) => ({ spins: s.spins + 1 })),
      completeChallenge: (c) => {
        const now = Date.now();
        const last = get().lastPlayedAt;
        const oneDay = 24 * 60 * 60 * 1000;
        let streak = get().streak;
        if (!last) streak = 1;
        else if (now - last < oneDay) streak = Math.max(streak, 1);
        else if (now - last < 2 * oneDay) streak = streak + 1;
        else streak = 1;
        const bonus = get().isGuest ? 0 : c.points;
        set({
          points: get().points + bonus,
          streak,
          lastPlayedAt: now,
          currentChallenge: null,
          history: [
            { id: c.id, title: c.title, category: c.category, points: bonus, at: now },
            ...get().history,
          ].slice(0, 50),
        });
      },
      skipChallenge: () => set({ currentChallenge: null }),
      reset: () =>
        set({
          nickname: "",
          avatar: "NP",
          isGuest: true,
          points: 0,
          streak: 0,
          lastPlayedAt: null,
          currentChallenge: null,
          history: [],
          spins: 0,
        }),
    }),
    { name: "nexo-play-v1" },
  ),
);

export function levelFromPoints(points: number) {
  return Math.floor(Math.sqrt(points / 40)) + 1;
}

export function pointsToNextLevel(points: number) {
  const lvl = levelFromPoints(points);
  const next = lvl * lvl * 40;
  return { current: points - (lvl - 1) * (lvl - 1) * 40, needed: next - (lvl - 1) * (lvl - 1) * 40 };
}