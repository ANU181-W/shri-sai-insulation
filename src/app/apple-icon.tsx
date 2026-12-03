import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0f1f3d" }}>
        <div style={{ width: 118, height: 118, borderRadius: 999, border: "30px solid #f2a83a", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 50, height: 50, borderRadius: 999, background: "#1f5fd6", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 22, height: 22, borderRadius: 999, background: "#0f1f3d" }} />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
