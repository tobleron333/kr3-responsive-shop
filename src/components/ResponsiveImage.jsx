import { imageUrl } from '../lib/assets';

export default function ResponsiveImage({
  name,
  widths = [360, 720],
  sizes = '100vw',
  alt,
  width,
  height,
  className = '',
  loading = 'lazy',
}) {
  const sorted = [...widths].sort((a, b) => a - b);
  const largest = sorted[sorted.length - 1];
  const srcSet = sorted.map((value) => `${imageUrl(name, value)} ${value}w`).join(', ');

  return (
    <img
      src={imageUrl(name, largest)}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width || largest}
      height={height || Math.round(largest * 1.25)}
      className={className}
      loading={loading}
      decoding="async"
    />
  );
}
