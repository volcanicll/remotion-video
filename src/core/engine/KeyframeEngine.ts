import type { Keyframe, EasingFunction } from '../types/animation';
import * as easing from '../utils/easing';

export class KeyframeEngine {
  /**
   * Calculate the interpolated value at a given frame
   */
  calculate(keyframes: Keyframe[], frame: number): number {
    if (keyframes.length === 0) return 0;

    if (keyframes.length === 1) {
      return keyframes[0].value as number;
    }

    // Sort keyframes by frame
    const sorted = [...keyframes].sort((a, b) => a.frame - b.frame);

    // Clamp before first keyframe
    if (frame <= sorted[0].frame) {
      return sorted[0].value as number;
    }

    // Clamp after last keyframe
    if (frame >= sorted[sorted.length - 1].frame) {
      return sorted[sorted.length - 1].value as number;
    }

    // Find surrounding keyframes
    let prevKeyframe = sorted[0];
    let nextKeyframe = sorted[1];

    for (let i = 0; i < sorted.length - 1; i++) {
      if (frame >= sorted[i].frame && frame <= sorted[i + 1].frame) {
        prevKeyframe = sorted[i];
        nextKeyframe = sorted[i + 1];
        break;
      }
    }

    // Calculate progress between keyframes
    const progress = (frame - prevKeyframe.frame) / (nextKeyframe.frame - prevKeyframe.frame);

    // Apply easing function
    const easedProgress = this.applyEasing(progress, prevKeyframe.easing);

    // Interpolate value
    const startValue = prevKeyframe.value as number;
    const endValue = nextKeyframe.value as number;

    return startValue + (endValue - startValue) * easedProgress;
  }

  /**
   * Apply easing function to progress value
   */
  private applyEasing(t: number, easingFn: EasingFunction): number {
    const easingMap: Record<EasingFunction, (t: number) => number> = {
      linear: easing.linear,
      easeIn: easing.easeIn,
      easeOut: easing.easeOut,
      easeInOut: easing.easeInOut,
      bounce: easing.bounce,
      elastic: easing.elastic,
    };

    return easingMap[easingFn](t);
  }

  /**
   * Get keyframe at specific frame (if exists)
   */
  getKeyframeAtFrame(keyframes: Keyframe[], frame: number): Keyframe | undefined {
    return keyframes.find(kf => kf.frame === frame);
  }

  /**
   * Find surrounding keyframes for a given frame
   */
  getSurroundingKeyframes(
    keyframes: Keyframe[],
    frame: number
  ): { prev: Keyframe | null; next: Keyframe | null } {
    if (keyframes.length === 0) {
      return { prev: null, next: null };
    }

    const sorted = [...keyframes].sort((a, b) => a.frame - b.frame);

    let prev: Keyframe | null = null;
    let next: Keyframe | null = null;

    for (const kf of sorted) {
      if (kf.frame <= frame) {
        prev = kf;
      } else if (kf.frame > frame && next === null) {
        next = kf;
        break;
      }
    }

    return { prev, next };
  }
}
