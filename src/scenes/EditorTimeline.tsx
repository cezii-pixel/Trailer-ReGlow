import { interpolate, AbsoluteFill as Abs } from "remotion";
import { ReGlowColors } from "../utils/colors";

// 14-23s — ReGlow editor: preview, playback controls, timeline, bottom nav, right panel
export const EditorTimeline = ({ frame }: { frame: number }) => {
  const panelOpacity = interpolate(frame, [420, 510], [0, 1]);
  const playheadProgress = interpolate(frame, [450, 570], [0, 1]);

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
          Transformasi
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

      {/* Preview area */}
      <div
        style={{
          position: "absolute",
          top: 64,
          left: 0,
          right: 0,
          height: "45%",
          background: ReGlowColors.Black,
          borderBottom: `1px solid ${ReGlowColors.Border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: panelOpacity,
        }}
      >
        <div style={{ fontSize: 15, color: ReGlowColors.TextMuted }}>
          Preview frame — video, shapes, text, 3D models
        </div>
      </div>

      {/* Playback controls */}
      <div
        style={{
          position: "absolute",
          top: "52%",
          left: 0,
          right: 0,
          height: 56,
          background: ReGlowColors.BgPanel,
          borderBottom: `1px solid ${ReGlowColors.Border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          opacity: panelOpacity,
        }}
      >
        {[
          { label: "↩", tooltip: "Undo" },
          { label: "↪", tooltip: "Redo" },
          { label: "◀◀", tooltip: "Prev" },
          { label: "▶", tooltip: "Play" },
          { label: "▶▶", tooltip: "Next" },
          { label: "📋", tooltip: "Copy" },
          { label: "🔍", tooltip: "Fit" },
        ].map((btn) => (
          <div
            key={btn.label}
            style={{
              width: 44,
              height: 44,
              background: ReGlowColors.BgInput,
              borderRadius: 22,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: ReGlowColors.TextPrimary,
              fontSize: 20,
            }}
          >
            {btn.label}
          </div>
        ))}
      </div>

      {/* Timecode */}
      <div
        style={{
          position: "absolute",
          top: "62%",
          left: "50%",
          transform: "translateX(-50%)",
          background: ReGlowColors.Accent,
          color: "#000",
          padding: "4px 12px",
          borderRadius: 20,
          fontSize: 14,
          fontWeight: 700,
          opacity: panelOpacity,
        }}
      >
        00:00:00
      </div>

      {/* Timeline area */}
      <div
        style={{
          position: "absolute",
          top: "70%",
          left: 0,
          right: 0,
          bottom: 140,
          background: ReGlowColors.BgDark,
          borderTop: `1px solid ${ReGlowColors.Border}`,
          padding: 16,
          opacity: panelOpacity,
        }}
      >
        {/* Timeline ruler */}
        <div style={{ height: 24, borderBottom: `1px solid ${ReGlowColors.Border}`, marginBottom: 8 }}>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: `calc(${playheadProgress * 100}% - 1px)`,
              width: 2,
              height: 24,
              background: ReGlowColors.Accent,
            }}
          />
        </div>

        {/* Layer track */}
        <div
          style={{
            height: 40,
            background: ReGlowColors.BgPanel,
            borderRadius: 8,
            border: `1px solid ${ReGlowColors.Border}`,
            marginBottom: 8,
            display: "flex",
            alignItems: "center",
            padding: "0 12px",
            gap: 12,
          }}
        >
          <div style={{ width: 12, height: 12, background: ReGlowColors.Accent, borderRadius: 2 }} />
          <div style={{ fontSize: 13, color: ReGlowColors.TextPrimary, fontWeight: 600 }}>
            Video 1
          </div>
          <div style={{ marginLeft: "auto", fontSize: 11, color: ReGlowColors.TextMuted }}>
            0:34
          </div>
        </div>

        {/* Layer hint */}
        <div style={{ fontSize: 12, color: ReGlowColors.TextMuted }}>
          Trim · split · move · keyframe graphs · motion tracking
        </div>
      </div>

      {/* Bottom nav */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 140,
          background: ReGlowColors.BottomNavBg,
          borderTop: `1px solid ${ReGlowColors.Border}`,
          display: "flex",
          flexDirection: "column",
          opacity: panelOpacity,
        }}
      >
        {/* Row 1: tool icons */}
        <div style={{ flex: 1, display: "flex", justifyContent: "space-around", paddingTop: 8 }}>
          {[
            { icon: "⬜", label: "Bentuk" },
            { icon: "🖼", label: "Media" },
            { icon: "🎵", label: "Audio" },
            { icon: "📦", label: "Objek" },
            { icon: "🎨", label: "Template" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
                color: item.label === "Bentuk" ? ReGlowColors.Accent : ReGlowColors.TextSecondary,
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              <div style={{ fontSize: 20 }}>{item.icon}</div>
              <div>{item.label}</div>
            </div>
          ))}
        </div>

        {/* Row 2: more tools */}
        <div style={{ flex: 1, display: "flex", justifyContent: "space-around", paddingBottom: 8 }}>
          {[
            { icon: "🖌", label: "Kuas Bebas" },
            { icon: "✒", label: "Alat Pena" },
            { icon: "🔠", label: "Teks" },
            { icon: "📏", label: "Takar" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
                color: ReGlowColors.TextSecondary,
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              <div style={{ fontSize: 20 }}>{item.icon}</div>
              <div>{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel: transform controls */}
      <div
        style={{
          position: "absolute",
          top: "70%",
          right: 0,
          width: 100,
          bottom: 140,
          background: ReGlowColors.BgPanel,
          borderLeft: `1px solid ${ReGlowColors.Border}`,
          padding: 12,
          display: "flex",
          flexDirection: "column",
          gap: 8,
          opacity: panelOpacity,
        }}
      >
        {[
          { icon: "↔", label: "Pindahkan" },
          { icon: "↻", label: "Putar" },
          { icon: "↔", label: "Ukur" },
          { icon: "↕", label: "Kondongkan" },
          { icon: "✒", label: "Alat Pena" },
          { icon: "🔠", label: "Teks" },
          { icon: "📏", label: "Takar" },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              height: 36,
              background: item.label === "Pindahkan" ? ReGlowColors.Accent : ReGlowColors.BgInput,
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: item.label === "Pindahkan" ? "#000" : ReGlowColors.TextPrimary,
              fontSize: 12,
              fontWeight: 700,
              gap: 6,
            }}
          >
            <div style={{ fontSize: 14 }}>{item.icon}</div>
            <div>{item.label}</div>
          </div>
        ))}
      </div>
    </Abs>
  );
};
