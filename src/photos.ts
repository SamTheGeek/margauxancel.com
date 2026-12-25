// Finds a photo by its path inside src/assets/photos/, e.g. "japan/img_0348.jpg".
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/photos/**/*.{jpg,jpeg,png,webp}', { eager: true });

export function photoFile(path: string) {
  const file = files[`/src/assets/photos/${path}`]?.default;
  if (!file) throw new Error(`Photo not found: src/assets/photos/${path}`);
  return file;
}
