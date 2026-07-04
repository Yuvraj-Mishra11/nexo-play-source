import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, User as UserIcon, Globe2, Check, X, Flame, Trophy, Zap, Clock } from "lucide-react";
import { AppNav } from "@/components/AppNav";
import { ChaosWheel } from "@/components/ChaosWheel";
import { useGame, levelFromPoints, pointsToNextLevel } from "@/store/game";
import type { Challenge } from "@/lib/challenges";

export const Route = createFileRoute("/play")({
  head: () => ({
    meta: [
      { title: "Play — NEXO PLAY" },
      { name: "description", content: "Spin the Chaos Wheel and get an instant challenge. Solo, friends, or random players." },
    ],
  }),
  component: PlayPage,
});

const MODES = [
  { id: "solo", label: "Solo", icon: UserIcon, desc: "Just you and the wheel." },
  { id: "friends", label: "Friends", icon: Users, desc: "Invite up to 6 into a private room." },
  { id: "random", label: "Random", icon: Globe2, desc: "Match with players worldwide." },
] as const;

function PlayPage() {
  const { ensureProfile, currentChallenge, setChallenge, completeChallenge, skipChallenge, incSpins, points, streak, isGuest, spins } = useGame();
  const [mode, setMode] = useState<(typeof MODES)[number]["id"]>("solo");
  const [reveal, setReveal] = useState<Challenge | null>(null);

  useEffect(() => {
    ensureProfile();
  }, [ensureProfile]);

  const { current, needed } = pointsToNextLevel(points);
  const level = levelFromPoints(points);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <BackdropAurora />
      <AppNav />

      <main className="mx-auto max-w-6xl px-4 pb-32 pt-28 md:px-6 md:pt-32">
        {/* Header stats */}
        <div className="grid gap-3 md:grid-cols-4">
          <StatCard label="Level" value={String(level)} sub={`${current}/${needed} XP`} color="var(--neon-blue)" icon={Zap} progress={current / needed} />
          <StatCard label="Nexo Points" value={points.toLocaleString()} sub={isGuest ? "Sign up to earn" : "Keep spinning"} color="var(--neon-purple)" icon={Trophy} />
          <StatCard label="Streak" value={`${streak}d`} sub="Play daily to grow it" color="var(--neon-amber)" icon={Flame} />
          <StatCard label="Spins" value={String(spins)} sub="This session" color="var(--neon-cyan)" icon={Clock} />
        </div>

        {/* Mode + Wheel */}
        <div className="mt-8 grid gap-8 md:grid-cols-[280px_1fr] md:items-start">
          <aside className="space-y-3">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">
              Choose mode
            </div>
            {MODES.map((m) => {
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={`flex w-full items-start gap-3 rounded-2xl glass p-4 text-left transition-all hover:bg-white/5 ${
                    active ? "ring-2 ring-neon-purple" : ""
                  }`}
                >
                  <div
                    className="grid h-10 w-10 place-items-center rounded-xl glass"
                    style={{ color: active ? "var(--neon-purple)" : undefined }}
                  >
                    <m.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display font-semibold">{m.label}</div>
                    <div className="text-xs text-muted-foreground">{m.desc}</div>
                  </div>
                </button>
              );
            })}
            {isGuest && (
              <div className="rounded-2xl glass p-4 text-xs text-muted-foreground">
                Playing as <span className="text-foreground">Guest</span>. Points aren't saved.
                <a href="/profile" className="mt-2 block text-neon-cyan hover:underline">
                  Claim your nickname →
                </a>
              </div>
            )}
          </aside>

          <section className="relative">
            <ChaosWheel
              interactive
              onSpinStart={incSpins}
              onResult={(c) => {
                setChallenge(c);
                setReveal(c);
              }}
            />
          </section>
        </div>

        {/* Active challenge card (if not showing reveal modal) */}
        {currentChallenge && !reveal && (
          <div className="mt-10 rounded-3xl glass p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-neon-cyan">
                  Active challenge · {currentChallenge.category}
                </div>
                <div className="mt-2 font-display text-2xl font-bold md:text-3xl">
                  {currentChallenge.title}
                </div>
                <p className="mt-3 max-w-xl text-muted-foreground">
                  {currentChallenge.description}
                </p>
              </div>
              <div className="hidden shrink-0 rounded-2xl glass px-4 py-3 text-center md:block">
                <div className="font-display text-2xl text-neon-amber">
                  +{currentChallenge.points}
                </div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  Nexo pts
                </div>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => completeChallenge(currentChallenge)}
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-medium text-primary-foreground"
                style={{
                  background: "linear-gradient(120deg, var(--neon-green), var(--neon-cyan))",
                }}
              >
                <Check className="h-4 w-4" /> Mark complete
              </button>
              <button
                onClick={skipChallenge}
                className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm hover:bg-white/5"
              >
                <X className="h-4 w-4" /> Skip
              </button>
            </div>
          </div>
        )}
      </main>

      <ChallengeReveal
        challenge={reveal}
        onAccept={() => setReveal(null)}
        onSkip={() => {
          skipChallenge();
          setReveal(null);
        }}
      />
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
  color,
  icon: Icon,
  progress,
}: {
  label: string;
  value: string;
  sub: string;
  color: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  progress?: number;
}) {
  return (
    <div className="rounded-2xl glass p-4">
      <div className="flex items-center justify-between">
        <div className="text-xs uppercase tracking-widest text-muted-foreground">
          {label}
        </div>
        <Icon className="h-4 w-4" style={{ color }} />
      </div>
      <div className="mt-2 font-display text-3xl font-bold" style={{ color }}>
        {value}
      </div>
      <div className="text-xs text-muted-foreground">{sub}</div>
      {progress !== undefined && (
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
          <div
            className="h-full rounded-full"
            style={{
              width: `${Math.min(100, Math.max(0, progress * 100))}%`,
              background: `linear-gradient(90deg, ${color}, var(--neon-purple))`,
            }}
          />
        </div>
      )}
    </div>
  );
}

function ChallengeReveal({
  challenge,
  onAccept,
  onSkip,
}: {
  challenge: Challenge | null;
  onAccept: () => void;
  onSkip: () => void;
}) {
  return (
    <AnimatePresence>
      {challenge && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 10 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="w-full max-w-md rounded-3xl glass p-6 text-center md:p-8"
          >
            <div className="text-xs uppercase tracking-widest text-neon-cyan">
              Challenge unlocked
            </div>
            <div
              className="mx-auto mt-4 grid h-14 w-14 place-items-center rounded-2xl"
              style={{
                background: "linear-gradient(135deg, var(--neon-purple), var(--neon-blue))",
              }}
            >
              <Zap className="h-6 w-6 text-white" />
            </div>
            <div className="mt-4 font-display text-2xl font-bold md:text-3xl">
              {challenge.title}
            </div>
            <div className="mt-2 text-sm text-muted-foreground">
              {challenge.description}
            </div>
            <div className="mt-4 flex justify-center gap-3 text-xs text-muted-foreground">
              <span className="rounded-full glass px-3 py-1">{challenge.category}</span>
              <span className="rounded-full glass px-3 py-1">~{challenge.minutes} min</span>
              <span className="rounded-full glass px-3 py-1 text-neon-amber">
                +{challenge.points} pts
              </span>
            </div>
            <div className="mt-6 flex gap-3">
              <button
                onClick={onSkip}
                className="flex-1 rounded-full glass px-5 py-3 text-sm hover:bg-white/5"
              >
                Skip
              </button>
              <button
                onClick={onAccept}
                className="flex-1 rounded-full px-5 py-3 text-sm font-medium text-primary-foreground"
                style={{
                  background: "linear-gradient(120deg, var(--neon-blue), var(--neon-purple))",
                }}
              >
                Accept challenge
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function BackdropAurora() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--neon-purple), transparent 60%)" }}
      />
      <div
        className="absolute top-1/2 -right-40 h-[500px] w-[500px] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--neon-blue), transparent 60%)" }}
      />
    </div>
  );
}