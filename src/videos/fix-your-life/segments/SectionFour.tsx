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
import { FadeTransition } from "../../../shared/components";

interface StageCardProps {
  number: number;
  title: string;
  description: string;
  delay: number;
  color: string;
}

const StageCard: React.FC<StageCardProps> = ({
  number,
  title,
  description,
  delay,
  color,
}) => {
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

  const scale = interpolate(progress, [0, 1], [0.8, 1], {
    extrapolateLeft: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 12,
        opacity,
        transform: `scale(${scale})`,
        padding: "8px 0",
      }}
    >
      <span
        style={{
          fontSize: 18,
          fontFamily: "Inter, sans-serif",
          fontWeight: 700,
          color,
          minWidth: 28,
        }}
      >
        {number}.
      </span>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <span
          style={{
            fontSize: 20,
            fontFamily: "Inter, sans-serif",
            fontWeight: 600,
            color,
          }}
        >
          {title}
        </span>
        <span
          style={{
            fontSize: 16,
            fontFamily: "Inter, sans-serif",
            fontWeight: 400,
            color: "rgba(255,255,255,0.7)",
            lineHeight: 1.4,
          }}
        >
          {description}
        </span>
      </div>
    </div>
  );
};

export const SectionFour: React.FC = () => {
  const stages = [
    { title: "冲动", description: "冲动和行动之间没有分离", color: "#f87171" },
    {
      title: "自我保护",
      description: "世界是危险的，学会照顾自己",
      color: "#fb923c",
    },
    {
      title: "顺从",
      description: "你是你的群体，它的规则感觉像现实",
      color: "#facc15",
    },
    {
      title: "自我意识",
      description: "你注意到有不匹配外在的内在生活",
      color: "#a3e635",
    },
    {
      title: "尽责",
      description: "建立自己的原则系统并对自己负责",
      color: "#4ade80",
    },
    {
      title: "个人主义",
      description: "看到原则被上下文塑造",
      color: "#2dd4bf",
    },
    {
      title: "战略家",
      description: "在系统中工作同时意识到自己参与其中",
      color: "#38bdf8",
    },
    {
      title: "结构意识",
      description: "所有框架都是有用的虚构",
      color: "#818cf8",
    },
    {
      title: "统一",
      description: "自我和生活之间的分离溶解",
      color: "#c084fc",
    },
  ];

  return (
    <AbsoluteFill>
      <Background variant="dark" />

      {/* Section Title */}
      <Sequence durationInFrames={150}>
        <FadeTransition durationInFrames={150}>
          <AbsoluteFill
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <SectionTitle
              title="IV – 你想要的生活"
              subtitle="存在于特定心灵层面"
            />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      {/* 9 Stages */}
      <Sequence from={150} durationInFrames={600}>
        <FadeTransition durationInFrames={600}>
          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px 80px",
            }}
          >
            <h2
              style={{
                fontSize: 36,
                fontFamily: "Inter, sans-serif",
                fontWeight: 700,
                color: "#ffffff",
                margin: "0 0 20px 0",
              }}
            >
              自我发展的 9 个阶段
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "8px 60px",
                maxWidth: 1400,
              }}
            >
              {stages.map((stage, index) => (
                <StageCard
                  key={index}
                  number={index + 1}
                  title={stage.title}
                  description={stage.description}
                  color={stage.color}
                  delay={20 + index * 30}
                />
              ))}
            </div>
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      {/* Conclusion */}
      <Sequence from={750} durationInFrames={150}>
        <FadeTransition durationInFrames={150}>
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
                fontWeight: 500,
                color: "#ffffff",
                textAlign: "center",
                lineHeight: 1.5,
              }}
            >
              你在什么阶段并不重要，因为
              <span style={{ color: "#a78bfa" }}>
                {" "}
                通过任何阶段都遵循一个模式
              </span>
            </p>
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>
    </AbsoluteFill>
  );
};
