import { AbsoluteFill, Sequence } from "remotion";
import { Intro } from "./segments/Intro";
import { Camera } from "./segments/Camera";
import { Performance } from "./segments/Performance";
import { Design } from "./segments/Design";
import { Outro } from "./segments/Outro";
import { segmentTiming } from "./config";

export const Xiaomi17ProTarantino: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence
        from={segmentTiming.intro.start}
        durationInFrames={segmentTiming.intro.duration}
      >
        <Intro />
      </Sequence>
      <Sequence
        from={segmentTiming.camera.start}
        durationInFrames={segmentTiming.camera.duration}
      >
        <Camera />
      </Sequence>
      <Sequence
        from={segmentTiming.performance.start}
        durationInFrames={segmentTiming.performance.duration}
      >
        <Performance />
      </Sequence>
      <Sequence
        from={segmentTiming.design.start}
        durationInFrames={segmentTiming.design.duration}
      >
        <Design />
      </Sequence>
      <Sequence
        from={segmentTiming.outro.start}
        durationInFrames={segmentTiming.outro.duration}
      >
        <Outro />
      </Sequence>
    </AbsoluteFill>
  );
};

export { config } from "./config";
