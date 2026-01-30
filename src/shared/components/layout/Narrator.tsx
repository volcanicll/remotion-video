import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { fonts } from "../../lib/fonts";

interface NarratorProps {
  speaking?: boolean;
  position?: "bottom-right" | "bottom-left";
}

export const Narrator: React.FC<NarratorProps> = ({
  speaking = true,
  position = "bottom-right",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance animation
  const entranceProgress = spring({
    frame,
    fps,
    config: { damping: 200 },
  });

  const scale = interpolate(entranceProgress, [0, 1], [0.5, 1]);
  const opacity = interpolate(entranceProgress, [0, 1], [0, 1]);

  // Speaking pulse animation
  const pulsePhase = (frame % 30) / 30;
  const pulse = speaking ? 1 + Math.sin(pulsePhase * Math.PI * 2) * 0.05 : 1;

  // Glow animation
  const glowIntensity = speaking
    ? 0.6 + Math.sin(pulsePhase * Math.PI * 2) * 0.3
    : 0.3;

  const positionStyles =
    position === "bottom-right"
      ? { right: 60, bottom: 60 }
      : { left: 60, bottom: 60 };

  return (
    <div
      style={{
        position: "absolute",
        ...positionStyles,
        opacity,
        transform: `scale(${scale * pulse})`,
        zIndex: 1000,
      }}
    >
      {/* Glow effect */}
      <div
        style={{
          position: "absolute",
          width: 120,
          height: 120,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(99, 102, 241, ${glowIntensity}) 0%, transparent 70%)`,
          filter: "blur(20px)",
          transform: "translate(-10px, -10px)",
        }}
      />

      {/* Avatar container */}
      <div
        style={{
          width: 100,
          height: 100,
          borderRadius: "50%",
          background:
            "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a78bfa 100%)",
          padding: 4,
          position: "relative",
        }}
      >
        {/* Inner circle */}
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Avatar icon - stylized person */}
          <svg
            width="50"
            height="50"
            viewBox="0 0 50 50"
            fill="none"
            style={{
              transform: `scale(${pulse})`,
            }}
          >
            {/* Head */}
            <circle
              cx="25"
              cy="15"
              r="10"
              stroke="#a78bfa"
              strokeWidth="2"
              fill="none"
            />
            {/* Body */}
            <path
              d="M25 28 L25 38 M15 48 L25 38 L35 48 M10 35 L25 28 L40 35"
              stroke="#a78bfa"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </div>
      </div>

      {/* Speaking indicator waves */}
      {speaking && (
        <div
          style={{
            position: "absolute",
            right: -20,
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            gap: 3,
            alignItems: "center",
          }}
        >
          {[0, 1, 2].map((i) => {
            const waveHeight =
              Math.sin((pulsePhase + i * 0.3) * Math.PI * 2) * 10 + 15;
            return (
              <div
                key={i}
                style={{
                  width: 4,
                  height: waveHeight,
                  borderRadius: 2,
                  background: "#a78bfa",
                  opacity: 0.8,
                }}
              />
            );
          })}
        </div>
      )}

      {/* Name label */}
      <div
        style={{
          position: "absolute",
          bottom: -30,
          left: "50%",
          transform: "translateX(-50%)",
          whiteSpace: "nowrap",
        }}
      >
        <span
          style={{
            fontFamily: fonts.body,
            fontSize: 14,
            fontWeight: 500,
            color: "rgba(255,255,255,0.7)",
          }}
        >
          DAN KOE
        </span>
      </div>
    </div>
  );
};
