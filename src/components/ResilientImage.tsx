import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fit?: 'cover' | 'contain';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fit = 'cover',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const fitClass = fit === 'contain' ? 'object-contain' : 'object-cover';

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#FBF6EE] to-[#F3ECE1] text-[#52525B] p-6 text-center ${className}`}
      >
        <UtensilsCrossed className="w-7 h-7 opacity-60 text-[#E11D1D]" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide max-w-[180px]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${fitClass} ${className}`}
    />
  );
}
