import type { AnimationPreset, Keyframe } from './animation';
import type { Asset } from './asset';
import type { VoiceProfile, AudioTrack } from './voice';

export interface VideoProject {
  id: string;
  name: string;
  templateId?: string;
  durationInFrames: number;
  fps: number;
  width: number;
  height: number;
  segments: VideoSegment[];
  assets: Asset[];
  tracks: TimelineTrack[];
  config: VideoConfig;
  voiceProfile?: VoiceProfile;
  audioTrack?: AudioTrack;
  createdAt: Date;
  updatedAt: Date;
}

export interface VideoSegment {
  id: string;
  name: string;
  startFrame: number;
  duration: number;
  component: string;
  content: Record<string, any>;
  animations: AnimationPreset[];
  properties: Record<string, any>;
}

export interface VideoConfig {
  format: 'mp4' | 'webm' | 'gif';
  quality: 'low' | 'medium' | 'high' | 'lossless';
  resolution: '1080p' | '4k' | 'vertical-1080p' | 'vertical-4k';
  includeAudio: boolean;
  watermark?: string;
}

export interface TimelineTrack {
  id: string;
  name: string;
  type: 'video' | 'audio' | 'text' | 'effect' | 'voice';
  color: string;
  locked: boolean;
  visible: boolean;
  clips: TimelineClip[];
  keyframes: Keyframe[];
}

export interface TimelineClip {
  id: string;
  startFrame: number;
  duration: number;
  assetId?: string;
  component?: string;
  properties: Record<string, any>;
}

export interface RenderJob {
  id: string;
  videoId: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  priority: number;
  config: RenderConfig;
  progress: number;
  estimatedTime: number;
  startTime?: Date;
  endTime?: Date;
  output?: string;
  error?: string;
}

export interface RenderConfig {
  format: 'mp4' | 'webm' | 'gif';
  resolution: '1080p' | '4k' | 'vertical-1080p' | 'vertical-4k';
  quality: 'low' | 'medium' | 'high' | 'lossless';
  includeAudio: boolean;
  watermark?: string;
}
