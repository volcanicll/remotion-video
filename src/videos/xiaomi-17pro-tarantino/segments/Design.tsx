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

export const Design: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 3D phone rotation for design showcase
  const phoneRotationY = interpolate(frame, [0, 60, 120, 180], [0, 20, -15, 10]);
  const phoneRotationX = interpolate(frame, [0, 60, 120, 180], [0, -8, 5, -3]);
  const phoneScale = spring({
    frame: frame - 20,
    fps,
    config: { damping: 170 },
  });

  // Realistic reflection on surface
  const reflectionOpacity = interpolate(frame, [0, 90, 180], [0, 0.4, 0.2]);

  // Studio lighting with color temperature simulation
  const keyLight = interpolate(frame, [0, 45, 90, 135], [0.3, 0.85, 0.6, 0.7]);
  const fillLight = interpolate(frame, [0, 45, 90, 135], [0.15, 0.5, 0.3, 0.4]);
  const backLight = interpolate(frame, [0, 45, 90, 135], [0, 0.6, 0.3, 0.5]);

  // Color temperature shift (warm to cool)
  const colorTemp = interpolate(frame, [0, 90, 180], [0, 0.5, 0.2]);

  // Realistic shadow for phone
  const shadowIntensity = interpolate(frame, [0, 60, 120], [0.5, 0.8, 0.6]);

  // Design elements animation
  const designElements = spring({
    frame: frame - 60,
    fps,
    config: { damping: 180 },
  });

  // Dynamic camera movement for design showcase
  const cameraZoom = interpolate(frame, [0, 90, 180], [1, 1.2, 1.1]);
  const cameraTilt = interpolate(frame, [0, 90], [0, -2]);

  return (
    <AbsoluteFill
      style={{
        transform: `rotate(${cameraTilt}deg) scale(${cameraZoom})`,
        filter: "contrast(1.25) saturate(1.3) brightness(1.08)",
      }}
    >
      <Background variant="dark" />
      <ParticleField count={40} color="#FF1493" opacity={0.35} />

      {/* Studio floor with realistic shadow and reflection */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingBottom: "160px",
        }}
      >
        {/* Shadow */}
        <div
          style={{
            width: "360px",
            height: "30px",
            borderRadius: "50%",
            background: `radial-gradient(ellipse at center, rgba(0,0,0,${shadowIntensity}) 0%, transparent 70%)`,
            filter: "blur(12px)",
            position: "absolute",
          }}
        />
        {/* Reflection */}
        <div
          style={{
            width: "280px",
            height: "100px",
            borderRadius: "20px",
            background: `linear-gradient(180deg, rgba(255,215,0,${reflectionOpacity * 0.3}), transparent)`,
            filter: "blur(8px)",
            transform: "translateY(20px)",
          }}
        />
      </AbsoluteFill>

      {/* 3D Phone with Design Details */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          perspective: "1000px",
        }}
      >
        {/* Main phone with 3D transforms */}
        <div
          style={{
            width: "270px",
            height: "540px",
            borderRadius: "29px",
            background: `linear-gradient(135deg, #1a1a1a, #2d3436)`,
            border: "3px solid #FFD700",
            transform: `scale(${phoneScale}) rotateY(${phoneRotationY}deg) rotateX(${phoneRotationX}deg)`,
            position: "relative",
            overflow: "hidden",
            boxShadow: `
              0 0 ${backLight * 75}px rgba(255,215,0,0.4),
              0 0 ${keyLight * 55}px rgba(255,0,0,0.3),
              0 18px 55px rgba(0,0,0,${shadowIntensity})
            `,
          }}
        >
          {/* Screen with design visualization */}
          <div
            style={{
              position: "absolute",
              top: "23px",
              left: "23px",
              right: "23px",
              bottom: "23px",
              borderRadius: "23px",
              background: `linear-gradient(180deg, #FF0000, #FF1493)`,
              opacity: 0.9,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {/* Design pattern simulation */}
            <div
              style={{
                width: "100%",
                height: "100%",
                background: `radial-gradient(circle at 50% 50%, rgba(255,215,0,0.6), transparent 70%)`,
                opacity: 0.8,
                transform: `scale(${interpolate(frame, [0, 90, 180], [1, 1.3, 1.1])})`,
              }}
            />
          </div>

          {/* Camera module with realistic details */}
          <div
            style={{
              position: "absolute",
              top: "42px",
              right: "42px",
              width: "85px",
              height: "85px",
              borderRadius: "50%",
              background: "radial-gradient(circle at 35% 35%, #000, #1a1a1a)",
              border: "3px solid #FFD700",
              boxShadow: `
                0 0 12px #FFD700,
                inset 0 0 18px rgba(255,215,0,0.2)
              `,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Lens element */}
            <div
              style={{
                width: "48px",
                height: "48px",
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
              top: "110px",
              width: "7px",
              height: "58px",
              background: "#FFD700",
              borderRadius: "2px",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: "-7px",
              top: "185px",
              width: "7px",
              height: "38px",
              background: "#FFD700",
              borderRadius: "2px",
            }}
          />
        </div>

        {/* Design specs with realistic typography */}
        <div
          style={{
            marginTop: "48px",
            display: "flex",
            gap: "28px",
            transform: `scale(${designElements})`,
          }}
        >
          <div
            style={{
              textAlign: "center",
              color: "#FF0000",
              textShadow: "0 0 12px #FF0000, 0 0 25px rgba(255,0,0,0.5)",
              background: "rgba(0,0,0,0.65)",
              padding: "16px 22px",
              borderRadius: "10px",
            }}
          >
            <p style={{ fontSize: "42px", fontWeight: 900, letterSpacing: "1px" }}>7.98</p>
            <p style={{ fontSize: "16px", letterSpacing: "2px", opacity: 0.9 }}>mm THIN</p>
          </div>
          <div
            style={{
              textAlign: "center",
              color: "#00FF00",
              textShadow: "0 0 12px #00FF00, 0 0 25px rgba(0,255,0,0.5)",
              background: "rgba(0,0,0,0.65)",
              padding: "16px 22px",
              borderRadius: "10px",
            }}
          >
            <p style={{ fontSize: "42px", fontWeight: 900, letterSpacing: "1px" }}>198</p>
            <p style={{ fontSize: "16px", letterSpacing: "2px", opacity: 0.9 }}>g LIGHT</p>
          </div>
          <div
            style={{
              textAlign: "center",
              color: "#FF1493",
              textShadow: "0 0 12px #FF1493, 0 0 25px rgba(255,20,147,0.5)",
              background: "rgba(0,0,0,0.65)",
              padding: "16px 22px",
              borderRadius: "10px",
            }}
          >
            <p style={{ fontSize: "42px", fontWeight: 900, letterSpacing: "1px" }}>IP68</p>
            <p style={{ fontSize: "16px", letterSpacing: "2px", opacity: 0.9 }}>RATED</p>
          </div>
        </div>
      </AbsoluteFill>

      {/* Color palette showcase with realistic lighting */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          paddingTop: "70px",
          opacity: interpolate(frame, [80, 140], [0, 1]),
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "18px",
            transform: `scale(${interpolate(frame, [80, 140], [0.85, 1])})`,
          }}
        >
          <div
            style={{
              width: "75px",
              height: "75px",
              borderRadius: "50%",
              background: "#FF0000",
              boxShadow: "0 0 25px #FF0000, 0 0 50px rgba(255,0,0,0.4)",
              border: "2px solid rgba(255,255,255,0.3)",
            }}
          />
          <div
            style={{
              width: "75px",
              height: "75px",
              borderRadius: "50%",
              background: "#FFD700",
              boxShadow: "0 0 25px #FFD700, 0 0 50px rgba(255,215,0,0.4)",
              border: "2px solid rgba(255,255,255,0.3)",
            }}
          />
          <div
            style={{
              width: "75px",
              height: "75px",
              borderRadius: "50%",
              background: "#00FF00",
              boxShadow: "0 0 25px #00FF00, 0 0 50px rgba(0,255,0,0.4)",
              border: "2px solid rgba(255,255,255,0.3)",
            }}
          />
          <div
            style={{
              width: "75px",
              height: "75px",
              borderRadius: "50%",
              background: "#FF1493",
              boxShadow: "0 0 25px #FF1493, 0 0 50px rgba(255,20,147,0.4)",
              border: "2px solid rgba(255,255,255,0.3)",
            }}
          />
        </div>
      </AbsoluteFill>

      {/* Realistic lighting overlay with color temperature */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(135deg,
            rgba(255,215,0,${keyLight * 0.12}) 0%,
            transparent 50%,
            rgba(0,0,0,${fillLight * 0.22}) 100%)`,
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
            borderRight: "8px solid #FF0000",
            paddingRight: "30px",
            textAlign: "right",
            background: "rgba(0,0,0,0.65)",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <p
            style={{
              fontFamily: "Noto Sans SC, sans-serif",
              fontSize: "32px",
              color: "#FF0000",
              fontWeight: 700,
              letterSpacing: "3px",
            }}
          >
            CHAPTER FOUR
          </p>
          <p
            style={{
              fontFamily: "Noto Sans SC, sans-serif",
              fontSize: "24px",
              color: "#FFFFFF",
              marginTop: "10px",
            }}
          >
            The Final Chapter
          </p>
        </div>
      </AbsoluteFill>

      {/* Extreme close-up on design detail */}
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
            fontFamily: "Noto Serif SC, serif",
            fontSize: "70px",
            color: "#FFD700",
            textShadow: "0 0 30px #FFD700, 0 0 60px rgba(255,215,0,0.5)",
            fontWeight: 900,
            letterSpacing: "12px",
            transform: `scale(${interpolate(frame, [140, 180], [0.9, 1.25])})`,
            background: "rgba(0,0,0,0.8)",
            padding: "22px 44px",
            borderRadius: "16px",
          }}
        >
          MASTERPIECE
        </p>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
