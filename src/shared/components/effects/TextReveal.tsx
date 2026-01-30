import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { fonts } from "../../lib/fonts";

interface TextRevealProps {
  text: string;
  fontSize?: number;
  color?: string;
  delay?: number;
  duration?: number;
  centered?: boolean;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  fontSize = 36,
  color = "#ffffff",
  delay = 0,
  duration = 30,
  centered = true,
}) => {
  const frame = useCurrentFrame();

  const adjustedFrame = frame - delay;
  const progress = interpolate(adjustedFrame, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = interpolate(progress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(progress, [0, 1], [30, 0], {
    extrapolateRight: "clamp",
  });

  // Subtle glow animation
  const glowPhase = ((frame - delay) % 60) / 60;
  const glowOpacity = 0.2 + Math.sin(glowPhase * Math.PI * 2) * 0.1;

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        fontSize,
        fontFamily: fonts.body,
        fontWeight: 500,
        color,
        lineHeight: 1.6,
        textAlign: centered ? "center" : "left",
        maxWidth: 1200,
        padding: "0 60px",
        textShadow:
          color.includes("6366f1") || color.includes("a78bfa")
            ? `0 0 20px rgba(99, 102, 241, ${glowOpacity})`
            : undefined,
      }}
    >
      {text}
    </div>
  );
};
