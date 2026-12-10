import type { CSSProperties } from "react";
import { ArrowRight, LockKeyhole, ShieldCheck, WifiOff } from "lucide-react";
import { Container } from "@/components/ui/layout";
import { Badge } from "@/components/ui/badge";
import { PlayCta } from "@/components/ui/play";
import { PillLink } from "@/components/ui/pill-button";
import { QrDialog } from "@/components/ui/qr";
import { HeroStage } from "@/components/landing/hero-stage";
import { isPlayStoreReady, siteConfig } from "@/config/site";

const microTrust = [
  { icon: WifiOff, label: "Works offline" },
  { icon: ShieldCheck, label: "Emergency features stay open" },
  { icon: LockKeyhole, label: "No account needed" },
];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pb-16 pt-28 sm:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-24 lg:pt-36"
    >
      <div className="aurora-field" aria-hidden="true">
        <span className="aurora-blob aurora-blob-a -left-[12%] -top-[14%] h-[420px] w-[420px] bg-[rgba(82,183,136,0.34)]" />
        <span className="aurora-blob aurora-blob-b -right-[10%] top-[4%] h-[480px] w-[480px] bg-[rgba(214,239,225,0.95)]" />
        <span className="aurora-blob aurora-blob-c -bottom-[20%] left-[24%] h-[380px] w-[560px] bg-[rgba(232,168,56,0.16)]" />
      </div>
      <div className="grain-layer" aria-hidden="true" />
      <div className="hero-glow pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="dot-field edge-fade-b pointer-events-none absolute -right-16 top-24 -z-10 h-80 w-80 opacity-40"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[0.97fr_1.03fr] lg:gap-8 xl:grid-cols-[0.86fr_1.14fr]">
          <div className="max-w-xl">
            <div className="hero-enter" style={{ "--enter-delay": "40ms" } as CSSProperties}>
              <Badge tone="mint" className="gap-2 px-3.5 py-2 text-[0.72rem]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest-emerald opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-forest" />
                </span>
                Built for Android <span aria-hidden="true">•</span> Offline-first{" "}
                <span aria-hidden="true">•</span> Privacy-first
              </Badge>
            </div>

            <h1
              id="hero-title"
              className="type-display hero-enter mt-6 text-text-dark"
              style={{ "--enter-delay": "120ms" } as CSSProperties}
            >
              Stay in{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span className="text-gradient-forest">flow.</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 22"
                  preserveAspectRatio="none"
                  className="swoosh absolute -bottom-2 left-0 h-5 w-full overflow-visible"
                  fill="none"
                >
                  <path
                    d="M4 14C46 6 92 6 132 11c26 3 52 6 84 1"
                    stroke="#52B788"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <br className="hidden sm:block" /> Leave distraction behind.
            </h1>

            <p
              className="type-lead hero-enter mt-6 max-w-xl text-text-muted"
              style={{ "--enter-delay": "200ms" } as CSSProperties}
            >
              FocusFlow combines a tactile focus timer, reliable app &amp; Shorts blocker,
              YouTube Study Mode, and quiet study rooms — so your phone stops pulling you
              away when it matters most.
            </p>

            <div
              className="hero-enter mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
              style={{ "--enter-delay": "280ms" } as CSSProperties}
            >
              <PlayCta label="Download on Google Play" size="lg" />
              <PillLink
                href="#demo"
                variant="outline"
                size="lg"
                className="group"
                iconRight={
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                }
              >
                Try the demo
              </PillLink>
            </div>

            <ul
              className="hero-enter mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.75rem] font-medium text-text-muted"
              style={{ "--enter-delay": "360ms" } as CSSProperties}
            >
              {microTrust.map(({ icon: Icon, label }) => (
                <li key={label} className="inline-flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>

            <div
              className="hero-enter mt-5"
              style={{ "--enter-delay": "420ms" } as CSSProperties}
            >
              {isPlayStoreReady ? (
                <QrDialog value={siteConfig.playStoreUrl} />
              ) : (
                <p className="max-w-[24rem] text-[0.72rem] leading-relaxed text-text-completed">
                  Google Play listing coming soon — the store button activates as soon as the
                  URL is configured. Free core forever, no account needed.
                </p>
              )}
            </div>
          </div>

          <HeroStage />
        </div>
      </Container>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-screen"
      />

      <a
        href="#features"
        className="absolute inset-x-0 bottom-5 mx-auto hidden w-fit items-center gap-2.5 rounded-full px-3 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-text-completed transition-colors hover:text-forest lg:flex"
      >
        <span className="scroll-cue" aria-hidden="true" />
        Scroll to explore
      </a>
    </section>
  );
}
