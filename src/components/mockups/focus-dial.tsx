"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { SproutMark } from "@/components/brand/logo";
import { cn } from "@/lib/cn";

const MAX_MINUTES = 100;
const CENTER = 150;
const RADIUS = 118;
const STROKE = 13;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const MODES = [
  {
    id: "selective",
    label: "Selective",
    hint: "Only the apps you chose are blocked. Pause and stop stay available.",
  },
  {
    id: "strict",
    label: "Strict",
    hint: "Pause and early stop are locked until the countdown finishes.",
  },
  {
    id: "shorts",
    label: "Shorts",
    hint: "Shorts and Reels step you back out. Search, subs and DMs stay open.",
  },
] as const;

type Mode = (typeof MODES)[number]["id"];
type Phase = "idle" | "running" | "paused" | "done";

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return {
    mm: String(minutes).padStart(2, "0"),
    ss: String(seconds).padStart(2, "0"),
  };
}

export function FocusDial({ className }: { className?: string }) {
  const [minutes, setMinutes] = useState(25);
  const [mode, setMode] = useState<Mode>("selective");
  const [phase, setPhase] = useState<Phase>("idle");
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const svgRef = useRef<SVGSVGElement>(null);
  const dragging = useRef(false);
  const secondsRef = useRef(secondsLeft);

  const activeMode = MODES.find((item) => item.id === mode) ?? MODES[0];

  useEffect(() => {
    secondsRef.current = secondsLeft;
  }, [secondsLeft]);

  useEffect(() => {
    if (phase !== "running") return;
    const interval = window.setInterval(() => {
      const next = Math.max(0, secondsRef.current - 1);
      secondsRef.current = next;
      setSecondsLeft(next);
      if (next === 0) {
        window.clearInterval(interval);
        setPhase("done");
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [phase]);

  const applyMinutes = useCallback((next: number) => {
    const clamped = Math.min(MAX_MINUTES, Math.max(1, Math.round(next)));
    setMinutes(clamped);
    setPhase("idle");
    setSecondsLeft(clamped * 60);
  }, []);

  const updateFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const degrees =
        (Math.atan2(clientY - centerY, clientX - centerX) * 180) / Math.PI + 90;
      const normalized = (degrees + 360) % 360;
      applyMinutes((normalized / 360) * MAX_MINUTES);
    },
    [applyMinutes],
  );

  const handleKeyDown = (event: React.KeyboardEvent<SVGSVGElement>) => {
    let next = minutes;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowUp":
        next += 1;
        break;
      case "ArrowLeft":
      case "ArrowDown":
        next -= 1;
        break;
      case "PageUp":
        next += 5;
        break;
      case "PageDown":
        next -= 5;
        break;
      case "Home":
        next = 1;
        break;
      case "End":
        next = MAX_MINUTES;
        break;
      default:
        return;
    }
    event.preventDefault();
    applyMinutes(next);
  };

  const toggleTimer = () => {
    if (phase === "running") {
      setPhase("paused");
      return;
    }
    if (phase === "done") {
      setSecondsLeft(minutes * 60);
    }
    setPhase("running");
  };

  const reset = () => {
    setPhase("idle");
    setSecondsLeft(minutes * 60);
  };

  const fraction = minutes / MAX_MINUTES;
  const angle = fraction * Math.PI * 2 - Math.PI / 2;
  const knobX = CENTER + RADIUS * Math.cos(angle);
  const knobY = CENTER + RADIUS * Math.sin(angle);

  const shownSeconds = phase === "idle" ? minutes * 60 : secondsLeft;
  const { mm, ss } = formatTime(shownSeconds);

  const statusLabel =
    phase === "idle"
      ? "Session ready"
      : phase === "running"
        ? "Focusing"
        : phase === "paused"
          ? "Paused"
          : "Session complete";

  return (
    <div className={cn("px-5 pb-6 pt-1", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SproutMark size={18} />
          <span className="text-[0.7rem] font-semibold tracking-[0.01em] text-text-dark">
            Focus session
          </span>
        </div>
        <span className="rounded-full bg-mint-badge px-2.5 py-1 text-[0.575rem] font-bold uppercase tracking-[0.1em] text-forest-deep">
          Offline
        </span>
      </div>

      <div className="relative mx-auto mt-1.5 aspect-square w-full max-w-[262px]">
        <svg
          ref={svgRef}
          viewBox="0 0 300 300"
          className="absolute inset-0 h-full w-full touch-none select-none rounded-full"
          role="slider"
          tabIndex={0}
          aria-label="Focus duration"
          aria-valuemin={1}
          aria-valuemax={MAX_MINUTES}
          aria-valuenow={minutes}
          aria-valuetext={`${minutes} minute${minutes === 1 ? "" : "s"}`}
          aria-describedby="focus-dial-help"
          onPointerDown={(event) => {
            if (event.button !== 0 && event.pointerType === "mouse") return;
            dragging.current = true;
            event.currentTarget.setPointerCapture(event.pointerId);
            updateFromPointer(event.clientX, event.clientY);
          }}
          onPointerMove={(event) => {
            if (!dragging.current) return;
            updateFromPointer(event.clientX, event.clientY);
          }}
          onPointerUp={(event) => {
            dragging.current = false;
            event.currentTarget.releasePointerCapture(event.pointerId);
          }}
          onPointerCancel={() => {
            dragging.current = false;
          }}
          onKeyDown={handleKeyDown}
        >
          <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="none" stroke="#E2EBE5" strokeWidth={STROKE} />
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            stroke="#1B4E36"
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE * (1 - fraction)}
            transform={`rotate(-90 ${CENTER} ${CENTER})`}
            className="transition-[stroke-dashoffset] duration-150 ease-out"
          />
          <circle cx={CENTER} cy={CENTER} r={RADIUS - 22} fill="#FBFDFB" stroke="#F0F4F1" />
          <circle
            cx={knobX}
            cy={knobY}
            r={10}
            fill="#FFFFFF"
            stroke="#1B4E36"
            strokeWidth={3}
            className="drop-shadow-[0_2px_6px_rgba(27,78,54,0.28)]"
          />
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[0.575rem] font-bold uppercase tracking-[0.18em] text-text-completed">
            {statusLabel}
          </span>
          <span className="numeric mt-1 text-[2.75rem] font-bold leading-none text-text-dark">
            {mm}:{ss}
          </span>
          <span className="mt-1 text-[0.6875rem] font-medium text-text-muted">
            {phase === "idle" ? "minutes" : "remaining"}
          </span>
        </div>
      </div>

      <div className="mt-1 flex items-center justify-center gap-1.5" role="group" aria-label="Duration presets">
        {[25, 50, 100].map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => applyMinutes(preset)}
            aria-pressed={minutes === preset}
            className={cn(
              "h-8 rounded-full px-3 text-[0.6875rem] font-semibold transition-colors",
              minutes === preset
                ? "bg-forest-deep text-white"
                : "border border-card-border bg-white text-text-muted hover:border-mint-border hover:text-forest-deep",
            )}
          >
            {preset}m
          </button>
        ))}
      </div>

      <div
        className="mt-3 flex items-center justify-center gap-1 rounded-full border border-card-border bg-tile p-1"
        role="group"
        aria-label="Blocking mode preview"
      >
        {MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setMode(item.id)}
            aria-pressed={mode === item.id}
            className={cn(
              "h-7 flex-1 rounded-full px-2 text-[0.625rem] font-semibold transition-colors",
              mode === item.id
                ? "bg-white text-forest-deep shadow-[0_2px_8px_-4px_rgba(27,78,54,0.4)]"
                : "text-text-muted hover:text-forest-deep",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <p className="mt-2 min-h-[2.1rem] text-center text-[0.625rem] leading-relaxed text-text-muted">
        {activeMode.hint}
      </p>

      <div className="mt-1 flex items-center gap-2">
        <button
          type="button"
          onClick={toggleTimer}
          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-pill bg-forest-deep text-[0.8125rem] font-semibold text-white transition-colors hover:bg-forest"
        >
          {phase === "running" ? (
            <Pause className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4" aria-hidden="true" />
          )}
          {phase === "running" ? "Pause focus" : phase === "paused" ? "Resume focus" : "Start focus"}
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-card-border bg-white text-text-muted transition-colors hover:border-mint-border hover:text-forest-deep"
          aria-label="Reset the demo timer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p id="focus-dial-help" className="mt-2 text-center text-[0.5625rem] text-text-completed">
        Drag the ring, or focus it and use arrow keys. Preview only — nothing is saved.
      </p>
    </div>
  );
}
