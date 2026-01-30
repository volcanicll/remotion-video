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
import { TextReveal } from "../../../shared/components";
import { FadeTransition } from "../../../shared/components";

const TimeBlock: React.FC<{
  time: string;
  title: string;
  description: string;
  color: string;
  delay: number;
}> = ({ time, title, description, color, delay }) => {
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

  const y = interpolate(progress, [0, 1], [40, 0], {
    extrapolateLeft: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 24,
        opacity,
        transform: `translateY(${y}px)`,
        padding: "20px 0",
      }}
    >
      <div
        style={{
          background: color,
          padding: "12px 20px",
          borderRadius: 8,
          minWidth: 100,
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontSize: 18,
            fontFamily: "Inter, sans-serif",
            fontWeight: 700,
            color: "#ffffff",
          }}
        >
          {time}
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span
          style={{
            fontSize: 28,
            fontFamily: "Inter, sans-serif",
            fontWeight: 600,
            color: "#ffffff",
          }}
        >
          {title}
        </span>
        <span
          style={{
            fontSize: 20,
            fontFamily: "Inter, sans-serif",
            fontWeight: 400,
            color: "rgba(255,255,255,0.7)",
            lineHeight: 1.4,
            maxWidth: 800,
          }}
        >
          {description}
        </span>
      </div>
    </div>
  );
};

const ThreePhases: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phases = [
    { title: "不协调", desc: "感觉不属于当前生活", color: "#f87171" },
    { title: "不确定", desc: "不知道接下来什么", color: "#fbbf24" },
    { title: "发现", desc: "6个月内做出6年进步", color: "#4ade80" },
  ];

  return (
    <div
      style={{
        display: "flex",
        gap: 40,
        justifyContent: "center",
      }}
    >
      {phases.map((phase, index) => {
        const progress = spring({
          frame: frame - index * 30,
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
            key={index}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
              opacity,
              transform: `scale(${scale})`,
            }}
          >
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: phase.color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 32,
                fontWeight: 700,
                color: "#000",
              }}
            >
              {index + 1}
            </div>
            <span
              style={{
                fontSize: 24,
                fontFamily: "Inter, sans-serif",
                fontWeight: 600,
                color: phase.color,
              }}
            >
              {phase.title}
            </span>
            <span
              style={{
                fontSize: 16,
                fontFamily: "Inter, sans-serif",
                color: "rgba(255,255,255,0.7)",
                textAlign: "center",
                maxWidth: 200,
              }}
            >
              {phase.desc}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export const SectionSix: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background variant="purple" />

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
              title="VI – 如何发射到一个完全新的生活"
              subtitle="在 1 天内"
            />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      {/* Three Phases */}
      <Sequence from={150} durationInFrames={240}>
        <FadeTransition durationInFrames={240}>
          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 40,
            }}
          >
            <TextReveal
              text="身份转变的 3 个阶段"
              fontSize={42}
              color="#a78bfa"
              delay={0}
            />
            <Sequence from={30}>
              <ThreePhases />
            </Sequence>
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      {/* Protocol Overview */}
      <Sequence from={390} durationInFrames={300}>
        <FadeTransition durationInFrames={300}>
          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
              padding: "0 80px",
            }}
          >
            <h2
              style={{
                fontSize: 42,
                fontFamily: "Inter, sans-serif",
                fontWeight: 700,
                color: "#a78bfa",
                margin: "0 0 20px 0",
              }}
            >
              一天协议
            </h2>
            <TimeBlock
              time="早上"
              title="心理挖掘"
              description="创建愿景与反愿景，揭示隐藏动机"
              color="#f87171"
              delay={30}
            />
            <TimeBlock
              time="全天"
              title="中断自动驾驶"
              description="用提醒打破无意识模式"
              color="#fbbf24"
              delay={60}
            />
            <TimeBlock
              time="晚上"
              title="合成洞见"
              description="整合发现，创建目标镜头"
              color="#4ade80"
              delay={90}
            />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      {/* Key Message */}
      <Sequence from={690} durationInFrames={120}>
        <FadeTransition durationInFrames={120}>
          <AbsoluteFill
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 100px",
            }}
          >
            <TextReveal
              text="通过简单但往往痛苦的质疑行为，深入你的头脑"
              fontSize={40}
              delay={0}
            />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>
    </AbsoluteFill>
  );
};
