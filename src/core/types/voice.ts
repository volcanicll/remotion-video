export interface VoiceProfile {
  id: string;
  name: string;
  provider: string;
  sampleRate: number;
  characteristics: VoiceCharacteristics;
  trainingData?: VoiceTrainingData;
}

export interface VoiceCharacteristics {
  pitch: number;
  tone: 'deep' | 'medium' | 'high';
  emotion: string;
  pace: 'slow' | 'normal' | 'fast';
  gender: 'male' | 'female' | 'neutral';
  age: 'child' | 'teen' | 'adult' | 'senior';
}

export interface VoiceTrainingData {
  duration: number;
  samples: number;
  quality: 'basic' | 'good' | 'excellent';
}

export interface VoiceMetadata {
  id: string;
  name: string;
  duration: number;
  sampleRate: number;
  createdAt: Date;
  tags: string[];
}

export interface AudioTrack {
  id: string;
  buffer: AudioBuffer;
  url: string;
  duration: number;
  syncPoints: SyncPoint[];
  offset: number;
}

export interface SyncPoint {
  frame: number;
  audioTime: number;
}

export interface LipSyncData {
  frame: number;
  mouthShape: 'open' | 'closed' | 'wide' | 'narrow' | 'pucker';
  intensity: number;
}
