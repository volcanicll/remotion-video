import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { Background } from "../../../shared/components";
import { GlowText } from "../../../shared/components";
import { fonts } from "../../../shared/lib/fonts";

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scaleProgress = spring({
    frame: frame - 30,
    fps,
    config: { damping: 200 },
  });

  const scale = interpolate(scaleProgress, [0, 1], [0.8, 1]);

  return (
    <AbsoluteFill>
      <Background variant="gradient" />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 40,
        }}
      >
        <div style={{ transform: `scale(${scale})` }}>
          <GlowText
            text="Agentic Coding is Here"
            fontSize={80}
            glowColor="#d946ef"
            delay={30}
          />
        </div>

        <p
          style={{
            fontFamily: fonts.body,
            fontSize: 32,
            color: "rgba(255,255,255,0.8)",
            opacity: interpolate(frame, [60, 90], [0, 1]),
          }}
        >
          立即尝试: claude.ai
        </p>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
