import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { Background } from "../../../shared/components";
import { SectionTitle } from "../../../shared/components";
import { fonts } from "../../../shared/lib/fonts";
import { ParticleField } from "../../../shared/components";

export const ProTips: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tips = [
    {
      title: "CLAUDE.md",
      desc: "项目上下文文件 - 定义规范和常用命令",
      color: "#fbbf24",
    },
    {
      title: "Plan Mode",
      desc: "--permission-mode plan (只读思考模式)",
      color: "#10b981",
    },
  ];

  return (
    <AbsoluteFill>
      <Background variant="dark" />
      <ParticleField color="#ffffff" count={30} />

      <Sequence durationInFrames={120}>
        <AbsoluteFill style={{ justifyContent: "center", top: -300 }}>
          <SectionTitle title="进阶技巧" subtitle="像专家一样使用" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={60}>
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 60,
          }}
        >
          {tips.map((tip, index) => {
            const delay = index * 300; // Stagger entrance
            const currentTipFrame = frame - 60 - delay;

            const progress = spring({
              frame: currentTipFrame,
              fps,
              config: { damping: 200 },
            });

            const opacity = interpolate(progress, [0, 1], [0, 1]);
            const translateX = interpolate(
              progress,
              [0, 1],
              [index % 2 === 0 ? -100 : 100, 0],
            );

            return (
              <div
                key={index}
                style={{
                  opacity,
                  transform: `translateX(${translateX}px)`,
                  background: "rgba(255,255,255,0.05)",
                  padding: "30px 50px",
                  borderRadius: 16,
                  borderLeft: `8px solid ${tip.color}`,
                  width: 900,
                }}
              >
                <h3
                  style={{
                    fontFamily: fonts.title,
                    fontSize: 40,
                    color: tip.color,
                    margin: "0 0 10px 0",
                  }}
                >
                  {tip.title}
                </h3>
                <p
                  style={{
                    fontFamily: fonts.body,
                    fontSize: 28,
                    color: "rgba(255,255,255,0.8)",
                    margin: 0,
                  }}
                >
                  {tip.desc}
                </p>
              </div>
            );
          })}
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
