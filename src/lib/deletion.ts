import { httpsCallable } from "firebase/functions";
import { ensureAppCheck, functionsInstance } from "@/lib/firebase/client";

export class PortalError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PortalError";
  }
}

function errorCode(error: unknown): string {
  if (typeof error === "object" && error !== null && "code" in error) {
    const code = (error as { code?: unknown }).code;
    if (typeof code === "string") return code;
  }
  return "";
}

function friendlyDeletionError(error: unknown): string {
  switch (errorCode(error)) {
    case "functions/unauthenticated":
      return "Your sign-in session expired. Please sign in again, then retry the deletion.";
    case "functions/permission-denied":
      return "The server refused the request. Sign in again, or use the email request form.";
    case "functions/unavailable":
    case "functions/deadline-exceeded":
      return "The deletion service could not be reached. Check your connection and try again.";
    case "functions/resource-exhausted":
      return "Too many requests in a short time. Wait a few minutes and try again.";
    case "functions/internal":
      return "The deletion service hit an unexpected error. Nothing was deleted — please retry or email support.";
    default:
      return "We could not complete the deletion. Nothing was deleted. Please retry, or use the email request form.";
  }
}

function friendlyRequestError(error: unknown): string {
  switch (errorCode(error)) {
    case "functions/resource-exhausted":
      return "Too many requests. Please wait a few minutes and try again.";
    case "functions/invalid-argument":
      return "Check the email address or User ID and try again.";
    case "functions/unavailable":
      return "The request service could not be reached. Check your connection, or email support directly.";
    case "functions/failed-precondition":
      return "This deployment has not completed its security setup yet. Please email support directly.";
    default:
      return "We could not submit the request. Please email support directly so nothing is lost.";
  }
}

export async function deleteMyAccount(): Promise<void> {
  const functions = functionsInstance();
  if (!functions) {
    throw new PortalError("Online deletion is not configured on this deployment.");
  }
  await ensureAppCheck();
  const callable = httpsCallable<{ confirm: boolean }, { deleted: boolean }>(
    functions,
    "deleteAccountData",
  );
  try {
    await callable({ confirm: true });
  } catch (error) {
    throw new PortalError(friendlyDeletionError(error));
  }
}

export async function requestManualDeletion(input: {
  emailOrUid: string;
  note?: string;
}): Promise<{ requestId: string }> {
  const functions = functionsInstance();
  if (!functions) {
    throw new PortalError("Online requests are not configured on this deployment.");
  }
  await ensureAppCheck();
  const callable = httpsCallable<
    { emailOrUid: string; note?: string },
    { requestId: string }
  >(functions, "submitDeletionRequest");
  try {
    const result = await callable({
      emailOrUid: input.emailOrUid.trim(),
      note: input.note?.trim() || undefined,
    });
    return result.data;
  } catch (error) {
    throw new PortalError(friendlyRequestError(error));
  }
}
