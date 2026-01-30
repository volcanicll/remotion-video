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
import { TypewriterText } from "../../../shared/components";
import { fonts } from "../../../shared/lib/fonts";

export const BasicUsage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Split screen reveal
  const splitProgress = spring({
    frame: frame - 30,
    fps,
    config: { damping: 200 },
  });

  const splitOffset = interpolate(splitProgress, [0, 1], [1000, 0]);

  return (
    <AbsoluteFill>
      <Background variant="dark" />

      <Sequence durationInFrames={120}>
        <AbsoluteFill style={{ justifyContent: "center", top: -300 }}>
          <SectionTitle title="初始化" subtitle="两种认证方式" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={60}>
        <AbsoluteFill style={{ flexDirection: "row" }}>
          {/* Method 1: Web Login */}
          <div
            style={{
              flex: 1,
              height: "100%",
              background: "rgba(255,255,255,0.05)",
              borderRight: "1px solid rgba(255,255,255,0.1)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 30,
              transform: `translateX(-${splitOffset}px)`,
            }}
          >
            <div style={{ fontSize: 80 }}>🌐</div>
            <h2
              style={{
                fontFamily: fonts.title,
                fontSize: 40,
                color: "#ffffff",
              }}
            >
              网页认证
            </h2>
            <div
              style={{
                background: "#2d2d2d",
                padding: "20px 40px",
                borderRadius: 12,
              }}
            >
              <TypewriterText
                text="claude auth login"
                fontSize={24}
                color="#fbbf24"
                delay={30}
                showCursor={frame < 300}
              />
            </div>
            <p
              style={{
                fontFamily: fonts.body,
                color: "rgba(255,255,255,0.6)",
                fontSize: 20,
              }}
            >
              适合个人开发者
            </p>
          </div>

          {/* Method 2: API Key */}
          <div
            style={{
              flex: 1,
              height: "100%",
              background: "rgba(0,0,0,0.2)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 30,
              transform: `translateX(${splitOffset}px)`,
            }}
          >
            <div style={{ fontSize: 80 }}>🔑</div>
            <h2
              style={{
                fontFamily: fonts.title,
                fontSize: 40,
                color: "#ffffff",
              }}
            >
              API Keys
            </h2>
            <div
              style={{
                background: "#2d2d2d",
                padding: "20px 40px",
                borderRadius: 12,
              }}
            >
              <TypewriterText
                text="export ANTHROPIC_API_KEY=sk-..."
                fontSize={24}
                color="#4ade80"
                delay={60}
                showCursor={frame >= 300}
              />
            </div>
            <p
              style={{
                fontFamily: fonts.body,
                color: "rgba(255,255,255,0.6)",
                fontSize: 20,
              }}
            >
              适合脚本集成
            </p>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Init Command */}
      <Sequence from={540}>
        <AbsoluteFill
          style={{
            alignItems: "center",
            justifyContent: "flex-end",
            paddingBottom: 150,
          }}
        >
          <div
            style={{
              background: "#1e1e1e",
              padding: "30px 60px",
              borderRadius: 16,
              border: "1px solid #d946ef",
              boxShadow: "0 0 50px rgba(217, 70, 239, 0.3)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
            }}
          >
            <TypewriterText
              text="claude init"
              fontSize={48}
              color="#ffffff"
              delay={0}
            />
            <span
              style={{ fontFamily: fonts.body, color: "#9ca3af", fontSize: 20 }}
            >
              自动分析项目结构
            </span>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
