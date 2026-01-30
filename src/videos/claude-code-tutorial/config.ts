// Video configuration
export const config = {
  id: "ClaudeCodeTutorial",
  width: 1920,
  height: 1080,
  fps: 30,
  // Total duration: 3m 45s = 225s = 6750 frames
  durationInFrames: 1200,
};

// Segment timing configuration (in frames @ 30fps)
export const segmentTiming = {
  // 0:00 - 0:20 (20s = 600f)
  intro: { start: 0, duration: 120 },
  
  // 0:20 - 0:50 (30s = 900f)
  installation: { start: 120, duration: 270 },
  
  // 0:50 - 1:30 (40s = 1200f)
  basicUsage: { start: 270, duration: 410 },
  
  // 1:30 - 3:00 (90s = 2700f)
  coreFeatures: { start: 410, duration: 860 },
  
  // 3:00 - 3:30 (30s = 900f)
  proTips: { start: 860, duration: 1100 },
  
  // 3:30 - 3:45 (15s = 450f)
  outro: { start: 1100, duration: 1200 },
};
