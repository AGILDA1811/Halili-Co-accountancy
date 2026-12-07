import { ImageResponse } from "next/og";

export const alt = "Halili & Co Accountancy — accountants in Bedford";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#F5F3EF",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          color: "#2E2D2B",
        }}
      >
        <div style={{ fontSize: 24, letterSpacing: 6, color: "#8E5B48" }}>
          ACCOUNTANTS IN BEDFORD
        </div>
        <div style={{ fontSize: 84, marginTop: 24, lineHeight: 1 }}>Clear numbers.</div>
        <div style={{ fontSize: 84, lineHeight: 1.05, color: "#A8705C" }}>Calm deadlines.</div>
        <div style={{ fontSize: 28, marginTop: 36 }}>Halili & Co. Accountancy</div>
      </div>
    ),
    size,
  );
}
