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
  title: "Privacy Policy",
  description:
    "How FocusFlow handles your data: what stays on your Android device, what can sync if you sign in, and what is never collected.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

const toc = [
  { id: "overview", label: "Overview" },
  { id: "who-we-are", label: "Who we are" },
  { id: "data-buckets", label: "The three data buckets" },
  { id: "on-device", label: "Data kept on your device" },
  { id: "cloud", label: "Data that can sync" },
  { id: "telemetry", label: "Diagnostics" },
  { id: "never", label: "What we never collect" },
  { id: "permissions", label: "Permissions" },
  { id: "security", label: "Security and transport" },
  { id: "retention", label: "Retention" },
  { id: "export-deletion", label: "Export and deletion" },
  { id: "rights", label: "Your rights" },
  { id: "children", label: "Children" },
  { id: "transfers", label: "International transfers" },
  { id: "changes", label: "Changes" },
  { id: "contact", label: "Contact" },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Compliance & legal"
      title="Privacy Policy"
      description="FocusFlow is local-first by design. This page explains exactly what stays on your phone, what can sync if you sign in, and what is never collected at all."
      updated="10 December 2026"
      effective="10 December 2026"
      toc={toc}
      footerNote={
        <p>
          This policy is written to match the Google Play Data Safety declarations submitted for
          FocusFlow. If you find a mismatch, please email{" "}
          <a
            href={`mailto:${siteConfig.supportEmail}`}
            className="font-medium text-forest underline underline-offset-2"
          >
            {supportEmailLabel}
          </a>{" "}
          — we treat privacy discrepancies as bugs.
        </p>
      }
    >
      <h2 id="overview">Overview</h2>
      <p>
        FocusFlow is a productivity and digital wellbeing app for Android. It includes a focus
        timer, an app blocker, optional Shorts and Reels blocking, YouTube Study Mode, local usage
        insights and quiet study rooms.
      </p>
      <p>
        The core experience is designed to work without an internet connection and without an
        account. Most of what FocusFlow knows about your phone never leaves your phone.
      </p>

      <LegalCallout title="The short version">
        No advertising. No data sales. No browsing history, keystrokes, message text, photos,
        microphone recordings or precise location. Usage data is processed on your device. Cloud
        sync is optional and only happens when you sign in or join social features.
      </LegalCallout>

      <h2 id="who-we-are">Who we are</h2>
      <p>
        {legalEntityLabel} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) publishes FocusFlow. Our registered
        address is {legalAddressLabel}. For any privacy question, export request or deletion
        request, contact{" "}
        <a href={`mailto:${siteConfig.supportEmail}`}>{supportEmailLabel}</a>.
      </p>
      <p>
        This policy applies to the FocusFlow Android app and to this website. It does not apply to
        third-party services you reach from FocusFlow, such as Google Play, which have their own
        privacy policies.
      </p>

      <h2 id="data-buckets">The three data buckets</h2>
      <p>
        Every piece of data FocusFlow touches falls into one of these buckets. There is no hidden
        fourth bucket.
      </p>
      <div className="not-prose overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Bucket</th>
              <th>What is included</th>
              <th>Where it lives</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>On-device only</strong>
              </td>
              <td>
                Raw Android usage events, per-app screen time, launch counts, installed app list,
                blocking rules and limits, Safe List choices, ephemeral YouTube channel checks
              </td>
              <td>Your phone&apos;s local database. Never uploaded.</td>
            </tr>
            <tr>
              <td>
                <strong>Optional cloud sync</strong>
              </td>
              <td>
                Firebase user ID, optional display name, email and avatar, total daily focus
                minutes, streaks, XP, level, task metadata, Focus Room membership, buddy links
              </td>
              <td>
                Google Firebase, only when you sign in or use social features.
              </td>
            </tr>
            <tr>
              <td>
                <strong>Optional diagnostics</strong>
              </td>
              <td>
                Crash reports and performance traces containing OS version, device brand and app
                health state
              </td>
              <td>
                Google Firebase Crashlytics and Performance, if diagnostics are enabled.
              </td>
            </tr>
            <tr>
              <td>
                <strong>Never collected</strong>
              </td>
              <td>
                Precise or approximate location, photos and videos, audio recordings, web browsing
                or search history, keystrokes, personal message text
              </td>
              <td>Nowhere.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="on-device">Data kept on your device</h2>
      <p>The following is written to FocusFlow&apos;s local database and stays there:</p>
      <ul>
        <li>Raw Android Usage Stats events used to measure screen time and detect the foreground app.</li>
        <li>Per-app daily screen time, launch counts and your daily limits.</li>
        <li>The list of installed apps, used only to present apps you can block.</li>
        <li>Your blocking schedules, Strict Focus Mode settings and Safe List choices.</li>
        <li>Focus sessions, tags, tasks, streaks, XP and local usage history.</li>
        <li>YouTube channel names checked during Study Mode, held in memory for a single decision and immediately discarded.</li>
      </ul>
      <p>
        This data is available to you inside the app. You can export sessions, tags and tasks as
        JSON from <strong>Profile → Help &amp; Account Settings</strong>. Uninstalling FocusFlow or
        clearing app storage deletes the local database permanently. We cannot recover it for you
        because we never had a copy.
      </p>

      <h2 id="cloud">Data that can sync if you sign in</h2>
      <p>
        FocusFlow works as an anonymous guest. If you choose to link a Google account, the
        following can be stored in Google Cloud Firestore and Firebase Authentication:
      </p>
      <ul>
        <li>A Firebase User ID that identifies your account.</li>
        <li>Your Google display name, email address and profile photo, if you choose to share them.</li>
        <li>Total daily focus minutes, streaks, XP and your current botanical level.</li>
        <li>Task metadata needed to restore your task list on another device.</li>
        <li>Focus Room membership and buddy links, only when you use those features.</li>
        <li>Public leaderboard entries for your display name, when you opt into leaderboards.</li>
      </ul>
      <p>
        Cloud sync is optional. Raw usage events, per-app screen time, installed app lists and
        blocking rules are never part of cloud sync.
      </p>

      <h2 id="telemetry">Diagnostics</h2>
      <p>
        If diagnostics are enabled, FocusFlow may send Firebase Crashlytics crash reports and
        Firebase Performance traces. These contain information such as your OS version, device
        brand, app version and where the app stopped responding.
      </p>
      <p>
        Diagnostic payloads never include screen content, browsing history, contacts, message text,
        precise location or the list of apps you use. Diagnostics are used only to find and fix
        defects.
      </p>

      <h2 id="never">What we never collect</h2>
      <ul>
        <li>Precise or approximate location.</li>
        <li>Photos, videos or files from your device.</li>
        <li>Microphone audio. Ambient soundscapes are generated and played locally.</li>
        <li>Web browsing or search history.</li>
        <li>Keystrokes, passwords or clipboard contents.</li>
        <li>The text of your messages, emails or notifications.</li>
        <li>Contacts, calendar entries or call logs.</li>
        <li>Advertising identifiers, and we do not run third-party ad SDKs.</li>
      </ul>
      <p>
        We do not sell personal data, and we do not share it with data brokers or advertisers.
      </p>

      <h2 id="permissions">Permissions</h2>
      <p>
        Each Android permission exists for one narrow job. The full explanation, including what each
        permission can and cannot see, is published on the{" "}
        <Link href="/accessibility">Accessibility disclosure</Link> page and in the Permissions
        section of the home page.
      </p>
      <ul>
        <li>
          <strong>Usage Access</strong> — detects the foreground app and measures screen time.
          Processed locally.
        </li>
        <li>
          <strong>Display over other apps</strong> — renders the calm blocker screen. It does not
          capture screen content.
        </li>
        <li>
          <strong>Notifications</strong> — powers live timer controls and optional reminders.
        </li>
        <li>
          <strong>Battery optimization exemption</strong> — keeps sessions alive on aggressive
          Android builds. It grants no access to personal data.
        </li>
        <li>
          <strong>Accessibility service</strong> — strictly optional, scoped to YouTube and
          Instagram, used only for short-form feed detection and channel verification.
        </li>
      </ul>

      <h2 id="security">Security and transport</h2>
      <ul>
        <li>All cloud traffic is encrypted in transit using TLS/HTTPS.</li>
        <li>
          Firebase App Check with Play Integrity helps protect backend endpoints from abuse outside
          the genuine app.
        </li>
        <li>
          Least-privilege Firestore security rules restrict each user record to its owner UID.
          Privileged account deletion runs in a Cloud Function using the Firebase Admin SDK.
        </li>
        <li>
          We do not operate advertising SDKs and this marketing website does not set advertising
          cookies.
        </li>
      </ul>
      <p>
        No system is perfectly secure. If you believe you have found a vulnerability, please email{" "}
        <a href={`mailto:${siteConfig.supportEmail}`}>{supportEmailLabel}</a> before disclosing it
        publicly.
      </p>

      <h2 id="retention">Retention</h2>
      <ul>
        <li>
          Local data remains on your phone until you delete it in the app, clear app storage, or
          uninstall FocusFlow.
        </li>
        <li>
          Cloud data remains while your account exists, and is removed when you delete your account
          or submit a verified deletion request.
        </li>
        <li>
          We aim to complete verified deletion requests within 30 days, and to remove residual copies
          from operational backups within a further backup cycle.
        </li>
        <li>
          De-identified, aggregate counts (for example, total sessions completed across all users)
          may be retained because they no longer identify anyone.
        </li>
      </ul>

      <h2 id="export-deletion">Export and deletion</h2>
      <p>
        You can export your sessions, tags and tasks as JSON inside the app. To delete your account
        and cloud data, you can use any of these routes:
      </p>
      <ol>
        <li>
          In the app: <strong>Profile → Help &amp; Account Settings → Delete Account &amp; Data</strong>.
        </li>
        <li>
          On the web: our <Link href="/delete-account">account and data deletion portal</Link> lets
          you sign in with Google and delete immediately.
        </li>
        <li>
          By email: write to <a href={`mailto:${siteConfig.supportEmail}`}>{supportEmailLabel}</a>{" "}
          if you no longer have access to your account.
        </li>
      </ol>
      <p>
        Deleting your cloud account does not wipe data on your phone. To remove local data, clear
        FocusFlow&apos;s storage in Android settings or uninstall the app.
      </p>

      <h2 id="rights">Your rights</h2>
      <p>
        Depending on where you live, you may have some or all of the following rights. We honour
        these requests regardless of where you are located.
      </p>
      <ul>
        <li>Access a copy of the personal data associated with your account.</li>
        <li>Correct inaccurate profile information.</li>
        <li>Delete your account and associated cloud data.</li>
        <li>Export your data in a portable format.</li>
        <li>Object to or restrict certain processing, and withdraw consent at any time.</li>
        <li>Lodge a complaint with your data protection authority.</li>
      </ul>
      <p>
        If you are in India, this includes rights under the Digital Personal Data Protection Act,
        2023, and a route to raise a grievance with us. If you are in the EEA or UK, our legal bases
        for processing are performance of a contract (providing the app), consent (optional cloud
        sync, diagnostics and social features), and legitimate interests (security and defect
        prevention).
      </p>
      <p>
        To exercise a right, email{" "}
        <a href={`mailto:${siteConfig.supportEmail}`}>{supportEmailLabel}</a>. We may need to verify
        that the account belongs to you before acting.
      </p>

      <h2 id="children">Children</h2>
      <p>
        FocusFlow is intended for users aged 13 and older. It is not directed at children under 13,
        and we do not knowingly collect personal data from them. If you are between 13 and 18 in
        India, please use FocusFlow with the involvement of a parent or guardian.
      </p>
      <p>
        We do not serve advertising to any user and we do not build advertising profiles. If we learn
        that a child under the applicable minimum age has provided personal data, we will delete it.
        Parents or guardians can contact{" "}
        <a href={`mailto:${siteConfig.supportEmail}`}>{supportEmailLabel}</a> to request removal.
      </p>

      <h2 id="transfers">International transfers</h2>
      <p>
        FocusFlow uses Google Firebase, which may process data in countries outside your own. Where
        required, transfers rely on appropriate safeguards such as standard contractual clauses.
        Local-only data is not transferred at all.
      </p>

      <h2 id="changes">Changes to this policy</h2>
      <p>
        We will update this page when our practices change, and revise the &ldquo;last updated&rdquo;
        date above. For material changes, we will also notify you in the app or by email before the
        change takes effect. Continuing to use FocusFlow after that point means you accept the
        updated policy.
      </p>

      <h2 id="contact">Contact</h2>
      <p>
        Privacy questions, data requests and grievances:
      </p>
      <ul>
        <li>
          Email: <a href={`mailto:${siteConfig.supportEmail}`}>{supportEmailLabel}</a>
        </li>
        <li>Data controller: {legalEntityLabel}</li>
        <li>Registered address: {legalAddressLabel}</li>
        <li>Jurisdiction: {jurisdictionLabel}</li>
        <li>Grievance officer: [Name and contact to be published]</li>
      </ul>
      <p>
        We aim to acknowledge privacy requests within 7 days and resolve them within 30 days.
      </p>
    </LegalPage>
  );
}
