import { ImageResponse } from "next/og";

export const alt =
  "Could you accept my PR? Explore GitHub pull request activity.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          padding: 88,
          background: "#10192b",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <svg
            width="60"
            height="60"
            viewBox="0 0 60 60"
            stroke="#67e8bb"
            strokeWidth="5"
            fill="none"
          >
            <path d="M14 16V44M46 16Q46 31 31 31H14" />
            <circle cx="14" cy="10" r="6" />
            <circle cx="46" cy="10" r="6" />
            <circle cx="14" cy="50" r="6" />
          </svg>
          <span style={{ color: "#67e8bb", fontSize: 32 }}>
            GitHub pull request activity
          </span>
        </div>
        <div
          style={{
            fontSize: 86,
            fontWeight: 700,
            letterSpacing: -4,
            marginTop: 36,
          }}
        >
          Could you accept my PR?
        </div>
        <div style={{ fontSize: 36, color: "#c7d6ef", marginTop: 36 }}>
          Merge times · Active maintainers · Review patterns
        </div>
      </div>
    ),
    size,
  );
}
