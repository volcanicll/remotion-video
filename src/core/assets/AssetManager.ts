import type { Asset, AssetType, AssetMetadata } from '../types/asset';

/**
 * Central asset registry and manager
 */
export class AssetManager {
  private assets: Map<string, Asset> = new Map();

  /**
   * Add a new asset to the registry
   */
  async addAsset(file: File, type: AssetType): Promise<Asset> {
    // Generate unique ID
    const id = `asset_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Extract metadata and properly type it
    const extractedMetadata = await this.extractMetadata(file, type);
    const metadata: AssetMetadata = {
      size: extractedMetadata.size,
      format: extractedMetadata.format,
      duration: extractedMetadata.duration,
      resolution: extractedMetadata.resolution,
      sampleRate: extractedMetadata.sampleRate,
      channels: extractedMetadata.channels,
      vertices: extractedMetadata.vertices,
    };
    const asset: Asset = {
      id,
      name: file.name,
      type,
      path: URL.createObjectURL(file),
      metadata,
      validation: { // This should be filled by AssetValidator in production
        valid: true,
        warnings: [],
        errors: [],
        recommendations: [],
      },
      tags: [],
      createdAt: new Date(),
    };

    this.assets.set(id, asset);
    return asset;
  }

  /**
   * Get asset by ID
   */
  getAssetById(id: string): Asset | undefined {
    return this.assets.get(id);
  }

  /**
   * Get all assets
   */
  getAssets(): Asset[] {
    return Array.from(this.assets.values());
  }

  /**
   * Get assets by type
   */
  getAssetsByType(type: AssetType): Asset[] {
    return Array.from(this.assets.values()).filter(asset => asset.type === type);
  }

  /**
   * Remove asset by ID
   */
  removeAsset(id: string): void {
    const asset = this.assets.get(id);
    if (asset) {
      // Revoke object URL to free memory
      URL.revokeObjectURL(asset.path);
      this.assets.delete(id);
    }
  }

  /**
   * Add tag to asset
   */
  addTag(id: string, tag: string): void {
    const asset = this.assets.get(id);
    if (asset && !asset.tags.includes(tag)) {
      asset.tags.push(tag);
    }
  }

  /**
   * Remove tag from asset
   */
  removeTag(id: string, tag: string): void {
    const asset = this.assets.get(id);
    if (asset) {
      asset.tags = asset.tags.filter(t => t !== tag);
    }
  }

  /**
   * Search assets by name or tags
   */
  search(query: string): Asset[] {
    const lowerQuery = query.toLowerCase();
    const results = [];

    for (const asset of this.assets.values()) {
      const matchesName = asset.name.toLowerCase().includes(lowerQuery);
      const matchesTags = asset.tags.some(tag => tag.toLowerCase().includes(lowerQuery));

      if (matchesName || matchesTags) {
        results.push(asset);
      }
    }

    return results;
  }

  /**
   * Search assets using filter function
   */
  filter(predicate: (asset: Asset) => boolean): Asset[] {
    const results = [];
    for (const asset of this.assets.values()) {
      if (predicate(asset)) {
        results.push(asset);
      }
    }
    return results;
  }

  /**
   * Get stats about assets
   */
  getStats(): {
    total: number;
    byType: Record<AssetType, number>;
    totalSize: number;
  } {
    const stats = {
      total: this.assets.size,
      byType: {} as Record<AssetType, number>,
      totalSize: 0,
    };

    for (const asset of this.assets.values()) {
      stats.byType[asset.type] = (stats.byType[asset.type] || 0) + 1;
      stats.totalSize += asset.metadata.size;
    }

    return stats;
  }

  /**
   * Clear all assets
   */
  clear(): void {
    // Revoke all object URLs
    for (const asset of this.assets.values()) {
      URL.revokeObjectURL(asset.path);
    }

    this.assets.clear();
  }

  /**
   * Extract metadata from file based on type
   */
  private async extractMetadata(file: File, type: AssetType) {
    const metadata = {
      size: file.size,
      format: file.type || file.name.split('.').pop() || '',
    } as Record<string, any>;

    // Add type-specific metadata
    switch (type) {
      case 'image':
        try {
          const img = new Image();
          await new Promise((resolve, reject) => {
            img.onload = () => resolve(img);
            img.onerror = reject;
            img.src = URL.createObjectURL(file);
          });
          metadata.resolution = {
            width: img.naturalWidth,
            height: img.naturalHeight,
          };
          URL.revokeObjectURL(img.src);
        } catch {
          // Ignore extraction errors
        }
        break;

      case 'video':
        try {
          const video = document.createElement('video');
          await new Promise((resolve, reject) => {
            video.onloadedmetadata = () => resolve(video);
            video.onerror = reject;
            video.src = URL.createObjectURL(file);
          });

          metadata.duration = video.duration;
          metadata.resolution = {
            width: video.videoWidth,
            height: video.videoHeight,
          };

          URL.revokeObjectURL(video.src);
        } catch {
          // Ignore extraction errors for videos
        }
        break;

      case 'audio':
        try {
          const audio = document.createElement('audio');
          await new Promise((resolve, reject) => {
            audio.onloadedmetadata = () => resolve(audio);
            audio.onerror = reject;
            audio.src = URL.createObjectURL(file);
          });

          metadata.duration = audio.duration;

          URL.revokeObjectURL(audio.src);
        } catch {
          // Ignore extraction errors for audio
        }
        break;
    }

    return metadata;
  }
}

// Export types
export type { Asset, AssetType } from '../types/asset';