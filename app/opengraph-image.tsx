import { ImageResponse } from "next/og";

// Route segment config — statically generated at build time.
export const alt =
  "DevSphere Solution — AI-powered software & web development";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Open Graph image — rendered with the same brand gradients as the site
 * (purple → cyan → emerald). Pure JSX + inline styles so it works inside the
 * `next/og` Satori runtime (no Tailwind, no external assets).
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          color: "#ededf5",
          fontFamily: "system-ui, sans-serif",
          background:
            "radial-gradient(ellipse 80% 50% at 30% 0%, rgba(139,92,246,0.35), transparent 60%)," +
            "radial-gradient(ellipse 60% 50% at 90% 100%, rgba(6,182,212,0.30), transparent 60%)," +
            "radial-gradient(ellipse 50% 40% at 10% 100%, rgba(16,185,129,0.25), transparent 60%)," +
            "#05050f",
        }}
      >
        {/* Brand row */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background:
                "linear-gradient(135deg, #8b5cf6 0%, #06b6d4 50%, #10b981 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              fontWeight: 800,
              color: "white",
            }}
          >
            DS
          </div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 600,
              letterSpacing: -0.5,
            }}
          >
            DevSphere Solution
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2,
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            <span>We build&nbsp;</span>
            <span
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #a78bfa 0%, #22d3ee 50%, #34d399 100%)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              AI-powered
            </span>
            <span>&nbsp;digital products.</span>
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#9ca3af",
              maxWidth: 900,
              lineHeight: 1.35,
            }}
          >
            Agentic AI · Intelligent chatbots · Full-stack web applications
          </div>
        </div>

        {/* Footer chip */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 20px",
              borderRadius: 9999,
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(139,92,246,0.3)",
              fontSize: 22,
              color: "#ededf5",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 9999,
                background: "#10b981",
              }}
            />
            Available for new projects — 2026
          </div>
          <div style={{ fontSize: 22, color: "#9ca3af" }}>
            devspheresolution.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
