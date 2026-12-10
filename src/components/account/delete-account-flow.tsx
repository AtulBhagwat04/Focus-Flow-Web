"use client";

import { useEffect, useRef, useState } from "react";
import {
  GoogleAuthProvider,
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from "firebase/auth";
import {
  AlertTriangle,
  Check,
  Loader2,
  LogOut,
  ShieldAlert,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PillButton, PillLink } from "@/components/ui/pill-button";
import { authInstance, ensureAppCheck, isFirebaseConfigured } from "@/lib/firebase/client";
import { deleteMyAccount, PortalError } from "@/lib/deletion";
import { siteConfig } from "@/config/site";

type Stage = "loading" | "unavailable" | "signed-out" | "signed-in" | "deleting" | "deleted";

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
      <path
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.57 5.57 0 0 1-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
        fill="#4285F4"
      />
      <path
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24Z"
        fill="#34A853"
      />
      <path
        d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.29a12 12 0 0 0 0 10.76l3.98-3.09Z"
        fill="#FBBC05"
      />
      <path
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42A11.6 11.6 0 0 0 12 0 11.99 11.99 0 0 0 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
        fill="#EA4335"
      />
    </svg>
  );
}

function authErrorMessage(error: unknown): string {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code?: unknown }).code ?? "")
      : "";
  switch (code) {
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return "Sign-in was cancelled. Nothing was deleted.";
    case "auth/unauthorized-domain":
      return "This domain is not authorised for Google Sign-In yet. Add it under Firebase Authentication → Settings → Authorized domains.";
    case "auth/operation-not-allowed":
      return "Google Sign-In is not enabled for this Firebase project yet.";
    case "auth/network-request-failed":
      return "Network error. Check your connection and try again.";
    case "auth/too-many-requests":
      return "Too many sign-in attempts. Wait a few minutes and try again.";
    default:
      return "Sign-in did not complete. Try again, or use the email request form below.";
  }
}

function initialsFor(email?: string | null): string {
  if (!email) return "FF";
  const local = email.split("@")[0] ?? "FF";
  return local.slice(0, 2).toUpperCase();
}

export function DeleteAccountFlow() {
  const [stage, setStage] = useState<Stage>(isFirebaseConfigured ? "loading" : "unavailable");
  const [user, setUser] = useState<User | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const completed = useRef(false);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    const auth = authInstance();
    if (!auth) {
      queueMicrotask(() => setStage("unavailable"));
      return;
    }

    void ensureAppCheck();
    void getRedirectResult(auth).catch((error) => {
      if (!completed.current) setMessage(authErrorMessage(error));
    });

    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      if (completed.current) return;
      setUser(nextUser);
      setStage((current) => {
        if (current === "deleting") return current;
        return nextUser ? "signed-in" : "signed-out";
      });
    });

    return unsubscribe;
  }, []);

  const handleSignIn = async () => {
    const auth = authInstance();
    if (!auth) {
      setStage("unavailable");
      return;
    }
    setMessage(null);
    setBusy(true);
    try {
      await ensureAppCheck();
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      try {
        await signInWithPopup(auth, provider);
      } catch (error) {
        const code =
          typeof error === "object" && error !== null && "code" in error
            ? String((error as { code?: unknown }).code ?? "")
            : "";
        if (code === "auth/popup-blocked" || code === "auth/operation-not-supported-in-this-environment") {
          await signInWithRedirect(auth, provider);
          return;
        }
        throw error;
      }
    } catch (error) {
      setMessage(authErrorMessage(error));
    } finally {
      setBusy(false);
    }
  };

  const handleCancel = async () => {
    const auth = authInstance();
    if (auth) await signOut(auth).catch(() => undefined);
    setConfirmed(false);
    setMessage(null);
    setStage("signed-out");
  };

  const handleDelete = async () => {
    if (!user || !confirmed || busy) return;
    setMessage(null);
    setBusy(true);
    setStage("deleting");
    try {
      await deleteMyAccount();
      completed.current = true;
      const auth = authInstance();
      if (auth) await signOut(auth).catch(() => undefined);
      setStage("deleted");
    } catch (error) {
      setMessage(
        error instanceof PortalError
          ? error.message
          : "We could not complete the deletion. Nothing was deleted — please retry or email support.",
      );
      setStage("signed-in");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="surface-card flex flex-col p-6 sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <Badge tone="success">Option 1 · Instant</Badge>
        <span className="text-[0.6875rem] font-medium text-text-completed">Recommended</span>
      </div>

      <h2 className="mt-4 font-serif text-[1.4rem] font-bold tracking-[-0.01em] text-text-dark">
        Sign in and delete now
      </h2>
      <p className="mt-2 text-[0.875rem] leading-relaxed text-text-muted">
        Verify your identity with the Google account you used in FocusFlow. Once confirmed, your
        account, synced records and sign-in credential are deleted together.
      </p>

      {stage === "unavailable" ? (
        <div className="mt-5 rounded-tile border border-warning-border bg-warning-bg px-4 py-3.5">
          <p className="flex items-center gap-2 text-[0.8125rem] font-semibold text-warning-text">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            Self-service deletion is not connected yet
          </p>
          <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-text-muted">
            This deployment is missing its Firebase configuration. Add the{" "}
            <code className="rounded bg-white/70 px-1 py-0.5 text-[0.75rem]">NEXT_PUBLIC_FIREBASE_*</code>{" "}
            variables and redeploy to activate instant deletion. In the meantime, use the email
            request form — requests are still honoured within 30 days.
          </p>
        </div>
      ) : null}

      {stage === "loading" ? (
        <p className="mt-6 flex items-center gap-2 text-[0.8125rem] text-text-muted" aria-live="polite">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          Checking your sign-in state…
        </p>
      ) : null}

      {stage === "signed-out" ? (
        <>
          <div className="mt-5 grid gap-2.5 rounded-tile bg-tile px-4 py-3.5">
            <p className="text-[0.625rem] font-bold uppercase tracking-[0.12em] text-text-completed">
              This will permanently delete
            </p>
            <ul className="grid gap-1.5 text-[0.8125rem] text-text-muted">
              {[
                "Your profile and leaderboard entry",
                "Synced sessions, tasks, settings and buddy links",
                "Focus Room membership and live presence",
                "Your Firebase Authentication credential",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-forest-emerald" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5">
            <PillButton
              onClick={handleSignIn}
              disabled={busy}
              size="md"
              className="w-full border border-card-border bg-white text-text-dark hover:bg-mint"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <GoogleMark />
              )}
              {busy ? "Opening Google…" : "Sign in with Google to delete"}
            </PillButton>
            <p className="mt-2.5 text-center text-[0.6875rem] leading-relaxed text-text-completed">
              Use the same Google account you used in the app. Sign-in happens on Google&apos;s
              domain; FocusFlow never sees your password.
            </p>
          </div>
        </>
      ) : null}

      {stage === "signed-in" || stage === "deleting" ? (
        <>
          <div className="mt-5 flex items-center gap-3 rounded-tile border border-card-border bg-tile px-4 py-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-mint text-[0.75rem] font-bold text-forest-deep">
              {initialsFor(user?.email)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[0.8125rem] font-semibold text-text-dark">
                {user?.displayName || user?.email || "Signed-in account"}
              </p>
              <p className="truncate text-[0.6875rem] text-text-completed">
                {user?.email || "No email on this account"}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCancel}
              disabled={stage === "deleting"}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[0.6875rem] font-medium text-text-muted transition-colors hover:bg-white disabled:opacity-50"
            >
              <LogOut className="h-3 w-3" aria-hidden="true" />
              Switch
            </button>
          </div>

          <p className="mt-3 break-all rounded-tile bg-tile px-3 py-2 text-[0.625rem] text-text-completed">
            <span className="font-semibold text-text-muted">User ID:</span>{" "}
            <span className="numeric">{user?.uid ?? "—"}</span>
          </p>

          <div className="mt-4 flex items-start gap-2 rounded-tile border border-destructive-border bg-destructive-bg px-3.5 py-3">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden="true" />
            <p className="text-[0.75rem] leading-relaxed text-destructive-text">
              This cannot be undone. Your cloud data is removed immediately. Data stored only on your
              phone is separate — uninstall FocusFlow or clear its storage to remove that too.
            </p>
          </div>

          <label className="mt-4 flex cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(event) => setConfirmed(event.target.checked)}
              disabled={stage === "deleting"}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#dc2626]"
            />
            <span className="text-[0.8125rem] leading-relaxed text-text-muted">
              I understand that this permanently deletes my FocusFlow account, synced data and
              sign-in credential.
            </span>
          </label>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <PillButton
              variant="destructive"
              onClick={handleDelete}
              disabled={!confirmed || stage === "deleting"}
              className="flex-1"
              icon={
                stage === "deleting" ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                )
              }
            >
              {stage === "deleting" ? "Deleting account…" : "Delete my account and data"}
            </PillButton>
          </div>
          <p className="mt-2 text-center text-[0.6875rem] text-text-completed" aria-live="polite">
            {stage === "deleting"
              ? "Working through your records. Keep this tab open."
              : "The delete button activates after you tick the box."}
          </p>
        </>
      ) : null}

      {stage === "deleted" ? (
        <div className="mt-5 rounded-tile border border-success-border bg-success-bg px-4 py-4" role="status">
          <p className="flex items-center gap-2 text-[0.875rem] font-semibold text-success-text">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-success">
              <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
            </span>
            Your account has been deleted
          </p>
          <p className="mt-2 text-[0.8125rem] leading-relaxed text-text-muted">
            Your FocusFlow profile, synced records, leaderboard entries, room presence and
            authentication credential have been removed.
          </p>
          <p className="mt-2 text-[0.75rem] leading-relaxed text-text-completed">
            On your phone, open Android Settings → Apps → FocusFlow → Storage → Clear storage, or
            uninstall the app, to remove local-only data as well.
          </p>
          <div className="mt-3">
            <PillLink href="/" variant="outline" size="sm">
              Back to the home page
            </PillLink>
          </div>
        </div>
      ) : null}

      {message ? (
        <p
          role="alert"
          className="mt-4 rounded-tile border border-destructive-border bg-destructive-bg px-3.5 py-2.5 text-[0.75rem] leading-relaxed text-destructive-text"
        >
          {message}
        </p>
      ) : null}

      <p className="mt-5 border-t border-divider pt-3 text-[0.6875rem] leading-relaxed text-text-completed">
        Need help instead? Email{" "}
        <a href={`mailto:${siteConfig.supportEmail}`} className="font-medium text-forest underline underline-offset-2">
          {siteConfig.supportEmail}
        </a>
        . Deleting cloud data does not affect data stored only on your device.
      </p>
    </div>
  );
}
