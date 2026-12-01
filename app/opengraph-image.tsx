import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = "Remote tech jobs, fellowships and scholarships for Africans";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The picture shown when a page is shared on WhatsApp, Facebook or X. */
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0b1220", color: "white" }}>
        <div style={{ display: "flex", fontSize: 40, color: "#34d399" }}>{SITE.name}</div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 68, lineHeight: 1.15 }}>Remote tech jobs, fellowships and scholarships for Africans</div>
        <div style={{ display: "flex", marginTop: 36, fontSize: 30, color: "#cbd5e1" }}>Sourced. Explained. Updated daily.</div>
      </div>
    ),
    size,
  );
}
