import type { Metadata } from "next";
import Link from "next/link";
import { LegalCallout, LegalPage } from "@/components/legal/legal-page";
import {
  jurisdictionLabel,
  legalAddressLabel,
  legalEntityLabel,
  siteConfig,
  supportEmailLabel,
} from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern your use of FocusFlow: licence, acceptable use, focus rooms, billing, disclaimers and liability.",
  alternates: { canonical: "/terms" },
};

const toc = [
  { id: "acceptance", label: "Acceptance" },
  { id: "service", label: "The service" },
  { id: "eligibility", label: "Eligibility and accounts" },
  { id: "licence", label: "Licence" },
  { id: "acceptable-use", label: "Acceptable use" },
  { id: "rooms", label: "Focus Rooms and leaderboards" },
  { id: "billing", label: "Purchases and billing" },
  { id: "ip", label: "Intellectual property" },
  { id: "availability", label: "Availability and changes" },
  { id: "disclaimers", label: "Disclaimers" },
  { id: "liability", label: "Limitation of liability" },
  { id: "termination", label: "Termination" },
  { id: "law", label: "Governing law" },
  { id: "changes", label: "Changes to these terms" },
  { id: "contact", label: "Contact" },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Compliance & legal"
      title="Terms of Service"
      description="These terms govern your use of the FocusFlow Android app and website. They are written to be readable, not to hide anything."
      updated="10 December 2026"
      effective="10 December 2026"
      toc={toc}
      footerNote={
        <p>
          Nothing in these terms limits rights you have under mandatory consumer protection law in
          your country. If any clause is unenforceable, the rest of the terms continue to apply.
        </p>
      }
    >
      <h2 id="acceptance">1. Acceptance</h2>
      <p>
        By downloading, installing or using FocusFlow, you agree to these Terms of Service and to our{" "}
        <Link href="/privacy">Privacy Policy</Link>. If you do not agree, please do not use the app.
      </p>
      <p>
        These terms are between you and {legalEntityLabel}, registered at {legalAddressLabel}.
      </p>

      <h2 id="service">2. The service</h2>
      <p>
        FocusFlow is a self-directed productivity and digital wellbeing tool for Android. It
        provides a focus timer, app blocking, optional Shorts and Reels blocking, YouTube Study Mode,
        local usage insights and quiet study rooms.
      </p>

      <LegalCallout title="Not a medical or treatment service" tone="warning">
        FocusFlow is not a medical device, therapy, counselling, or addiction treatment service. It
        does not diagnose, treat, cure or prevent any condition. If you are struggling with your
        mental health or with problematic technology use, please speak to a qualified professional.
      </LegalCallout>

      <p>
        Blocking is best-effort on a fragmented Android ecosystem. Manufacturer battery managers,
        accessibility restrictions, Android version changes and third-party app updates can affect
        reliability. Emergency calling, the phone dialer, system settings and your launcher are never
        blocked.
      </p>

      <h2 id="eligibility">3. Eligibility and accounts</h2>
      <p>
        You must be at least 13 years old to use FocusFlow. If you are under 18, you may use it only
        with the involvement of a parent or guardian.
      </p>
      <p>
        You can start as an anonymous guest. If you link a Google account, you are responsible for
        keeping that account secure and for activity performed through it. Cloud sync, Focus Rooms
        and leaderboards require an account.
      </p>

      <h2 id="licence">4. Licence</h2>
      <p>
        We grant you a personal, non-exclusive, non-transferable, revocable licence to install and use
        FocusFlow for your own non-commercial purposes, subject to these terms and to Google
        Play&apos;s terms of service.
      </p>
      <p>
        You may not copy, modify, distribute, sell, lease, reverse engineer or attempt to extract the
        source code of the app, except where such restriction is prohibited by law.
      </p>

      <h2 id="acceptable-use">5. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Submit automated, scripted or falsified focus sessions to leaderboards or rooms.</li>
        <li>Attempt to bypass server-side validation, rate limits or App Check protections.</li>
        <li>Harass other users, impersonate anyone, or use room names and display names to abuse others.</li>
        <li>Probe, scan or attempt to gain unauthorised access to our systems or other users&apos; accounts.</li>
        <li>Use FocusFlow in a way that breaks applicable law or Google Play policy.</li>
        <li>Resell, sublicense or commercially exploit the service without written permission.</li>
      </ul>

      <h2 id="rooms">6. Focus Rooms and leaderboards</h2>
      <p>
        Focus Rooms are presence-only. There is no text chat by design. Room names and subject tags
        are visible to participants, so do not include personal or sensitive information in them.
      </p>
      <p>
        Leaderboard standings are based on completed focus minutes and are validated server-side.
        We may remove entries and suspend accounts that manipulate sessions. Weekly standings reset,
        and rankings are for encouragement, not for any prize or financial stake.
      </p>

      <h2 id="billing">7. Purchases and billing</h2>
      <p>
        The core FocusFlow experience is free. A planned optional Pro tier may add extended
        configuration, deeper analytics, additional rooms, themes, soundscapes and enhanced cloud
        backup.
      </p>
      <ul>
        <li>Pro is not currently available for purchase.</li>
        <li>
          When it becomes available, purchases and subscriptions will be processed by Google Play
          Billing. Google&apos;s payment terms and refund policies apply.
        </li>
        <li>Prices, billing periods and any free-trial terms will be shown before you confirm a purchase.</li>
        <li>
          Subscriptions, if offered, renew automatically until cancelled in Google Play. Cancelling
          stops future renewals; it does not retroactively refund the current period.
        </li>
        <li>Safety features — the Safe List and daily emergency passes — will never be paywalled.</li>
      </ul>

      <h2 id="ip">8. Intellectual property</h2>
      <p>
        FocusFlow, its name, twin-leaf sprout mark, wave underline, interface, text, illustrations and
        code are owned by {legalEntityLabel} or its licensors and are protected by intellectual
        property law. These terms do not grant you any right to use our brand without prior written
        permission.
      </p>
      <p>
        You retain ownership of the content you create — tasks, tags, session notes and room names.
        You grant us only the limited licence needed to store and sync that content when you use cloud
        features.
      </p>

      <h2 id="availability">9. Availability and changes</h2>
      <p>
        We may update, change or discontinue features. Where a change materially reduces paid
        functionality, we will give reasonable notice. We may deploy remote configuration, including
        a kill switch for Shorts detection, when third-party app layouts change.
      </p>
      <p>
        We do not guarantee uninterrupted availability. Offline features depend on your device,
        Android version and manufacturer battery settings.
      </p>

      <h2 id="disclaimers">10. Disclaimers</h2>
      <p>
        To the maximum extent permitted by law, FocusFlow is provided &ldquo;as is&rdquo; and
        &ldquo;as available&rdquo; without warranties of any kind, express or implied, including
        fitness for a particular purpose, accuracy or non-infringement.
      </p>
      <p>
        We do not warrant that every distracting app, website or short-form feed will be detected or
        blocked in every Android configuration, or that blocking will survive every manufacturer
        update.
      </p>

      <h2 id="liability">11. Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, we are not liable for indirect, incidental, special,
        consequential or punitive damages, or for lost profits, lost data, loss of goodwill or
        device malfunction arising from your use of FocusFlow.
      </p>
      <p>
        Our aggregate liability for any claim relating to the service will not exceed the greater of
        the amount you paid us in the twelve months before the claim, or the minimum amount required
        by applicable law.
      </p>
      <p>
        Nothing in these terms excludes liability that cannot lawfully be excluded, including
        liability for death or personal injury caused by negligence, or for fraud.
      </p>

      <h2 id="termination">12. Termination</h2>
      <p>
        You may stop using FocusFlow at any time and delete your account through the app or the{" "}
        <Link href="/delete-account">deletion portal</Link>. We may suspend or terminate access if
        you materially breach these terms, manipulate leaderboards, or create a security or legal
        risk for other users.
      </p>

      <h2 id="law">13. Governing law</h2>
      <p>
        These terms are governed by the laws of {jurisdictionLabel}, without regard to conflict of
        law rules. Disputes will be subject to the courts of {jurisdictionLabel}, except where
        mandatory consumer law gives you the right to bring a claim in your local courts.
      </p>

      <h2 id="changes">14. Changes to these terms</h2>
      <p>
        We may update these terms from time to time. We will revise the date at the top of this page
        and, for material changes, notify you in the app or by email. Continued use after the
        effective date means you accept the updated terms.
      </p>

      <h2 id="contact">15. Contact</h2>
      <p>
        Questions about these terms:{" "}
        <a href={`mailto:${siteConfig.supportEmail}`}>{supportEmailLabel}</a>.
      </p>
      <ul>
        <li>Publisher: {legalEntityLabel}</li>
        <li>Registered address: {legalAddressLabel}</li>
        <li>Jurisdiction: {jurisdictionLabel}</li>
      </ul>
    </LegalPage>
  );
}
