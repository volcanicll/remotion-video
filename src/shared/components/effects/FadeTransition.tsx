import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

interface FadeTransitionProps {
  children: React.ReactNode;
  durationInFrames: number;
  type?: "in" | "out" | "both";
}

export const FadeTransition: React.FC<FadeTransitionProps> = ({
  children,
  durationInFrames,
  type = "both",
}) => {
  const frame = useCurrentFrame();

  let opacity = 1;

  if (type === "in" || type === "both") {
    const fadeInOpacity = interpolate(frame, [0, 15], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    opacity = Math.min(opacity, fadeInOpacity);
  }

  if (type === "out" || type === "both") {
    const fadeOutOpacity = interpolate(
      frame,
      [durationInFrames - 15, durationInFrames],
      [1, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      },
    );
    opacity = Math.min(opacity, fadeOutOpacity);
  }

  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};
