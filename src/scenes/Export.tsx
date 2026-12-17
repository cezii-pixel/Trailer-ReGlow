import { interpolate, AbsoluteFill as Abs } from "remotion";
import { ReGlowColors } from "../utils/colors";

// 50-59s — ReGlow export: formats, progress bar, no watermark
export const Export = ({ frame }: { frame: number }) => {
  const cardOpacity = interpolate(frame, [1500, 1590], [0, 1]);
  const progress = interpolate(frame, [1530, 1620], [0, 1]);

  return (
    <Abs style={{ top: 0, left: 0, right: 0, bottom: 0, background: ReGlowColors.BgDark }}>
      {/* Top bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 56,
          background: ReGlowColors.BgDark,
          borderBottom: `1px solid ${ReGlowColors.Border}`,
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: ReGlowColors.TextPrimary,
            fontSize: 24,
          }}
        >
          ←
        </div>
        <div style={{ fontSize: 20, fontWeight: 800, color: ReGlowColors.TextPrimary }}>
          Ekspor
        </div>
        <div
          style={{
            width: 32,
            height: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: ReGlowColors.TextSecondary,
            fontSize: 24,
          }}
        >
          🔍
        </div>
      </div>

      {/* Export info */}
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          opacity: cardOpacity,
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 800, color: ReGlowColors.TextPrimary }}>
          Ekspor tanpa tanda air
        </div>
        <div style={{ fontSize: 13, color: ReGlowColors.TextSecondary, textAlign: "center", maxWidth: 500 }}>
          MP4 · MOV · WebM · GIF · PNG sequence · project bundles. <br />
          Tersimpan di DCIM/ReGlow & Documents/ReGlow — tanpa tanda air, tanpa langganan.
        </div>

        {/* Format chips */}
        <div
          style={{
            display: "flex",
            gap: 10,
            flexWrap: "wrap",
            justifyContent: "center",
            marginTop: 20,
            opacity: cardOpacity,
          }}
        >
          {["MP4", "MOV", "WebM", "GIF", "PNG sequence", "Project bundle"].map((fmt) => (
            <div
              key={fmt}
              style={{
                padding: "8px 16px",
                background: ReGlowColors.BgPanel,
                border: `1px solid ${ReGlowColors.Border}`,
                borderRadius: 20,
                fontSize: 12,
                fontWeight: 700,
                color: ReGlowColors.TextPrimary,
              }}
            >
              {fmt}
            </div>
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          left: 40,
          right: 40,
          opacity: cardOpacity,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 12, fontWeight: 700, color: ReGlowColors.TextSecondary }}>
          <span>Merender</span>
          <span>{Math.round(progress * 100)}%</span>
        </div>
        <div style={{ height: 8, background: ReGlowColors.BgInput, borderRadius: 4, overflow: "hidden" }}>
          <div
            style={{
              height: "100%",
              width: `${progress * 100}%`,
              background: ReGlowColors.ButtonPrimary,
              borderRadius: 4,
            }}
          />
        </div>
        <div style={{ marginTop: 8, fontSize: 12, color: ReGlowColors.TextMuted }}>
          Tersimpan di DCIM/ReGlow · tanpa tanda air
        </div>
      </div>
    </Abs>
  );
};
