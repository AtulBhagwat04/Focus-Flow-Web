import type { Metadata } from "next";
import Link from "next/link";
import { LegalCallout, LegalPage } from "@/components/legal/legal-page";
import { siteConfig, supportEmailLabel } from "@/config/site";

export const metadata: Metadata = {
  title: "Accessibility Service Disclosure",
  description:
    "What FocusFlow's optional Android Accessibility service does, which apps it is scoped to, and what it can never access.",
  alternates: { canonical: "/accessibility" },
};

const toc = [
  { id: "summary", label: "Summary" },
  { id: "service", label: "The service" },
  { id: "scope", label: "Strict package scope" },
  { id: "does", label: "What it does" },
  { id: "never", label: "What it never does" },
  { id: "data", label: "Data handling" },
  { id: "consent", label: "Consent and control" },
  { id: "why", label: "Why it is needed" },
  { id: "android", label: "Android 16 and 17" },
  { id: "reviewers", label: "For Play reviewers" },
  { id: "contact", label: "Contact" },
];

export default function AccessibilityPage() {
  return (
    <LegalPage
      eyebrow="Transparency"
      title="Accessibility Service Disclosure"
      description="FocusFlow's Accessibility service is optional, scoped to two apps, and performs one narrow action. This page explains it for users and for Google Play reviewers."
      updated="10 December 2026"
      toc={toc}
      footerNote={
        <p>
          This page mirrors the in-app <strong>AccessibilityDisclosureDialog</strong> that appears
          before Android Accessibility settings are opened. If the app and this page ever disagree,
          please email{" "}
          <a href={`mailto:${siteConfig.supportEmail}`} className="font-medium text-forest underline underline-offset-2">
            {supportEmailLabel}
          </a>{" "}
          so we can correct it.
        </p>
      }
    >
      <h2 id="summary">Summary</h2>
      <ul>
        <li>
          The service is called <strong>FocusAccessibilityService</strong> and is{" "}
          <strong>not designated as an accessibility tool</strong> (<code>isAccessibilityTool = false</code>).
        </li>
        <li>It is strictly scoped to <code>com.google.android.youtube</code> and <code>com.instagram.android</code>.</li>
        <li>It detects short-form feeds and verifies YouTube channel titles during Study Mode.</li>
        <li>Its only navigation action is a standard Android Back gesture. It never clicks, types or scrolls.</li>
        <li>It is optional. Core blocking, timers and stats work without it.</li>
      </ul>

      <LegalCallout title="Not an accessibility tool">
        FocusFlow does not present this service as an assistive technology. It is a digital
        wellbeing filter. Android requires an Accessibility service for this narrow type of
        in-app detection because no public API exposes Shorts or Reels containers.
      </LegalCallout>

      <h2 id="service">The service</h2>
      <dl className="grid gap-3">
        <div>
          <dt className="text-[0.75rem] font-semibold text-text-dark">Service name</dt>
          <dd className="text-[0.875rem] text-text-muted">FocusAccessibilityService</dd>
        </div>
        <div>
          <dt className="text-[0.75rem] font-semibold text-text-dark">Declared as accessibility tool</dt>
          <dd className="text-[0.875rem] text-text-muted">No — isAccessibilityTool is set to false</dd>
        </div>
        <div>
          <dt className="text-[0.75rem] font-semibold text-text-dark">Watched packages</dt>
          <dd className="text-[0.875rem] text-text-muted">
            com.google.android.youtube, com.instagram.android
          </dd>
        </div>
        <div>
          <dt className="text-[0.75rem] font-semibold text-text-dark">Default state</dt>
          <dd className="text-[0.875rem] text-text-muted">Off. Requires explicit opt-in.</dd>
        </div>
      </dl>

      <h2 id="scope">Strict package scope</h2>
      <p>
        The service filters accessibility events by package name before doing any work. Events from
        every other app are ignored and discarded without inspection. FocusFlow does not watch your
        keyboard, your banking apps, your browser, your messaging apps, or system settings.
      </p>

      <h2 id="does">What it does</h2>
      <ul>
        <li>
          <strong>Detects short-form containers.</strong> It looks for the structural markers of a
          YouTube Shorts or Instagram Reels surface in the current view hierarchy.
        </li>
        <li>
          <strong>Verifies YouTube channel titles.</strong> In Study Mode, it reads the channel name on
          a video screen to decide whether the channel is on your allowlist.
        </li>
        <li>
          <strong>Performs a standard Back action.</strong> When a blocked short appears, it triggers{" "}
          <code>GLOBAL_ACTION_BACK</code> so you return to the previous screen.
        </li>
        <li>
          <strong>Shows the calm blocker overlay.</strong> The same overlay used by app blocking,
          rendered by FocusFlow itself.
        </li>
      </ul>

      <h2 id="never">What it never does</h2>
      <ul>
        <li>It never clicks ads, buttons, links or form fields.</li>
        <li>It never fills forms, types text or changes settings.</li>
        <li>It never reads private messages, comments, passwords or payment details.</li>
        <li>It never takes screenshots, records the screen or captures video.</li>
        <li>It never inspects apps outside YouTube and Instagram.</li>
        <li>It never uploads view content, channel history or feed contents.</li>
        <li>It never works on the lock screen or during emergency calling.</li>
      </ul>

      <h2 id="data">Data handling</h2>
      <p>
        Channel names and container markers are evaluated in memory for a single decision and
        immediately discarded. Nothing from the accessibility stream is written to the local
        database, and nothing is uploaded. Not even the name of the channel you were watching is
        retained after the decision.
      </p>
      <p>
        The kill switch and Study Mode allowlist are fetched as configuration, not as browsing data.
        No content from the feed leaves your device.
      </p>

      <h2 id="consent">Consent and control</h2>
      <ul>
        <li>Shorts blocking and Study Mode are off by default.</li>
        <li>
          Before Android Accessibility settings are opened, FocusFlow shows a plain-language consent
          dialog and requires an explicit confirmation.
        </li>
        <li>You can turn the service off at any time in Android settings or inside FocusFlow.</li>
        <li>
          If the service is disabled, timers, app blocking, schedules, limits and usage stats keep
          working normally.
        </li>
      </ul>

      <h2 id="why">Why it is needed</h2>
      <p>
        Android has no public API that says &ldquo;the user is watching a Short right now.&rdquo;
        Detecting that surface requires reading the view hierarchy of the foreground app. FocusFlow
        limits that capability to two packages and to the minimum actions needed to step you out of a
        short-form feed.
      </p>
      <p>
        The rest of the product deliberately does not depend on it: app blocking uses Usage Access
        and an overlay, not Accessibility.
      </p>

      <h2 id="android">Android 16 and 17 Advanced Protection</h2>
      <p>
        Recent Android versions can restrict or disable non-accessibility services more
        aggressively, including under Advanced Protection Mode. If Android blocks the service,
        FocusFlow will explain the change and continue to run your timers, app blocking and stats.
        Shorts blocking may be unavailable until you explicitly re-enable it or exit the restricted
        mode.
      </p>
      <p>
        A cloud-managed kill switch lets us disable detection quickly if YouTube or Instagram change
        their layout, rather than leaving a broken or over-blocking filter running.
      </p>

      <h2 id="reviewers">For Google Play reviewers</h2>
      <ul>
        <li>The service is not an accessibility tool and is declared with isAccessibilityTool = false.</li>
        <li>It is scoped to exactly two package names, checked before any event inspection.</li>
        <li>The only action performed is GLOBAL_ACTION_BACK; there is no automated clicking or typing.</li>
        <li>No accessibility content is stored or transmitted; inspection is ephemeral and in-memory.</li>
        <li>Core functionality remains available when the service is denied or disabled.</li>
        <li>The prominent disclosure is shown in-app before the settings intent, and mirrored here.</li>
      </ul>
      <p>
        Reviewers who need a walkthrough can email{" "}
        <a href={`mailto:${siteConfig.supportEmail}`}>{supportEmailLabel}</a> and we will provide
        step-by-step reproduction notes.
      </p>

      <h2 id="contact">Contact</h2>
      <p>
        Questions about this service:{" "}
        <a href={`mailto:${siteConfig.supportEmail}`}>{supportEmailLabel}</a>. You can also read the{" "}
        <Link href="/privacy">Privacy Policy</Link> for the full data map.
      </p>
    </LegalPage>
  );
}
