import type { ReactNode } from "react";
import {
  ArrowUpRight,
  Check,
  CloudRain,
  Coffee,
  Lock,
  Pause,
  Play,
  ShieldCheck,
  Trees,
  Waves,
  Wind,
} from "lucide-react";
import { cn } from "@/lib/cn";
import type { FeatureTab } from "@/content/landing";

function Panel({
  children,
  className,
  label,
}: {
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[26px] border border-card-border bg-white p-5 shadow-card sm:p-6",
        className,
      )}
      aria-label={label}
    >
      {children}
    </div>
  );
}

function PanelHead({
  eyebrow,
  title,
  right,
}: {
  eyebrow: string;
  title: string;
  right?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="type-eyebrow text-[0.625rem] text-text-completed">{eyebrow}</p>
        <p className="mt-1 font-serif text-[1.15rem] font-semibold text-text-dark">{title}</p>
      </div>
      {right}
    </div>
  );
}

const soundscapes = [
  { name: "White noise", detail: "Steady, neutral masking", icon: Wind },
  { name: "Gentle rain", detail: "Soft rainfall", icon: CloudRain },
  { name: "Deep forest", detail: "Woodland ambiance", icon: Trees },
  { name: "Mountain stream", detail: "Flowing water", icon: Waves },
  { name: "Coffee shop", detail: "Subtle background hum", icon: Coffee },
];

function TimerVisual() {
  return (
    <Panel label="Preview of FocusFlow timer modes and ambient soundscapes">
      <PanelHead
        eyebrow="Focus setup"
        title="Four ways to enter a session"
        right={
          <span className="shrink-0 whitespace-nowrap rounded-full bg-mint-badge px-2.5 py-1 text-[0.625rem] font-bold text-forest-deep">
            4 modes
          </span>
        }
      />

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {[
          { name: "Pomodoro", meta: "25m focus · 5m break" },
          { name: "Custom", meta: "1m to 12h 59m" },
          { name: "Stopwatch", meta: "Open-ended count-up" },
          { name: "Until time", meta: "Focus until 6:30 pm" },
        ].map((mode) => (
          <div key={mode.name} className="rounded-tile border border-card-border bg-tile p-3">
            <p className="text-[0.8125rem] font-semibold text-text-dark">{mode.name}</p>
            <p className="mt-0.5 text-[0.6875rem] text-text-muted">{mode.meta}</p>
          </div>
        ))}
      </div>

      <div className="my-4 h-px bg-divider" />

      <p className="type-eyebrow text-[0.625rem] text-text-completed">Built-in soundscapes</p>
      <ul className="mt-2 grid gap-1">
        {soundscapes.map((sound) => {
          const Icon = sound.icon;
          return (
            <li
              key={sound.name}
              className="flex items-center gap-2.5 rounded-xl px-1.5 py-1.5 hover:bg-tile"
            >
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-mint text-forest">
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.75rem] font-medium text-text-dark">{sound.name}</span>
                <span className="block text-[0.625rem] text-text-completed">{sound.detail}</span>
              </span>
              <span className="grid h-6 w-6 place-items-center rounded-full border border-card-border text-forest">
                <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
              </span>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

function BlockingVisual() {
  return (
    <Panel label="Preview of blocking rules, daily caps and the unbreakable Safe List">
      <PanelHead eyebrow="Guardrails" title="Strict Focus Mode" right={<span className="h-6 w-11 rounded-full bg-forest-deep p-0.5"><span className="ml-auto block h-5 w-5 rounded-full bg-white" /></span>} />
      <p className="mt-2 text-[0.75rem] leading-relaxed text-text-muted">
        Pause and early stop are locked until this countdown ends. The Safe List still works.
      </p>

      <div className="mt-4 rounded-tile border border-card-border bg-tile p-3">
        <p className="type-eyebrow text-[0.5625rem] text-text-completed">Per-app daily caps</p>
        <ul className="mt-2 grid gap-2.5">
          {[
            { name: "Instagram", used: "45m", cap: "2h", percent: 38 },
            { name: "YouTube", used: "1h 20m", cap: "2h", percent: 66 },
            { name: "X", used: "55m", cap: "1h", percent: 92 },
          ].map((app) => (
            <li key={app.name}>
              <div className="flex items-center justify-between text-[0.6875rem]">
                <span className="font-medium text-text-dark">{app.name}</span>
                <span className="numeric text-text-muted">
                  {app.used} / {app.cap}
                </span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white">
                <div
                  className={cn(
                    "h-full rounded-full",
                    app.percent > 85 ? "bg-warning" : "bg-forest-emerald",
                  )}
                  style={{ width: `${app.percent}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3 flex items-start gap-2 rounded-tile bg-mint px-3 py-2.5">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
        <div>
          <p className="text-[0.6875rem] font-semibold text-forest-deep">Safe List — never blocked</p>
          <p className="mt-0.5 text-[0.625rem] leading-relaxed text-text-muted">
            Dialer · Emergency · Settings · Launcher · FocusFlow
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between rounded-tile border border-dashed border-mint-border px-3 py-2.5">
        <span className="text-[0.6875rem] font-medium text-text-dark">Emergency passes left today</span>
        <span className="flex gap-1" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-forest-emerald" />
          <span className="h-2 w-2 rounded-full bg-forest-emerald" />
          <span className="h-2 w-2 rounded-full bg-card-border" />
        </span>
      </div>
    </Panel>
  );
}

function StudyVisual() {
  return (
    <Panel label="Preview of YouTube Study Mode and the Shorts blocker" className="bg-tile">
      <div className="rounded-[18px] border border-card-border bg-white p-3 shadow-card">
        <div className="flex items-center gap-2">
          <span className="flex h-5 flex-1 items-center rounded-full border border-card-border px-2 text-[0.5625rem] text-text-completed">
            Search your allowlisted channels
          </span>
          <span className="rounded-full bg-mint px-2 py-0.5 text-[0.5rem] font-bold uppercase tracking-wide text-forest-deep">
            Study
          </span>
        </div>

        <div className="relative mt-2.5 h-32 overflow-hidden rounded-xl bg-gradient-to-br from-[#DDEDE4] via-[#C7E4D5] to-[#A8D6BE]">
          <div className="absolute inset-0 grid place-items-center">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white/85 text-forest-deep shadow-card">
              <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
            </span>
          </div>
          <span className="absolute bottom-2 left-2 rounded-full bg-[rgba(20,34,27,0.72)] px-2 py-0.5 text-[0.5rem] font-medium text-white">
            Thermodynamics · Lecture 4 · 28:14
          </span>
        </div>

        <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-mint-border bg-mint px-2.5 py-2">
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-deep" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="text-[0.6875rem] font-semibold text-forest-deep">Shorts blocked</p>
            <p className="text-[0.5625rem] leading-relaxed text-text-muted">
              A gentle Back action steps you out of the feed. Search, subscriptions and DMs stay open.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <p className="type-eyebrow text-[0.5625rem] text-text-completed">Allowlisted channels</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {["Physics", "Organic chemistry", "Mathematics", "Exam revision"].map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-full border border-card-border bg-white px-2.5 py-1 text-[0.625rem] font-medium text-text-muted"
            >
              <Check className="h-2.5 w-2.5 text-forest" aria-hidden="true" />
              {tag}
            </span>
          ))}
        </div>
      </div>

      <p className="mt-4 border-t border-card-border pt-3 text-[0.625rem] leading-relaxed text-text-completed">
        Channel names are checked in memory for one decision and immediately discarded.
      </p>
    </Panel>
  );
}

function InsightsVisual() {
  const bars = [
    { day: "M", value: 58 },
    { day: "T", value: 72 },
    { day: "W", value: 46 },
    { day: "T", value: 88 },
    { day: "F", value: 64 },
    { day: "S", value: 92 },
    { day: "S", value: 34 },
  ];
  return (
    <Panel label="Preview of local usage insights, focus chart and top apps">
      <PanelHead
        eyebrow="This week"
        title="Focus vs daily goal"
        right={
          <span className="rounded-full bg-success-bg px-2.5 py-1 text-[0.625rem] font-bold text-success-text">
            +18%
          </span>
        }
      />

      <div className="relative mt-4 h-36 rounded-tile border border-card-border bg-tile px-3 pb-5 pt-3">
        <div className="absolute inset-x-3 top-[46%] border-t border-dashed border-chart-goal/80" aria-hidden="true">
          <span className="absolute -top-2 right-0 bg-tile px-1 text-[0.5rem] font-semibold text-[#9A5410]">
            10h goal
          </span>
        </div>
        <div className="flex h-full items-end justify-between gap-2">
          {bars.map((bar, index) => (
            <div key={`${bar.day}-${index}`} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <span
                className={cn(
                  "w-full rounded-t-[5px]",
                  index === 5 ? "bg-forest-deep" : "bg-forest-emerald/80",
                )}
                style={{ height: `${bar.value}%` }}
                aria-hidden="true"
              />
              <span className="text-[0.5rem] font-medium text-text-completed">{bar.day}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {[
          { label: "Best day", value: "4h 20m" },
          { label: "Peak window", value: "9–11 am" },
          { label: "Avg session", value: "38m" },
          { label: "Goal days", value: "5 / 7" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-card-border px-2.5 py-2">
            <p className="text-[0.5625rem] uppercase tracking-wide text-text-completed">{stat.label}</p>
            <p className="numeric mt-0.5 text-[0.8125rem] font-bold text-text-dark">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-3">
        <p className="type-eyebrow text-[0.5625rem] text-text-completed">Top apps today</p>
        <ul className="mt-1.5 grid gap-1.5">
          {[
            { name: "Instagram", time: "1h 12m", width: "72%" },
            { name: "YouTube", time: "54m", width: "54%" },
            { name: "Chrome", time: "32m", width: "32%" },
          ].map((app) => (
            <li key={app.name} className="flex items-center gap-2">
              <span className="w-16 text-[0.625rem] font-medium text-text-dark">{app.name}</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-tile">
                <span className="block h-full rounded-full bg-teal-progress/70" style={{ width: app.width }} />
              </span>
              <span className="numeric w-12 text-right text-[0.5625rem] text-text-muted">{app.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}

function RoomsVisual() {
  return (
    <Panel label="Preview of quiet focus rooms, incognito mode and botanical XP levels">
      <PanelHead
        eyebrow="Live room"
        title="Organic chemistry · 4 focusing"
        right={
          <span className="inline-flex items-center gap-1 rounded-full bg-mint px-2 py-1 text-[0.5625rem] font-semibold text-forest-deep">
            <span className="h-1.5 w-1.5 rounded-full bg-forest-emerald" aria-hidden="true" />
            Live
          </span>
        }
      />

      <div className="mt-4 flex items-center justify-between gap-3 rounded-tile border border-card-border bg-tile p-3">
        <div className="flex -space-x-2">
          {["AR", "MK", "JS", "PS"].map((initials) => (
            <span
              key={initials}
              className="grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-mint-badge text-[0.5625rem] font-bold text-forest-deep"
            >
              {initials}
            </span>
          ))}
        </div>
        <div className="text-right">
          <p className="numeric text-[1.125rem] font-bold leading-none text-text-dark">24:12</p>
          <p className="mt-0.5 text-[0.5625rem] text-text-completed">until the break</p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between rounded-tile border border-card-border px-3 py-2.5">
        <div>
          <p className="text-[0.6875rem] font-semibold text-text-dark">Incognito mode</p>
          <p className="text-[0.5625rem] text-text-completed">Focus quietly, appear offline</p>
        </div>
        <span className="h-5 w-9 rounded-full bg-card-border p-0.5" aria-hidden="true">
          <span className="block h-4 w-4 rounded-full bg-white shadow-sm" />
        </span>
      </div>

      <div className="mt-4 rounded-tile border border-mint-border bg-mint/60 p-3">
        <div className="flex items-center justify-between">
          <p className="text-[0.6875rem] font-semibold text-forest-deep">Level 3 · Sapling</p>
          <span className="rounded-full bg-white px-2 py-0.5 text-[0.5625rem] font-bold text-forest">
            640 / 1,000 XP
          </span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white">
          <div className="h-full w-[64%] rounded-full bg-forest-emerald" />
        </div>
        <div className="mt-2 flex items-center justify-between text-[0.5rem] text-text-muted" aria-hidden="true">
          {["Seed", "Sprout", "Sapling", "Tree", "Forest", "Elder"].map((level, index) => (
            <span key={level} className={cn(index <= 2 && "font-bold text-forest-deep")}>
              {level}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-start gap-2 rounded-tile bg-tile px-3 py-2.5">
        <Pause className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" aria-hidden="true" />
        <p className="text-[0.625rem] leading-relaxed text-text-muted">
          Presence only. There is no chat box, so a study room cannot turn into another feed.
        </p>
      </div>

      <p className="mt-3 flex items-center gap-1 text-[0.625rem] font-medium text-forest">
        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        Weekly friends leaderboard, invite-code buddies
      </p>
    </Panel>
  );
}

export function FeatureVisual({ kind }: { kind: FeatureTab["visual"] }) {
  switch (kind) {
    case "timer":
      return <TimerVisual />;
    case "blocking":
      return <BlockingVisual />;
    case "study":
      return <StudyVisual />;
    case "insights":
      return <InsightsVisual />;
    case "rooms":
      return <RoomsVisual />;
  }
}
