import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Background } from "../../../shared/components";
import { SectionTitle } from "../../../shared/components";
import { TextReveal } from "../../../shared/components";
import { NumberList } from "../../../shared/components";
import { FadeTransition } from "../../../shared/components";

export const SectionOne: React.FC = () => {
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
              title="I – 你没有达到你想要的位置"
              subtitle="因为你不是那个会达到那里的人"
            />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      {/* Two Requirements */}
      <Sequence from={180} durationInFrames={300}>
        <FadeTransition durationInFrames={300}>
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
              text="成功的两个要求："
              fontSize={42}
              color="#6366f1"
              delay={0}
            />
            <Sequence from={30}>
              <NumberList
                items={[
                  "改变你的行动来向目标进步（最不重要，二阶）",
                  "改变你是谁，这样你的行为自然跟随（最重要，一阶）",
                ]}
                startDelay={0}
                itemDelay={40}
              />
            </Sequence>
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      {/* Key Insight */}
      <Sequence from={480} durationInFrames={300}>
        <FadeTransition durationInFrames={300}>
          <AbsoluteFill
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 100px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 40,
              }}
            >
              <TextReveal
                text="健美运动员需要'磨'来吃不健康。"
                fontSize={48}
                delay={0}
              />
              <TextReveal
                text="CEO 需要强迫自己在闹钟后躺在床上。"
                fontSize={48}
                delay={30}
              />
              <TextReveal
                text="他们无法想象自己以其他方式生活。"
                fontSize={48}
                color="#6366f1"
                delay={60}
              />
            </div>
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      {/* Core Message */}
      <Sequence from={780} durationInFrames={120}>
        <FadeTransition durationInFrames={120}>
          <AbsoluteFill
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <TextReveal
              text="如果你想要生活中的特定结果，你必须在达到它很久之前就拥有创造那个结果的生活方式。"
              fontSize={40}
              delay={0}
            />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>
    </AbsoluteFill>
  );
};
