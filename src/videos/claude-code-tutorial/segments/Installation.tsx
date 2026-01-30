import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Sequence,
} from "remotion";
import { Background } from "../../../shared/components";
import { SectionTitle } from "../../../shared/components";
import { TypewriterText } from "../../../shared/components";
import { fonts } from "../../../shared/lib/fonts";

export const Installation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const windowProgress = spring({
    frame: frame - 30,
    fps,
    config: { damping: 200 },
  });

  const scale = interpolate(windowProgress, [0, 1], [0.8, 1]);
  const opacity = interpolate(windowProgress, [0, 1], [0, 1]);

  return (
    <AbsoluteFill>
      <Background variant="gradient" />

      <Sequence durationInFrames={150}>
        <AbsoluteFill style={{ justifyContent: "center", top: -150 }}>
          <SectionTitle title="安装" subtitle="只需一行命令" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={60}>
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Terminal Window */}
          <div
            style={{
              width: 1200,
              height: 400,
              background: "#1e1e1e",
              borderRadius: 12,
              boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
              border: "1px solid #333",
              overflow: "hidden",
              opacity,
              transform: `scale(${scale})`,
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Window Header */}
            <div
              style={{
                height: 40,
                background: "#2d2d2d",
                display: "flex",
                alignItems: "center",
                padding: "0 16px",
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: "#ff5f56",
                }}
              />
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: "#ffbd2e",
                }}
              />
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: "#27c93f",
                }}
              />
              <div
                style={{
                  flex: 1,
                  textAlign: "center",
                  color: "#999",
                  fontSize: 14,
                  fontFamily: "monospace",
                }}
              >
                zsh
              </div>
            </div>

            {/* Terminal Body */}
            <div style={{ padding: 30, flex: 1 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <span
                  style={{
                    color: "#27c93f",
                    fontSize: 28,
                    fontFamily: "monospace",
                  }}
                >
                  ➜
                </span>
                <span
                  style={{
                    color: "#6366f1",
                    fontSize: 28,
                    fontFamily: "monospace",
                  }}
                >
                  ~
                </span>
                <TypewriterText
                  text="npm install -g @anthropic-ai/claude-code"
                  fontSize={28}
                  delay={30}
                  color="#ffffff"
                />
              </div>
            </div>
          </div>

          {/* Note */}
          <div
            style={{
              position: "absolute",
              bottom: 150,
              display: "flex",
              gap: 12,
              alignItems: "center",
              opacity: interpolate(frame, [150, 180], [0, 1], {
                extrapolateLeft: "clamp",
              }),
            }}
          >
            <span
              style={{ fontSize: 24, fontFamily: fonts.body, color: "#fbbf24" }}
            >
              ⚠️ 需要 Node.js 18+
            </span>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
