import React from "react";
import {
  AbsoluteFill,
  spring,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Background } from "../../../shared/components";
import { ParticleField } from "../../../shared/components";

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 3D phone rotation for dramatic intro
  const phoneRotationY = interpolate(frame, [0, 150], [0, 35]);
  const phoneRotationX = interpolate(frame, [0, 150], [0, -12]);
  const phoneScale = spring({
    frame: frame - 20,
    fps,
    config: { damping: 150 },
  });

  // Tarantino-style dramatic zoom
  const zoom = interpolate(frame, [0, 150], [1, 1.4]);
  const rotation = interpolate(frame, [0, 75], [0, -3]);

  // Studio lighting simulation
  const keyLight = interpolate(frame, [0, 75, 150], [0.2, 0.9, 0.5]);
  const fillLight = interpolate(frame, [0, 75, 150], [0.1, 0.5, 0.2]);
  const backLight = interpolate(frame, [0, 75, 150], [0, 0.7, 0.3]);

  // Realistic shadow
  const shadowIntensity = interpolate(frame, [0, 75, 150], [0.3, 0.8, 0.5]);

  // Title entrance with dramatic spring
  const titleProgress = spring({
    frame: frame - 30,
    fps,
    config: { damping: 150, stiffness: 100 },
  });

  // Subtitle reveal
  const subtitleOpacity = interpolate(frame, [100, 150], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        transform: `scale(${zoom}) rotate(${rotation}deg)`,
        filter: "contrast(1.3) saturate(1.2) brightness(1.05)",
      }}
    >
      <Background variant="gradient" />
      <ParticleField count={60} color="#FF0000" opacity={0.4} />

      {/* Studio floor shadow */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingBottom: "200px",
        }}
      >
        <div
          style={{
            width: "400px",
            height: "35px",
            borderRadius: "50%",
            background: `radial-gradient(ellipse at center, rgba(0,0,0,${shadowIntensity}) 0%, transparent 70%)`,
            filter: "blur(15px)",
          }}
        />
      </AbsoluteFill>

      {/* 3D Phone Model for Intro */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          perspective: "1000px",
        }}
      >
        <div
          style={{
            width: "250px",
            height: "500px",
            borderRadius: "28px",
            background: `linear-gradient(135deg, #1a1a1a, #2d3436)`,
            border: "3px solid #FFD700",
            transform: `scale(${phoneScale}) rotateY(${phoneRotationY}deg) rotateX(${phoneRotationX}deg)`,
            position: "relative",
            overflow: "hidden",
            boxShadow: `
              0 0 ${backLight * 70}px rgba(255,0,0,0.4),
              0 0 ${keyLight * 50}px rgba(255,215,0,0.3),
              0 15px 50px rgba(0,0,0,${shadowIntensity})
            `,
          }}
        >
          {/* Screen with intro animation */}
          <div
            style={{
              position: "absolute",
              top: "22px",
              left: "22px",
              right: "22px",
              bottom: "22px",
              borderRadius: "22px",
              background: `linear-gradient(180deg, #FF0000, #FF1493)`,
              opacity: 0.9,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {/* Intro animation */}
            <div
              style={{
                width: "100%",
                height: "100%",
                background: `radial-gradient(circle at 50% 50%, rgba(255,215,0,0.7), transparent 70%)`,
                opacity: 0.8,
                transform: `scale(${interpolate(frame, [0, 75, 150], [1, 1.4, 1.1])})`,
              }}
            />
          </div>

          {/* Camera module */}
          <div
            style={{
              position: "absolute",
              top: "40px",
              right: "40px",
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              background: "radial-gradient(circle at 35% 35%, #000, #1a1a1a)",
              border: "3px solid #FFD700",
              boxShadow: "0 0 12px #FFD700, inset 0 0 18px rgba(255,215,0,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "45px",
                height: "45px",
                borderRadius: "50%",
                background: "radial-gradient(circle at 40% 40%, #4a0000, #000)",
                border: "2px solid #FF0000",
                boxShadow: "inset 0 0 8px rgba(255,0,0,0.5)",
              }}
            />
          </div>

          {/* Side button details */}
          <div
            style={{
              position: "absolute",
              right: "-7px",
              top: "100px",
              width: "7px",
              height: "55px",
              background: "#FFD700",
              borderRadius: "2px",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: "-7px",
              top: "170px",
              width: "7px",
              height: "35px",
              background: "#FFD700",
              borderRadius: "2px",
            }}
          />
        </div>

        {/* Realistic lighting overlay */}
        <AbsoluteFill
          style={{
            background: `linear-gradient(135deg,
              rgba(255,0,0,${keyLight * 0.1}) 0%,
              transparent 50%,
              rgba(0,0,0,${fillLight * 0.2}) 100%)`,
            mixBlendMode: "overlay",
            pointerEvents: "none",
          }}
        />
      </AbsoluteFill>

      {/* Centered dramatic title */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${titleProgress})`,
        }}
      >
        <h1
          style={{
            fontFamily: "Noto Serif SC, serif",
            fontSize: "140px",
            color: "#FF0000",
            textShadow: "0 0 30px #FF0000, 0 0 60px #FF0000",
            marginBottom: "20px",
            letterSpacing: "8px",
            fontWeight: 900,
          }}
        >
          XIAOMI
        </h1>
        <h2
          style={{
            fontFamily: "Noto Sans SC, sans-serif",
            fontSize: "100px",
            color: "#FFD700",
            textShadow: "0 0 20px #FFD700",
            letterSpacing: "6px",
            fontWeight: 700,
          }}
        >
          17 PRO
        </h2>
      </AbsoluteFill>

      {/* Dramatic subtitle */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingBottom: "100px",
          opacity: subtitleOpacity,
        }}
      >
        <p
          style={{
            fontFamily: "Noto Sans SC, sans-serif",
            fontSize: "40px",
            color: "#00FF00",
            textShadow: "0 0 15px #00FF00",
            letterSpacing: "4px",
            fontWeight: 600,
            background: "rgba(0,0,0,0.7)",
            padding: "15px 30px",
            borderRadius: "10px",
          }}
        >
          THE CINEMATIC EXPERIENCE
        </p>
      </AbsoluteFill>

      {/* Chapter card style */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          paddingLeft: "100px",
          opacity: interpolate(frame, [180, 220], [0, 1]),
        }}
      >
        <div
          style={{
            borderLeft: "8px solid #FF1493",
            paddingLeft: "30px",
            background: "rgba(0,0,0,0.6)",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <p
            style={{
              fontFamily: "Noto Sans SC, sans-serif",
              fontSize: "32px",
              color: "#FF1493",
              fontWeight: 700,
              letterSpacing: "3px",
            }}
          >
            CHAPTER ONE
          </p>
          <p
            style={{
              fontFamily: "Noto Sans SC, sans-serif",
              fontSize: "24px",
              color: "#FFFFFF",
              marginTop: "10px",
            }}
          >
            The Camera That Changes Everything
          </p>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
