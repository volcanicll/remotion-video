import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { fonts } from "../../lib/fonts";

interface NumberListProps {
  items: string[];
  startDelay?: number;
  itemDelay?: number;
}

export const NumberList: React.FC<NumberListProps> = ({
  items,
  startDelay = 0,
  itemDelay = 20,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 24,
        padding: "0 100px",
        maxWidth: 1400,
      }}
    >
      {items.map((item, index) => {
        const itemFrame = frame - startDelay - index * itemDelay;

        const progress = spring({
          frame: itemFrame,
          fps,
          config: { damping: 200 },
        });

        const opacity = interpolate(progress, [0, 1], [0, 1], {
          extrapolateLeft: "clamp",
        });

        const translateX = interpolate(progress, [0, 1], [-30, 0], {
          extrapolateLeft: "clamp",
        });

        // Glow for number
        const glowPhase = ((frame - startDelay - index * itemDelay) % 60) / 60;
        const glowIntensity = 0.4 + Math.sin(glowPhase * Math.PI * 2) * 0.2;

        return (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 20,
              opacity,
              transform: `translateX(${translateX}px)`,
            }}
          >
            <span
              style={{
                fontSize: 32,
                fontFamily: fonts.title,
                fontWeight: 700,
                color: "#6366f1",
                minWidth: 50,
                textShadow: `0 0 ${15 * glowIntensity}px rgba(99, 102, 241, ${glowIntensity})`,
              }}
            >
              {index + 1}.
            </span>
            <span
              style={{
                fontSize: 28,
                fontFamily: fonts.body,
                fontWeight: 500,
                color: "#ffffff",
                lineHeight: 1.5,
              }}
            >
              {item}
            </span>
          </div>
        );
      })}
    </div>
  );
};
