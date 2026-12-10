import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { connectAuthEmulator, getAuth, type Auth } from "firebase/auth";
import { connectFunctionsEmulator, getFunctions, type Functions } from "firebase/functions";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId && firebaseConfig.appId,
);

let cachedApp: FirebaseApp | null = null;
let appCheckPromise: Promise<void> | null = null;
let authEmulatorConnected = false;
let functionsEmulatorConnected = false;

const useEmulator = process.env.NEXT_PUBLIC_USE_FIREBASE_EMULATOR === "true";

function appInstance(): FirebaseApp | null {
  if (!isFirebaseConfigured) return null;
  if (!cachedApp) {
    cachedApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  }
  return cachedApp;
}

export function authInstance(): Auth | null {
  const app = appInstance();
  if (!app) return null;
  const auth = getAuth(app);
  if (useEmulator && !authEmulatorConnected) {
    connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
    authEmulatorConnected = true;
  }
  return auth;
}

export function functionsInstance(): Functions | null {
  const app = appInstance();
  if (!app) return null;
  const region = process.env.NEXT_PUBLIC_FUNCTIONS_REGION || "asia-south1";
  const functions = getFunctions(app, region);
  if (useEmulator && !functionsEmulatorConnected) {
    connectFunctionsEmulator(functions, "127.0.0.1", 5001);
    functionsEmulatorConnected = true;
  }
  return functions;
}

/**
 * App Check is initialised lazily and only when a site key exists, so local
 * development and preview deployments keep working without it.
 */
export function ensureAppCheck(): Promise<void> {
  const siteKey = process.env.NEXT_PUBLIC_APP_CHECK_KEY || "";
  if (useEmulator) return Promise.resolve();
  if (!appCheckPromise) {
    appCheckPromise = (async () => {
      const app = appInstance();
      if (!app || !siteKey || typeof window === "undefined") return;
      const { initializeAppCheck, ReCaptchaEnterpriseProvider } = await import("firebase/app-check");
      initializeAppCheck(app, {
        provider: new ReCaptchaEnterpriseProvider(siteKey),
        isTokenAutoRefreshEnabled: true,
      });
    })().catch(() => {
      // App Check is defence in depth. A failure here should not block a
      // legitimate deletion request; the Cloud Function still requires auth.
    });
  }
  return appCheckPromise;
}
