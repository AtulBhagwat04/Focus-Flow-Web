import { initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getDatabase } from "firebase-admin/database";
import { getFirestore, FieldValue } from "firebase-admin/firestore";
import { logger } from "firebase-functions";
import { HttpsError, onCall } from "firebase-functions/v2/https";
import { setGlobalOptions } from "firebase-functions/v2";

initializeApp();

const REGION = process.env.FUNCTIONS_REGION || "asia-south1";
// App Check is on by default. Set ENFORCE_APP_CHECK=false only for local
// emulator testing; leaving it off in production allows unauthenticated spam
// against the manual deletion endpoint.
const ENFORCE_APP_CHECK = process.env.ENFORCE_APP_CHECK !== "false";

setGlobalOptions({ region: REGION, maxInstances: 10 });

/**
 * Top-level collections keyed by the user's UID. Extend this list when new
 * public, uid-keyed collections are added (for example weekly leaderboards).
 * Any collection that stores the uid under a field instead needs its own query
 * based cleanup here.
 */
const UID_KEYED_COLLECTIONS = ["leaderboard", "publicProfiles", "buddyInvites"];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function requireUid(auth: { uid?: string } | undefined): string {
  if (!auth?.uid) {
    throw new HttpsError(
      "unauthenticated",
      "Sign in with the Google account you used in FocusFlow before deleting.",
    );
  }
  return auth.uid;
}

/**
 * Permanently deletes the caller's account: Firestore documents including all
 * subcollections, uid-keyed public records, Realtime Database presence, and
 * finally the Firebase Authentication user. Idempotent: retrying after a
 * partial failure is safe.
 */
export const deleteAccountData = onCall(
  { enforceAppCheck: ENFORCE_APP_CHECK, timeoutSeconds: 300 },
  async (request) => {
    const uid = requireUid(request.auth);

    if (request.data?.confirm !== true) {
      throw new HttpsError(
        "invalid-argument",
        "Explicit confirmation is required before deleting an account.",
      );
    }

    const db = getFirestore();
    const userRef = db.collection("users").doc(uid);

    // Delete the profile document and every subcollection below it
    // (sessions, tasks, settings, buddies, rooms membership, ...).
    try {
      await db.recursiveDelete(userRef);
    } catch (error) {
      logger.error("recursiveDelete failed", { uid, error: String(error) });
      throw new HttpsError("internal", "Could not delete the account records. Please retry.");
    }

    const secondary = await Promise.allSettled(
      UID_KEYED_COLLECTIONS.map((path) => db.collection(path).doc(uid).delete()),
    );
    secondary.forEach((result, index) => {
      if (result.status === "rejected") {
        logger.warn("Secondary cleanup failed", {
          uid,
          collection: UID_KEYED_COLLECTIONS[index],
          error: String(result.reason),
        });
      }
    });

    // Live presence lives in Realtime Database. Missing nodes are fine.
    try {
      await getDatabase().ref(`presence/${uid}`).remove();
    } catch (error) {
      logger.warn("Realtime Database presence cleanup skipped", { uid, error: String(error) });
    }

    // Auth deletion goes last: if earlier steps fail, the caller can retry
    // while still being authenticated.
    try {
      await getAuth().deleteUser(uid);
    } catch (error) {
      const code = (error as { code?: string }).code ?? "";
      if (code !== "auth/user-not-found") {
        logger.error("Auth deletion failed", { uid, error: String(error) });
        throw new HttpsError("internal", "Records were removed but the sign-in could not be. Contact support.");
      }
    }

    logger.info("Account deleted", { uid });
    return { deleted: true };
  },
);

/**
 * Fallback route for guest accounts and people who cannot sign in. Requests are
 * queued in Firestore for manual verification and are never actioned
 * automatically, because ownership has not been proven.
 */
export const submitDeletionRequest = onCall(
  { enforceAppCheck: ENFORCE_APP_CHECK, timeoutSeconds: 30 },
  async (request) => {
    // Honeypot field: silently accept, never write, so bots think they succeeded.
    if (typeof request.data?.company === "string" && request.data.company.trim().length > 0) {
      return { requestId: "received" };
    }

    const emailOrUid =
      typeof request.data?.emailOrUid === "string" ? request.data.emailOrUid.trim() : "";
    const note = typeof request.data?.note === "string" ? request.data.note.trim().slice(0, 2000) : "";

    if (emailOrUid.length < 3 || emailOrUid.length > 320) {
      throw new HttpsError("invalid-argument", "Provide the account email address or User ID.");
    }
    if (emailOrUid.includes("@") && !EMAIL_PATTERN.test(emailOrUid)) {
      throw new HttpsError("invalid-argument", "That email address does not look valid.");
    }

    const db = getFirestore();
    const reference = db.collection("deletionRequests").doc();
    await reference.set({
      emailOrUid,
      note,
      status: "pending",
      source: "web",
      authUid: request.auth?.uid ?? null,
      createdAt: FieldValue.serverTimestamp(),
    });

    logger.info("Deletion request queued", { requestId: reference.id });
    return { requestId: reference.id };
  },
);
