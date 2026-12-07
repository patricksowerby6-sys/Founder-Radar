import { ImageResponse } from "next/og";
import { getExits } from "@/lib/exits";
import { getRadarFounders } from "@/lib/radar";

// The preview image shown when the link is pasted into email, Slack or a form.
export const alt = "Founder Radar: founders from Australian startup sales, ranked by who to meet first";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const founders = getRadarFounders();
  const top = founders.slice(0, 5);
  const freeNow = founders.filter((f) => f.window.status === "open").length;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#f4f5f7" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            height: 84,
            padding: "0 56px",
            background: "#1f2937",
            color: "#ffffff",
            fontSize: 34,
            fontWeight: 700,
          }}
        >
          <div style={{ width: 22, height: 22, background: "#1a5fb4" }} />
          Founder Radar
        </div>
        <div style={{ display: "flex", flexDirection: "column", padding: "40px 56px", gap: 24 }}>
          <div style={{ fontSize: 34, color: "#1f2328" }}>
            {`${founders.length} founders from ${getExits().length} Australian startup sales, ranked by who to meet first. ${freeNow} likely free now.`}
          </div>
          <div style={{ display: "flex", flexDirection: "column", background: "#ffffff", border: "2px solid #d1d5db" }}>
            {top.map((f, i) => (
              <div
                key={`${f.exit.id}-${f.id}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "12px 20px",
                  fontSize: 26,
                  borderTop: i === 0 ? "none" : "1px solid #e5e7eb",
                }}
              >
                <div style={{ width: 70, color: "#9ca3af" }}>{`${f.tied ? "=" : ""}${f.rank}`}</div>
                <div style={{ width: 380, color: "#1a5fb4", fontWeight: 700 }}>{f.name}</div>
                <div style={{ flex: 1, color: "#4b5563" }}>{`${f.exit.company} → ${f.exit.acquirer}`}</div>
                <div style={{ width: 60, textAlign: "right", fontWeight: 700 }}>{String(f.score)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
