# Video Projects

This directory contains individual video projects. Each subdirectory represents a distinct video composition.

## Structure of a Video Project

Each video folder (e.g., `src/videos/my-video/`) should follow this structure:

- **`index.tsx`**: The entry point component. It should export the main composition component.
  - **Recommend**: Use `Series` from `remotion` for sequential scenes to manage complexity.
- **`config.ts`**: Configuration constants (resolution, FPS, duration, color palette).
- **`segments/`**: A folder containing individual scenes/segments as separate React components.
- **`assets/`**: (Optional) Video-specific assets if not in `public/`.

## Creating a New Video

1. Create a new folder: `src/videos/new-video-name`.
2. Create `config.ts` defining the `id`, `durationInFrames`, etc.
3. Create `index.tsx` that stitches together segments.
4. Export the composition and config in `src/Root.tsx`.

## Best Practices

- **Reuse Shared Components**: Import from `src/shared/components`.
- **Isolate Complexity**: Keep segment logic inside `segments/` components. The `index.tsx` should only be an orchestrator.
- **Config Driven**: Avoid hardcoding values in components; use `config.ts` or props.
