import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { AppNav } from "@/components/AppNav";
import { useGame, levelFromPoints } from "@/store/game";
import { Trophy, Flame } from "lucide-react";

export const Route = createFileRoute("/leaderboard")({
  head: () => ({
    meta: [
      { title: "Leaderboard — NEXO PLAY" },
      { name: "description", content: "See where you rank against other NEXO PLAY players this week." },
    ],
  }),
  component: LeaderboardPage,
});

const MOCK_PLAYERS = [
  { nickname: "Nova_Wolf217", points: 8420, streak: 42 },
  { nickname: "Zenith_Fox704", points: 7115, streak: 28 },
  { nickname: "Ember_Panda913", points: 6890, streak: 19 },
  { nickname: "Vortex_Hawk321", points: 5544, streak: 21 },
  { nickname: "Lunar_Otter608", points: 4980, streak: 14 },
  { nickname: "Cobalt_Sparrow182", points: 4210, streak: 10 },
  { nickname: "Rogue_Comet445", points: 3855, streak: 9 },
  { nickname: "Solar_Tiger872", points: 3120, streak: 7 },
  { nickname: "Echo_Ghost991", points: 2670, streak: 6 },
  { nickname: "Foxtrot_Falcon308", points: 1990, streak: 4 },
];

function LeaderboardPage() {
  const { ensureProfile, nickname, points, streak, isGuest } = useGame();

  useEffect(() => {
    ensureProfile();
  }, [ensureProfile]);

  const all = [...MOCK_PLAYERS];
  if (nickname && !isGuest) {
    all.push({ nickname, points, streak });
  }
  const ranked = all.sort((a, b) => b.points - a.points);
  const myRank = ranked.findIndex((p) => p.nickname === nickname) + 1;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppNav />
      <main className="mx-auto max-w-3xl px-4 pb-32 pt-28 md:px-6 md:pt-32">
        <div className="text-center">
          <div className="inline-flex rounded-full glass px-3 py-1 text-xs uppercase tracking-widest text-neon-amber">
            This week
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">
            The <span className="text-gradient">chaos leaderboard</span>
          </h1>
          <p className="mt-3 text-muted-foreground">
            Top players by Nexo Points earned this week.
          </p>
        </div>

        {myRank > 0 && (
          <div className="mt-8 rounded-2xl glass p-4">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">
              Your rank
            </div>
            <div className="mt-1 flex items-center justify-between">
              <div className="font-display text-2xl font-bold">
                #{myRank} · {nickname}
              </div>
              <div className="text-neon-amber">{points.toLocaleString()} pts</div>
            </div>
          </div>
        )}

        <ol className="mt-6 space-y-2">
          {ranked.slice(0, 12).map((p, i) => {
            const me = p.nickname === nickname;
            return (
              <li
                key={p.nickname}
                className={`flex items-center justify-between rounded-2xl glass px-4 py-3 ${
                  me ? "ring-2 ring-neon-purple" : ""
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="grid h-9 w-9 place-items-center rounded-xl font-display text-sm font-bold"
                    style={{
                      background:
                        i === 0
                          ? "linear-gradient(135deg, var(--neon-amber), var(--neon-purple))"
                          : i === 1
                            ? "linear-gradient(135deg, #C0C0C0, var(--neon-blue))"
                            : i === 2
                              ? "linear-gradient(135deg, #CD7F32, var(--neon-amber))"
                              : "oklch(1 0 0 / 0.06)",
                      color: i < 3 ? "#0b0f1a" : undefined,
                    }}
                  >
                    {i + 1}
                  </div>
                  <div>
                    <div className="font-medium">{p.nickname}</div>
                    <div className="text-xs text-muted-foreground">
                      Lv {levelFromPoints(p.points)}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="inline-flex items-center gap-1 text-neon-amber">
                    <Flame className="h-3.5 w-3.5" />
                    {p.streak}d
                  </span>
                  <span className="inline-flex items-center gap-1 text-foreground">
                    <Trophy className="h-3.5 w-3.5 text-neon-purple" />
                    {p.points.toLocaleString()}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </main>
    </div>
  );
}