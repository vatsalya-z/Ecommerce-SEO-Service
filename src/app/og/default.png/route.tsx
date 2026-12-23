import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/seo/config";

export const dynamic = "force-static";

/** Fallback social card, drawn in code. Pages can override it with `ogImage`. */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "center", padding: 96, background: "#ffffff", color: "#0e1b36",
          borderTop: "24px solid #123c8c",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700 }}>{siteConfig.name}</div>
        <div style={{ fontSize: 34, marginTop: 24, color: "#4b5876" }}>
          Organic growth for online stores
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
