import { cn } from "@/lib/cn";

export function PhoneFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative rounded-[46px] border border-card-border bg-white p-2.5 shadow-float",
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-[38px] bg-screen">
        <div className="pointer-events-none absolute left-1/2 top-2.5 z-10 h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-[#14221B]" />
        <div className="flex items-center justify-between px-6 pb-1 pt-3 text-[0.625rem] font-semibold text-text-completed">
          <span className="numeric">9:41</span>
          <span className="flex items-center gap-1" aria-hidden="true">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-text-completed/70" />
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-text-completed/50" />
            <span className="inline-flex h-[7px] w-4 items-center rounded-[2px] border border-text-completed/60 p-[1px]">
              <span className="h-full w-2/3 rounded-[1px] bg-text-completed/80" />
            </span>
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

export function LeafGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      className={cn("h-full w-full", className)}
      fill="none"
    >
      <path
        d="M60 100C60 66 78 42 106 36c2 34-14 58-46 64Z"
        stroke="#286D4D"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      <path
        d="M60 100C60 74 46 55 24 50c-2 26 11 45 36 50Z"
        stroke="#286D4D"
        strokeOpacity="0.16"
        strokeWidth="1.5"
      />
      <path
        d="M60 100V62"
        stroke="#286D4D"
        strokeOpacity="0.22"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
