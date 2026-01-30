import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Background } from "../../../shared/components";
import { SectionTitle } from "../../../shared/components";
import { Quote } from "../../../shared/components";
import { TextReveal } from "../../../shared/components";
import { FadeTransition } from "../../../shared/components";

export const SectionTwo: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background variant="purple" />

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
              title="II – 你没有达到你想要的位置"
              subtitle="因为你不想达到那里"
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
              text="只相信行动。生活在事件层面发生，而不是话语。相信行动。"
              author="Alfred Adler"
            />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      {/* Key Points */}
      <Sequence from={360} durationInFrames={240}>
        <FadeTransition durationInFrames={240}>
          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 50,
            }}
          >
            <TextReveal
              text="所有行为都是目标导向的"
              fontSize={56}
              color="#a78bfa"
              delay={0}
            />
            <TextReveal
              text="你向前迈一步是因为你想达到某个位置"
              fontSize={36}
              delay={40}
            />
            <TextReveal
              text="你挠鼻子是因为你想让痒消失"
              fontSize={36}
              delay={80}
            />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      {/* Unconscious Goals */}
      <Sequence from={600} durationInFrames={300}>
        <FadeTransition durationInFrames={300}>
          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 40,
              padding: "0 80px",
            }}
          >
            <TextReveal
              text="大多数时候，你的目标是无意识的"
              fontSize={48}
              color="#a78bfa"
              delay={0}
            />
            <TextReveal
              text="如果你无法停止拖延，你可能用'缺乏纪律'来合理化"
              fontSize={32}
              delay={60}
            />
            <TextReveal
              text="但实际上，你在保护自己免受完成和分享工作带来的判断"
              fontSize={32}
              color="#f472b6"
              delay={120}
            />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>
    </AbsoluteFill>
  );
};
