# Remotion Video

> A modular, professional-grade video creation platform built with Remotion and React.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Remotion](https://img.shields.io/badge/Remotion-4.0-purple)](https://www.remotion.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)](https://www.typescriptlang.org/)

## Overview

This is a professional video creation framework that leverages the power of [Remotion](https://www.remotion.dev/) to create programmatic videos using React. It provides a modular architecture for building highly customizable, reusable video animations for commercial, educational, and social media content.

## Features

- **Modular Architecture**: Reusable components and shared libraries for consistent video styling
- **Timeline-based Editing**: Frame-accurate timeline with multiple tracks support
- **Animation Engine**: Keyframe animations with spring physics and easing functions
- **3D Support**: Three.js integration for immersive 3D scenes
- **Voice Recording**: Built-in voice recording and audio visualization
- **Asset Management**: Comprehensive asset validation and optimization
- **Chinese Font Support**: Pre-configured Noto Serif SC and Noto Sans SC fonts

## Quick Start

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/volcanicll/remotion-video.git
cd remotion-video

# Install dependencies
bun install
```

### Development

```bash
# Start the Remotion Studio
bun run dev

# Open your browser to http://localhost:3000
```

### Building Videos

```bash
# Render a composition to MP4
bunx remotion render <CompositionName> out/video.mp4

# Render a specific frame as image
bunx remotion still <CompositionName> out/frame.png --frame=100
```

## Project Structure

```
remotion-video/
├── src/
│   ├── Root.tsx                 # Composition registration entry point
│   ├── core/                    # Core engine and types
│   │   ├── types/              # TypeScript type definitions
│   │   ├── engine/             # Animation & timeline engines
│   │   ├── assets/             # Asset management
│   │   ├── voice/              # Voice recording & processing
│   │   └── utils/              # Core utilities
│   ├── shared/                 # Shared resources
│   │   ├── components/         # Reusable animation components
│   │   │   ├── 3d/            # 3D scene components
│   │   │   ├── effects/       # Text & visual effects
│   │   │   ├── layout/        # Layout components
│   │   │   └── voice/         # Voice components
│   │   ├── lib/               # Utilities & configuration
│   │   └── utils/             # Shared utilities
│   └── videos/                # Video project modules
│       └── <video-name>/      # Individual video projects
├── tests/                      # Test files
├── docs/                       # Documentation
└── public/                     # Static assets
```

## Available Components

### Layout Components
- **Narrator**: Animated narrator avatar with speaking indicator
- **SectionTitle**: Animated section titles with glow effects
- **Quote**: Styled quote displays with author attribution
- **NumberList**: Animated numbered lists
- **Background**: Gradient and animated backgrounds

### Effect Components
- **TypewriterText**: Text that appears as if being typed
- **GlowText**: Text with animated glow effects
- **TextReveal**: Text that reveals with animation
- **FadeTransition**: Smooth fade transitions
- **ParticleField**: Animated particle backgrounds

### 3D Components
- **SceneWrapper**: Wrapper for Three.js scenes
- **RotatingCube**: Example 3D rotating cube

### Voice Components
- **AudioVisualizer**: Real-time audio waveform visualization

## Development Guidelines

### Creating a New Video

1. Create a new directory in `src/videos/<your-video>/`
2. Create an `index.tsx` file with your composition
3. Register it in `src/Root.tsx`

```tsx
// src/Root.tsx
import { Composition } from "remotion";
import { MyVideo } from "./videos/my-video";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MyVideo"
        component={MyVideo}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
```

### Using Shared Components

Import components from the shared directory:

```tsx
import { Narrator, TypewriterText, GlowText } from "@shared/components";
```

### Font Usage

Fonts are loaded centrally in `src/shared/lib/fonts.ts`:

```tsx
import { fonts } from "@shared/lib/fonts";

// Use in styles
style={{ fontFamily: fonts.title }} // Noto Serif SC
style={{ fontFamily: fonts.body }}  // Noto Sans SC
```

### Animation Best Practices

1. **Use Spring Animations**: Prefer `spring()` over linear interpolation
2. **FPS Awareness**: Always use `useVideoConfig()` to get FPS
3. **Keyframe System**: Use the keyframe engine for complex animations

```tsx
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

const frame = useCurrentFrame();
const { fps } = useVideoConfig();

const progress = spring({
  frame,
  fps,
  config: { damping: 200 },
});
```

## Scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Start Remotion Studio |
| `bun run build` | Bundle the project |
| `bun run lint` | Run ESLint and TypeScript checks |
| `bun test` | Run tests |

## Tech Stack

- **Remotion 4.0** - Video creation framework
- **React 19** - UI library
- **TypeScript 5.9** - Type safety
- **Three.js** - 3D graphics
- **Tailwind CSS 4** - Styling
- **Zod** - Schema validation
- **Jest** - Testing

## Documentation

- [Remotion Documentation](https://www.remotion.dev/docs/)
- [Remotion on Bun](https://remotion.dev/bun)
- [Project Implementation Plan](./docs/plans/2026-01-22-professional-video-creator.md)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

**volcanicll** - [GitHub](https://github.com/volcanicll)

## Acknowledgments

- [Remotion](https://www.remotion.dev/) - The amazing framework that makes this possible
- The open-source community for various components and utilities
