"use client";

import { useState } from "react";
import { ArrowUpRight, Info, Smartphone } from "lucide-react";
import Link from "next/link";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { Badge } from "@/components/ui/badge";
import { ContentIcon } from "@/components/ui/content-icon";
import { oemGuides, permissions } from "@/content/landing";
import { cn } from "@/lib/cn";

export function PermissionsHub() {
  const [active, setActive] = useState<string>(oemGuides[0].id);
  const guide = oemGuides.find((item) => item.id === active) ?? oemGuides[0];

  return (
    <Section id="permissions" labelledBy="permissions-title">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            id="permissions-title"
            eyebrow="Permissions, explained plainly"
            title="Every permission has one job. None of them harvest your life."
            description="Here is exactly what each permission does, why FocusFlow asks, and what is never collected."
            className="max-w-2xl"
          />
          <Link
            href="/accessibility"
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-card-border bg-white px-4 py-2.5 text-[0.8125rem] font-semibold text-forest-deep transition-colors hover:border-mint-border hover:bg-mint"
          >
            <Info className="h-4 w-4" aria-hidden="true" />
            Read the Accessibility disclosure
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {permissions.map((permission, index) => (
            <article
              key={permission.title}
              className={cn(
                "surface-card p-6",
                index === permissions.length - 1 &&
                  "border-mint-border bg-mint/45 md:col-span-2",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-forest shadow-[0_6px_16px_-12px_rgba(27,78,54,0.5)]">
                  <ContentIcon name={permission.icon} className="h-5 w-5" />
                </span>
                <Badge tone={index === permissions.length - 1 ? "warning" : "mint"}>
                  {permission.badge}
                </Badge>
              </div>

              <h3 className="type-card-title mt-4 text-text-dark">{permission.title}</h3>

              <dl className="mt-4 grid gap-3 text-[0.875rem] leading-relaxed">
                <div>
                  <dt className="text-[0.625rem] font-bold uppercase tracking-[0.12em] text-text-completed">
                    What it does
                  </dt>
                  <dd className="mt-1 text-text-muted">{permission.what}</dd>
                </div>
                <div>
                  <dt className="text-[0.625rem] font-bold uppercase tracking-[0.12em] text-text-completed">
                    Why it is needed
                  </dt>
                  <dd className="mt-1 text-text-muted">{permission.why}</dd>
                </div>
                <div className="rounded-tile bg-tile px-3.5 py-3">
                  <dt className="text-[0.625rem] font-bold uppercase tracking-[0.12em] text-forest">
                    What is never collected
                  </dt>
                  <dd className="mt-1 text-text-muted">{permission.never}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <div className="mt-10 overflow-hidden rounded-card border border-card-border bg-white">
          <div className="flex flex-col gap-2 border-b border-card-border px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-mint text-forest">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-[0.9375rem] font-semibold text-text-dark">
                  Keep sessions alive on your phone
                </h3>
                <p className="text-[0.75rem] text-text-muted">
                  Battery setup steps for the most common Android brands.
                </p>
              </div>
            </div>
            <p className="text-[0.6875rem] text-text-completed">Takes about 30 seconds</p>
          </div>

          <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[230px_1fr] lg:gap-8">
            <div
              role="group"
              aria-label="Choose your phone brand"
              className="hide-scrollbar flex gap-1.5 overflow-x-auto lg:flex-col lg:overflow-visible"
            >
              {oemGuides.map((oem) => (
                <button
                  key={oem.id}
                  type="button"
                  onClick={() => setActive(oem.id)}
                  aria-pressed={active === oem.id}
                  className={cn(
                    "shrink-0 rounded-xl px-3.5 py-2.5 text-left text-[0.8125rem] font-medium transition-colors",
                    active === oem.id
                      ? "bg-forest-deep text-white"
                      : "bg-tile text-text-muted hover:bg-mint hover:text-forest-deep",
                  )}
                >
                  {oem.label}
                </button>
              ))}
            </div>

            <div role="region" aria-label={`${guide.label} battery settings`} aria-live="polite">
              <p className="font-serif text-[1.05rem] font-semibold text-text-dark">{guide.label}</p>
              <p className="mt-1 text-[0.8125rem] leading-relaxed text-text-muted">{guide.intro}</p>
              <ol className="mt-4 grid gap-2.5">
                {guide.steps.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="numeric mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint text-[0.6875rem] font-bold text-forest-deep">
                      {index + 1}
                    </span>
                    <span className="text-[0.8125rem] leading-relaxed text-text-muted">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 rounded-tile border border-dashed border-card-border bg-tile px-3.5 py-2.5 text-[0.75rem] leading-relaxed text-text-completed">
                {guide.note}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
