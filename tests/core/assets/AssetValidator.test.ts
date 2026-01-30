import { AssetValidator } from '../../../src/core/assets/AssetValidator';

describe('AssetValidator', () => {
  let validator: AssetValidator;

  beforeEach(() => {
    validator = new AssetValidator();
  });

  test('validates image assets within size limit', () => {
    const result = validator.validate({
      name: 'test.jpg',
      type: 'image',
      size: 5 * 1024 * 1024, // 5MB
      format: 'image/jpeg',
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test('rejects oversized image', () => {
    const result = validator.validate({
      name: 'test.jpg',
      type: 'image',
      size: 25 * 1024 * 1024, // 25MB
      format: 'image/jpeg',
    });

    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
    expect(result.errors[0]).toContain('size');
  });

  test('validates video assets', () => {
    const result = validator.validate({
      name: 'test.mp4',
      type: 'video',
      size: 50 * 1024 * 1024, // 50MB
      format: 'video/mp4',
    });

    expect(result.valid).toBe(true);
  });

  test('rejects oversized video', () => {
    const result = validator.validate({
      name: 'test.mp4',
      type: 'video',
      size: 600 * 1024 * 1024, // 600MB
      format: 'video/mp4',
    });

    expect(result.valid).toBe(false);
    expect(result.errors[0]).toContain('size');
  });

  test('validates audio assets', () => {
    const result = validator.validate({
      name: 'test.mp3',
      type: 'audio',
      size: 5 * 1024 * 1024, // 5MB
      format: 'audio/mpeg',
    });

    expect(result.valid).toBe(true);
  });

  test('warns about non-recommended format', () => {
    const result = validator.validate({
      name: 'test.bmp',
      type: 'image',
      size: 1 * 1024 * 1024, // 1MB
      format: 'image/bmp',
    });

    expect(result.valid).toBe(true);
    expect(result.warnings.length).toBeGreaterThan(0);
    expect(result.recommendations).toContain('convert-format');
  });

  test('validates 3d-model assets', () => {
    const result = validator.validate({
      name: 'model.glb',
      type: '3d-model',
      size: 10 * 1024 * 1024, // 10MB
      format: 'model/gltf-binary',
    });

    expect(result.valid).toBe(true);
  });

  test('validates voice-recording assets', () => {
    const result = validator.validate({
      name: 'recording.wav',
      type: 'voice-recording',
      size: 10 * 1024 * 1024, // 10MB
      format: 'audio/wav',
    });

    expect(result.valid).toBe(true);
  });
});
