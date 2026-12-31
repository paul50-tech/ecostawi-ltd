import { useState, type ReactNode } from 'react';

export type OverlayScrim = 'bottom' | 'left' | 'full' | 'hero';

export interface ImageOverlayProps {
  imageSrc?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  sizes?: string;
  scrim?: OverlayScrim;
  minHeightClass?: string;
  rounded?: boolean;
  noPadding?: boolean;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  children: ReactNode;
}

const scrimStyles: Record<Exclude<OverlayScrim, 'hero'>, string> = {
  bottom:
    'bg-gradient-to-t from-forest-950/92 via-forest-950/60 to-forest-950/25',
  left:
    'bg-gradient-to-tr from-forest-950/95 via-forest-950/76 to-forest-950/30',
  full: 'bg-forest-950/72',
};

export function ImageOverlay({
  imageSrc,
  imageAlt = '',
  imageWidth = 1440,
  imageHeight = 810,
  sizes = '100vw',
  scrim = 'left',
  minHeightClass = 'min-h-[420px] md:min-h-[500px]',
  rounded = true,
  noPadding = false,
  priority = false,
  className = '',
  imageClassName = '',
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
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'low'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className={`absolute inset-0 h-full w-full object-cover ${imageClassName}`}
        />
      ) : (
        /* Tonal forest architectural backdrop used when no photograph is supplied */
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_78%_28%,_#167636_0%,_#085020_52%,_#062912_100%)]"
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
              stroke="#e3ece5"
              strokeWidth="1.2"
            />
            <path
              d="M-40 530 C 260 410, 480 550, 790 420 C 1000 330, 1140 380, 1260 290"
              stroke="#e3ece5"
              strokeWidth="1"
            />
            <path
              d="M-40 420 C 210 310, 400 450, 710 320 C 930 230, 1080 280, 1260 170"
              stroke="#e3ece5"
              strokeWidth="0.9"
            />
            <path
              d="M120 620 C 320 460, 560 490, 860 360 C 1040 285, 1150 240, 1240 120"
              stroke="#ac6a30"
              strokeWidth="1"
              strokeOpacity="0.65"
            />
          </svg>
        </div>
      )}

      {/* Measured contrast scrim for WCAG AA text legibility */}
      {scrim === 'hero' ? (
        <>
          {/* Mobile-first bottom-up dark-green veil keeping horizon & canopy bright */}
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(6,41,18,0.94)_0%,rgba(6,41,18,0.78)_34%,rgba(6,41,18,0.34)_64%,rgba(6,41,18,0.1)_100%)]"
            aria-hidden="true"
          />
          {/* Directional left-to-right feather on larger screens to anchor copy without boxing the photo */}
          <div
            className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(to_right,rgba(6,41,18,0.72)_0%,rgba(6,41,18,0.42)_42%,rgba(6,41,18,0.08)_72%,rgba(6,41,18,0)_100%)] md:block"
            aria-hidden="true"
          />
          {/* Soft top edge framing beneath the sticky header */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-forest-950/32 to-transparent"
            aria-hidden="true"
          />
        </>
      ) : (
        <div className={`absolute inset-0 ${scrimStyles[scrim]}`} aria-hidden="true" />
      )}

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
