import React from "react";
import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { fonts } from "../../lib/fonts";

interface QuoteProps {
  text: string;
  author: string;
  textColor?: string;
}

export const Quote: React.FC<QuoteProps> = ({
  text,
  author,
  textColor = "#ffffff",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const quoteProgress = spring({
    frame,
    fps,
    config: { damping: 200 },
  });

  const authorProgress = spring({
    frame: frame - 20,
    fps,
    config: { damping: 200 },
  });

  const quoteOpacity = interpolate(quoteProgress, [0, 1], [0, 1]);
  const quoteScale = interpolate(quoteProgress, [0, 1], [0.9, 1]);
  const authorOpacity = interpolate(authorProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 120px",
        maxWidth: 1400,
        margin: "0 auto",
      }}
    >
      {/* Quote marks */}
      <div
        style={{
          fontSize: 120,
          fontFamily: fonts.title,
          color: "#6366f1",
          opacity: quoteOpacity * 0.3,
          lineHeight: 0.5,
          marginBottom: -20,
        }}
      >
        "
      </div>
      <p
        style={{
          fontSize: 42,
          fontFamily: fonts.title,
          fontWeight: 400,
          fontStyle: "italic",
          color: textColor,
          opacity: quoteOpacity,
          transform: `scale(${quoteScale})`,
          textAlign: "center",
          lineHeight: 1.5,
          margin: 0,
        }}
      >
        {text}
      </p>
      <p
        style={{
          fontSize: 24,
          fontFamily: fonts.body,
          fontWeight: 500,
          color: "#a78bfa",
          opacity: authorOpacity,
          marginTop: 30,
          textAlign: "center",
        }}
      >
        — {author}
      </p>
    </div>
  );
};
