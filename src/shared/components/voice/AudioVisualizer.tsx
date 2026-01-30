import React, { useEffect, useRef } from 'react';

interface AudioVisualizerProps {
  audioBuffer: AudioBuffer;
  style: 'waveform' | 'frequency' | 'bars' | 'circular';
  color?: string;
  height?: number;
  width?: number;
  showTimeMarkers?: boolean;
}

/**
 * Audio Visualizer Component
 * Displays audio data as waveform, frequency bars, or circular visualization
 */
const AudioVisualizer: React.FC<AudioVisualizerProps> = ({
  audioBuffer,
  style,
  color = '#4ade80',
  height = 100,
  width = 800,
  showTimeMarkers = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !audioBuffer) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions
    canvas.width = width;
    canvas.height = height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Get audio data
    const channelData = audioBuffer.getChannelData(0);
    const step = Math.ceil(channelData.length / width);

    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();

    switch (style) {
      case 'waveform':
        drawWaveform(ctx, channelData, width, height, step);
        break;
      case 'frequency':
        drawFrequencyBars(ctx, channelData, width, height);
        break;
      case 'bars':
        drawBars(ctx, channelData, width, height, step);
        break;
      case 'circular':
        drawCircular(ctx, channelData, width, height);
        break;
    }

    ctx.stroke();

    // Draw time markers if enabled
    if (showTimeMarkers) {
      drawTimeMarkers(ctx, width, height, audioBuffer.duration, color);
    }
  }, [audioBuffer, style, color, height, width, showTimeMarkers]);

  // Helper: Draw waveform
  const drawWaveform = (
    ctx: CanvasRenderingContext2D,
    channelData: Float32Array,
    width: number,
    height: number,
    step: number
  ) => {
    const centerY = height / 2;

    for (let i = 0; i < width; i++) {
      const index = i * step;
      const value = channelData[index] || 0;
      const y = centerY + value * centerY * 0.9;

      if (i === 0) {
        ctx.moveTo(i, y);
      } else {
        ctx.lineTo(i, y);
      }
    }
  };

  // Helper: Draw frequency bars
  const drawFrequencyBars = (
    ctx: CanvasRenderingContext2D,
    channelData: Float32Array,
    width: number,
    height: number
  ) => {
    const bars = 50;
    const barWidth = width / bars;

    for (let i = 0; i < bars; i++) {
      const index = Math.floor(i * channelData.length / bars);
      const value = Math.abs(channelData[index] || 0);
      const barHeight = value * height * 2;

      ctx.fillStyle = color;
      ctx.fillRect(i * barWidth, height - barHeight, barWidth - 2, barHeight);
    }
  };

  // Helper: Draw bars
  const drawBars = (
    ctx: CanvasRenderingContext2D,
    channelData: Float32Array,
    width: number,
    height: number,
    step: number
  ) => {
    for (let i = 0; i < width; i++) {
      const index = i * step;
      const value = Math.abs(channelData[index] || 0);
      const barHeight = value * height;

      ctx.moveTo(i, height);
      ctx.lineTo(i, height - barHeight);
    }
  };

  // Helper: Draw circular visualization
  const drawCircular = (
    ctx: CanvasRenderingContext2D,
    channelData: Float32Array,
    width: number,
    height: number
  ) => {
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 3;

    // Draw base circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.stroke();

    // Calculate average amplitude for pulse effect
    const avgAmplitude = channelData.reduce((sum, val) => sum + Math.abs(val), 0) / channelData.length;
    const pulseRadius = radius + avgAmplitude * 20;

    // Draw pulsing circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, pulseRadius, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.5;
    ctx.stroke();
    ctx.globalAlpha = 1;
  };

  // Helper: Draw time markers
  const drawTimeMarkers = (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    duration: number,
    markerColor: string
  ) => {
    ctx.strokeStyle = markerColor + '40'; // Add transparency
    ctx.lineWidth = 1;
    ctx.font = '10px sans-serif';
    ctx.fillStyle = markerColor + '80'; // More transparency for text

    const markers = 10;
    for (let i = 0; i <= markers; i++) {
      const x = (i / markers) * width;
      const time = (i / markers) * duration;

      ctx.beginPath();
      ctx.moveTo(x, height - 10);
      ctx.lineTo(x, height);
      ctx.stroke();

      ctx.fillText(time.toFixed(1) + 's', x + 2, height - 2);
    }
  };

  return (
    <div className="audio-visualizer">
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: `${height}px`,
          backgroundColor: 'rgba(0, 0, 0, 0.2)',
          borderRadius: '4px',
        }}
      />
    </div>
  );
};

export { AudioVisualizer, AudioVisualizerProps };
