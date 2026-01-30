import { TimelineEngine } from '../../../src/core/engine/TimelineEngine';
import type { TimelineTrack } from '../../../src/core/types/video';

describe('TimelineEngine', () => {
  let engine: TimelineEngine;

  beforeEach(() => {
    engine = new TimelineEngine();
  });

  test('converts time to frame', () => {
    expect(engine.timeToFrame(0, 30)).toBe(0);
    expect(engine.timeToFrame(1, 30)).toBe(30);
    expect(engine.timeToFrame(2.5, 30)).toBe(75);
    expect(engine.timeToFrame(1, 60)).toBe(60);
  });

  test('converts frame to time', () => {
    expect(engine.frameToTime(0, 30)).toBe(0);
    expect(engine.frameToTime(30, 30)).toBe(1);
    expect(engine.frameToTime(75, 30)).toBe(2.5);
    expect(engine.frameToTime(60, 60)).toBe(1);
  });

  test('gets active clips at frame', () => {
    const tracks: TimelineTrack[] = [
      {
        id: 'track1',
        name: 'Video',
        type: 'video',
        color: '#ff0000',
        locked: false,
        visible: true,
        clips: [
          { id: 'clip1', startFrame: 0, duration: 30, properties: {} },
          { id: 'clip2', startFrame: 60, duration: 30, properties: {} },
        ],
        keyframes: [],
      },
    ];

    const active15 = engine.getActiveClips(tracks, 15);
    expect(active15).toHaveLength(1);
    expect(active15[0].id).toBe('clip1');

    const active75 = engine.getActiveClips(tracks, 75);
    expect(active75).toHaveLength(1);
    expect(active75[0].id).toBe('clip2');

    const active45 = engine.getActiveClips(tracks, 45);
    expect(active45).toHaveLength(0);
  });

  test('ignores invisible tracks', () => {
    const tracks: TimelineTrack[] = [
      {
        id: 'track1',
        name: 'Video',
        type: 'video',
        color: '#ff0000',
        locked: false,
        visible: false,
        clips: [
          { id: 'clip1', startFrame: 0, duration: 30, properties: {} },
        ],
        keyframes: [],
      },
    ];

    const active = engine.getActiveClips(tracks, 15);
    expect(active).toHaveLength(0);
  });

  test('calculates total duration', () => {
    const tracks: TimelineTrack[] = [
      {
        id: 'track1',
        name: 'Video',
        type: 'video',
        color: '#ff0000',
        locked: false,
        visible: true,
        clips: [
          { id: 'clip1', startFrame: 0, duration: 30, properties: {} },
          { id: 'clip2', startFrame: 60, duration: 30, properties: {} },
        ],
        keyframes: [],
      },
      {
        id: 'track2',
        name: 'Audio',
        type: 'audio',
        color: '#00ff00',
        locked: false,
        visible: true,
        clips: [
          { id: 'clip3', startFrame: 0, duration: 120, properties: {} },
        ],
        keyframes: [],
      },
    ];

    expect(engine.getTotalDuration(tracks)).toBe(120);
  });

  test('handles empty tracks', () => {
    expect(engine.getTotalDuration([])).toBe(0);
    expect(engine.getActiveClips([], 0)).toHaveLength(0);
  });

  test('gets clips from multiple tracks', () => {
    const tracks: TimelineTrack[] = [
      {
        id: 'track1',
        name: 'Video',
        type: 'video',
        color: '#ff0000',
        locked: false,
        visible: true,
        clips: [
          { id: 'clip1', startFrame: 0, duration: 60, properties: {} },
        ],
        keyframes: [],
      },
      {
        id: 'track2',
        name: 'Audio',
        type: 'audio',
        color: '#00ff00',
        locked: false,
        visible: true,
        clips: [
          { id: 'clip2', startFrame: 0, duration: 60, properties: {} },
        ],
        keyframes: [],
      },
    ];

    const active = engine.getActiveClips(tracks, 30);
    expect(active).toHaveLength(2);
  });
});
