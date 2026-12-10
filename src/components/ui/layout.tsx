import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Container({
  children,
  className,
  width = "site",
  id,
}: {
  children: ReactNode;
  className?: string;
  width?: "site" | "legal";
  id?: string;
}) {
  return (
    <div
      id={id}
      className={cn(width === "legal" ? "container-legal" : "container-site", className)}
    >
      {children}
    </div>
  );
}

export function Section({
  id,
  children,
  className,
  tone = "screen",
  labelledBy,
  as: Tag = "section",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "screen" | "tile" | "white";
  labelledBy?: string;
  as?: "section" | "div";
}) {
  return (
    <Tag
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative py-16 sm:py-20 lg:py-24",
        tone === "tile" && "bg-tile",
        tone === "white" && "bg-white",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? <p className="type-eyebrow text-forest">{eyebrow}</p> : null}
      <h2 id={id} className="type-section mt-3 text-text-dark">
        {title}
      </h2>
      {description ? (
        <p className="type-lead mt-4 text-text-muted">{description}</p>
      ) : null}
    </div>
  );
}
