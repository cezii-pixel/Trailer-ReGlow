import { interpolate, AbsoluteFill as Abs } from "remotion";
import { ReGlowColors } from "../utils/colors";

export const TimelineTrack = ({
  type,
  label,
  x,
  y,
  width = 260,
  height = 44,
  progress = 0,
  selected = false,
  activePlayhead = false,
}: {
  type: "video" | "text" | "audio" | "layer";
  label: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  progress?: number;
  selected?: boolean;
  activePlayhead?: boolean;
}) => {
  const barColors: Record<string, { bar: string; stripe: string; onBar: string }> = {
    video: { bar: ReGlowColors.LayerBar, stripe: ReGlowColors.LayerBarStripe, onBar: ReGlowColors.OnBar },
    text: { bar: ReGlowColors.TextBar, stripe: ReGlowColors.TextBarStripe, onBar: ReGlowColors.OnBar },
    audio: { bar: ReGlowColors.AudioBar, stripe: ReGlowColors.AudioWave, onBar: ReGlowColors.OnAudioBar },
    layer: { bar: ReGlowColors.Panel, stripe: ReGlowColors.FieldHi, onBar: ReGlowColors.OnDark },
  };

  const c = barColors[type];
  const playheadX = x + width * Math.min(Math.max(progress, 0), 1);

  return (
    <Abs style={{ left: x, top: y, width, height }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: ReGlowColors.Panel,
          borderRadius: 8,
          border: `1px solid ${ReGlowColors.Line}`,
          opacity: selected ? 1 : 0.85,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 6,
          left: 6,
          bottom: 6,
          width: 6,
          background: c.stripe,
          borderRadius: 3,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: `${width * Math.min(Math.max(progress, 0), 1)}px`,
          height: "100%",
          background: c.bar,
          borderRadius: 8,
          opacity: 0.85,
        }}
      />
      {selected && (
        <div
          style={{
            position: "absolute",
            top: -2,
            left: -2,
            right: -2,
            bottom: -2,
            background: "transparent",
            border: `2px solid ${ReGlowColors.Accent}`,
            borderRadius: 10,
            pointerEvents: "none",
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: 20,
          transform: "translateY(-50%)",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          fontSize: 13,
          fontWeight: 700,
          color: ReGlowColors.OnDark,
          whiteSpace: "nowrap",
          pointerEvents: "none",
        }}
      >
        {label}
      </div>
      {activePlayhead && (
        <div
          style={{
            position: "absolute",
            top: -4,
            left: playheadX,
            width: 2,
            height: height + 8,
            background: ReGlowColors.Accent,
            borderRadius: 1,
            boxShadow: `0 0 12px ${ReGlowColors.Accent}`,
            zIndex: 10,
          }}
        />
      )}
    </Abs>
  );
};

export const KeyframeGraph = ({
  x,
  y,
  width = 300,
  height = 160,
  time = 0,
}: {
  x: number;
  y: number;
  width?: number;
  height?: number;
  time?: number;
}) => {
  // `time` is the playhead progress (0–1) passed from the parent scene
  const playheadX = interpolate(time, [0, 1], [0, width]);

  const path = `
    M 0 ${height * 0.8}
    C ${width * 0.25} ${height * 0.8}, ${width * 0.4} ${height * 0.2}, ${width * 0.6} ${height * 0.5}
    C ${width * 0.8} ${height * 0.8}, ${width * 1.0} ${height * 0.3}, ${width} ${height * 0.5}
  `;

  return (
    <Abs style={{ left: x, top: y, width, height }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: ReGlowColors.Deepest,
          borderRadius: 8,
          border: `1px solid ${ReGlowColors.Line}`,
        }}
      />
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <path
          d={path}
          stroke={ReGlowColors.Accent}
          strokeWidth="2.5"
          fill="none"
          style={{ filter: "drop-shadow(0 0 6px rgba(183,148,255,0.35))" }}
        />
        <circle cx={width * 0.1} cy={height * 0.8} r="4" fill={ReGlowColors.OnDark} />
        <circle cx={width * 0.5} cy={height * 0.5} r="4" fill={ReGlowColors.Accent} />
        <circle cx={width * 0.9} cy={height * 0.5} r="4" fill={ReGlowColors.OnDark} />
      </svg>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: playheadX,
          width: 2,
          height: "100%",
          background: ReGlowColors.Accent,
          borderRadius: 1,
          boxShadow: `0 0 10px ${ReGlowColors.Accent}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: height + 8,
          left: playheadX - 14,
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          fontSize: 11,
          fontWeight: 700,
          color: ReGlowColors.OnDarkDim,
          whiteSpace: "nowrap",
          transform: "translateX(-50%)",
        }}
      >
        {Math.round(time * 100)}%
      </div>
    </Abs>
  );
};
