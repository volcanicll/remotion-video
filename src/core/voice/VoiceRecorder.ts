import type { VoiceMetadata } from '../types/voice';

/**
 * Options for voice recording
 */
interface VoiceRecorderOptions {
  maxDuration?: number;
  quality?: 'low' | 'medium' | 'high';
  format?: 'webm' | 'mp4' | 'wav';
}

/**
 * Result from voice recording
 */
interface RecordingResult {
  blob: Blob;
  metadata: VoiceMetadata;
  duration: number;
}

/**
 * Browser-based voice recorder with quality control and metadata
 */
export class VoiceRecorder {
  private mediaRecorder: MediaRecorder | null = null;
  private audioChunks: Blob[] = [];
  private stream: MediaStream | null = null;
  private startTime = 0;
  private recordingTimeout: ReturnType<typeof setTimeout> | null = null;

  public isRecording = false;
  public maxDuration: number;
  public quality: string;
  public format: string;

  constructor(options: VoiceRecorderOptions = {}) {
    this.maxDuration = options.maxDuration || 300; // 5 minutes default
    this.quality = options.quality || 'medium';
    this.format = options.format || 'webm';
  }

  /**
   * Request microphone permission and start recording
   */
  async start(): Promise<void> {
    if (this.isRecording) {
      throw new Error('Already recording');
    }

    try {
      // Request microphone access
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          sampleRate: this.quality === 'high' ? 48000 : 44100,
          channelCount: 2,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
        video: false,
      });

      // Create MediaRecorder with proper format and quality
      const options = this.getMediaRecorderOptions(this.format, this.quality as 'low' | 'medium' | 'high');
      this.mediaRecorder = new MediaRecorder(this.stream, options);
      this.audioChunks = [];

      // Set up event handlers
      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          this.audioChunks.push(event.data);
        }
      };

      // Start recording
      this.mediaRecorder.start();
      this.isRecording = true;
      this.startTime = Date.now();

      // Set up auto-stop after max duration
      this.recordingTimeout = setTimeout(() => {
        this.stop();
      }, this.maxDuration * 1000);

    } catch (error) {
      console.error('Failed to start recording:', error);
      throw new Error(`Failed to start recording: ${error}`);
    }
  }

  /**
   * Stop recording and return audio blob
   */
  async stop(): Promise<RecordingResult> {
    if (!this.isRecording || !this.mediaRecorder) {
      throw new Error('Not recording');
    }

    return new Promise((resolve, reject) => {
      // Set up stop event handler
      this.mediaRecorder!.onstop = async () => {
        try {
          // Clean up timeout
          if (this.recordingTimeout) {
            clearTimeout(this.recordingTimeout);
            this.recordingTimeout = null;
          }

          // Create blob
          const blob = new Blob(this.audioChunks, { type: `audio/${this.format}` });

          // Calculate actual duration
          const actualDuration = (Date.now() - this.startTime) / 1000;

          // Create metadata
          const metadata: VoiceMetadata = {
            id: `recording_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            name: `recording_${new Date().toISOString().replace(/[:.]/g, '-')}.${this.format}`,
            duration: actualDuration,
            sampleRate: this.quality === 'high' ? 48000 : 44100,
            createdAt: new Date(),
            tags: [],
          };

          // Clean up stream
          this.cleanup();

          resolve({
            blob,
            metadata,
            duration: actualDuration,
          });

        } catch (error) {
          reject(new Error(`Failed to process recording: ${error}`));
        }
      };

      try {
        this.mediaRecorder!.stop();
        this.isRecording = false;
      } catch (error) {
        reject(new Error(`Failed to stop recording: ${error}`));
      }
    });
  }

  /**
   * Cancel recording (stops and discards audio)
   */
  cancel(): void {
    if (this.isRecording && this.mediaRecorder) {
      this.mediaRecorder.stop();
      this.isRecording = false;

      // Clear timeout
      if (this.recordingTimeout) {
        clearTimeout(this.recordingTimeout);
        this.recordingTimeout = null;
      }

      // Clean up
      this.cleanup();

      // Reset audio chunks
      this.audioChunks = [];
    }
  }

  /**
   * Get current recording duration in seconds
   */
  getElapsedTime(): number {
    if (!this.isRecording) return 0;
    return (Date.now() - this.startTime) / 1000;
  }

  /**
   * Get MediaRecorder options based on format and quality
   */
  private getMediaRecorderOptions(format: string, quality: 'low' | 'medium' | 'high'): MediaRecorderOptions {
    const bitrate = quality === 'high' ? 256000 : quality === 'medium' ? 128000 : 64000;

    switch (format) {
      case 'webm':
        return {
          mimeType: 'audio/webm;codecs=opus',
          audioBitsPerSecond: bitrate,
        };
      case 'mp4':
        return {
          mimeType: 'audio/mp4;codecs=mp4a.40.2',
          audioBitsPerSecond: bitrate,
        };
      case 'wav':
        return {
          mimeType: 'audio/wav',
          audioBitsPerSecond: bitrate,
        };
      default:
        return {
          mimeType: 'audio/webm;codecs=opus',
          audioBitsPerSecond: bitrate,
        };
    }
  }

  /**
   * Clean up resources
   */
  private cleanup(): void {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = null;
    }

    this.mediaRecorder = null;
  }
}

/**
 * Check if browser supports voice recording
 */
export function isVoiceRecordingSupported(): boolean {
  return (
    navigator.mediaDevices !== undefined &&
    navigator.mediaDevices.getUserMedia !== undefined &&
    typeof MediaRecorder !== 'undefined'
  );
}

export type { VoiceRecorderOptions, RecordingResult };
export type { VoiceMetadata } from '../types/voice';