export interface Asset {
  id: string;
  name: string;
  type: AssetType;
  path: string;
  metadata: AssetMetadata;
  validation: ValidationResult;
  tags: string[];
  createdAt: Date;
}

export type AssetType =
  | 'image'
  | 'video'
  | 'audio'
  | '3d-model'
  | 'font'
  | 'template'
  | 'voice-recording';

export interface AssetMetadata {
  size: number;
  duration?: number;
  resolution?: { width: number; height: number };
  format: string;
  sampleRate?: number;
  channels?: number;
  vertices?: number;
}

export interface ValidationResult {
  valid: boolean;
  warnings: string[];
  errors: string[];
  recommendations: string[];
}
