import { useEffect, useMemo, useRef, useState } from "react";
import {
  Laugh,
  Wand2,
  Brain,
  Compass,
  Dumbbell,
  Sparkles,
  HeartHandshake,
  Flame,
  Zap,
} from "lucide-react";
import {
  CATEGORY_COLORS,
  CATEGORY_ORDER,
  CHALLENGES,
  randomChallenge,
  type Category,
  type Challenge,
} from "@/lib/challenges";

const ICONS: Record<Category, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Funny: Laugh,
  Creative: Wand2,
  Brain: Brain,
  Adventure: Compass,
  Fitness: Dumbbell,
  Mystery: Sparkles,
  Kindness: HeartHandshake,
  Surprise: Flame,
};

interface Props {
  interactive?: boolean;
  onResult?: (c: Challenge) => void;
  onSpinStart?: () => void;
  autoIdle?: boolean;
  size?: "md" | "lg";
}

/**
 * Performant Chaos Wheel. Uses a single transform on the wheel ring
 * driven by CSS transitions (spin) or a low-cost CSS keyframe (idle).
 * No framer-motion rotation, no filter:blur, no conic-gradient repaint.
 */
export function ChaosWheel({
  interactive = false,
  onResult,
  onSpinStart,
  autoIdle = true,
  size = "lg",
}: Props) {
  const segments = CATEGORY_ORDER;
  const segCount = segments.length;
  const segDeg = 360 / segCount;

  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [current, setCurrent] = useState<Challenge | null>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  // Idle drift — pure CSS animation applied when not actively spinning.
  useEffect(() => {
    if (!ringRef.current) return;
    ringRef.current.style.animation =
      autoIdle && !spinning && rotation === 0
        ? "nexo-spin 60s linear infinite"
        : "none";
  }, [autoIdle, spinning, rotation]);

  const spin = () => {
    if (spinning) return;
    onSpinStart?.();
    const target = randomChallenge(current?.id);
    const targetIndex = segments.indexOf(target.category);
    // Land the target segment at the top (pointer at 0deg).
    const base = 360 * 6; // 6 full turns
    const perSegment = segDeg;
    const jitter = (Math.random() - 0.5) * (perSegment * 0.6);
    const landing = -(targetIndex * perSegment + perSegment / 2) + jitter;
    const next = Math.round(rotation / 360) * 360 + base + landing;
    setSpinning(true);
    // Ensure idle animation cleared before applying transition
    if (ringRef.current) ringRef.current.style.animation = "none";
    // Trigger reflow so the transition starts from current rotation
    void ringRef.current?.offsetWidth;
    setRotation(next);
    window.setTimeout(() => {
      setSpinning(false);
      setCurrent(target);
      onResult?.(target);
    }, 4200);
  };

  const inner = useMemo(() => {
    if (current) {
      return (
        <>
          <div className="text-[10px] uppercase tracking-widest text-neon-cyan">
            {current.category}
          </div>
          <div className="mt-2 font-display text-lg font-semibold leading-tight md:text-2xl">
            {current.title}
          </div>
          <div className="mt-2 line-clamp-3 text-xs text-muted-foreground md:text-sm">
            {current.description}
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-widest text-neon-amber">
            <Zap className="h-3 w-3" /> +{current.points} Nexo Pts
          </div>
        </>
      );
    }
    if (spinning) {
      return (
        <>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">
            Rolling…
          </div>
          <div className="mt-2 font-display text-2xl font-semibold">
            <span className="text-gradient">Chaos incoming</span>
          </div>
        </>
      );
    }
    return (
      <>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">
          {interactive ? "Tap to spin" : "Your challenge"}
        </div>
        <div className="mt-2 font-display text-xl font-semibold leading-tight md:text-2xl">
          Text a friend the
          <br />
          <span className="text-gradient">weirdest fact</span>
          <br />
          you know
        </div>
        <div className="mt-3 inline-flex items-center gap-1.5 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-widest text-neon-cyan">
          <Zap className="h-3 w-3" /> +40 Nexo Pts
        </div>
      </>
    );
  }, [current, spinning, interactive]);

  const dimensions = size === "lg" ? "max-w-md md:max-w-none" : "max-w-xs";

  return (
    <div className={`relative mx-auto w-full ${dimensions}`}>
      <div className="relative aspect-square w-full">
        {/* outer glow — static gradient, no continuous animation */}
        <div
          className="absolute inset-0 rounded-full opacity-50 blur-2xl"
          style={{
            background:
              "conic-gradient(from 0deg, var(--neon-blue), var(--neon-purple), var(--neon-cyan), var(--neon-blue))",
          }}
        />
        {/* rotating ring */}
        <div
          ref={ringRef}
          className="absolute inset-0 rounded-full glass"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning
              ? "transform 4.2s cubic-bezier(0.16, 1, 0.3, 1)"
              : "none",
            willChange: "transform",
            transformOrigin: "50% 50%",
          }}
        >
          <div className="absolute inset-2 rounded-full border border-white/10" />
          {segments.map((label, i) => {
            const angle = i * segDeg + segDeg / 2;
            const Icon = ICONS[label];
            const color = CATEGORY_COLORS[label];
            return (
              <div
                key={label}
                className="absolute left-1/2 top-1/2"
                style={{
                  transform: `translate(-50%,-50%) rotate(${angle}deg) translateY(-42%)`,
                }}
              >
                <div
                  className="grid h-10 w-10 place-items-center rounded-2xl glass"
                  style={{ transform: `rotate(${-angle}deg)` }}
                >
                  <Icon className="h-4 w-4" style={{ color }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* inner card / clickable center */}
        <button
          type="button"
          onClick={interactive ? spin : undefined}
          disabled={!interactive || spinning}
          className={`absolute inset-[20%] rounded-full glass grid place-items-center text-center p-4 shadow-2xl ${
            interactive
              ? "cursor-pointer hover:scale-[1.03] active:scale-[0.98] transition-transform"
              : "cursor-default"
          }`}
        >
          <div>{inner}</div>
        </button>

        {/* pointer */}
        <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
          <div
            className="h-6 w-6 rotate-45 rounded-md"
            style={{
              background:
                "linear-gradient(135deg, var(--neon-purple), var(--neon-blue))",
              boxShadow: "0 0 24px oklch(0.68 0.24 305 / 0.6)",
            }}
          />
        </div>
      </div>

      {interactive && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={spin}
            disabled={spinning}
            className="group relative inline-flex items-center justify-center rounded-full px-6 py-3 font-medium text-primary-foreground transition-transform hover:scale-[1.03] active:scale-[0.98] disabled:opacity-60"
            style={{
              background:
                "linear-gradient(120deg, var(--neon-blue), var(--neon-purple))",
            }}
          >
            <span
              className="absolute inset-0 rounded-full opacity-40 blur-xl"
              style={{
                background:
                  "linear-gradient(120deg, var(--neon-blue), var(--neon-purple))",
              }}
            />
            <span className="relative">
              {spinning ? "Spinning…" : current ? "Spin again" : "Spin the wheel"}
            </span>
          </button>
          {current && (
            <button
              onClick={() => onResult?.(current)}
              className="rounded-full glass px-5 py-3 text-sm hover:bg-white/5 transition-colors"
            >
              Accept →
            </button>
          )}
        </div>
      )}

      <div className="sr-only" aria-live="polite">
        {current ? `New challenge: ${current.title}` : ""}
      </div>
      <span className="sr-only">{CHALLENGES.length} challenges available</span>
    </div>
  );
}

export default ChaosWheel;