import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { fonts } from "../../lib/fonts";

interface TypewriterTextProps {
  text: string;
  fontSize?: number;
  color?: string;
  delay?: number;
  charFrames?: number;
  showCursor?: boolean;
}

export const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  fontSize = 36,
  color = "#ffffff",
  delay = 0,
  charFrames = 2,
  showCursor = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = Math.max(0, frame - delay);
  const typedChars = Math.min(
    text.length,
    Math.floor(adjustedFrame / charFrames),
  );
  const typedText = text.slice(0, typedChars);

  // Cursor blink
  const cursorBlinkFrames = 16;
  const cursorOpacity = interpolate(
    adjustedFrame % cursorBlinkFrames,
    [0, cursorBlinkFrames / 2, cursorBlinkFrames],
    [1, 0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const isComplete = typedChars >= text.length;

  return (
    <div
      style={{
        fontFamily: fonts.body,
        fontSize,
        fontWeight: 500,
        color,
        lineHeight: 1.6,
      }}
    >
      <span>{typedText}</span>
      {showCursor && !isComplete && (
        <span
          style={{
            opacity: cursorOpacity,
            color: "#6366f1",
          }}
        >
          █
        </span>
      )}
    </div>
  );
};
