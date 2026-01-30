import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Background } from "../../../shared/components";
import { ParticleField } from "../../../shared/components";

export const Performance: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 3D phone rotation for performance showcase
  const phoneRotationY = interpolate(frame, [0, 60, 120, 180], [0, 30, -20, 15]);
  const phoneRotationX = interpolate(frame, [0, 60, 120, 180], [0, -5, 10, -5]);
  const phoneScale = spring({
    frame: frame - 15,
    fps,
    config: { damping: 160 },
  });

  // Dynamic camera movement for performance showcase
  const cameraZoom = interpolate(frame, [0, 90, 180], [1, 1.3, 1.1]);
  const cameraTilt = interpolate(frame, [0, 90], [0, -3]);

  // Studio lighting for performance segment
  const keyLight = interpolate(frame, [0, 45, 90, 135], [0.2, 0.8, 0.6, 0.7]);
  const fillLight = interpolate(frame, [0, 45, 90, 135], [0.1, 0.5, 0.3, 0.4]);
  const accentLight = interpolate(frame, [0, 45, 90, 135], [0, 0.7, 0.4, 0.5]);

  // Chip glow animation
  const chipGlow = interpolate(frame, [0, 90, 180], [0, 1, 0.6]);

  // Performance metrics scaling with realistic motion
  const metricScale = spring({
    frame: frame - 45,
    fps,
    config: { damping: 150, stiffness: 120 },
  });

  // Realistic shadow for phone
  const shadowIntensity = interpolate(frame, [0, 60, 120], [0.4, 0.7, 0.5]);

  // Dynamic text rotation for dramatic effect
  const textRotation = interpolate(frame, [0, 45, 90], [0, -2, 2]);

  return (
    <AbsoluteFill
      style={{
        transform: `rotate(${cameraTilt}deg) scale(${cameraZoom})`,
        filter: "contrast(1.3) saturate(1.25) brightness(1.08)",
      }}
    >
      <Background variant="dark" />
      <ParticleField count={35} color="#FFD700" opacity={0.4} />

      {/* Studio floor with realistic shadow */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingBottom: "180px",
        }}
      >
        <div
          style={{
            width: "380px",
            height: "35px",
            borderRadius: "50%",
            background: `radial-gradient(ellipse at center, rgba(0,0,0,${shadowIntensity}) 0%, transparent 70%)`,
            filter: "blur(15px)",
          }}
        />
      </AbsoluteFill>

      {/* 3D Phone with Performance Chip Visualization */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          perspective: "1000px",
        }}
      >
        {/* Phone with 3D transforms */}
        <div
          style={{
            width: "260px",
            height: "520px",
            borderRadius: "28px",
            background: `linear-gradient(135deg, #1a1a1a, #2d3436)`,
            border: "3px solid #FFD700",
            transform: `scale(${phoneScale}) rotateY(${phoneRotationY}deg) rotateX(${phoneRotationX}deg)`,
            position: "relative",
            overflow: "hidden",
            boxShadow: `
              0 0 ${accentLight * 70}px rgba(255,215,0,0.4),
              0 0 ${keyLight * 50}px rgba(255,0,0,0.3),
              0 15px 50px rgba(0,0,0,${shadowIntensity})
            `,
          }}
        >
          {/* Screen with performance visualization */}
          <div
            style={{
              position: "absolute",
              top: "22px",
              left: "22px",
              right: "22px",
              bottom: "22px",
              borderRadius: "22px",
              background: `linear-gradient(180deg, #1a1a1a, #2d3436)`,
              opacity: 0.95,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {/* Performance graph simulation */}
            <div
              style={{
                width: "100%",
                height: "100%",
                background: `linear-gradient(180deg,
                  transparent 0%,
                  rgba(255,0,0,0.3) 30%,
                  rgba(255,215,0,0.4) 60%,
                  rgba(0,255,0,0.5) 100%)`,
                opacity: 0.8,
                transform: `scale(${interpolate(frame, [0, 90, 180], [1, 1.2, 1])})`,
              }}
            />
          </div>

          {/* Performance chip visualization */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "120px",
              height: "120px",
              borderRadius: "15px",
              background: `linear-gradient(135deg, #1a1a1a, #2d3436)`,
              border: "2px solid #FFD700",
              boxShadow: `0 0 ${chipGlow * 40}px #FFD700, inset 0 0 20px rgba(255,215,0,0.2)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Chip details */}
            <div
              style={{
                width: "80%",
                height: "80%",
                border: "1px solid #FF0000",
                borderRadius: "8px",
                opacity: 0.6,
              }}
            />
            <div
              style={{
                position: "absolute",
                width: "60%",
                height: "60%",
                border: "1px solid #00FF00",
                borderRadius: "8px",
                opacity: 0.6,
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

        {/* Performance stats with realistic typography */}
        <div
          style={{
            marginTop: "45px",
            display: "flex",
            gap: "25px",
            transform: `scale(${metricScale})`,
          }}
        >
          <div
            style={{
              textAlign: "center",
              color: "#FF0000",
              textShadow: "0 0 12px #FF0000, 0 0 25px rgba(255,0,0,0.5)",
              background: "rgba(0,0,0,0.6)",
              padding: "15px 20px",
              borderRadius: "10px",
            }}
          >
            <p style={{ fontSize: "45px", fontWeight: 900, letterSpacing: "1px" }}>3.4</p>
            <p style={{ fontSize: "16px", letterSpacing: "2px", opacity: 0.9 }}>GHz</p>
          </div>
          <div
            style={{
              textAlign: "center",
              color: "#00FF00",
              textShadow: "0 0 12px #00FF00, 0 0 25px rgba(0,255,0,0.5)",
              background: "rgba(0,0,0,0.6)",
              padding: "15px 20px",
              borderRadius: "10px",
            }}
          >
            <p style={{ fontSize: "45px", fontWeight: 900, letterSpacing: "1px" }}>12GB</p>
            <p style={{ fontSize: "16px", letterSpacing: "2px", opacity: 0.9 }}>RAM</p>
          </div>
          <div
            style={{
              textAlign: "center",
              color: "#FFD700",
              textShadow: "0 0 12px #FFD700, 0 0 25px rgba(255,215,0,0.5)",
              background: "rgba(0,0,0,0.6)",
              padding: "15px 20px",
              borderRadius: "10px",
            }}
          >
            <p style={{ fontSize: "45px", fontWeight: 900, letterSpacing: "1px" }}>512GB</p>
            <p style={{ fontSize: "16px", letterSpacing: "2px", opacity: 0.9 }}>ROM</p>
          </div>
        </div>
      </AbsoluteFill>

      {/* Realistic lighting overlay */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(135deg,
            rgba(255,215,0,${keyLight * 0.15}) 0%,
            transparent 50%,
            rgba(0,0,0,${fillLight * 0.25}) 100%)`,
          mixBlendMode: "overlay",
          pointerEvents: "none",
        }}
      />

      {/* Dynamic speed text with realistic shadows */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          paddingTop: "80px",
          opacity: interpolate(frame, [60, 120], [0, 1]),
        }}
      >
        <p
          style={{
            fontFamily: "Noto Serif SC, serif",
            fontSize: "80px",
            color: "#FF1493",
            textShadow: "0 0 25px #FF1493, 0 0 50px rgba(255,20,147,0.5)",
            fontWeight: 900,
            letterSpacing: "12px",
            transform: `rotate(${textRotation}deg) scale(${interpolate(frame, [60, 120], [0.9, 1.1])})`,
            background: "rgba(0,0,0,0.7)",
            padding: "15px 30px",
            borderRadius: "12px",
          }}
        >
          LIGHTNING
        </p>
      </AbsoluteFill>

      {/* Chapter card - Tarantino style */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "flex-start",
          paddingLeft: "100px",
          paddingBottom: "100px",
          opacity: interpolate(frame, [200, 260], [0, 1]),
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
            CHAPTER THREE
          </p>
          <p
            style={{
              fontFamily: "Noto Sans SC, sans-serif",
              fontSize: "24px",
              color: "#FFFFFF",
              marginTop: "10px",
            }}
          >
            Design That Speaks Volumes
          </p>
        </div>
      </AbsoluteFill>

      {/* Extreme close-up on performance chip */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: interpolate(frame, [140, 180], [0, 1]),
        }}
      >
        <p
          style={{
            fontFamily: "Noto Sans SC, sans-serif",
            fontSize: "60px",
            color: "#FFD700",
            textShadow: "0 0 25px #FFD700, 0 0 50px rgba(255,215,0,0.5)",
            fontWeight: 700,
            letterSpacing: "8px",
            transform: `scale(${interpolate(frame, [140, 180], [0.9, 1.2])})`,
            background: "rgba(0,0,0,0.8)",
            padding: "20px 40px",
            borderRadius: "15px",
          }}
        >
          UNSTOPPABLE
        </p>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
