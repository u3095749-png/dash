export function getResponsiveImageSrcSet(image: string): string | undefined {
  if (!image.startsWith('/images/') || !image.endsWith('.webp')) return undefined;

  const base = image.slice(0, -'.webp'.length);
  const sourceWidth = image.includes('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrbmkvx3IC5HvxFsJiSq2VU5bDUO6VkCwjAOFvsd0fSIaW0ehyFSqImJY&s') ? 1376 : 960;

  return [
    `${base}-400.webp 400w`,
    `${base}-640.webp 640w`,
    `${base}-800.webp 800w`,
    `${image} ${sourceWidth}w`
  ].join(', ');
}
