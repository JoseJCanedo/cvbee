import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/constants";

export const alt = SITE_NAME;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Generated images cannot read CSS variables, so the logo colors are repeated here.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#252122", color: "#ffffff" }}>
        <div style={{ fontSize: 68, fontWeight: 700 }}>{SITE_NAME}</div>
        <div style={{ fontSize: 34, color: "#f3a20b", marginTop: 32 }}>Meetings: second Monday, 6:00 PM · Columbus, Georgia</div>
      </div>
    ),
    size,
  );
}
