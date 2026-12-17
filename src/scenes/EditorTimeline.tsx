import { AbsoluteFill as Abs, interpolate, useCurrentFrame } from "remotion";
import { TimelineTrack, KeyframeGraph } from "../components/TimelineTrack";
import { ReGlowColors } from "../utils/colors";

export const EditorTimeline = () => {
  const frame = useCurrentFrame();
  // 14–23s (frame 420–690): panel fades in 420–510f, playhead sweeps 450–570f
  const panelOpacity = interpolate(frame, [420, 510], [0, 1]);
  const playheadProgress = interpolate(frame, [450, 570], [0, 1]);

  return (
    <Abs style={{ top: 0, left: 0, right: 0, bottom: 0, background: ReGlowColors.PreviewBg }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 56,
          background: ReGlowColors.Panel,
          borderBottom: `1px solid ${ReGlowColors.Line}`,
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 800, color: ReGlowColors.OnDark, letterSpacing: -0.5 }}>
          Editor
        </div>
        <div style={{ fontSize: 13, color: ReGlowColors.OnDarkDim }}>
          1080p · 30fpt · 0:58
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 64,
          left: 0,
          right: 0,
          height: "42%",
          background: ReGlowColors.Deepest,
          borderBottom: `1px solid ${ReGlowColors.Line}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ fontSize: 15, color: ReGlowColors.Faint }}>
          Preview frame — shapes, text, video, 3D models, lights, null objects
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: "52%",
          left: 0,
          right: 0,
          bottom: 0,
          background: ReGlowColors.TimelineBg,
          borderTop: `1px solid ${ReGlowColors.Line}`,
          padding: 20,
          display: "flex",
          flexDirection: "column",
          gap: 14,
          opacity: panelOpacity,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 80, fontSize: 12, fontWeight: 700, color: ReGlowColors.OnDarkDim }}>
            Tracks
          </div>
        </div>

        <TimelineTrack
          type="video"
          label="Video 1 · travel.mp4"
          x={80}
          y={0}
          width={560}
          progress={playheadProgress}
          selected
          activePlayhead
        />
        <TimelineTrack
          type="text"
          label="Text 1 · 'ReGlow'"
          x={80}
          y={58}
          width={560}
          progress={playheadProgress * 0.85}
        />
        <TimelineTrack
          type="audio"
          label="Audio 1 · voice.m4a"
          x={80}
          y={116}
          width={560}
          progress={playheadProgress * 0.6}
        />
        <TimelineTrack
          type="layer"
          label="Group · logo + glow"
          x={80}
          y={174}
          width={560}
          progress={playheadProgress * 0.4}
        />

        <div style={{ marginTop: 24 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: ReGlowColors.OnDarkDim, marginBottom: 8 }}>
            Keyframe graph (easing)
          </div>
          <KeyframeGraph x={80} y={0} width={560} height={140} time={playheadProgress} />
        </div>

        <div style={{ marginTop: 16, fontSize: 12, color: ReGlowColors.Faint, textAlign: "center" }}>
          Trim · split · move · stretch · keyframe graphs with easing · motion tracking · puppet warp
        </div>
      </div>
    </Abs>
  );
};
