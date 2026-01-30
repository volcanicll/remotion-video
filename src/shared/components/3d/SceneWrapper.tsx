import { ThreeCanvas } from "@remotion/three";
import { useVideoConfig } from "remotion";
import React from "react";

interface SceneWrapperProps {
  children: React.ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
}

export const SceneWrapper: React.FC<SceneWrapperProps> = ({
  children,
  cameraPosition = [0, 0, 10],
  fov = 50,
}) => {
  const { width, height } = useVideoConfig();

  return (
    <ThreeCanvas
      width={width}
      height={height}
      style={{
        backgroundColor: "transparent",
      }}
      camera={{
        position: cameraPosition,
        fov: fov,
        aspect: width / height,
      }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      {children}
    </ThreeCanvas>
  );
};
