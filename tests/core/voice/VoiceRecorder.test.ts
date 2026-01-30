import { VoiceRecorder } from '../../../src/core/voice/VoiceRecorder';

describe('VoiceRecorder', () => {
  let recorder: VoiceRecorder;

  beforeEach(() => {
    recorder = new VoiceRecorder();
  });

  test('initializes with default settings', () => {
    expect(recorder.isRecording).toBe(false);
    expect(recorder.maxDuration).toBe(300); // 5 minutes default
    expect(recorder.quality).toBe('medium');
    expect(recorder.format).toBe('webm');
  });

  test('accepts custom options', () => {
    const customRecorder = new VoiceRecorder({
      maxDuration: 600,
      quality: 'high',
      format: 'wav',
    });

    expect(customRecorder.maxDuration).toBe(600);
    expect(customRecorder.quality).toBe('high');
    expect(customRecorder.format).toBe('wav');
  });

  test('returns isRecording status', () => {
    expect(recorder.isRecording).toBe(false);
  });
});