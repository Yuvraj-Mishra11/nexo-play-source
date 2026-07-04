import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Sparkles,
  Users,
  Trophy,
  ShieldCheck,
  Zap,
  Flame,
  Brain,
  Compass,
  Dumbbell,
  HeartHandshake,
  Wand2,
  Laugh,
  ChevronDown,
} from "lucide-react";
import { ChaosWheel } from "@/components/ChaosWheel";

export const Route = createFileRoute("/")({
  component: Index,
});

const CATEGORIES = [
  { icon: Laugh, label: "Funny", color: "var(--neon-amber)" },
  { icon: Wand2, label: "Creative", color: "var(--neon-purple)" },
  { icon: Brain, label: "Brain", color: "var(--neon-cyan)" },
  { icon: Compass, label: "Adventure", color: "var(--neon-blue)" },
  { icon: Dumbbell, label: "Fitness", color: "var(--neon-green)" },
  { icon: Sparkles, label: "Mystery", color: "var(--neon-purple)" },
  { icon: HeartHandshake, label: "Kindness", color: "var(--neon-green)" },
  { icon: Flame, label: "Surprise", color: "var(--neon-amber)" },
];

const FEATURES = [
  {
    icon: Zap,
    title: "Chaos Wheel",
    body: "One spin, one challenge. No feeds. No infinite scroll. Just something to actually do.",
  },
  {
    icon: Users,
    title: "Solo, friends, or strangers",
    body: "Play alone in seconds, drop into a friend room, or match with random players worldwide.",
  },
  {
    icon: Trophy,
    title: "Nexo Points & streaks",
    body: "Complete challenges, level up, unlock achievements and keep your streak alive.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy first",
    body: "Anonymous nicknames, generated avatars. No personal info exposed — ever.",
  },
];

const STEPS = [
  { n: "01", t: "Open NEXO PLAY", d: "Guest mode works instantly. No signup wall." },
  { n: "02", t: "Spin the Chaos Wheel", d: "Pick a mood, hit spin, get a challenge." },
  { n: "03", t: "Play it out", d: "Solo, with friends, or matched with strangers." },
  { n: "04", t: "Earn & come back", d: "Rack up Nexo Points, unlock achievements, build a streak." },
];

const FAQ = [
  {
    q: "Is NEXO PLAY free?",
    a: "Yes. Core play is free, including guest mode. Some cosmetics and profile themes are optional.",
  },
  {
    q: "Do I have to sign up?",
    a: "No. Guests can play instantly. Sign up when you want to save progress, earn Nexo Points, and build streaks.",
  },
  {
    q: "Is it safe to play with strangers?",
    a: "Every account is anonymous by default. Reports are one tap, and moderation is on by default.",
  },
  {
    q: "What platforms are supported?",
    a: "Web today — mobile-first, fully responsive on desktop and tablet. Native apps are on the roadmap.",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <BackdropAurora />
      <Nav />
      <Hero />
      <FeatureGrid />
      <HowItWorks />
      <Categories />
      <Privacy />
      <Faq />
      <Cta />
      <Footer />
    </div>
  );
}

function BackdropAurora() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--neon-purple), transparent 60%)" }}
      />
      <div
        className="absolute top-1/3 -left-40 h-[500px] w-[500px] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--neon-blue), transparent 60%)" }}
      />
      <div
        className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--neon-cyan), transparent 60%)" }}
      />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(oklch(1 0 0) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-4 md:px-6 ${
          scrolled
            ? "glass rounded-2xl border shadow-lg mx-3 md:mx-auto md:max-w-5xl"
            : ""
        } transition-all`}
      >
        <a href="#top" className="flex items-center gap-2 py-3">
          <LogoMark />
          <span className="font-display text-lg font-bold tracking-tight">
            NEXO<span className="text-neon-purple"> PLAY</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#how" className="hover:text-foreground transition-colors">How it works</a>
          <a href="#categories" className="hover:text-foreground transition-colors">Challenges</a>
          <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
        </nav>
        <div className="flex items-center gap-2 py-2">
          <Link to="/profile" className="hidden text-sm text-muted-foreground hover:text-foreground md:block">Sign in</Link>
          <PrimaryButton className="text-sm" to="/play">Play free</PrimaryButton>
        </div>
      </div>
    </header>
  );
}

function LogoMark() {
  return (
    <div className="relative grid h-8 w-8 place-items-center rounded-xl glass">
      <div
        className="absolute inset-0 rounded-xl opacity-70 blur-md"
        style={{ background: "linear-gradient(135deg, var(--neon-purple), var(--neon-blue))" }}
      />
      <Sparkles className="relative h-4 w-4 text-white" />
    </div>
  );
}

function PrimaryButton({
  children,
  className = "",
  to,
}: {
  children: React.ReactNode;
  className?: string;
  to?: string;
}) {
  const cls = `group relative inline-flex items-center justify-center rounded-full px-5 py-2.5 font-medium text-primary-foreground transition-transform hover:scale-[1.03] active:scale-[0.98] ${className}`;
  const style: React.CSSProperties = {
    background:
      "linear-gradient(120deg, var(--neon-blue), var(--neon-purple))",
  };
  const inner = (
    <>
      <span
        className="absolute inset-0 rounded-full opacity-0 blur-xl transition-opacity group-hover:opacity-70"
        style={style}
      />
      <span className="relative">{children}</span>
    </>
  );
  if (to) {
    return (
      <Link to={to} className={cls} style={style}>
        {inner}
      </Link>
    );
  }
  return (
    <button className={cls} style={style}>
      {inner}
    </button>
  );
}

function Hero() {
  return (
    <section id="top" className="relative pt-36 pb-20 md:pt-44 md:pb-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-14 md:grid-cols-2 md:gap-10 md:items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-muted-foreground"
            >
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-neon-green animate-pulse" />
              New — beta open worldwide
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-5 font-display text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl"
            >
              Bored?
              <br />
              <span className="text-gradient">Join NEXO PLAY.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-6 max-w-lg text-lg text-muted-foreground"
            >
              Stop scrolling. Start playing. Spin the Chaos Wheel to get a
              challenge — solo, with friends, or random players. Earn Nexo
              Points, build streaks, and actually do something with your time.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <PrimaryButton className="text-base" to="/play">Spin the wheel</PrimaryButton>
              <Link to="/play" className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm text-foreground hover:bg-white/5 transition-colors">Continue as guest</Link>
            </motion.div>
            <div className="mt-10 flex items-center gap-6 text-xs text-muted-foreground">
              <StatPill label="Free to play" />
              <StatPill label="No signup needed" />
              <StatPill label="Privacy first" />
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md md:max-w-none">
            <ChaosWheel />
          </div>
        </div>
      </div>

      <div className="mt-16 flex justify-center text-muted-foreground/60">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </div>
    </section>
  );
}

function StatPill({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="inline-flex h-1.5 w-1.5 rounded-full bg-neon-cyan" />
      {label}
    </div>
  );
}


function SectionHeader({
  kicker,
  title,
  body,
}: {
  kicker: string;
  title: React.ReactNode;
  body?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="inline-flex rounded-full glass px-3 py-1 text-xs uppercase tracking-widest text-neon-cyan">
        {kicker}
      </div>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-5xl">
        {title}
      </h2>
      {body && (
        <p className="mt-4 text-muted-foreground md:text-lg">{body}</p>
      )}
    </div>
  );
}

function FeatureGrid() {
  return (
    <section id="features" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeader
          kicker="Why NEXO"
          title={<>Not a feed. <span className="text-gradient">A prompt to play.</span></>}
          body="Every second on NEXO PLAY is active. No dead scrolls. No manipulation. Just fun with intent."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-3xl glass p-6"
            >
              <div
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-30 blur-2xl transition-opacity group-hover:opacity-60"
                style={{
                  background:
                    "linear-gradient(135deg, var(--neon-purple), var(--neon-blue))",
                }}
              />
              <div className="relative">
                <div className="grid h-11 w-11 place-items-center rounded-2xl glass">
                  <f.icon className="h-5 w-5 text-neon-cyan" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section id="how" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeader
          kicker="How it works"
          title={<>Four taps to <span className="text-gradient">un-bored</span>.</>}
        />
        <motion.div style={{ y }} className="mt-14 grid gap-4 md:grid-cols-4">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="rounded-3xl glass p-6"
            >
              <div className="font-display text-3xl font-bold text-gradient">
                {s.n}
              </div>
              <div className="mt-4 font-display text-lg font-semibold">
                {s.t}
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{s.d}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section id="categories" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeader
          kicker="Challenge categories"
          title={<>Nine flavors of <span className="text-gradient">chaos</span>.</>}
          body="From gentle brain teasers to full-send adventure dares. Pick a mood — or let the wheel decide."
        />
        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4">
          {CATEGORIES.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl glass p-5"
            >
              <div
                className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at 30% 20%, ${c.color}22, transparent 60%)`,
                }}
              />
              <div className="relative flex items-center gap-3">
                <div
                  className="grid h-10 w-10 place-items-center rounded-xl glass"
                  style={{ color: c.color }}
                >
                  <c.icon className="h-5 w-5" />
                </div>
                <div className="font-display text-base font-semibold">
                  {c.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Privacy() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="relative overflow-hidden rounded-[2rem] glass p-8 md:p-14">
          <div
            className="absolute -left-24 -top-24 h-72 w-72 rounded-full opacity-40 blur-3xl"
            style={{ background: "radial-gradient(circle, var(--neon-green), transparent 60%)" }}
          />
          <div className="relative grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <div className="inline-flex rounded-full glass px-3 py-1 text-xs uppercase tracking-widest text-neon-green">
                Privacy first
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-5xl">
                Play loud.<br />
                <span className="text-gradient">Stay anonymous.</span>
              </h2>
              <p className="mt-5 max-w-md text-muted-foreground md:text-lg">
                No real names required. No public personal info. Every player
                gets a generated nickname and avatar. You control what you
                share, always.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                {[
                  "Anonymous nicknames + generated avatars",
                  "No feed, no algorithm designed to trap you",
                  "One-tap reporting and default moderation",
                  "Session and account data stored securely",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <span className="mt-1.5 inline-flex h-1.5 w-1.5 rounded-full bg-neon-green" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="mx-auto max-w-sm rounded-3xl glass p-6">
                <div className="flex items-center gap-3">
                  <div
                    className="grid h-12 w-12 place-items-center rounded-2xl text-lg font-bold text-white"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--neon-purple), var(--neon-blue))",
                    }}
                  >
                    F7
                  </div>
                  <div>
                    <div className="font-display font-semibold">Foxtrot_774</div>
                    <div className="text-xs text-muted-foreground">Level 12 · 3.4k Nexo</div>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs">
                  {[
                    { l: "Streak", v: "17d", c: "var(--neon-amber)" },
                    { l: "Wins", v: "128", c: "var(--neon-cyan)" },
                    { l: "Badges", v: "9", c: "var(--neon-purple)" },
                  ].map((s) => (
                    <div key={s.l} className="rounded-xl glass p-3">
                      <div className="font-display text-xl" style={{ color: s.c }}>
                        {s.v}
                      </div>
                      <div className="mt-0.5 text-muted-foreground">{s.l}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-2xl glass p-4 text-sm">
                  <div className="text-muted-foreground text-xs uppercase tracking-widest">Active challenge</div>
                  <div className="mt-1 font-medium">Compliment 3 strangers today.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <SectionHeader kicker="FAQ" title={<>Questions, answered.</>} />
        <div className="mt-10 space-y-3">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="rounded-2xl glass overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-display font-semibold">{f.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-muted-foreground transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <motion.div
                  initial={false}
                  animate={{
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 text-sm text-muted-foreground">
                    {f.a}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <div className="relative overflow-hidden rounded-[2rem] glass p-10 text-center md:p-16">
          <div
            className="absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(600px circle at 50% 0%, var(--neon-purple), transparent 60%)",
            }}
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-4xl font-bold tracking-tight md:text-6xl">
              Your next 10 minutes,
              <br />
              <span className="text-gradient">actually spent well.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-muted-foreground md:text-lg">
              Beta is open. Play as guest, or claim your nickname before it's
              taken.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <PrimaryButton className="text-base" to="/play">Spin the wheel</PrimaryButton>
              <Link to="/profile" className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm hover:bg-white/5 transition-colors">Create free account</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-6">
        <div className="flex items-center gap-2">
          <LogoMark />
          <span className="font-display font-semibold text-foreground">NEXO PLAY</span>
          <span className="text-muted-foreground">© {new Date().getFullYear()}</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-foreground">Privacy</a>
          <a href="#" className="hover:text-foreground">Terms</a>
          <a href="#" className="hover:text-foreground">Contact</a>
        </div>
      </div>
    </footer>
  );
}
