import { ImageResponse } from "next/og";

export const alt = "FocusFlow — Stay in flow. Leave distraction behind.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

const sproutSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 64 64"><rect width="64" height="64" rx="17" fill="#EBF6F0"/><path d="M32 47V27" stroke="#1B4E36" stroke-width="3.2" stroke-linecap="round"/><path d="M31.4 30.5c-7.6 0-12.6-4.6-13.2-11.6 7.8-1.2 13.2 3 13.2 11.6Z" fill="#286D4D"/><path d="M32.6 27.6c0-7.4 4.9-11.8 12.6-12-.4 7.1-5.1 11.4-12.6 12Z" fill="#1B4E36"/><path d="M33 46.5c0-5.8 3.4-9.2 9.4-10" stroke="#52B788" stroke-width="2.2" stroke-linecap="round"/></svg>`;

const sproutSrc = `data:image/svg+xml;base64,${Buffer.from(sproutSvg).toString("base64")}`;

export default async function OpenGraphImage() {
  const mint = "#EBF6F0";
  const forest = "#1B4E36";
  const forestMid = "#286D4D";
  const emerald = "#52B788";
  const dark = "#14221B";
  const muted = "#41564D";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F7FAF8",
          padding: "56px 72px 52px",
          position: "relative",
          overflow: "hidden",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -160,
            top: -160,
            width: 520,
            height: 520,
            borderRadius: 999,
            background: mint,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 90,
            bottom: -230,
            width: 500,
            height: 500,
            borderRadius: 999,
            border: `2px solid ${emerald}`,
            opacity: 0.28,
            display: "flex",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sproutSrc} width={64} height={64} alt="" />
          <div style={{ display: "flex", fontSize: 38, fontWeight: 700, letterSpacing: -1.2 }}>
            <span style={{ color: dark }}>Focus</span>
            <span style={{ color: forestMid }}>Flow</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 980 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: mint,
              color: forest,
              padding: "9px 20px",
              borderRadius: 999,
              fontSize: 19,
              fontWeight: 700,
              letterSpacing: 1,
              width: 330,
            }}
          >
            <div style={{ width: 8, height: 8, borderRadius: 999, background: emerald, display: "flex" }} />
            ANDROID · OFFLINE-FIRST
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 26,
              fontSize: 72,
              fontWeight: 700,
              color: dark,
              lineHeight: 1.1,
              letterSpacing: -2.4,
            }}
          >
            <span>Stay in flow.</span>
            <span>Leave distraction behind.</span>
          </div>

          <div style={{ display: "flex", fontSize: 26, color: muted, marginTop: 22 }}>
            Focus timer · App blocker · Shorts blocker · Study Mode
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 22, color: muted }}>
            Calm focus, honest privacy — built for Android.
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: forest,
              color: "#FFFFFF",
              padding: "13px 26px",
              borderRadius: 999,
              fontSize: 21,
              fontWeight: 600,
            }}
          >
            <div style={{ width: 8, height: 8, borderRadius: 999, background: emerald, display: "flex" }} />
            Free core forever
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
