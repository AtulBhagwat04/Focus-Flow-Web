"use client";

import { useId, useState } from "react";
import { Check, Loader2, Mail, Send } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PillButton } from "@/components/ui/pill-button";
import { isFirebaseConfigured } from "@/lib/firebase/client";
import { requestManualDeletion, PortalError } from "@/lib/deletion";
import { siteConfig } from "@/config/site";

type Status = "idle" | "submitting" | "success" | "drafted" | "error";

const inputClasses =
  "h-12 w-full rounded-tile border border-card-border bg-white px-3.5 text-[0.875rem] text-text-dark placeholder:text-text-completed/80 focus-visible:border-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/30";

export function ManualRequestForm() {
  const baseId = useId();
  const [emailOrUid, setEmailOrUid] = useState("");
  const [note, setNote] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [requestId, setRequestId] = useState<string | null>(null);
  const [mailto, setMailto] = useState<string | null>(null);

  const emailFieldId = `${baseId}-account`;
  const noteFieldId = `${baseId}-note`;
  const hintId = `${baseId}-hint`;

  const reset = () => {
    setStatus("idle");
    setError(null);
    setRequestId(null);
    setMailto(null);
    setConfirmed(false);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (honeypot) {
      setRequestId("received");
      setStatus("success");
      return;
    }

    const value = emailOrUid.trim();
    if (value.length < 3) {
      setError("Enter the email address or User ID linked to your FocusFlow account.");
      return;
    }
    if (!confirmed) {
      setError("Please confirm that you own the account or are authorised to request its deletion.");
      return;
    }

    setStatus("submitting");

    if (isFirebaseConfigured) {
      try {
        const result = await requestManualDeletion({ emailOrUid: value, note });
        setRequestId(result.requestId);
        setStatus("success");
      } catch (caught) {
        setError(
          caught instanceof PortalError
            ? caught.message
            : "We could not submit the request. Please email support directly.",
        );
        setStatus("error");
      }
      return;
    }

    const subject = encodeURIComponent("FocusFlow account deletion request");
    const body = encodeURIComponent(
      `Please delete the FocusFlow account and cloud data associated with:\n\n${value}\n\n` +
        (note.trim() ? `Additional context:\n${note.trim()}\n\n` : "") +
        "I confirm that I own this account or am authorised to request its deletion.\n",
    );
    const href = `mailto:${siteConfig.supportEmail}?subject=${subject}&body=${body}`;
    setMailto(href);
    setStatus("drafted");
    window.location.href = href;
  };

  return (
    <div className="surface-card flex flex-col p-6 sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <Badge tone="outline">Option 2 · By email</Badge>
        <span className="text-[0.6875rem] font-medium text-text-completed">7–30 days</span>
      </div>

      <h2 className="mt-4 font-serif text-[1.4rem] font-bold tracking-[-0.01em] text-text-dark">
        Request deletion without signing in
      </h2>
      <p className="mt-2 text-[0.875rem] leading-relaxed text-text-muted">
        Use this route if you used a guest account, lost access to your Google account, or no longer
        have the app installed. We verify ownership before deleting anything.
      </p>

      {status === "success" ? (
        <div className="mt-5 rounded-tile border border-success-border bg-success-bg px-4 py-4" role="status">
          <p className="flex items-center gap-2 text-[0.875rem] font-semibold text-success-text">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-success">
              <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
            </span>
            Request received
          </p>
          <p className="mt-2 text-[0.8125rem] leading-relaxed text-text-muted">
            We aim to verify and complete deletion requests within 30 days. If we need more
            information to confirm ownership, we will reply to the contact you provided.
          </p>
          <p className="mt-2 break-all rounded bg-white/70 px-2 py-1.5 text-[0.6875rem] text-text-completed">
            Reference: <span className="numeric">{requestId ?? "received"}</span>
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-3 text-[0.75rem] font-semibold text-forest underline underline-offset-2"
          >
            Submit another request
          </button>
        </div>
      ) : (
        <form className="mt-5 grid gap-4" onSubmit={handleSubmit} noValidate>
          <div>
            <label htmlFor={emailFieldId} className="type-label text-text-dark">
              Email address or User ID
            </label>
            <input
              id={emailFieldId}
              name="account"
              type="text"
              autoComplete="email"
              value={emailOrUid}
              onChange={(event) => setEmailOrUid(event.target.value)}
              aria-describedby={hintId}
              aria-invalid={Boolean(error) && emailOrUid.trim().length < 3}
              placeholder="you@example.com or your Firebase User ID"
              className={`${inputClasses} mt-1.5`}
              disabled={status === "submitting"}
            />
            <p id={hintId} className="mt-1.5 text-[0.6875rem] leading-relaxed text-text-completed">
              Your User ID is shown in the app under Profile → Help &amp; Account Settings.
            </p>
          </div>

          <div>
            <label htmlFor={noteFieldId} className="type-label text-text-dark">
              Anything else we should know? <span className="font-normal text-text-completed">(optional)</span>
            </label>
            <textarea
              id={noteFieldId}
              name="note"
              rows={3}
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="For example: the Google account I signed in with, or that I used a guest account."
              className="mt-1.5 w-full rounded-tile border border-card-border bg-white px-3.5 py-3 text-[0.875rem] text-text-dark placeholder:text-text-completed/80 focus-visible:border-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/30"
              disabled={status === "submitting"}
            />
          </div>

          <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
            <label htmlFor={`${baseId}-company`}>Company</label>
            <input
              id={`${baseId}-company`}
              name="company"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
            />
          </div>

          <label className="flex cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(event) => setConfirmed(event.target.checked)}
              disabled={status === "submitting"}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#1b4e36]"
            />
            <span className="text-[0.8125rem] leading-relaxed text-text-muted">
              I confirm that I own this account or am authorised to request its deletion.
            </span>
          </label>

          {error ? (
            <p role="alert" className="text-[0.75rem] leading-relaxed text-destructive-text">
              {error}
            </p>
          ) : null}

          <PillButton
            type="submit"
            disabled={status === "submitting"}
            className="w-full"
            icon={
              status === "submitting" ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : isFirebaseConfigured ? (
                <Send className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Mail className="h-4 w-4" aria-hidden="true" />
              )
            }
          >
            {status === "submitting"
              ? "Submitting request…"
              : isFirebaseConfigured
                ? "Submit deletion request"
                : "Compose deletion email"}
          </PillButton>

          {!isFirebaseConfigured ? (
            <p className="text-[0.6875rem] leading-relaxed text-text-completed">
              Online requests are not configured on this deployment, so the button opens a
              pre-filled email to {siteConfig.supportEmail}.
            </p>
          ) : null}
        </form>
      )}

      {status === "drafted" && mailto ? (
        <div className="mt-4 rounded-tile border border-info-border bg-info-bg px-4 py-3" role="status">
          <p className="text-[0.8125rem] font-semibold text-info-text">
            Your email app should now be open
          </p>
          <p className="mt-1 text-[0.75rem] leading-relaxed text-text-muted">
            Nothing has been sent yet — press send in your email app. If it did not open, use the
            link below.
          </p>
          <a
            href={mailto}
            className="mt-2 inline-flex items-center gap-1.5 text-[0.75rem] font-semibold text-forest underline underline-offset-2"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            Open the pre-filled email
          </a>
        </div>
      ) : null}
    </div>
  );
}
