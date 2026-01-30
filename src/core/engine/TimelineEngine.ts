import type { TimelineTrack, TimelineClip } from '../types/video';

export class TimelineEngine {
  /**
   * Convert time in seconds to frame number
   */
  timeToFrame(time: number, fps: number): number {
    return Math.round(time * fps);
  }

  /**
   * Convert frame number to time in seconds
   */
  frameToTime(frame: number, fps: number): number {
    return frame / fps;
  }

  /**
   * Get all active clips at a specific frame
   */
  getActiveClips(tracks: TimelineTrack[], frame: number): TimelineClip[] {
    const activeClips: TimelineClip[] = [];

    for (const track of tracks) {
      if (!track.visible) continue;

      for (const clip of track.clips) {
        const startFrame = clip.startFrame;
        const endFrame = startFrame + clip.duration;

        if (frame >= startFrame && frame < endFrame) {
          activeClips.push(clip);
        }
      }
    }

    return activeClips;
  }

  /**
   * Calculate total duration of all tracks (in frames)
   */
  getTotalDuration(tracks: TimelineTrack[]): number {
    let maxFrame = 0;

    for (const track of tracks) {
      for (const clip of track.clips) {
        const endFrame = clip.startFrame + clip.duration;
        if (endFrame > maxFrame) {
          maxFrame = endFrame;
        }
      }
    }

    return maxFrame;
  }

  /**
   * Find clip at specific frame in a track
   */
  getClipAtFrame(track: TimelineTrack, frame: number): TimelineClip | undefined {
    for (const clip of track.clips) {
      const startFrame = clip.startFrame;
      const endFrame = startFrame + clip.duration;

      if (frame >= startFrame && frame < endFrame) {
        return clip;
      }
    }

    return undefined;
  }

  /**
   * Check if a frame range overlaps with existing clips
   */
  hasOverlap(
    track: TimelineTrack,
    startFrame: number,
    duration: number,
    excludeClipId?: string
  ): boolean {
    const endFrame = startFrame + duration;

    for (const clip of track.clips) {
      if (excludeClipId && clip.id === excludeClipId) continue;

      const clipEndFrame = clip.startFrame + clip.duration;

      if (startFrame < clipEndFrame && endFrame > clip.startFrame) {
        return true;
      }
    }

    return false;
  }

  /**
   * Format frame as timecode string (MM:SS:FF)
   */
  formatTimecode(frame: number, fps: number): string {
    const totalSeconds = frame / fps;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = Math.floor(totalSeconds % 60);
    const frames = Math.floor(frame % fps);

    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${frames.toString().padStart(2, '0')}`;
  }
}
