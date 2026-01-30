import { staticFile } from "remotion";

/**
 * Helper to get the absolute path for an asset in the public folder.
 * This abstracts away the staticFile call and allows for future expansion
 * (e.g. checking if file exists, or supporting remote URLs).
 * 
 * @param path - Path relative to the public folder (e.g. "images/logo.png")
 * @returns string - Resolves path for Remotion
 */
export const getAssetUrl = (path: string): string => {
  if (path.startsWith("http")) {
    return path;
  }
  return staticFile(path);
};

/**
 * Examples of expected folder structure in public/:
 * public/
 *   ├── assets/
 *   │   ├── audio/
 *   │   ├── images/
 *   │   ├── video/
 *   │   └── fonts/
 *   └── ...
 */
