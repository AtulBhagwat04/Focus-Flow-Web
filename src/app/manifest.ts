import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FocusFlow — Stay in flow. Leave distraction behind.",
    short_name: "FocusFlow",
    description:
      "A calm Android focus timer, app blocker, Shorts blocker and quiet study rooms with honest privacy.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7FAF8",
    theme_color: "#1B4E36",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
