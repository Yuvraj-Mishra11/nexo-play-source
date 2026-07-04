import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Gamepad2, Trophy, User } from "lucide-react";
import { useGame, levelFromPoints } from "@/store/game";

const ITEMS = [
  { to: "/", label: "Home", icon: Home },
  { to: "/play", label: "Play", icon: Gamepad2 },
  { to: "/leaderboard", label: "Ranks", icon: Trophy },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export function AppNav() {
  const { location } = useRouterState();
  const { nickname, avatar, points, isGuest } = useGame();
  const level = levelFromPoints(points);

  return (
    <>
      {/* Top bar */}
      <header className="fixed top-0 z-40 w-full">
        <div className="mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-2xl glass px-4 py-3 mx-3 md:mx-auto md:mt-4 md:px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="relative grid h-8 w-8 place-items-center rounded-xl">
              <div
                className="absolute inset-0 rounded-xl opacity-80 blur-sm"
                style={{ background: "linear-gradient(135deg, var(--neon-purple), var(--neon-blue))" }}
              />
              <span className="relative font-display text-xs font-bold text-white">N</span>
            </div>
            <span className="font-display text-base font-bold tracking-tight">
              NEXO<span className="text-neon-purple"> PLAY</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {ITEMS.map((it) => {
              const active = location.pathname === it.to;
              return (
                <Link
                  key={it.to}
                  to={it.to}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors ${
                    active
                      ? "bg-white/10 text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <it.icon className="h-4 w-4" />
                  {it.label}
                </Link>
              );
            })}
          </nav>
          {nickname ? (
            <Link to="/profile" className="flex items-center gap-2">
              <div className="hidden text-right md:block">
                <div className="text-xs text-muted-foreground">
                  Lv {level} · {points.toLocaleString()} pts
                  {isGuest && " · Guest"}
                </div>
                <div className="font-display text-sm font-semibold">{nickname}</div>
              </div>
              <div
                className="grid h-10 w-10 place-items-center rounded-2xl text-sm font-bold text-white"
                style={{
                  background: "linear-gradient(135deg, var(--neon-purple), var(--neon-blue))",
                }}
              >
                {avatar}
              </div>
            </Link>
          ) : (
            <Link
              to="/play"
              className="rounded-full px-4 py-2 text-sm font-medium text-primary-foreground"
              style={{
                background: "linear-gradient(120deg, var(--neon-blue), var(--neon-purple))",
              }}
            >
              Play free
            </Link>
          )}
        </div>
      </header>

      {/* Bottom bar (mobile) */}
      <nav className="fixed bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full glass px-2 py-2 md:hidden">
        {ITEMS.map((it) => {
          const active = location.pathname === it.to;
          return (
            <Link
              key={it.to}
              to={it.to}
              className={`flex flex-col items-center gap-0.5 rounded-full px-4 py-1.5 text-[10px] transition-colors ${
                active ? "bg-white/10 text-foreground" : "text-muted-foreground"
              }`}
            >
              <it.icon className="h-4 w-4" />
              {it.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}

export default AppNav;