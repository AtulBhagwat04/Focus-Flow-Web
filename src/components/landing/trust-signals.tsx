import type { CSSProperties } from "react";
import { Container } from "@/components/ui/layout";
import { ContentIcon } from "@/components/ui/content-icon";
import { trustSignals } from "@/content/landing";

export function TrustSignals() {
  return (
    <Container id="trust" className="mt-12 lg:mt-16">
      <h2 className="sr-only">Why people trust FocusFlow</h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {trustSignals.map((signal, index) => (
          <li
            key={signal.title}
            data-reveal
            style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
            className="lift-card group relative flex flex-col gap-3 overflow-hidden rounded-2xl border border-card-border bg-white/80 p-4 backdrop-blur-sm"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-forest-emerald/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span className="grid h-10 w-10 place-items-center rounded-full bg-mint text-forest transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
              <ContentIcon name={signal.icon} className="h-[18px] w-[18px]" />
            </span>
            <div>
              <p className="type-label text-text-dark">{signal.title}</p>
              <p className="mt-1 text-[0.8125rem] leading-relaxed text-text-muted">
                {signal.body}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Container>
  );
}
