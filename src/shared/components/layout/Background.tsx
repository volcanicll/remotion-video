import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

interface BackgroundProps {
  variant?: "dark" | "gradient" | "purple";
}

export const Background: React.FC<BackgroundProps> = ({
  variant = "gradient",
}) => {
  const frame = useCurrentFrame();

  const gradientShift = interpolate(frame, [0, 300], [0, 10], {
    extrapolateRight: "extend",
  });

  const backgrounds: Record<string, string> = {
    dark: "#0a0a0f",
    gradient: `linear-gradient(135deg, 
      hsl(${230 + gradientShift}, 50%, 8%) 0%, 
      hsl(${260 + gradientShift}, 40%, 12%) 50%, 
      hsl(${280 + gradientShift}, 35%, 10%) 100%)`,
    purple: `linear-gradient(135deg, 
      hsl(${270 + gradientShift}, 50%, 10%) 0%, 
      hsl(${290 + gradientShift}, 45%, 15%) 100%)`,
  };

  return (
    <AbsoluteFill
      style={{
        background: backgrounds[variant],
      }}
    />
  );
};
