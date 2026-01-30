export const config = {
  id: "Xiaomi17ProTarantino",
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 1800, // 60 seconds @ 30fps
};

export const segmentTiming = {
  intro: { start: 0, duration: 300 }, // 10s - Dramatic intro
  camera: { start: 300, duration: 360 }, // 12s - Camera features with close-ups
  performance: { start: 660, duration: 360 }, // 12s - Performance with dynamic transitions
  design: { start: 1020, duration: 360 }, // 12s - Design with vibrant colors
  outro: { start: 1380, duration: 420 }, // 14s - Call to action
};
