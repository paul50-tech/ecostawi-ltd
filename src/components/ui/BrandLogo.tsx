export interface BrandLogoProps {
  className?: string;
  priority?: boolean;
  /** Blends the logo's white backdrop seamlessly into light warm-canvas surfaces. */
  blendOnLight?: boolean;
}

export function BrandLogo({
  className = 'h-12',
  priority = false,
  blendOnLight = false,
}: BrandLogoProps) {
  return (
    <span
      className={`relative inline-block aspect-[440/171] shrink-0 overflow-hidden select-none ${className}`}
    >
      <img
        src="/assets/images/ecostawi_logo.webp"
        alt="EcoStawi — Verified Nature. Bankable Impact."
        width={320}
        height={320}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        className={`pointer-events-none absolute -left-[6.818%] -top-[92.398%] h-[292.398%] w-[113.636%] max-w-none ${
          blendOnLight ? 'mix-blend-multiply' : ''
        }`}
      />
    </span>
  );
}
