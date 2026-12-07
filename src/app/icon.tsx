import { ImageResponse } from "next/og";

// Browser tab icon: a blue square on the dark header colour, made at build time.
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1f2937",
          borderRadius: 6,
        }}
      >
        <div style={{ width: 14, height: 14, background: "#1a5fb4", border: "2px solid #ffffff" }} />
      </div>
    ),
    size,
  );
}
