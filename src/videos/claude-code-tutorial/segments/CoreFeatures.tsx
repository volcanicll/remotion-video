import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Background } from "../../../shared/components";
import { TypewriterText } from "../../../shared/components";
import { fonts } from "../../../shared/lib/fonts";
import { FadeTransition } from "../../../shared/components";

const CommandExample: React.FC<{
  title: string;
  command: string;
  desc: string;
  icon: string;
  color: string;
}> = ({ title, command, desc, icon, color }) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
        background: "rgba(255,255,255,0.05)",
        padding: 40,
        borderRadius: 16,
        borderLeft: `6px solid ${color}`,
        width: 1000,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <span style={{ fontSize: 40 }}>{icon}</span>
        <h3
          style={{
            fontFamily: fonts.title,
            fontSize: 36,
            color: "#ffffff",
            margin: 0,
          }}
        >
          {title}
        </h3>
      </div>

      <div style={{ background: "#1e1e1e", padding: 24, borderRadius: 8 }}>
        <TypewriterText text={command} fontSize={28} color={color} delay={20} />
      </div>

      <p
        style={{
          fontFamily: fonts.body,
          fontSize: 24,
          color: "rgba(255,255,255,0.7)",
          margin: 0,
        }}
      >
        {desc}
      </p>
    </div>
  );
};

export const CoreFeatures: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background variant="purple" />

      <Sequence durationInFrames={900}>
        <FadeTransition durationInFrames={90}>
          <AbsoluteFill
            style={{ justifyContent: "center", alignItems: "center" }}
          >
            <CommandExample
              title="文件整理"
              icon="📂"
              command="Sort all images in ./photos by date into YYYY-MM folders"
              desc="Claude 会调用文件系统工具，自动识别日期并移动文件"
              color="#f472b6"
            />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      <Sequence from={900} durationInFrames={900}>
        <FadeTransition durationInFrames={90}>
          <AbsoluteFill
            style={{ justifyContent: "center", alignItems: "center" }}
          >
            <CommandExample
              title="联网搜索"
              icon="🔍"
              command="Search for recent discussions about DeepSeek v3 benchmarks"
              desc="自动查询 Google/Bing，总结最新技术动态"
              color="#60a5fa"
            />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>

      <Sequence from={1800}>
        <FadeTransition durationInFrames={90}>
          <AbsoluteFill
            style={{ justifyContent: "center", alignItems: "center" }}
          >
            <CommandExample
              title="代码重构"
              icon="💻"
              command="Refactor this component to use Tailwind CSS"
              desc="理解现有代码风格，智能重写 CSS 逻辑"
              color="#a78bfa"
            />
          </AbsoluteFill>
        </FadeTransition>
      </Sequence>
    </AbsoluteFill>
  );
};
