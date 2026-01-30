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

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 3D phone rotation for final showcase
  const phoneRotationY = interpolate(frame, [0, 105, 210], [0, 25, -15]);
  const phoneRotationX = interpolate(frame, [0, 105, 210], [0, -10, 5]);
  const phoneScale = spring({
    frame: frame - 20,
    fps,
    config: { damping: 160 },
  });

  // Dramatic final zoom
  const finalZoom = interpolate(frame, [0, 210], [1, 1.5]);

  // Studio lighting for outro
  const keyLight = interpolate(frame, [0, 105, 210], [0.3, 0.8, 0.5]);
  const fillLight = interpolate(frame, [0, 105, 210], [0.15, 0.5, 0.25]);
  const backLight = interpolate(frame, [0, 105, 210], [0, 0.7, 0.4]);

  // Realistic shadow
  const shadowIntensity = interpolate(frame, [0, 105, 210], [0.5, 0.8, 0.6]);

  // Text entrance with dramatic spring
  const textEntrance = spring({
    frame: frame - 30,
    fps,
    config: { damping: 150 },
  });

  // Call to action pulse
  const ctaPulse = interpolate(frame, [0, 60, 120, 180], [1, 1.1, 1, 1.1]);

  // Chapter cards animation
  const chapterOpacity = interpolate(frame, [0, 60], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        transform: `scale(${finalZoom})`,
        filter: "contrast(1.3) saturate(1.2) brightness(1.08)",
      }}
    >
      <Background variant="gradient" />
      <ParticleField count={70} color="#FF0000" opacity={0.35} />

      {/* Studio floor shadow */}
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
            height: "32px",
            borderRadius: "50%",
            background: `radial-gradient(ellipse at center, rgba(0,0,0,${shadowIntensity}) 0%, transparent 70%)`,
            filter: "blur(12px)",
          }}
        />
      </AbsoluteFill>

      {/* 3D Phone for Outro */}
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
            width: "260px",
            height: "520px",
            borderRadius: "28px",
            background: `linear-gradient(135deg, #1a1a1a, #2d3436)`,
            border: "3px solid #FFD700",
            transform: `scale(${phoneScale}) rotateY(${phoneRotationY}deg) rotateX(${phoneRotationX}deg)`,
            position: "relative",
            overflow: "hidden",
            boxShadow: `
              0 0 ${backLight * 75}px rgba(255,0,0,0.4),
              0 0 ${keyLight * 55}px rgba(255,215,0,0.3),
              0 18px 55px rgba(0,0,0,${shadowIntensity})
            `,
          }}
        >
          {/* Screen with final animation */}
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
            {/* Final animation */}
            <div
              style={{
                width: "100%",
                height: "100%",
                background: `radial-gradient(circle at 50% 50%, rgba(255,215,0,0.7), transparent 70%)`,
                opacity: 0.8,
                transform: `scale(${interpolate(frame, [0, 105, 210], [1, 1.3, 1.1])})`,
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

      {/* Final dramatic title */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${textEntrance})`,
        }}
      >
        <h1
          style={{
            fontFamily: "Noto Serif SC, serif",
            fontSize: "100px",
            color: "#FF0000",
            textShadow: "0 0 40px #FF0000, 0 0 80px #FF0000",
            fontWeight: 900,
            letterSpacing: "12px",
            marginBottom: "30px",
          }}
        >
          XIAOMI 17 PRO
        </h1>
        <h2
          style={{
            fontFamily: "Noto Sans SC, sans-serif",
            fontSize: "60px",
            color: "#FFD700",
            textShadow: "0 0 25px #FFD700",
            fontWeight: 700,
            letterSpacing: "8px",
          }}
        >
          THE CINEMATIC EXPERIENCE
        </h2>
      </AbsoluteFill>

      {/* Call to action with pulse effect */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingBottom: "150px",
          opacity: interpolate(frame, [60, 120], [0, 1]),
        }}
      >
        <div
          style={{
            transform: `scale(${ctaPulse})`,
            padding: "30px 60px",
            border: "5px solid #00FF00",
            borderRadius: "15px",
            background: "rgba(0, 255, 0, 0.1)",
            boxShadow: "0 0 40px #00FF00",
          }}
        >
          <p
            style={{
              fontFamily: "Noto Sans SC, sans-serif",
              fontSize: "48px",
              color: "#00FF00",
              fontWeight: 700,
              letterSpacing: "6px",
              textShadow: "0 0 20px #00FF00",
            }}
          >
            AVAILABLE NOW
          </p>
        </div>
      </AbsoluteFill>

      {/* Chapter cards - Tarantino style */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingLeft: "100px",
          opacity: chapterOpacity,
        }}
      >
        <div
          style={{
            borderLeft: "8px solid #FF0000",
            paddingLeft: "30px",
            marginBottom: "30px",
            background: "rgba(0,0,0,0.6)",
            padding: "15px",
            borderRadius: "8px",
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

        <div
          style={{
            borderLeft: "8px solid #00FF00",
            paddingLeft: "30px",
            marginBottom: "30px",
            background: "rgba(0,0,0,0.6)",
            padding: "15px",
            borderRadius: "8px",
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

        <div
          style={{
            borderLeft: "8px solid #FFD700",
            paddingLeft: "30px",
            marginBottom: "30px",
            background: "rgba(0,0,0,0.6)",
            padding: "15px",
            borderRadius: "8px",
          }}
        >
          <p
            style={{
              fontFamily: "Noto Sans SC, sans-serif",
              fontSize: "32px",
              color: "#FFD700",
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

        <div
          style={{
            borderLeft: "8px solid #FF1493",
            paddingLeft: "30px",
            background: "rgba(0,0,0,0.6)",
            padding: "15px",
            borderRadius: "8px",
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

      {/* Final dramatic text */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: interpolate(frame, [150, 210], [0, 1]),
        }}
      >
        <p
          style={{
            fontFamily: "Noto Serif SC, serif",
            fontSize: "80px",
            color: "#FF1493",
            textShadow: "0 0 40px #FF1493",
            fontWeight: 900,
            letterSpacing: "15px",
            transform: `scale(${interpolate(frame, [150, 210], [0.8, 1.4])})`,
            background: "rgba(0,0,0,0.8)",
            padding: "20px 40px",
            borderRadius: "15px",
          }}
        >
          THE END
        </p>
      </AbsoluteFill>

      {/* Copyright/branding */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "flex-end",
          paddingRight: "50px",
          paddingBottom: "50px",
          opacity: interpolate(frame, [240, 300], [0, 1]),
        }}
      >
        <p
          style={{
            fontFamily: "Noto Sans SC, sans-serif",
            fontSize: "24px",
            color: "#FFFFFF",
            opacity: 0.7,
            letterSpacing: "3px",
            background: "rgba(0,0,0,0.5)",
            padding: "10px 20px",
            borderRadius: "8px",
          }}
        >
          XIAOMI © 2026
        </p>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
