import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #070B16 0%, #0D1426 48%, #1E3A8A 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "58px",
              height: "58px",
              borderRadius: "16px",
              background: "rgba(255,255,255,0.12)",
              border: "2px solid rgba(255,255,255,0.22)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "26px",
              fontWeight: 800,
              color: "#F97316",
            }}
          >
            &lt;/&gt;
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "34px",
              fontWeight: 800,
              letterSpacing: "-0.02em",
            }}
          >
            CodeNest<span style={{ color: "#F97316" }}>Tech</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Where ideas grow into software.
          </div>
          <div style={{ fontSize: "26px", color: "#dbeafe", lineHeight: 1.4 }}>
            Custom Software · SaaS · Web &amp; Mobile Apps · AI Automation · Dedicated Developers
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#bfdbfe",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: "24px",
          }}
        >
          <span>India · UK · USA · UAE</span>
          <span style={{ color: "#FDBA74", fontWeight: 600 }}>codenesttech.in</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
