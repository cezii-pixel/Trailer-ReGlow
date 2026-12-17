import { Composition, useCurrentFrame } from "remotion";
import { Intro } from "./scenes/Intro";
import { HomeScreen } from "./scenes/HomeScreen";
import { EditorTimeline } from "./scenes/EditorTimeline";
import { Effects } from "./scenes/Effects";
import { TextAnimation } from "./scenes/TextAnimation";
import { Audio } from "./scenes/Audio";
import { Export } from "./scenes/Export";
import { Outro } from "./scenes/Outro";

// Frame plan @ 30 fps — total 2400 frames = exactly 80 seconds
// 0   - 150   Intro            (5s)
// 150 - 420   HomeScreen       (9s)
// 420 - 690   EditorTimeline   (9s)
// 690 - 960   Effects          (9s)
// 960 - 1230  TextAnimation    (9s)
// 1230- 1500  Audio            (9s)
// 1500- 1770  Export           (9s)
// 1770- 2400  Outro (NoN)      (21s)

export const FPS = 30;
export const DURATION_IN_FRAMES = 2400;
export const ID = "Trailer";

export function TrailerContent() {
  const frame = useCurrentFrame();
  if (frame < 150) return <Intro frame={frame} />;
  if (frame < 420) return <HomeScreen frame={frame} />;
  if (frame < 690) return <EditorTimeline frame={frame} />;
  if (frame < 960) return <Effects frame={frame} />;
  if (frame < 1230) return <TextAnimation frame={frame} />;
  if (frame < 1500) return <Audio frame={frame} />;
  if (frame < 1770) return <Export frame={frame} />;
  return <Outro frame={frame} />;
}

export function Trailer() {
  return (
    <Composition
      id={ID}
      width={1080}
      height={1920}
      fps={FPS}
      durationInFrames={DURATION_IN_FRAMES}
      component={TrailerContent}
    />
  );
}

export const composition = {
  id: ID,
  component: Trailer,
  durationInFrames: DURATION_IN_FRAMES,
  fps: FPS,
  width: 1080,
  height: 1920,
  tags: ["regglow", "trailer", "remotion"],
};
