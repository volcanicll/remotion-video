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
import { TextReveal } from "../../../shared/components";
import { FadeTransition } from "../../../shared/components";

const CyberneticsFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const steps = [
    "有一个目标",
    "向那个目标行动",
    "感知你在哪里",
    "比较它与目标",
    "基于反馈再次行动",
  ];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
        flexWrap: "wrap",
        maxWidth: 1200,
        padding: "0 40px",
      }}
    >
      {steps.map((step, index) => {
        const stepProgress = spring({
          frame: frame - index * 25,
          fps,
          config: { damping: 200 },
        });

        const opacity = interpolate(stepProgress, [0, 1], [0, 1], {
          extrapolateLeft: "clamp",
        });

        const scale = interpolate(stepProgress, [0, 1], [0.5, 1], {
          extrapolateLeft: "clamp",
        });

        return (
          <React.Fragment key={index}>
            <div
              style={{
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                padding: "16px 24px",
                borderRadius: 12,
                opacity,
                transform: `scale(${scale})`,
              }}
            >
              <span
                style={{
                  fontSize: 20,
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 600,
                  color: "#ffffff",
                }}
              >
                {step}
              </span>
            </div>
            {index < steps.length - 1 && (
              <span
                style={{
                  fontSize: 32,
                  color: "#6366f1",
                  opacity: interpolate(
                    spring({
                      frame: frame - (index + 1) * 25,
                      fps,
                      config: { damping: 200 },
                    }),
                    [0, 1],
                    [0, 1],
                    { extrapolateLeft: "clamp" },
                  ),
                }}
              >
                →
              </span>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export const SectionFive: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background variant="gradient" />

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
            <SectionTitle title="V – 智力是从生活中得到你想要的能力" />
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
              text="智力的唯一真正测试是你是否从生活中得到你想要的。"
              author="Naval Ravikant"
            />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      {/* Formula */}
      <Sequence from={330} durationInFrames={180}>
        <FadeTransition durationInFrames={180}>
          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 30,
            }}
          >
            <TextReveal
              text="成功的公式"
              fontSize={48}
              color="#6366f1"
              delay={0}
            />
            <TextReveal text="能动性 + 机会 + 智力" fontSize={56} delay={30} />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      {/* Cybernetics */}
      <Sequence from={510} durationInFrames={240}>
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
            <h2
              style={{
                fontSize: 42,
                fontFamily: "Inter, sans-serif",
                fontWeight: 700,
                color: "#6366f1",
                margin: 0,
              }}
            >
              控制论：得到你想要的艺术
            </h2>
            <CyberneticsFlow />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      {/* Key insight */}
      <Sequence from={750} durationInFrames={150}>
        <FadeTransition durationInFrames={150}>
          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
            }}
          >
            <TextReveal
              text="高智力是迭代、坚持和理解大局的能力"
              fontSize={36}
              delay={0}
            />
            <TextReveal
              text="低智力的标志是无法从错误中学习"
              fontSize={36}
              color="#f87171"
              delay={40}
            />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>
    </AbsoluteFill>
  );
};
