import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "mint" | "outline" | "gold" | "success" | "warning" | "info";

const tones: Record<Tone, string> = {
  mint: "bg-mint text-forest-deep",
  outline: "border border-card-border bg-white text-text-muted",
  gold: "bg-[#FBEBCB] text-[#7A4E06]",
  success: "bg-success-bg text-success-text",
  warning: "bg-warning-bg text-warning-text",
  info: "bg-info-bg text-info-text",
};

export function Badge({
  children,
  tone = "mint",
  className,
  icon,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  icon?: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.75rem] font-semibold leading-none tracking-[0.01em]",
        tones[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
