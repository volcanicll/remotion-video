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

interface GameElementProps {
  label: string;
  value: string;
  color: string;
  delay: number;
}

const GameElement: React.FC<GameElementProps> = ({
  label,
  value,
  color,
  delay,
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
        alignItems: "center",
        gap: 20,
        opacity,
        transform: `scale(${scale})`,
        padding: "16px 24px",
        background: "rgba(255,255,255,0.05)",
        borderRadius: 12,
        borderLeft: `4px solid ${color}`,
      }}
    >
      <span
        style={{
          fontSize: 20,
          fontFamily: "Inter, sans-serif",
          fontWeight: 600,
          color,
          minWidth: 140,
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontSize: 20,
          fontFamily: "Inter, sans-serif",
          fontWeight: 400,
          color: "rgba(255,255,255,0.9)",
        }}
      >
        {value}
      </span>
    </div>
  );
};

export const SectionSeven: React.FC = () => {
  const gameElements = [
    { label: "愿景", value: "你如何赢", color: "#4ade80" },
    { label: "反愿景", value: "如果你输或放弃会发生什么", color: "#f87171" },
    { label: "1 年目标", value: "使命 - 你生命中唯一优先", color: "#38bdf8" },
    {
      label: "1 个月项目",
      value: "Boss 战 - 获得 XP 和战利品",
      color: "#fbbf24",
    },
    { label: "日常杠杆", value: "任务 - 解锁新机会的过程", color: "#a78bfa" },
    { label: "约束", value: "规则 - 鼓励创造力的限制", color: "#f472b6" },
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
            <SectionTitle title="VII – 把你的生活变成视频游戏" />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      {/* Quote */}
      <Sequence from={150} durationInFrames={180}>
        <FadeTransition durationInFrames={180}>
          <AbsoluteFill
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Quote
              text="追求目标带来意识中的秩序，因为一个人必须集中注意力在手头任务并暂时忘记其他一切。"
              author="Mihaly Csikszentmihalyi"
            />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      {/* Game Elements */}
      <Sequence from={330} durationInFrames={420}>
        <FadeTransition durationInFrames={420}>
          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
              padding: "0 100px",
            }}
          >
            <h2
              style={{
                fontSize: 42,
                fontFamily: "Inter, sans-serif",
                fontWeight: 700,
                color: "#ffffff",
                margin: "0 0 30px 0",
              }}
            >
              游戏的 6 个成分
            </h2>
            {gameElements.map((element, index) => (
              <GameElement
                key={index}
                label={element.label}
                value={element.value}
                color={element.color}
                delay={30 + index * 30}
              />
            ))}
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      {/* Final message */}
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
              所有这些作为一个同心圆集，像
              <span style={{ color: "#6366f1" }}> 力场</span>
              ，守护你的头脑免受干扰
            </p>
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>
    </AbsoluteFill>
  );
};
