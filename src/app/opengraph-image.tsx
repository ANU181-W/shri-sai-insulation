import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}, Kolhapur: industrial hot and cold insulation contractor`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share image used when the site is posted on WhatsApp, LinkedIn, etc. */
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
          padding: 72,
          background: "linear-gradient(135deg, #0b1a33 0%, #1b3358 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ width: 88, height: 88, borderRadius: 999, border: "20px solid #f2a83a", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 30, height: 30, borderRadius: 999, background: "#1f5fd6" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 48, fontWeight: 700 }}>{site.name}</div>
            <div style={{ fontSize: 22, letterSpacing: 6, color: "#b7c2ce" }}>INDUSTRIAL INSULATION · KOLHAPUR</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            Insulation that&nbsp;<span style={{ color: "#f2a83a" }}>cuts heat loss.</span>
          </div>
          <div style={{ fontSize: 30, color: "#d5dde5" }}>
            Hot &amp; cold insulation · Cladding · Material supply · AMC
          </div>
        </div>
      </div>
    ),
    size,
  );
}
