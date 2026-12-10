import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "ghost" | "light" | "destructive";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex select-none items-center justify-center gap-2 rounded-pill font-semibold transition-[background-color,box-shadow,color] duration-150 disabled:cursor-not-allowed disabled:opacity-55 aria-disabled:cursor-not-allowed aria-disabled:opacity-55";

const variants: Record<Variant, string> = {
  primary:
    "bg-forest-deep text-white shadow-[0_14px_30px_-20px_rgba(27,78,54,0.9)] hover:bg-forest focus-visible:bg-forest",
  outline:
    "border border-mint-border bg-white text-forest-deep hover:border-forest hover:bg-mint",
  ghost: "text-forest-deep hover:bg-mint",
  light: "bg-white text-forest-deep shadow-card hover:bg-mint",
  destructive:
    "bg-destructive text-white shadow-[0_14px_30px_-20px_rgba(220,38,38,0.8)] hover:bg-[#b91c1c]",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[0.8125rem] tracking-[0.01em]",
  md: "min-h-12 px-6 py-2.5 text-[0.95rem]",
  lg: "min-h-14 px-7 py-3 text-base",
};

export function pillClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
} = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

type PillLinkProps = ComponentPropsWithoutRef<"a"> & {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconRight?: ReactNode;
};

export function PillLink({
  variant = "primary",
  size = "md",
  className,
  icon,
  iconRight,
  children,
  ...props
}: PillLinkProps) {
  const external = typeof props.href === "string" && /^https?:/.test(props.href);
  return (
    <a
      {...props}
      {...(external ? { rel: "noopener noreferrer", target: "_blank" } : {})}
      className={pillClasses({ variant, size, className })}
    >
      {icon}
      <span>{children}</span>
      {iconRight}
    </a>
  );
}

type PillButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconRight?: ReactNode;
};

export function PillButton({
  variant = "primary",
  size = "md",
  className,
  icon,
  iconRight,
  type = "button",
  children,
  ...props
}: PillButtonProps) {
  return (
    <button {...props} type={type} className={pillClasses({ variant, size, className })}>
      {icon}
      <span>{children}</span>
      {iconRight}
    </button>
  );
}
