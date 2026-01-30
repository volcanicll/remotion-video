import React from "react";
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { Background } from "../../../shared/components";
import { ParticleField } from "../../../shared/components";
import { GlowText } from "../../../shared/components";
import { fonts } from "../../../shared/lib/fonts";

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title animation
  const titleProgress = spring({
    frame: frame - 30,
    fps,
    config: { damping: 200 },
  });

  const subtitleProgress = spring({
    frame: frame - 60,
    fps,
    config: { damping: 200 },
  });

  const titleOpacity = interpolate(titleProgress, [0, 1], [0, 1]);
  const titleY = interpolate(titleProgress, [0, 1], [60, 0]);

  const subtitleOpacity = interpolate(subtitleProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
  });

  return (
    <AbsoluteFill>
      <Background variant="dark" />
      <ParticleField count={50} color="#d946ef" />{" "}
      {/* Magenta particles for Claude feel */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 30,
        }}
      >
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          <GlowText
            text="Claude Code"
            fontSize={120}
            glowColor="#d946ef"
            color="#ffffff"
          />
        </div>

        <p
          style={{
            fontSize: 48,
            fontFamily: fonts.body,
            fontWeight: 500,
            color: "#f0abfc",
            margin: 0,
            opacity: subtitleOpacity,
            textAlign: "center",
            maxWidth: 1000,
            lineHeight: 1.5,
          }}
        >
          在终端即刻开启 Agentic Coding 之旅
        </p>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
