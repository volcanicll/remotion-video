import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  Intro,
  Installation,
  BasicUsage,
  CoreFeatures,
  ProTips,
  Outro,
} from "./segments";
import { segmentTiming } from "./config";

export const ClaudeCodeTutorial: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* 1. Intro */}
      <Sequence
        from={segmentTiming.intro.start}
        durationInFrames={segmentTiming.intro.duration}
      >
        <Intro />
      </Sequence>

      {/* 2. Installation */}
      <Sequence
        from={segmentTiming.installation.start}
        durationInFrames={segmentTiming.installation.duration}
      >
        <Installation />
      </Sequence>

      {/* 3. Basic Usage */}
      <Sequence
        from={segmentTiming.basicUsage.start}
        durationInFrames={segmentTiming.basicUsage.duration}
      >
        <BasicUsage />
      </Sequence>

      {/* 4. Core Features */}
      <Sequence
        from={segmentTiming.coreFeatures.start}
        durationInFrames={segmentTiming.coreFeatures.duration}
      >
        <CoreFeatures />
      </Sequence>

      {/* 5. Pro Tips */}
      <Sequence
        from={segmentTiming.proTips.start}
        durationInFrames={segmentTiming.proTips.duration}
      >
        <ProTips />
      </Sequence>

      {/* 6. Outro */}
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
