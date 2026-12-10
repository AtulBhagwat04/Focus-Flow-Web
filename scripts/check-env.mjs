#!/usr/bin/env node
import { LAUNCH_CRITICAL, loadEnv } from "./env.mjs";
import { existsSync, readFileSync } from "node:fs";

loadEnv();

const launch = process.argv.includes("--launch");
const keys = LAUNCH_CRITICAL;
const optional = [
  "NEXT_PUBLIC_ANDROID_PACKAGE",
  "NEXT_PUBLIC_ANDROID_CERT_SHA256",
  "NEXT_PUBLIC_FIREBASE_API_KEY",
  "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
  "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
  "NEXT_PUBLIC_FIREBASE_APP_ID",
];

const missing = keys.filter((key) => !process.env[key]);
const missingOptional = optional.filter((key) => !process.env[key]);

const hasExample = existsSync(".env.example");
if (!existsSync(".env.local") && !existsSync(".env")) {
  console.log(
    "\n  FocusFlow: no .env.local found. Copy .env.example to .env.local to configure the site.",
  );
  if (hasExample) {
    const example = readFileSync(".env.example", "utf8");
    const configured = example
      .split(/\r?\n/)
      .filter((line) => /^[A-Z0-9_]+=./.test(line));
    if (configured.length > 0) {
      console.log(`  .env.example currently defines ${configured.length} configured value(s).`);
    }
  }
}

if (missingOptional.length > 0) {
  console.log(
    `\n  Optional values not set: ${missingOptional.join(", ")}.` +
      "\n  The affected features degrade gracefully (disabled store buttons, no asset links, manual deletion requests).",
  );
}

if (missing.length > 0) {
  const label = launch ? "Launch-blocking" : "Warning";
  console.log(`\n  ${label}: missing ${missing.join(", ")}.`);
  console.log("  Set these in .env.local (or your hosting build environment) before publishing.\n");
  if (launch) process.exit(1);
} else {
  console.log("\n  FocusFlow configuration looks complete.\n");
}
