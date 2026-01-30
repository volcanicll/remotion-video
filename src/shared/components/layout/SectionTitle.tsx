import React from "react";
import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { fonts } from "../../lib/fonts";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  titleColor?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  titleColor = "#ffffff",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleProgress = spring({
    frame,
    fps,
    config: { damping: 200 },
  });

  const subtitleProgress = spring({
    frame: frame - 15,
    fps,
    config: { damping: 200 },
  });

  const titleOpacity = interpolate(titleProgress, [0, 1], [0, 1]);
  const titleY = interpolate(titleProgress, [0, 1], [50, 0]);
  const subtitleOpacity = interpolate(subtitleProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animated glow
  const glowPhase = (frame % 60) / 60;
  const glowIntensity = 0.3 + Math.sin(glowPhase * Math.PI * 2) * 0.2;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        padding: "0 100px",
      }}
    >
      <h1
        style={{
          fontSize: 72,
          fontFamily: fonts.title,
          fontWeight: 700,
          color: titleColor,
          margin: 0,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          textAlign: "center",
          lineHeight: 1.2,
          textShadow: `0 0 ${30 * glowIntensity}px rgba(99, 102, 241, ${glowIntensity})`,
        }}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          style={{
            fontSize: 32,
            fontFamily: fonts.body,
            fontWeight: 500,
            color: "#a78bfa",
            margin: "20px 0 0 0",
            opacity: subtitleOpacity,
            textAlign: "center",
            textShadow: "0 0 20px rgba(167, 139, 250, 0.3)",
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
