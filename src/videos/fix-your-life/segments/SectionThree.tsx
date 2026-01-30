import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  spring,
  useVideoConfig,
  interpolate,
} from "remotion";
import { Background } from "../../../shared/components";
import { SectionTitle } from "../../../shared/components";
import { Quote } from "../../../shared/components";
import { FadeTransition } from "../../../shared/components";

const IdentityStep: React.FC<{
  number: number;
  text: string;
  delay: number;
}> = ({ number, text, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 200 },
  });

  const opacity = interpolate(progress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
  });

  const x = interpolate(progress, [0, 1], [-40, 0], {
    extrapolateLeft: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        opacity,
        transform: `translateX(${x}px)`,
      }}
    >
      <span
        style={{
          fontSize: 24,
          fontFamily: "Inter, sans-serif",
          fontWeight: 700,
          color: "#ec4899",
          minWidth: 36,
        }}
      >
        {number}.
      </span>
      <span
        style={{
          fontSize: 22,
          fontFamily: "Inter, sans-serif",
          fontWeight: 400,
          color: "#ffffff",
          lineHeight: 1.4,
        }}
      >
        {text}
      </span>
    </div>
  );
};

export const SectionThree: React.FC = () => {
  const identitySteps = [
    "你想实现一个目标",
    "你通过那个目标的镜头感知现实",
    "你只注意到允许你实现目标的信息和想法",
    "你向那个目标行动并收到反馈",
    "你重复行为直到它变得自动和无意识",
    "那个行为成为你认为你是谁的一部分",
    "你捍卫你的身份以维持心理一致性",
    "你的身份塑造新目标，重启循环",
  ];

  return (
    <AbsoluteFill>
      <Background variant="gradient" />

      {/* Section Title */}
      <Sequence durationInFrames={180}>
        <FadeTransition durationInFrames={180}>
          <AbsoluteFill
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <SectionTitle
              title="III – 你没有达到你想要的位置"
              subtitle="因为你害怕达到那里"
            />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      {/* Quote */}
      <Sequence from={180} durationInFrames={180}>
        <FadeTransition durationInFrames={180}>
          <AbsoluteFill
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Quote
              text="如果你坚定相信那个想法是真的，它对你有和催眠师的话对被催眠对象一样的力量。"
              author="Maxwell Maltz"
            />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      {/* Identity Anatomy */}
      <Sequence from={360} durationInFrames={420}>
        <FadeTransition durationInFrames={420}>
          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
              padding: "40px 100px",
            }}
          >
            <h2
              style={{
                fontSize: 42,
                fontFamily: "Inter, sans-serif",
                fontWeight: 700,
                color: "#ec4899",
                margin: "0 0 30px 0",
              }}
            >
              身份的解剖
            </h2>
            {identitySteps.map((step, index) => (
              <IdentityStep
                key={index}
                number={index + 1}
                text={step}
                delay={30 + index * 25}
              />
            ))}
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      {/* Break the cycle */}
      <Sequence from={780} durationInFrames={120}>
        <FadeTransition durationInFrames={120}>
          <AbsoluteFill
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 100px",
            }}
          >
            <p
              style={{
                fontSize: 40,
                fontFamily: "Inter, sans-serif",
                fontWeight: 600,
                color: "#ffffff",
                textAlign: "center",
                lineHeight: 1.5,
              }}
            >
              你必须在步骤 6 和 7 之间
              <span style={{ color: "#ec4899" }}> 打破循环</span>
            </p>
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>
    </AbsoluteFill>
  );
};
