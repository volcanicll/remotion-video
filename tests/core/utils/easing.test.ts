import { linear, easeIn, easeOut, easeInOut, bounce, elastic } from '../../../src/core/utils/easing';

describe('Easing Functions', () => {
  test('linear should return same value', () => {
    expect(linear(0)).toBe(0);
    expect(linear(0.5)).toBe(0.5);
    expect(linear(1)).toBe(1);
  });

  test('easeIn should accelerate', () => {
    expect(easeIn(0)).toBe(0);
    expect(easeIn(1)).toBe(1);
    expect(easeIn(0.5)).toBeGreaterThan(0.2);
    expect(easeIn(0.5)).toBeLessThan(0.5);
  });

  test('easeOut should decelerate', () => {
    expect(easeOut(0)).toBe(0);
    expect(easeOut(1)).toBe(1);
    expect(easeOut(0.5)).toBeGreaterThan(0.5);
    expect(easeOut(0.5)).toBeLessThan(0.8);
  });

  test('easeInOut should be smooth', () => {
    expect(easeInOut(0)).toBe(0);
    expect(easeInOut(1)).toBe(1);
    expect(easeInOut(0.5)).toBeCloseTo(0.5, 1);
  });

  test('bounce should return valid values', () => {
    expect(bounce(0)).toBe(0);
    expect(bounce(1)).toBe(1);
    const midValue = bounce(0.75);
    expect(midValue).toBeGreaterThan(0);
    expect(midValue).toBeLessThanOrEqual(1);
  });

  test('elastic should oscillate', () => {
    expect(elastic(0)).toBe(0);
    expect(elastic(1)).toBe(1);
    expect(elastic(0.5)).not.toBe(0.5);
  });
});
