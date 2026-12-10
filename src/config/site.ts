const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://focusflow-app.web.app").replace(/\/$/, "");
const playStoreUrl = (process.env.NEXT_PUBLIC_PLAY_STORE_URL || "").trim();
const supportEmail = (process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@focusflow.app").trim();

export const siteConfig = {
  name: "FocusFlow",
  tagline: "Calm focus, honest privacy — built for Android.",
  description:
    "FocusFlow combines a tactile focus timer, a reliable app and Shorts blocker, YouTube Study Mode, and quiet study rooms — so your phone stops pulling you away when it matters most.",
  url: siteUrl,
  playStoreUrl,
  supportEmail,
  androidPackage: (process.env.NEXT_PUBLIC_ANDROID_PACKAGE || "").trim(),
  legalEntity: (process.env.NEXT_PUBLIC_LEGAL_ENTITY || "").trim(),
  legalAddress: (process.env.NEXT_PUBLIC_LEGAL_ADDRESS || "").trim(),
  jurisdiction: (process.env.NEXT_PUBLIC_JURISDICTION || "").trim(),
  locale: "en-IN",
} as const;

export const isPlayStoreReady = siteConfig.playStoreUrl.length > 0;

export const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "Study Mode", href: "/#study-mode" },
  { label: "Privacy", href: "/#permissions" },
  { label: "FAQ", href: "/#faq" },
] as const;

export const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Study Mode", href: "/#study-mode" },
      { label: "Focus Rooms", href: "/#rooms" },
      { label: "Permission Guide", href: "/#permissions" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Compliance & legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Accessibility Disclosure", href: "/accessibility" },
      { label: "Delete Account", href: "/delete-account" },
    ],
  },
] as const;

export const legalEntityLabel = siteConfig.legalEntity || "[Legal entity name]";
export const legalAddressLabel = siteConfig.legalAddress || "[Registered address]";
export const jurisdictionLabel = siteConfig.jurisdiction || "[Jurisdiction]";
export const supportEmailLabel = siteConfig.supportEmail;
