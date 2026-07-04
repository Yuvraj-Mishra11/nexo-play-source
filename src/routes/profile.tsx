import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppNav } from "@/components/AppNav";
import { useGame, levelFromPoints, pointsToNextLevel } from "@/store/game";
import { Flame, Trophy, Zap, LogOut } from "lucide-react";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — NEXO PLAY" },
      { name: "description", content: "Your NEXO PLAY nickname, level, streak, and history." },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { ensureProfile, nickname, avatar, points, streak, history, isGuest, claimAccount, reset } = useGame();
  const [draft, setDraft] = useState("");

  useEffect(() => {
    ensureProfile();
  }, [ensureProfile]);
  useEffect(() => {
    setDraft(nickname);
  }, [nickname]);

  const level = levelFromPoints(points);
  const { current, needed } = pointsToNextLevel(points);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppNav />
      <main className="mx-auto max-w-4xl px-4 pb-32 pt-28 md:px-6 md:pt-32">
        <div className="rounded-3xl glass p-6 md:p-8">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
            <div
              className="grid h-24 w-24 place-items-center rounded-3xl text-3xl font-bold text-white"
              style={{
                background: "linear-gradient(135deg, var(--neon-purple), var(--neon-blue))",
              }}
            >
              {avatar}
            </div>
            <div className="flex-1">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                {isGuest ? "Guest player" : "Player"}
              </div>
              <div className="mt-1 font-display text-3xl font-bold md:text-4xl">
                {nickname || "…"}
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <Badge icon={Trophy} color="var(--neon-purple)" label={`Level ${level}`} />
                <Badge icon={Zap} color="var(--neon-cyan)" label={`${points.toLocaleString()} Nexo Points`} />
                <Badge icon={Flame} color="var(--neon-amber)" label={`${streak}-day streak`} />
              </div>
              <div className="mt-4 h-2 w-full max-w-sm overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.min(100, (current / needed) * 100)}%`,
                    background: "linear-gradient(90deg, var(--neon-blue), var(--neon-purple))",
                  }}
                />
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {current} / {needed} XP to level {level + 1}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl glass p-6">
            <div className="text-xs uppercase tracking-widest text-neon-cyan">
              {isGuest ? "Claim your account" : "Nickname"}
            </div>
            <div className="mt-2 font-display text-xl font-semibold">
              {isGuest ? "Save your progress" : "Change nickname"}
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {isGuest
                ? "Guests can play, but points and streaks don't count. Pick a nickname to start earning."
                : "Your nickname is what other players see. No personal info required."}
            </p>
            <div className="mt-4 flex gap-2">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Your nickname"
                maxLength={20}
                className="flex-1 rounded-full glass px-4 py-2.5 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-neon-purple"
              />
              <button
                onClick={() => claimAccount(draft)}
                className="rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground"
                style={{
                  background: "linear-gradient(120deg, var(--neon-blue), var(--neon-purple))",
                }}
              >
                {isGuest ? "Claim" : "Save"}
              </button>
            </div>
          </div>

          <div className="rounded-3xl glass p-6">
            <div className="text-xs uppercase tracking-widest text-neon-cyan">
              Recent history
            </div>
            <div className="mt-2 font-display text-xl font-semibold">
              Your last challenges
            </div>
            {history.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">
                Nothing yet. Spin the wheel to log your first one.
              </p>
            ) : (
              <ul className="mt-4 space-y-2">
                {history.slice(0, 6).map((h) => (
                  <li
                    key={h.at}
                    className="flex items-center justify-between rounded-2xl glass px-4 py-3 text-sm"
                  >
                    <div>
                      <div className="font-medium">{h.title}</div>
                      <div className="text-xs text-muted-foreground">
                        {h.category} · {new Date(h.at).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="text-neon-amber">+{h.points}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={() => {
              if (confirm("Reset your local NEXO PLAY progress?")) reset();
            }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs text-muted-foreground hover:text-destructive"
          >
            <LogOut className="h-3.5 w-3.5" />
            Reset progress
          </button>
        </div>
      </main>
    </div>
  );
}

function Badge({
  icon: Icon,
  label,
  color,
}: {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  label: string;
  color: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full glass px-3 py-1">
      <Icon className="h-3.5 w-3.5" style={{ color }} />
      {label}
    </span>
  );
}