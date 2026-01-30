export interface Keyframe {
  id: string;
  frame: number;
  value: number | string | object;
  easing: EasingFunction;
  interpolation: 'linear' | 'spring' | 'bezier';
}

export interface AnimationPreset {
  id: string;
  name: string;
  type: 'entrance' | 'exit' | 'loop' | 'custom';
  duration: number;
  keyframes: Keyframe[];
  springConfig?: SpringConfig;
}

export interface SpringConfig {
  damping: number;
  stiffness: number;
  mass: number;
}

export type EasingFunction =
  | 'linear'
  | 'easeIn'
  | 'easeOut'
  | 'easeInOut'
  | 'bounce'
  | 'elastic';

export enum AnimationType {
  FADE_IN = 'fadeIn',
  FADE_OUT = 'fadeOut',
  SLIDE_IN_LEFT = 'slideInLeft',
  SLIDE_IN_RIGHT = 'slideInRight',
  SLIDE_OUT_LEFT = 'slideOutLeft',
  SLIDE_OUT_RIGHT = 'slideOutRight',
  BOUNCE_IN = 'bounceIn',
  BOUNCE_OUT = 'bounceOut',
  SCALE_IN = 'scaleIn',
  SCALE_OUT = 'scaleOut',
  ROTATE = 'rotate',
  PULSE = 'pulse',
  SHAKE = 'shake',
  FLOAT = 'float',
}
