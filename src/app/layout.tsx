import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Lora, Outfit } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/landing/site-header";
import { SiteFooter } from "@/components/landing/site-footer";
import { siteConfig } from "@/config/site";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal"],
  variable: "--font-lora",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "FocusFlow — Stay in flow. Leave distraction behind.",
    template: "%s · FocusFlow",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "focus timer",
    "app blocker",
    "YouTube Study Mode",
    "Shorts blocker",
    "study timer",
    "Android productivity app",
    "digital wellbeing",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "productivity",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "FocusFlow — Stay in flow. Leave distraction behind.",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "FocusFlow — Stay in flow. Leave distraction behind.",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F7FAF8",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${outfit.variable} ${lora.variable} ${jetbrains.variable}`}
    >
      <body>
        <script
          // Runs before the rest of the body paints so reveal animations never
          // flash the finished state. With scripting off the class is absent
          // and all content stays visible.
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
