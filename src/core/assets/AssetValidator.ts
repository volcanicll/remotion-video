import type { AssetType, ValidationResult } from '../types/asset';

interface AssetValidationInput {
  name: string;
  type: AssetType;
  size: number;
  format: string;
  duration?: number;
  resolution?: { width: number; height: number };
}

interface ValidationRules {
  maxSize: number;
  recommendedFormats: string[];
  maxDuration?: number;
}

export class AssetValidator {
  private rules: Record<AssetType, ValidationRules> = {
    image: {
      maxSize: 20 * 1024 * 1024, // 20MB
      recommendedFormats: ['image/png', 'image/jpeg', 'image/webp', 'png', 'jpg', 'jpeg', 'webp'],
    },
    video: {
      maxSize: 500 * 1024 * 1024, // 500MB
      recommendedFormats: ['video/mp4', 'video/webm', 'mp4', 'webm'],
      maxDuration: 300, // 5 minutes
    },
    audio: {
      maxSize: 50 * 1024 * 1024, // 50MB
      recommendedFormats: ['audio/mpeg', 'audio/wav', 'audio/ogg', 'mp3', 'wav', 'ogg'],
    },
    '3d-model': {
      maxSize: 100 * 1024 * 1024, // 100MB
      recommendedFormats: ['model/gltf-binary', 'model/gltf+json', 'glb', 'gltf', 'fbx'],
    },
    font: {
      maxSize: 10 * 1024 * 1024, // 10MB
      recommendedFormats: ['font/woff2', 'font/woff', 'font/ttf', 'woff2', 'woff', 'ttf'],
    },
    template: {
      maxSize: 50 * 1024 * 1024, // 50MB
      recommendedFormats: ['application/json', 'json'],
    },
    'voice-recording': {
      maxSize: 100 * 1024 * 1024, // 100MB
      recommendedFormats: ['audio/webm', 'audio/wav', 'audio/mpeg', 'webm', 'wav', 'mp3'],
      maxDuration: 600, // 10 minutes
    },
  };

  /**
   * Validate an asset based on its type and properties
   */
  validate(input: AssetValidationInput): ValidationResult {
    const warnings: string[] = [];
    const errors: string[] = [];
    const recommendations: string[] = [];

    const rules = this.rules[input.type];

    if (!rules) {
      errors.push(`Unknown asset type: ${input.type}`);
      return { valid: false, warnings, errors, recommendations };
    }

    // Check file size
    if (input.size > rules.maxSize) {
      const maxSizeMB = (rules.maxSize / 1024 / 1024).toFixed(0);
      errors.push(`File size exceeds maximum of ${maxSizeMB}MB`);
    }

    // Check format
    const format = input.format.toLowerCase();
    const extension = input.name.split('.').pop()?.toLowerCase() || '';

    const isRecommendedFormat = rules.recommendedFormats.some(
      f => format.includes(f.toLowerCase()) || extension === f.toLowerCase()
    );

    if (!isRecommendedFormat) {
      warnings.push(
        `Format "${format}" is not recommended. Consider using: ${rules.recommendedFormats.slice(0, 3).join(', ')}`
      );
      recommendations.push('convert-format');
    }

    // Check duration for time-based assets
    if (rules.maxDuration && input.duration) {
      if (input.duration > rules.maxDuration) {
        warnings.push(
          `Duration exceeds recommended maximum of ${rules.maxDuration} seconds`
        );
        recommendations.push('trim-duration');
      }
    }

    // Check resolution for images/videos
    if (input.resolution) {
      if (input.resolution.width > 4096 || input.resolution.height > 4096) {
        warnings.push('Resolution exceeds 4K. Consider resizing for better performance.');
        recommendations.push('resize');
      }
    }

    return {
      valid: errors.length === 0,
      warnings,
      errors,
      recommendations,
    };
  }

  /**
   * Get validation rules for a specific asset type
   */
  getRules(type: AssetType): ValidationRules | undefined {
    return this.rules[type];
  }

  /**
   * Check if a file extension is supported for an asset type
   */
  isExtensionSupported(type: AssetType, extension: string): boolean {
    const rules = this.rules[type];
    if (!rules) return false;

    return rules.recommendedFormats.some(
      f => f.toLowerCase() === extension.toLowerCase()
    );
  }
}
