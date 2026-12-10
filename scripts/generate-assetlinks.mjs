#!/usr/bin/env node
import { loadEnv } from "./env.mjs";
import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

loadEnv();

const directory = resolve(process.cwd(), "public/.well-known");
const target = resolve(directory, "assetlinks.json");
const packageName = process.env.NEXT_PUBLIC_ANDROID_PACKAGE;
const fingerprint = process.env.NEXT_PUBLIC_ANDROID_CERT_SHA256;

if (!packageName || !fingerprint) {
  if (existsSync(target)) {
    rmSync(target);
    console.log("  Removed stale public/.well-known/assetlinks.json (missing package or fingerprint).");
  }
  console.log(
    "  assetlinks.json skipped: set NEXT_PUBLIC_ANDROID_PACKAGE and NEXT_PUBLIC_ANDROID_CERT_SHA256 to enable Android App Links.",
  );
  process.exit(0);
}

const [, ...fingerprints] = fingerprint
  .split(/[,\s]+/)
  .map((value) => value.trim())
  .filter(Boolean);

if (fingerprints.length === 0) {
  console.log("  assetlinks.json skipped: fingerprint value is empty.");
  process.exit(0);
}

mkdirSync(directory, { recursive: true });
writeFileSync(
  target,
  JSON.stringify(
    [
      {
        relation: ["delegate_permission/common.handle_all_urls"],
        target: {
          namespace: "android_app",
          package_name: packageName,
          sha256_cert_fingerprints: fingerprints,
        },
      },
    ],
    null,
    2,
  ) + "\n",
);

console.log(`  assetlinks.json written for ${packageName} (${fingerprints.length} fingerprint(s)).`);
