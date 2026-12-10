import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock, Smartphone, Trash2 } from "lucide-react";
import { Container } from "@/components/ui/layout";
import { Badge } from "@/components/ui/badge";
import { DeleteAccountFlow } from "@/components/account/delete-account-flow";
import { ManualRequestForm } from "@/components/account/manual-request-form";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Delete Account & Data",
  description:
    "Permanently delete your FocusFlow account, synced focus data, leaderboard entries and authentication credential — or request deletion by email.",
  alternates: { canonical: "/delete-account" },
};

export default function DeleteAccountPage() {
  return (
    <div className="relative overflow-hidden pb-20 pt-24 sm:pt-28">
      <div className="hero-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-80" aria-hidden="true" />
      <Container>
        <header className="max-w-3xl">
          <Badge tone="mint">Account &amp; data · Play compliance</Badge>
          <h1 className="type-section mt-4 text-text-dark">
            Delete your FocusFlow account and data
          </h1>
          <p className="type-lead mt-4 text-text-muted">
            This page works even without the app installed. Delete instantly by signing in, or send
            a deletion request if you used a guest account or lost access.
          </p>
          <dl className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.75rem] text-text-completed">
            <div className="flex items-center gap-1.5">
              <dt className="font-semibold text-text-muted">Last updated</dt>
              <dd>10 December 2026</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <dt className="font-semibold text-text-muted">Free</dt>
              <dd>Available to every user</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
              <dd>Email requests: within 30 days</dd>
            </div>
          </dl>
        </header>

        <div className="mt-10 grid items-start gap-5 lg:grid-cols-2">
          <div id="instant-deletion" className="scroll-mt-28">
            <DeleteAccountFlow />
          </div>
          <div id="request-form" className="scroll-mt-28">
            <ManualRequestForm />
          </div>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <section className="surface-card p-6" aria-labelledby="in-app-title">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-mint text-forest">
              <Smartphone className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <h2 id="in-app-title" className="mt-3 font-serif text-[1.15rem] font-bold text-text-dark">
              Delete from inside the app
            </h2>
            <ol className="mt-3 grid gap-2.5">
              {[
                "Open FocusFlow and go to Profile.",
                "Choose Help & Account Settings.",
                "Tap Delete Account & Data, then confirm.",
              ].map((step, index) => (
                <li key={step} className="flex gap-2.5 text-[0.8125rem] leading-relaxed text-text-muted">
                  <span className="numeric mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-tile text-[0.625rem] font-bold text-forest-deep">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <p className="mt-3 text-[0.6875rem] leading-relaxed text-text-completed">
              You must be signed in on that device. Guest accounts can use Option 2 with their User
              ID.
            </p>
          </section>

          <section className="surface-card p-6" aria-labelledby="deleted-title">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-mint text-forest">
              <Trash2 className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <h2 id="deleted-title" className="mt-3 font-serif text-[1.15rem] font-bold text-text-dark">
              What is deleted
            </h2>
            <ul className="mt-3 grid gap-2">
              {[
                "Profile document at users/{uid}",
                "Synced sessions, tasks, settings and buddy subcollections",
                "Leaderboard entries and live room presence",
                "Any pending deletion request records for the account",
                "The Firebase Authentication credential itself",
              ].map((item) => (
                <li key={item} className="flex gap-2 text-[0.8125rem] leading-relaxed text-text-muted">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-emerald" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="surface-card p-6" aria-labelledby="local-title">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-mint text-forest">
              <Clock className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <h2 id="local-title" className="mt-3 font-serif text-[1.15rem] font-bold text-text-dark">
              What stays on your phone
            </h2>
            <p className="mt-3 text-[0.8125rem] leading-relaxed text-text-muted">
              On-device data — sessions, tasks, limits, tags and usage history — lives in
              FocusFlow&apos;s local database. We never had a copy, so deleting your account cannot
              remove it remotely.
            </p>
            <p className="mt-2 text-[0.8125rem] leading-relaxed text-text-muted">
              To erase it, open{" "}
              <span className="font-medium text-text-dark">
                Android Settings → Apps → FocusFlow → Storage → Clear storage
              </span>
              , or uninstall the app. Any JSON export you saved to Downloads stays where you put it.
            </p>
          </section>
        </div>

        <div className="mt-8 rounded-card border border-mint-border bg-mint/50 p-6 sm:p-7">
          <h2 className="font-serif text-[1.15rem] font-bold text-text-dark">Which route should I use?</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {[
              {
                title: "I still use the app",
                body: "Profile → Help & Account Settings → Delete Account & Data. The fastest route.",
              },
              {
                title: "I can sign in on the web",
                body: "Use Option 1 above. Sign in with the same Google account and confirm.",
              },
              {
                title: "I used a guest account",
                body: "Use Option 2 with your User ID, or email support from the address you can access.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-tile bg-white p-3.5">
                <p className="text-[0.8125rem] font-semibold text-text-dark">{item.title}</p>
                <p className="mt-1 text-[0.75rem] leading-relaxed text-text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-card-border pt-6 text-[0.75rem] text-text-completed sm:flex-row sm:items-center sm:justify-between">
          <p>
            Need help with a deletion? Email{" "}
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="font-medium text-forest underline underline-offset-2"
            >
              {siteConfig.supportEmail}
            </a>
            .
          </p>
          <p className="flex gap-4">
            <Link href="/privacy" className="hover:text-forest-deep">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-forest-deep">
              Terms of Service
            </Link>
          </p>
        </div>
      </Container>
    </div>
  );
}
