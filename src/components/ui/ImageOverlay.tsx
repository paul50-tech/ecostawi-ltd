import { useState, type ReactNode } from 'react';

export type OverlayScrim = 'bottom' | 'left' | 'full';

export interface ImageOverlayProps {
  imageSrc?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  scrim?: OverlayScrim;
  minHeightClass?: string;
  rounded?: boolean;
  noPadding?: boolean;
  priority?: boolean;
  className?: string;
  children: ReactNode;
}

const scrimStyles: Record<OverlayScrim, string> = {
  bottom:
    'bg-gradient-to-t from-forest-950/92 via-forest-950/60 to-forest-950/25',
  left:
    'bg-gradient-to-tr from-forest-950/95 via-forest-950/76 to-forest-950/30',
  full: 'bg-forest-950/72',
};

export function ImageOverlay({
  imageSrc,
  imageAlt = '',
  imageWidth = 2000,
  imageHeight = 1125,
  scrim = 'left',
  minHeightClass = 'min-h-[420px] md:min-h-[500px]',
  rounded = true,
  noPadding = false,
  priority = false,
  className = '',
  children,
}: ImageOverlayProps) {
  const [imageError, setImageError] = useState(false);
  const showRealImage = Boolean(imageSrc) && !imageError;

  return (
    <div
      className={`relative overflow-hidden bg-forest-900 text-canvas ${
        rounded ? 'rounded-2xl' : ''
      } ${minHeightClass} ${className}`}
    >
      {showRealImage ? (
        <img
          src={imageSrc}
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        /* Tonal forest architectural backdrop used when no photograph is supplied */
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_78%_28%,_#265842_0%,_#123325_52%,_#0a1f16_100%)]"
          aria-hidden="true"
        >
          <svg
            className="h-full w-full opacity-20"
            viewBox="0 0 1200 600"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            <path
              d="M-40 480 C 240 360, 420 510, 740 380 C 960 290, 1120 340, 1260 240"
              stroke="#e5ece8"
              strokeWidth="1.2"
            />
            <path
              d="M-40 530 C 260 410, 480 550, 790 420 C 1000 330, 1140 380, 1260 290"
              stroke="#e5ece8"
              strokeWidth="1"
            />
            <path
              d="M-40 420 C 210 310, 400 450, 710 320 C 930 230, 1080 280, 1260 170"
              stroke="#e5ece8"
              strokeWidth="0.9"
            />
            <path
              d="M120 620 C 320 460, 560 490, 860 360 C 1040 285, 1150 240, 1240 120"
              stroke="#c85c30"
              strokeWidth="1"
              strokeOpacity="0.65"
            />
          </svg>
        </div>
      )}

      {/* Measured contrast scrim for WCAG AA text legibility */}
      <div className={`absolute inset-0 ${scrimStyles[scrim]}`} aria-hidden="true" />

      {/* Foreground editorial slot */}
      <div
        className={`relative z-10 flex h-full min-h-[inherit] flex-col justify-end ${
          noPadding ? '' : 'p-6 sm:p-10 lg:p-14'
        }`}
      >
        {children}
      </div>
    </div>
  );
}
