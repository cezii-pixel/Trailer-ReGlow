import { AbsoluteFill as Abs, interpolate } from "remotion";
import { ReGlowColors } from "../utils/colors";

export const ReGlowLogo = ({
  durationInFrames = 90,
  scale = 1,
}: {
  durationInFrames?: number;
  scale?: number;
}) => {
  // Simple linear fade-in using frame interpolation (no spring dep in remotion v4)
  const markOpacity = interpolate(0, [0, durationInFrames], [0, 1]);
  const glowOpacity = interpolate(0, [0, durationInFrames], [0, 0.6]);

  return (
    <Abs style={{ top: 0, left: 0, right: 0, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          position: "absolute",
          width: 220 * scale,
          height: 220 * scale,
          background: ReGlowColors.Accent,
          filter: "blur(40px)",
          opacity: glowOpacity,
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      <div style={{ opacity: markOpacity }}>
        <svg
          width={128 * scale}
          height={128 * scale}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="2"
            y="2"
            width="20"
            height="20"
            rx="6"
            stroke={ReGlowColors.White}
            strokeWidth="1.6"
            fill="none"
          />
          <path
            d="M7 7h4v4H7zM13 13h-4v-4h4z"
            stroke={ReGlowColors.Accent}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="17" cy="7" r="1.4" fill={ReGlowColors.Accent} />
        </svg>
      </div>
    </Abs>
  );
};

export const ReGlowWordmark = ({
  durationInFrames = 90,
}: {
  durationInFrames?: number;
}) => {
  const opacity = interpolate(0, [0, durationInFrames], [0, 1]);

  return (
    <Abs
      style={{
        top: "auto",
        bottom: 120,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ opacity }}>
        <span
          style={{
            fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            fontSize: 40,
            fontWeight: 800,
            letterSpacing: -1,
            color: ReGlowColors.TextPrimary,
            background: ReGlowColors.BgDark,
            padding: "12px 28px",
            borderRadius: 14,
            boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
          }}
        >
          ReGlow
        </span>
      </div>
    </Abs>
  );
};
