import { Check, LockKeyhole, ShieldCheck, Sparkles } from "lucide-react";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { PlayCta } from "@/components/ui/play";
import { PillLink } from "@/components/ui/pill-button";
import { Badge } from "@/components/ui/badge";
import { freeFeatures, proFeatures } from "@/content/landing";
import { siteConfig } from "@/config/site";

export function FreeVsPro() {
  return (
    <Section labelledBy="pricing-title" tone="white">
      <Container>
        <SectionHeader
          id="pricing-title"
          eyebrow="Transparent by default"
          title="Everything essential is free. Safety is never paywalled."
          description="No trial countdown on your focus timer. No locked emergency passes. Pro is an optional upgrade for deeper configuration — never for staying safe."
          align="center"
          className="max-w-3xl"
        />

        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-2">
          <article className="surface-card flex flex-col p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <Badge tone="success" icon={<ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />}>
                Free forever
              </Badge>
              <span className="text-[0.6875rem] font-medium text-text-completed">No card required</span>
            </div>

            <h3 className="mt-5 font-serif text-[1.6rem] font-bold tracking-[-0.015em] text-text-dark">
              The complete focus loop
            </h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-text-muted">
              Timer, blocking, limits, tasks, stats and study rooms — all available without a
              subscription.
            </p>

            <ul className="mt-6 grid flex-1 gap-3">
              {freeFeatures.map((feature) => (
                <li key={feature} className="flex gap-2.5 text-[0.875rem] leading-relaxed text-text-dark">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success-bg text-success-text">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex items-start gap-2.5 rounded-tile border border-mint-border bg-mint px-3.5 py-3">
              <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
              <p className="text-[0.75rem] leading-relaxed text-forest-deep">
                <strong className="font-semibold">Safety stays free.</strong> The Safe List, emergency
                calls and daily emergency passes are never moved behind a paywall.
              </p>
            </div>

            <div className="mt-5">
              <PlayCta label="Download on Google Play" size="md" full />
            </div>
          </article>

          <article className="relative flex flex-col overflow-hidden rounded-card border border-[#173F2C] bg-forest-deep p-6 text-white shadow-soft sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full border border-white/10"
            />

            <div className="relative flex items-center justify-between gap-3">
              <Badge tone="gold" icon={<Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}>
                Planned
              </Badge>
              <span className="text-[0.6875rem] font-medium text-[#BFDCCB]">Optional upgrade</span>
            </div>

            <h3 className="relative mt-5 font-serif text-[1.6rem] font-bold tracking-[-0.015em] text-white">
              FocusFlow Pro
            </h3>
            <p className="relative mt-2 max-w-md text-[0.9375rem] leading-relaxed text-[#C9E3D5]">
              For people who want finer control, longer history and more room to make FocusFlow
              their own.
            </p>

            <ul className="relative mt-6 grid flex-1 gap-3">
              {proFeatures.map((feature) => (
                <li key={feature} className="flex gap-2.5 text-[0.875rem] leading-relaxed text-[#E4F1E9]">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[rgba(232,168,56,0.18)] text-[#F5C46A]">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <p className="relative mt-7 rounded-tile border border-white/15 bg-white/5 px-3.5 py-3 text-[0.75rem] leading-relaxed text-[#C9E3D5]">
              Pro is not available for purchase yet. When it ships, billing and refunds will run
              through Google Play Billing under Google Play&apos;s policies.
            </p>

            <div className="relative mt-4">
              <PillLink
                href={`mailto:${siteConfig.supportEmail}?subject=FocusFlow%20Pro%20early%20access`}
                variant="outline"
                size="md"
                className="w-full border-white/30 bg-transparent text-white hover:bg-white/10"
              >
                Ask about early access
              </PillLink>
            </div>
          </article>
        </div>
      </Container>
    </Section>
  );
}
