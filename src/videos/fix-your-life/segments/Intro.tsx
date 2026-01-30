import React from "react";
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Sequence,
} from "remotion";
import { Background } from "../../../shared/components";
import { ParticleField } from "../../../shared/components";
import { GlowText } from "../../../shared/components";
import { Narrator } from "../../../shared/components";
import {
  SceneWrapper,
  RotatingCube,
  UserAudio,
} from "../../../shared/components";
import { fonts } from "../../../shared/lib/fonts";

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title animation
  const titleProgress = spring({
    frame: frame - 30,
    fps,
    config: { damping: 200 },
  });

  const subtitleProgress = spring({
    frame: frame - 60,
    fps,
    config: { damping: 200 },
  });

  const authorProgress = spring({
    frame: frame - 90,
    fps,
    config: { damping: 200 },
  });

  const hookProgress = spring({
    frame: frame - 150,
    fps,
    config: { damping: 200 },
  });

  const titleOpacity = interpolate(titleProgress, [0, 1], [0, 1]);
  const titleY = interpolate(titleProgress, [0, 1], [60, 0]);

  const subtitleOpacity = interpolate(subtitleProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
  });

  const authorOpacity = interpolate(authorProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
  });

  const hookOpacity = interpolate(hookProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
  });
  const hookY = interpolate(hookProgress, [0, 1], [30, 0], {
    extrapolateLeft: "clamp",
  });

  return (
    <AbsoluteFill>
      <Background variant="gradient" />
      <ParticleField count={40} color="#6366f1" />

      {/* 3D Effect Layer */}
      <AbsoluteFill>
        <SceneWrapper cameraPosition={[0, 0, 15]}>
          <RotatingCube size={3} color="#4338ca" speed={0.5} />
        </SceneWrapper>
      </AbsoluteFill>

      {/* User Voiceover Placeholder */}
      <UserAudio src="audio/intro_voiceover.mp3" volume={0.8} />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
        }}
      >
        {/* Main Title with Glow */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            zIndex: 10,
          }}
        >
          <GlowText
            text="如何在一天内修复你的整个生活"
            fontSize={76}
            glowColor="#8b5cf6"
          />
        </div>

        {/* Subtitle */}
        <p
          style={{
            fontSize: 36,
            fontFamily: fonts.body,
            fontWeight: 600,
            color: "#a78bfa",
            margin: "20px 0 0 0",
            opacity: subtitleOpacity,
            textShadow: "0 0 20px rgba(167, 139, 250, 0.5)",
            zIndex: 10,
          }}
        >
          在 2026 年之前这样做
        </p>

        {/* Author */}
        <p
          style={{
            fontSize: 24,
            fontFamily: fonts.body,
            fontWeight: 400,
            color: "rgba(255,255,255,0.6)",
            margin: "30px 0 0 0",
            opacity: authorOpacity,
            zIndex: 10,
          }}
        >
          作者：DAN KOE
        </p>

        {/* Hook */}
        <Sequence from={150}>
          <AbsoluteFill
            style={{
              top: "auto",
              bottom: 180,
              height: "auto",
              display: "flex",
              justifyContent: "center",
              zIndex: 10,
            }}
          >
            <p
              style={{
                fontSize: 28,
                fontFamily: fonts.body,
                fontWeight: 400,
                color: "rgba(255,255,255,0.8)",
                opacity: hookOpacity,
                transform: `translateY(${hookY}px)`,
                textAlign: "center",
                maxWidth: 900,
                lineHeight: 1.5,
              }}
            >
              你很可能要放弃你的新年决心。这也没关系。
            </p>
          </AbsoluteFill>
        </Sequence>
      </AbsoluteFill>

      {/* Narrator character */}
      <Sequence from={60}>
        <Narrator speaking={frame > 60} />
      </Sequence>
    </AbsoluteFill>
  );
};
