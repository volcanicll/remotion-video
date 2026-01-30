import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh } from "three";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

interface RotatingCubeProps {
  size?: number;
  color?: string;
  speed?: number;
}

export const RotatingCube: React.FC<RotatingCubeProps> = ({
  size = 2,
  color = "#6366f1",
  speed = 1,
}) => {
  const mesh = useRef<Mesh>(null);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  useFrame(() => {
    if (mesh.current) {
      mesh.current.rotation.x = (frame / fps) * speed;
      mesh.current.rotation.y = (frame / fps) * speed * 0.5;
    }
  });

  // Example of using Remotion interpolate for scaling
  const scale = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <mesh ref={mesh} scale={[scale, scale, scale]}>
      <boxGeometry args={[size, size, size]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
};
