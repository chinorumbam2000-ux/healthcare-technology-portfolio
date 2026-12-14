import type { ReactNode } from 'react';

/**
 * A framed application screenshot with its caption. Width and height are
 * given so the page does not shift while the image loads; below-the-fold
 * images load lazily.
 */
export default function Screenshot({
  src,
  width,
  height,
  alt,
  caption,
  className = 'try-it__shot',
  lazy = false,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: ReactNode;
  className?: string;
  lazy?: boolean;
}) {
  return (
    <figure className={className}>
      <div className="try-it__frame">
        <img src={src} width={width} height={height} alt={alt} loading={lazy ? 'lazy' : undefined} decoding="async" />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
