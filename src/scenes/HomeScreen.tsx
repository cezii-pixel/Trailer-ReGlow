import { interpolate, AbsoluteFill as Abs } from "remotion";
import { ReGlowColors } from "../utils/colors";

// 5-14s — ReGlow home screen: header, search, tabs, project cards, bottom nav + green FAB
export const HomeScreen = ({ frame }: { frame: number }) => {
  const cardOpacity = interpolate(frame, [150, 240], [0, 1]);
  const fabOpacity = interpolate(frame, [195, 255], [0, 1]);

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
          ReGlow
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
          ≡
        </div>
      </div>

      {/* Search bar */}
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 16,
          right: 16,
          height: 40,
          background: ReGlowColors.BgInput,
          borderRadius: 8,
          display: "flex",
          alignItems: "center",
          padding: "0 12px",
          opacity: cardOpacity,
        }}
      >
        <div style={{ color: ReGlowColors.TextMuted, fontSize: 14, marginRight: 8 }}>
          🔍
        </div>
        <div
          style={{
            flex: 1,
            color: ReGlowColors.TextSecondary,
            fontSize: 14,
          }}
        >
          Cari di Komunitas
        </div>
      </div>

      {/* Tag button */}
      <div
        style={{
          position: "absolute",
          top: 128,
          left: 16,
          height: 32,
          padding: "0 12px",
          background: ReGlowColors.BgPanel,
          border: `1px solid ${ReGlowColors.Border}`,
          borderRadius: 16,
          display: "flex",
          alignItems: "center",
          gap: 6,
          opacity: cardOpacity,
        }}
      >
        <div style={{ color: ReGlowColors.Accent, fontSize: 14, fontWeight: 700 }}>
          Tag
        </div>
        <div style={{ width: 8, height: 8, background: ReGlowColors.Accent, borderRadius: 4 }} />
      </div>

      {/* Sub-tabs */}
      <div
        style={{
          position: "absolute",
          top: 176,
          left: 0,
          right: 0,
          height: 40,
          display: "flex",
          opacity: cardOpacity,
        }}
      >
        {["Baru", "Proyek", "Preset"].map((tab) => (
          <div
            key={tab}
            style={{
              flex: 1,
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: ReGlowColors.Accent,
              fontSize: 14,
              fontWeight: 700,
              borderBottom: `2px solid ${ReGlowColors.Accent}`,
            }}
          >
            {tab}
          </div>
        ))}
      </div>

      {/* Sub-sub-tabs */}
      <div
        style={{
          position: "absolute",
          top: 224,
          left: 0,
          right: 0,
          height: 36,
          display: "flex",
          opacity: cardOpacity,
        }}
      >
        {["Efek", "Alat", "Tema"].map((tab) => (
          <div
            key={tab}
            style={{
              flex: 1,
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: ReGlowColors.TextMuted,
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            {tab}
          </div>
        ))}
      </div>

      {/* Project card */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 16,
          right: 16,
          height: 200,
          background: ReGlowColors.BgPanel,
          borderRadius: 16,
          border: `1px solid ${ReGlowColors.Border}`,
          overflow: "hidden",
          opacity: cardOpacity,
        }}
      >
        {/* Thumbnail */}
        <div
          style={{
            width: "100%",
            height: 140,
            background: ReGlowColors.BgInput,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 60,
              height: 60,
              background: ReGlowColors.Accent,
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "#000", fontWeight: 800, fontSize: 24 }}>R</span>
          </div>
        </div>
        <div style={{ padding: 12 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: ReGlowColors.TextPrimary }}>
            ReGlow Aurora
          </div>
          <div style={{ fontSize: 12, color: ReGlowColors.TextSecondary, marginTop: 4 }}>
            5 klip · 0:34
          </div>
        </div>
      </div>

      {/* Bottom nav */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 76,
          background: ReGlowColors.BottomNavBg,
          borderTop: `1px solid ${ReGlowColors.Border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          opacity: fabOpacity,
        }}
      >
        <div style={{ color: ReGlowColors.BottomNavActive, fontSize: 12, fontWeight: 700 }}>
          Proyek
        </div>
        <div style={{ color: ReGlowColors.BottomNavInactive, fontSize: 12, fontWeight: 600 }}>
          Komunitas
        </div>
        {/* FAB placeholder - green circle */}
        <div style={{ color: ReGlowColors.BottomNavInactive, fontSize: 12, fontWeight: 600 }}>
          Template
        </div>
        <div style={{ color: ReGlowColors.BottomNavInactive, fontSize: 12, fontWeight: 600 }}>
          Alat
        </div>
      </div>

      {/* FAB */}
      <div
        style={{
          position: "absolute",
          bottom: 28,
          left: "50%",
          transform: "translateX(-50%)",
          width: 56,
          height: 56,
          background: ReGlowColors.ButtonPrimary,
          borderRadius: 28,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: fabOpacity,
          boxShadow: `0 8px 24px ${ReGlowColors.AccentGlow}`,
        }}
      >
        <span
          style={{
            color: "#000",
            fontWeight: 900,
            fontSize: 32,
            lineHeight: 1,
          }}
        >
          +
        </span>
      </div>
    </Abs>
  );
};
