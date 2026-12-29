import { rmSync } from 'fs';

// Removes a build cache directory after a successful run. No child process.
export function clearBuildCache(cacheDir) {
  rmSync(cacheDir, { recursive: true, force: true });
}
