import { cn } from "@/lib/cn";
import { PillButton, PillLink } from "@/components/ui/pill-button";
import { isPlayStoreReady, siteConfig } from "@/config/site";

export function PlayMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
      fill="none"
    >
      <path
        d="M5.6 3.4c-.35.2-.6.62-.6 1.14v14.92c0 .52.25.94.6 1.14l8.32-8.6L5.6 3.4Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="m16.55 8.25-2.63 2.75 2.63 2.75 3.1-1.72c.72-.4.72-1.66 0-2.06l-3.1-1.72Z"
        fill="currentColor"
        opacity="0.65"
      />
      <path
        d="m5.6 3.4 8.32 8.6 2.63-2.75L6.9 3.13c-.45-.25-.9-.1-1.3.27Z"
        fill="currentColor"
        opacity="0.8"
      />
      <path
        d="m6.9 20.87 9.65-6.12-2.63-2.75L5.6 20.6c.4.37.85.52 1.3.27Z"
        fill="currentColor"
        opacity="0.5"
      />
    </svg>
  );
}

export function PlayCta({
  label = "Get on Google Play",
  size = "md",
  variant = "primary",
  className,
  full,
}: {
  label?: string;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "outline" | "light";
  className?: string;
  full?: boolean;
}) {
  const classes = cn(full && "w-full", className);

  if (!isPlayStoreReady) {
    return (
      <PillButton
        size={size}
        variant={variant}
        className={classes}
        disabled
        title="The Google Play listing is not published yet."
        aria-label={`${label} — coming soon to Google Play`}
      >
        {label}
      </PillButton>
    );
  }

  return (
    <PillLink
      href={siteConfig.playStoreUrl}
      size={size}
      variant={variant}
      className={classes}
      icon={<PlayMark className="h-4 w-4" />}
      aria-label={`${label} — opens the Google Play listing in a new tab`}
    >
      {label}
    </PillLink>
  );
}

export function StoreBadge({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  const content = (
    <>
      <PlayMark className="h-7 w-7 shrink-0" />
      <span className="flex flex-col items-start leading-none">
        <span className="text-[0.6rem] font-medium uppercase tracking-[0.16em] opacity-80">
          Get it on
        </span>
        <span className="mt-1 text-[0.95rem] font-semibold leading-none">Google Play</span>
      </span>
    </>
  );

  const classes = cn(
    "inline-flex items-center gap-3 rounded-2xl px-4 py-2.5 transition-opacity",
    tone === "dark"
      ? "bg-[#0E1A13] text-white hover:opacity-90"
      : "border border-card-border bg-white text-text-dark hover:bg-mint",
    className,
  );

  if (!isPlayStoreReady) {
    return (
      <span
        className={cn(classes, "cursor-not-allowed opacity-60")}
        aria-disabled="true"
        title="The Google Play listing is not published yet."
      >
        {content}
      </span>
    );
  }

  return (
    <a
      href={siteConfig.playStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
      aria-label="Get FocusFlow on Google Play — opens the listing in a new tab"
    >
      {content}
    </a>
  );
}
