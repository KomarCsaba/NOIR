import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/plate-*.webp', {
  eager: true,
});
export const plate = (id: number) => files['../assets/plate-' + id + '.webp'].default;
