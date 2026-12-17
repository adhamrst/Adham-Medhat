import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  className?: string;
  fallbackLabel: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
}

export function ResilientImage({
  src,
  srcSet,
  sizes,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
  fetchPriority = 'auto',
  width,
  height,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <span
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-elevated via-fallback-mid to-fallback-end text-center p-6 border border-hairline ${className}`}
      >
        <span className="font-editorial text-2xl text-accent tracking-tight">
          {fallbackLabel}
        </span>
      </span>
    );
  }

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      width={width}
      height={height}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
