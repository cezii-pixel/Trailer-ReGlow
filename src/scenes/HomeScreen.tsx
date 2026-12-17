import { AbsoluteFill as Abs, interpolate, useCurrentFrame } from "remotion";
import { ReGlowColors } from "../utils/colors";

export const HomeScreen = () => {
  const frame = useCurrentFrame();
  // 5–14s (frame 150–420): cards fade in 150–240f, FAB 195–255f
  const cardOpacity = interpolate(frame, [150, 240], [0, 1]);
  const fabOpacity = interpolate(frame, [195, 255], [0, 1]);

  return (
    <Abs style={{ top: 0, left: 0, right: 0, bottom: 0, background: ReGlowColors.HomeBg }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 60,
          background: ReGlowColors.HomeBg,
          borderBottom: `1px solid ${ReGlowColors.HomeLine}`,
          display: "flex",
          alignItems: "center",
          padding: "0 24px",
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 800, color: ReGlowColors.HomeInk, letterSpacing: -0.5 }}>
          ReGlow
        </div>
        <div style={{ marginLeft: "auto", fontSize: 14, color: ReGlowColors.HomeMid }}>
          Projects · Library · Community
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 100,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          opacity: cardOpacity,
        }}
      >
        <div style={{ fontSize: 26, fontWeight: 800, color: ReGlowColors.HomeInk }}>
          No projects yet
        </div>
        <div style={{ fontSize: 16, color: ReGlowColors.HomeMid, textAlign: "center", maxWidth: 300 }}>
          Start a motion graphics project — shapes, text, video, audio, keyframes, effects. <br />
          Everything runs on-device, no watermark, no subscription.
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 280,
          left: 40,
          right: 40,
          height: 140,
          background: ReGlowColors.Card,
          borderRadius: 20,
          border: `1px solid ${ReGlowColors.HomeLine}`,
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          gap: 16,
          boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
          opacity: cardOpacity,
        }}
      >
        <div
          style={{
            width: 60,
            height: 60,
            background: ReGlowColors.HomeAccent,
            borderRadius: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span style={{ color: "#fff", fontWeight: 800, fontSize: 22 }}>M</span>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: ReGlowColors.HomeInk }}>Travel montage</div>
          <div style={{ fontSize: 13, color: ReGlowColors.HomeMid }}>12 clips · 2 tracks · 0:58</div>
        </div>
        <div style={{ fontSize: 13, fontWeight: 700, color: ReGlowColors.HomeAccent }}>
          Open
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 460,
          left: 40,
          right: 40,
          height: 56,
          background: `rgba(124, 58, 237, 0.08)`,
          border: `1px dashed ${ReGlowColors.HomeAccent}`,
          borderRadius: 12,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          opacity: cardOpacity,
        }}
      >
        <span style={{ fontSize: 13, fontWeight: 700, color: ReGlowColors.HomeAccent }}>
          Import .prt · .xml · .fla (Alight Motion)
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 32,
          right: 32,
          width: 56,
          height: 56,
          background: ReGlowColors.HomeAccent,
          borderRadius: 28,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 10px 24px rgba(124,58,237,0.35)",
          opacity: fabOpacity,
        }}
      >
        <span style={{ color: "#fff", fontWeight: 900, fontSize: 26, lineHeight: 1 }}>+</span>
      </div>
    </Abs>
  );
};
