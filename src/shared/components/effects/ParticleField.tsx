import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

interface ParticleFieldProps {
  count?: number;
  color?: string;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({
  count = 30,
  color = "#6366f1",
}) => {
  const frame = useCurrentFrame();

  // Generate particles with deterministic positions
  const particles = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: (i * 137.5) % 100, // Golden ratio distribution
      y: (i * 61.8) % 100,
      size: 2 + (i % 3),
      speed: 0.5 + (i % 5) * 0.2,
      delay: i * 10,
    }));
  }, [count]);

  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {particles.map((particle) => {
        const adjustedFrame = frame + particle.delay;
        const floatY = Math.sin(adjustedFrame * 0.02 * particle.speed) * 20;
        const floatX = Math.cos(adjustedFrame * 0.015 * particle.speed) * 10;

        const opacity = interpolate(
          Math.sin(adjustedFrame * 0.03 * particle.speed),
          [-1, 1],
          [0.1, 0.6],
        );

        return (
          <div
            key={particle.id}
            style={{
              position: "absolute",
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: particle.size,
              height: particle.size,
              borderRadius: "50%",
              background: color,
              opacity,
              transform: `translate(${floatX}px, ${floatY}px)`,
              boxShadow: `0 0 ${particle.size * 2}px ${color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
