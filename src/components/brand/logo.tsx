import { cn } from "@/lib/cn";

type SproutMarkProps = {
  className?: string;
  size?: number;
  title?: string;
};

/**
 * Twin-leaf sprout: the FocusFlow companion mark.
 * Two leaves (#286D4D / #1B4E36) growing from a single stem.
 */
export function SproutMark({ className, size = 32, title }: SproutMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className={cn("shrink-0", className)}
      fill="none"
    >
      <path d="M16 26.5V13" stroke="#1B4E36" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M15.7 15.8C11 15.8 7.95 12.95 7.55 8.6c4.85-.75 8.15 1.85 8.15 7.2Z"
        fill="#286D4D"
      />
      <path
        d="M16.4 13.9c0-4.5 3.05-7.25 7.7-7.35-.25 4.35-3.05 6.95-7.7 7.35Z"
        fill="#1B4E36"
      />
      <path
        d="M16.75 25.6c0-3.5 2-5.55 5.6-6.05"
        stroke="#52B788"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Two-tone wordmark with the signature Bezier wave underline.
 * "Focus" is #14221B, "Flow" is #286D4D. The wave dips under "lo" and
 * crests under the final "w".
 */
export function Logo({
  className,
  size = "md",
  markOnly = false,
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  markOnly?: boolean;
}) {
  const textSize = size === "sm" ? "text-[1.15rem]" : size === "lg" ? "text-[1.6rem]" : "text-[1.35rem]";
  const markSize = size === "sm" ? 26 : size === "lg" ? 38 : 30;

  return (
    <span className={cn("inline-flex items-center gap-2.5 text-text-dark", className)}>
      <SproutMark size={markSize} />
      {!markOnly && (
        <span
          className={cn(
            "relative inline-block font-sans font-bold leading-none tracking-[-0.025em]",
            textSize,
          )}
        >
          <span className="text-text-dark">Focus</span>
          <span className="text-forest">Flow</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 100 10"
            preserveAspectRatio="none"
            className="absolute left-0 top-full h-[7px] w-full overflow-visible"
          >
            <path
              d="M1.4 4.2C12 4.1 21 4.5 30 5.6c6.4.8 13.2 1.7 19.4 1.6 5-.1 8.4-1.9 12.6-3.2 4.9-1.5 9.6-1.3 12.6-1.1 5 .3 9.4 1.2 12.6 2.1"
              fill="none"
              stroke="#286D4D"
              strokeWidth="2.5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </span>
      )}
    </span>
  );
}
