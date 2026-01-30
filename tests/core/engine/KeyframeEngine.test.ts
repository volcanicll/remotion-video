import { KeyframeEngine } from '../../../src/core/engine/KeyframeEngine';
import type { Keyframe } from '../../../src/core/types/animation';

describe('KeyframeEngine', () => {
  let engine: KeyframeEngine;

  beforeEach(() => {
    engine = new KeyframeEngine();
  });

  test('calculates value at exact keyframe', () => {
    const keyframes: Keyframe[] = [
      { id: '1', frame: 0, value: 0, easing: 'linear', interpolation: 'linear' },
      { id: '2', frame: 10, value: 100, easing: 'linear', interpolation: 'linear' },
    ];

    expect(engine.calculate(keyframes, 0)).toBe(0);
    expect(engine.calculate(keyframes, 10)).toBe(100);
  });

  test('interpolates between keyframes linearly', () => {
    const keyframes: Keyframe[] = [
      { id: '1', frame: 0, value: 0, easing: 'linear', interpolation: 'linear' },
      { id: '2', frame: 10, value: 100, easing: 'linear', interpolation: 'linear' },
    ];

    expect(engine.calculate(keyframes, 5)).toBe(50);
    expect(engine.calculate(keyframes, 3)).toBe(30);
  });

  test('applies easing function', () => {
    const keyframes: Keyframe[] = [
      { id: '1', frame: 0, value: 0, easing: 'easeIn', interpolation: 'linear' },
      { id: '2', frame: 10, value: 100, easing: 'easeIn', interpolation: 'linear' },
    ];

    const result = engine.calculate(keyframes, 5);
    // easeIn accelerates, so midpoint value should be less than 50
    expect(result).toBeLessThan(50);
    expect(result).toBeGreaterThan(0);
  });

  test('handles single keyframe', () => {
    const keyframes: Keyframe[] = [
      { id: '1', frame: 0, value: 50, easing: 'linear', interpolation: 'linear' },
    ];

    expect(engine.calculate(keyframes, 0)).toBe(50);
    expect(engine.calculate(keyframes, 5)).toBe(50);
    expect(engine.calculate(keyframes, 100)).toBe(50);
  });

  test('handles empty keyframes', () => {
    expect(engine.calculate([], 5)).toBe(0);
  });

  test('clamps before first keyframe', () => {
    const keyframes: Keyframe[] = [
      { id: '1', frame: 10, value: 100, easing: 'linear', interpolation: 'linear' },
      { id: '2', frame: 20, value: 200, easing: 'linear', interpolation: 'linear' },
    ];

    expect(engine.calculate(keyframes, 0)).toBe(100);
    expect(engine.calculate(keyframes, 5)).toBe(100);
  });

  test('clamps after last keyframe', () => {
    const keyframes: Keyframe[] = [
      { id: '1', frame: 0, value: 0, easing: 'linear', interpolation: 'linear' },
      { id: '2', frame: 10, value: 100, easing: 'linear', interpolation: 'linear' },
    ];

    expect(engine.calculate(keyframes, 15)).toBe(100);
    expect(engine.calculate(keyframes, 100)).toBe(100);
  });

  test('handles multiple keyframes', () => {
    const keyframes: Keyframe[] = [
      { id: '1', frame: 0, value: 0, easing: 'linear', interpolation: 'linear' },
      { id: '2', frame: 10, value: 100, easing: 'linear', interpolation: 'linear' },
      { id: '3', frame: 20, value: 50, easing: 'linear', interpolation: 'linear' },
    ];

    expect(engine.calculate(keyframes, 5)).toBe(50);
    expect(engine.calculate(keyframes, 15)).toBe(75);
  });
});
