import React from "react";
import { Composition } from "remotion";
import { FixYourLife, config } from "./videos/fix-your-life";
import {
  ClaudeCodeTutorial,
  config as ClaudeCodeConfig,
} from "./videos/claude-code-tutorial";
import {
  Xiaomi17ProTarantino,
  config as Xiaomi17ProConfig,
} from "./videos/xiaomi-17pro-tarantino";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Main full video */}
      <Composition
        id={config.id}
        component={FixYourLife}
        durationInFrames={config.durationInFrames}
        fps={config.fps}
        width={config.width}
        height={config.height}
      />

      {/* Claude Code Tutorial */}
      <Composition
        id={ClaudeCodeConfig.id}
        component={ClaudeCodeTutorial}
        durationInFrames={ClaudeCodeConfig.durationInFrames}
        fps={ClaudeCodeConfig.fps}
        width={ClaudeCodeConfig.width}
        height={ClaudeCodeConfig.height}
      />

      {/* Xiaomi 17 Pro - Tarantino Style */}
      <Composition
        id={Xiaomi17ProConfig.id}
        component={Xiaomi17ProTarantino}
        durationInFrames={Xiaomi17ProConfig.durationInFrames}
        fps={Xiaomi17ProConfig.fps}
        width={Xiaomi17ProConfig.width}
        height={Xiaomi17ProConfig.height}
      />
    </>
  );
};
