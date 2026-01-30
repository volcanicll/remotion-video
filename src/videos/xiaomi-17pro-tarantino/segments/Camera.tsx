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

export const Camera: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 3D phone rotation for product photography
  const phoneRotationY = interpolate(frame, [0, 90, 180], [0, 25, -15]);
  const phoneRotationX = interpolate(frame, [0, 90, 180], [0, -10, 5]);
  const phoneScale = spring({
    frame: frame - 20,
    fps,
    config: { damping: 180 },
  });

  // Studio lighting simulation
  const keyLight = interpolate(frame, [0, 60, 120], [0.3, 0.9, 0.6]);
  const fillLight = interpolate(frame, [0, 60, 120], [0.1, 0.4, 0.2]);
  const backLight = interpolate(frame, [0, 60, 120], [0, 0.6, 0.3]);

  // Camera lens zoom with realistic motion
  const lensZoom = interpolate(frame, [0, 45, 90, 135], [1, 1.4, 1.2, 1.3]);

  // Dutch tilt for dramatic effect
  const dutchTilt = interpolate(frame, [0, 90], [0, -8]);

  // Realistic shadow intensity
  const shadowIntensity = interpolate(frame, [0, 60, 120], [0.5, 0.8, 0.6]);

  return (
    <AbsoluteFill
      style={{
        transform: `rotate(${dutchTilt}deg)`,
        filter: "contrast(1.25) saturate(1.2) brightness(1.05)",
      }}
    >
      <Background variant="dark" />
      <ParticleField count={30} color="#FF0000" opacity={0.3} />

      {/* Studio floor with realistic shadow */}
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
            height: "40px",
            borderRadius: "50%",
            background: `radial-gradient(ellipse at center, rgba(0,0,0,${shadowIntensity}) 0%, transparent 70%)`,
            filter: "blur(20px)",
          }}
        />
      </AbsoluteFill>

      {/* 3D Phone Model with Studio Lighting */}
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
            width: "280px",
            height: "560px",
            borderRadius: "30px",
            background: `linear-gradient(135deg, #1a1a1a, #2d3436)`,
            border: "3px solid #FFD700",
            transform: `scale(${phoneScale}) rotateY(${phoneRotationY}deg) rotateX(${phoneRotationX}deg)`,
            position: "relative",
            overflow: "hidden",
            boxShadow: `
              0 0 ${backLight * 80}px rgba(255,0,0,0.4),
              0 0 ${keyLight * 60}px rgba(255,215,0,0.3),
              0 20px 60px rgba(0,0,0,${shadowIntensity})
            `,
          }}
        >
          {/* Screen with dynamic content */}
          <div
            style={{
              position: "absolute",
              top: "25px",
              left: "25px",
              right: "25px",
              bottom: "25px",
              borderRadius: "25px",
              background: `linear-gradient(180deg, #FF0000, #FF1493)`,
              opacity: 0.9,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {/* Camera preview simulation */}
            <div
              style={{
                width: "100%",
                height: "100%",
                background: `radial-gradient(circle at 30% 30%, #FFD700, #FF0000)`,
                opacity: 0.8,
                transform: `scale(${lensZoom})`,
                transition: "transform 0.3s ease",
              }}
            />
          </div>

          {/* Camera module with realistic details */}
          <div
            style={{
              position: "absolute",
              top: "40px",
              right: "40px",
              width: "90px",
              height: "90px",
              borderRadius: "50%",
              background: "radial-gradient(circle at 35% 35%, #000, #1a1a1a)",
              border: "3px solid #FFD700",
              boxShadow: `
                0 0 15px #FFD700,
                inset 0 0 20px rgba(255,215,0,0.2)
              `,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Lens element */}
            <div
              style={{
                width: "50px",
                height: "50px",
                borderRadius: "50%",
                background: "radial-gradient(circle at 40% 40%, #4a0000, #000)",
                border: "2px solid #FF0000",
                boxShadow: "inset 0 0 10px rgba(255,0,0,0.5)",
              }}
            />
          </div>

          {/* Side button details */}
          <div
            style={{
              position: "absolute",
              right: "-8px",
              top: "120px",
              width: "8px",
              height: "60px",
              background: "#FFD700",
              borderRadius: "2px",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: "-8px",
              top: "200px",
              width: "8px",
              height: "40px",
              background: "#FFD700",
              borderRadius: "2px",
            }}
          />
        </div>

        {/* Camera specs with realistic typography */}
        <div
          style={{
            marginTop: "50px",
            display: "flex",
            gap: "30px",
            transform: `scale(${phoneScale})`,
          }}
        >
          <div
            style={{
              textAlign: "center",
              color: "#FF0000",
              textShadow: "0 0 15px #FF0000, 0 0 30px rgba(255,0,0,0.5)",
            }}
          >
            <p style={{ fontSize: "50px", fontWeight: 900, letterSpacing: "2px" }}>200MP</p>
            <p style={{ fontSize: "18px", letterSpacing: "3px", opacity: 0.9 }}>MAIN SENSOR</p>
          </div>
          <div
            style={{
              textAlign: "center",
              color: "#FFD700",
              textShadow: "0 0 15px #FFD700, 0 0 30px rgba(255,215,0,0.5)",
            }}
          >
            <p style={{ fontSize: "50px", fontWeight: 900, letterSpacing: "2px" }}>8K</p>
            <p style={{ fontSize: "18px", letterSpacing: "3px", opacity: 0.9 }}>VIDEO</p>
          </div>
          <div
            style={{
              textAlign: "center",
              color: "#00FF00",
              textShadow: "0 0 15px #00FF00, 0 0 30px rgba(0,255,0,0.5)",
            }}
          >
            <p style={{ fontSize: "50px", fontWeight: 900, letterSpacing: "2px" }}>f/1.4</p>
            <p style={{ fontSize: "18px", letterSpacing: "3px", opacity: 0.9 }}>APERTURE</p>
          </div>
        </div>
      </AbsoluteFill>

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

      {/* Chapter card - Tarantino style */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "flex-end",
          paddingRight: "100px",
          paddingBottom: "100px",
          opacity: interpolate(frame, [200, 260], [0, 1]),
        }}
      >
        <div
          style={{
            borderRight: "8px solid #00FF00",
            paddingRight: "30px",
            textAlign: "right",
            background: "rgba(0,0,0,0.5)",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <p
            style={{
              fontFamily: "Noto Sans SC, sans-serif",
              fontSize: "32px",
              color: "#00FF00",
              fontWeight: 700,
              letterSpacing: "3px",
            }}
          >
            CHAPTER TWO
          </p>
          <p
            style={{
              fontFamily: "Noto Sans SC, sans-serif",
              fontSize: "24px",
              color: "#FFFFFF",
              marginTop: "10px",
            }}
          >
            Performance Beyond Imagination
          </p>
        </div>
      </AbsoluteFill>

      {/* Extreme close-up on camera module */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: interpolate(frame, [120, 180], [0, 1]),
        }}
      >
        <p
          style={{
            fontFamily: "Noto Serif SC, serif",
            fontSize: "70px",
            color: "#FF0000",
            textShadow: "0 0 30px #FF0000, 0 0 60px rgba(255,0,0,0.5)",
            fontWeight: 900,
            letterSpacing: "10px",
            transform: `scale(${interpolate(frame, [120, 180], [0.9, 1.2])})`,
            background: "rgba(0,0,0,0.7)",
            padding: "20px 40px",
            borderRadius: "15px",
          }}
        >
          EVERY DETAIL
        </p>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
