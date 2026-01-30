import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { fonts } from "../../lib/fonts";

interface GlowTextProps {
  text: string;
  fontSize?: number;
  color?: string;
  glowColor?: string;
  delay?: number;
}

export const GlowText: React.FC<GlowTextProps> = ({
  text,
  fontSize = 48,
  color = "#ffffff",
  glowColor = "#6366f1",
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 200 },
  });

  const opacity = interpolate(progress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
  });

  const scale = interpolate(progress, [0, 1], [0.9, 1], {
    extrapolateLeft: "clamp",
  });

  // Animated glow intensity
  const glowPhase = ((frame - delay) % 60) / 60;
  const glowIntensity = 0.5 + Math.sin(glowPhase * Math.PI * 2) * 0.3;

  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      {/* Glow layer */}
      <span
        style={{
          position: "absolute",
          fontFamily: fonts.title,
          fontSize,
          fontWeight: 700,
          color: glowColor,
          filter: `blur(${20 * glowIntensity}px)`,
          opacity: glowIntensity,
        }}
      >
        {text}
      </span>
      {/* Main text */}
      <span
        style={{
          position: "relative",
          fontFamily: fonts.title,
          fontSize,
          fontWeight: 700,
          color,
          textShadow: `0 0 ${10 * glowIntensity}px ${glowColor}`,
        }}
      >
        {text}
      </span>
    </div>
  );
};
