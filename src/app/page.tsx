import type { Metadata } from "next";
import { Hero } from "@/components/landing/hero";
import { TrustSignals } from "@/components/landing/trust-signals";
import { ProblemSolution } from "@/components/landing/problem-solution";
import { FeatureExplorer } from "@/components/landing/feature-explorer";
import { QuoteStrip } from "@/components/landing/quote-strip";
import { FreeVsPro } from "@/components/landing/free-vs-pro";
import { PermissionsHub } from "@/components/landing/permissions-hub";
import { Faq } from "@/components/landing/faq";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const softwareApplication = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "FocusFlow",
  operatingSystem: "ANDROID",
  applicationCategory: "ProductivityApplication",
  applicationSubCategory: "Digital wellbeing",
  description: siteConfig.description,
  url: siteConfig.url,
  inLanguage: "en-IN",
  ...(siteConfig.playStoreUrl ? { downloadUrl: siteConfig.playStoreUrl } : {}),
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
  },
  featureList: [
    "Pomodoro, custom, stopwatch and until-time focus timers",
    "App blocking with schedules, daily limits and Strict Focus Mode",
    "Optional Shorts and Reels blocking",
    "YouTube Study Mode with channel allowlists",
    "Quiet presence-only focus rooms",
    "Local day, week and month usage insights",
    "Unbreakable safe list and emergency passes",
  ],
  publisher: {
    "@type": "Organization",
    name: siteConfig.legalEntity || siteConfig.name,
    url: siteConfig.url,
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplication) }}
      />
      <Hero />
      <TrustSignals />
      <ProblemSolution />
      <FeatureExplorer />
      <QuoteStrip />
      <FreeVsPro />
      <PermissionsHub />
      <Faq />
    </>
  );
}
