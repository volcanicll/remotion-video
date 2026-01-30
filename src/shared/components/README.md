# Shared Components

Reusable UI and Effect components for Remotion videos.

## Directory Structure

- **`layout/`**: Structural components that define the look and feel of a scene.
  - Examples: `Background`, `SectionTitle`, `Quote`, `NumberList`.
- **`effects/`**: Visual effects and animations that enhance the presentation.
  - Examples: `ParticleField`, `GlowText`, `TextReveal`, `FadeTransition`.
- **`3d/`**: 3D scene elements using `@remotion/three`.
  - Examples: `SceneWrapper`, `RotatingCube`.

## Usage

Import components directly from the index:

```tsx
import {
  Background,
  TextReveal,
  SceneWrapper,
  RotatingCube,
  UserVideo,
} from "../../shared/components";
```

## User Provided Assets

To use custom images, video, or audio:

1. Place files in `public/` (e.g., `public/assets/my-image.png`).
2. Use the wrapper components which handle path resolution automatically:

```tsx
<UserImage src="assets/my-image.png" style={{ width: 500 }} />
<UserVideo src="assets/clip.mp4" />
<UserAudio src="assets/voiceover.mp3" volume={0.8} />
```

## 3D Scenes

Wrap 3D components in `SceneWrapper` to set up the camera and lights automatically:

```tsx
<AbsoluteFill>
  <SceneWrapper>
    <RotatingCube color="red" />
  </SceneWrapper>
</AbsoluteFill>
```

## Creating New Components

1. Decide if it's a **Layout** element, an **Effect**, or a **3D** component.
2. Place the file in the appropriate subdirectory.
3. Export it in `src/shared/components/index.ts`.
4. Ensure it accepts `style` or `className` props for customization (use `cn` utility).
