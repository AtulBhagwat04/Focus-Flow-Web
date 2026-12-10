import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

function Gauge({ value, size = 42 }: { value: number; size?: number }) {
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r={radius} fill="none" stroke="#E2EBE5" strokeWidth="5" />
      <circle
        cx="20"
        cy="20"
        r={radius}
        fill="none"
        stroke="#52B788"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - value / 100)}
        transform="rotate(-90 20 20)"
      />
      <text
        x="20"
        y="23"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="700"
        fill="#1B4E36"
        fontFamily="var(--font-outfit)"
      >
        60%
      </text>
    </svg>
  );
}

export function DailyTasksCard({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const tasks = [
    { label: "Thermodynamics chapter 4", done: true },
    { label: "Organic chemistry flashcards", done: true },
    { label: "Maths past paper — set B", done: true },
    { label: "Revise physics formulas", done: false },
    { label: "Read one essay on attention", done: false },
  ];

  return (
    <div
      className={cn(
        "rounded-[22px] border border-card-border bg-white p-4 shadow-float",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-[0.625rem] font-bold uppercase tracking-[0.14em] text-text-completed">
          Today&apos;s tasks
        </p>
        <Gauge value={60} />
      </div>

      <div className="mt-1 flex items-baseline gap-1.5">
        <span className="numeric text-[1.85rem] font-bold leading-none text-text-dark">3</span>
        <span className="text-[0.75rem] font-medium text-text-muted">of 5 completed</span>
      </div>

      <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-mint">
        <div className="h-full w-[60%] rounded-full bg-forest-emerald" />
      </div>

      <ul className="mt-3 grid gap-1.5">
        {tasks.slice(0, compact ? 3 : 5).map((task) => (
          <li key={task.label} className="flex items-center gap-2">
            <span
              className={cn(
                "grid h-4 w-4 shrink-0 place-items-center rounded-full border",
                task.done
                  ? "border-forest-emerald bg-forest-emerald text-white"
                  : "border-card-border bg-white text-transparent",
              )}
            >
              <Check className="h-2.5 w-2.5" strokeWidth={3.5} aria-hidden="true" />
            </span>
            <span
              className={cn(
                "min-w-0 truncate text-[0.6875rem]",
                task.done ? "text-text-completed line-through" : "text-text-muted",
              )}
            >
              {task.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BlockerCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-[22px] border border-card-border bg-white p-4 shadow-float",
        className,
      )}
    >
      <div className="flex items-center gap-2.5">
        <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none">
            <rect x="4" y="4" width="16" height="16" rx="5" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="12" cy="12" r="3.6" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="17" cy="7" r="1" fill="currentColor" />
          </svg>
        </span>
        <div className="min-w-0">
          <p className="truncate text-[0.75rem] font-semibold text-text-dark">Instagram</p>
          <p className="text-[0.625rem] text-text-completed">Blocked by Focus session</p>
        </div>
      </div>

      <p className="mt-3.5 font-serif text-[1.17rem] font-semibold leading-tight text-text-dark">
        Instagram is blocked
      </p>
      <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-mint px-2.5 py-1 text-[0.625rem] font-semibold text-forest-deep">
        <span className="h-1.5 w-1.5 rounded-full bg-forest-emerald" aria-hidden="true" />
        18:42 left in this session
      </span>

      <span className="mt-3.5 flex h-9 w-full items-center justify-center rounded-pill bg-forest-deep text-[0.6875rem] font-semibold text-white">
        Back to Focus
      </span>
      <div className="mt-2 flex items-center justify-between text-[0.5625rem] text-text-muted">
        <span>Not Now</span>
        <span>Emergency pass · 2 left</span>
      </div>
    </div>
  );
}
