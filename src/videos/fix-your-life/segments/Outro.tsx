import React from "react";
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { Background } from "../../../shared/components";

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textProgress = spring({
    frame: frame - 30,
    fps,
    config: { damping: 200 },
  });

  const authorProgress = spring({
    frame: frame - 60,
    fps,
    config: { damping: 200 },
  });

  const fadeOut = interpolate(frame, [240, 300], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const textOpacity = interpolate(textProgress, [0, 1], [0, 1]);
  const textY = interpolate(textProgress, [0, 1], [40, 0]);

  const authorOpacity = interpolate(authorProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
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
        <p
          style={{
            fontSize: 56,
            fontFamily: "Inter, sans-serif",
            fontWeight: 600,
            color: "#ffffff",
            margin: 0,
            opacity: textOpacity,
            transform: `translateY(${textY}px)`,
            textAlign: "center",
          }}
        >
          你玩游戏越多，这个力越强
        </p>
        <p
          style={{
            fontSize: 48,
            fontFamily: "Inter, sans-serif",
            fontWeight: 500,
            color: "#6366f1",
            margin: 0,
            opacity: textOpacity,
            textAlign: "center",
          }}
        >
          很快它成为你是谁
        </p>
        <p
          style={{
            fontSize: 32,
            fontFamily: "Inter, sans-serif",
            fontWeight: 400,
            color: "rgba(255,255,255,0.6)",
            margin: "40px 0 0 0",
            opacity: authorOpacity,
          }}
        >
          — Dan Koe
        </p>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
