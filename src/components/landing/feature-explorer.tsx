"use client";

import { useEffect, useState, type CSSProperties } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import {
  BarChart3,
  Check,
  GraduationCap,
  ShieldBan,
  Timer,
  Users,
} from "lucide-react";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { FeatureVisual } from "@/components/landing/feature-visuals";
import { featureTabs } from "@/content/landing";
import { cn } from "@/lib/cn";

const tabIcons = {
  timer: Timer,
  blocking: ShieldBan,
  study: GraduationCap,
  insights: BarChart3,
  rooms: Users,
} as const;

export function FeatureExplorer() {
  const [value, setValue] = useState("timer");

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash === "study-mode") setValue("study");
      else if (hash === "rooms") setValue("rooms");
      else if (hash === "features") setValue("timer");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <Section
      id="features"
      labelledBy="features-title"
      tone="tile"
      className="isolate overflow-hidden"
    >
      <span id="study-mode" aria-hidden="true" />
      <span id="rooms" aria-hidden="true" />

      <div className="aurora-field" aria-hidden="true">
        <span className="aurora-blob aurora-blob-a -left-24 top-16 h-[380px] w-[380px] bg-[rgba(82,183,136,0.18)]" />
        <span className="aurora-blob aurora-blob-c -right-28 bottom-0 h-[420px] w-[420px] bg-[rgba(214,239,225,0.9)]" />
      </div>
      <div className="grain-layer" aria-hidden="true" />

      <Container className="relative">
        <div data-reveal>
          <SectionHeader
            id="features-title"
            eyebrow="Explore every layer"
            title="Everything you need to protect one hour."
            description="Five connected pieces, one calm interface. Switch between them — the preview is live, not a screenshot."
            align="center"
            className="max-w-3xl"
          />
        </div>

        <div data-reveal style={{ "--reveal-delay": "120ms" } as CSSProperties}>
          <Tabs.Root value={value} onValueChange={setValue} className="mt-10">
            <div className="relative flex justify-center">
              <Tabs.List
                aria-label="Feature explorer"
                className="hide-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full border border-[#DCE7E1] bg-white/70 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur"
              >
                {featureTabs.map((tab) => {
                  const Icon = tabIcons[tab.id as keyof typeof tabIcons] ?? Timer;
                  return (
                    <Tabs.Trigger
                      key={tab.id}
                      value={tab.id}
                      className={cn(
                        "group inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-3 text-[0.8125rem] font-semibold text-text-muted transition-all duration-200 sm:px-4",
                        "hover:text-forest-deep",
                        "data-[state=active]:bg-forest-deep data-[state=active]:text-white data-[state=active]:shadow-[0_10px_24px_-14px_rgba(27,78,54,0.8)]",
                      )}
                    >
                      <Icon
                        className="h-3.5 w-3.5 opacity-70 transition-opacity group-data-[state=active]:opacity-100"
                        aria-hidden="true"
                      />
                      {tab.label}
                    </Tabs.Trigger>
                  );
                })}
              </Tabs.List>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-1.5 right-0 w-8 rounded-r-full bg-gradient-to-l from-[#E5EDE8] to-transparent min-[520px]:hidden"
              />
            </div>

            {featureTabs.map((tab, index) => (
              <Tabs.Content
                key={tab.id}
                value={tab.id}
                className="mt-9 focus-visible:outline-none"
              >
                <div className="grid items-start gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
                  <div className="animate-quote-in relative">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-1 -top-12 select-none font-serif text-[7rem] font-bold leading-none text-forest/[0.05] sm:-top-14 sm:text-[8.5rem]"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="type-eyebrow relative text-[0.6875rem] text-forest">
                      {String(index + 1).padStart(2, "0")} / 05 · {tab.label}
                    </p>
                    <h3 className="relative mt-3 font-serif text-[1.55rem] font-bold leading-tight tracking-[-0.015em] text-text-dark sm:text-[1.85rem]">
                      {tab.headline}
                    </h3>
                    <p className="type-body relative mt-3 max-w-xl text-text-muted">
                      {tab.description}
                    </p>

                    <ul className="relative mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                      {tab.bullets.map((bullet) => (
                        <li key={bullet.title} className="group flex gap-2.5">
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mint text-forest transition-transform duration-200 group-hover:scale-110">
                            <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                          </span>
                          <div>
                            <p className="text-[0.8125rem] font-semibold text-text-dark">
                              {bullet.title}
                            </p>
                            <p className="mt-0.5 text-[0.8125rem] leading-relaxed text-text-muted">
                              {bullet.body}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative animate-quote-in lg:sticky lg:top-28">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-5 -z-10 rounded-[40px] bg-[radial-gradient(circle_at_50%_30%,rgba(82,183,136,0.24),transparent_70%)] blur-2xl"
                    />
                    <div className="transition-transform duration-500 hover:-translate-y-1.5">
                      <FeatureVisual kind={tab.visual} />
                    </div>
                  </div>
                </div>
              </Tabs.Content>
            ))}
          </Tabs.Root>
        </div>
      </Container>
    </Section>
  );
}
