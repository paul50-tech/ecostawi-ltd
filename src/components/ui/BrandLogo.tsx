export interface BrandLogoProps {
  className?: string;
  priority?: boolean;
}

export function BrandLogo({
  className = 'h-12',
  priority = false,
}: BrandLogoProps) {
  return (
    <span
      className={`relative inline-block aspect-[440/171] shrink-0 overflow-hidden select-none ${className}`}
    >
      <img
        src="/assets/aistudio/image_1b4bb7f6-removebg-preview_082a9f55.png"
        alt="EcoStawi — Verified Nature. Bankable Impact."
        width={500}
        height={500}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute -left-[6.818%] -top-[92.398%] h-[292.398%] w-[113.636%] max-w-none"
      />
    </span>
  );
}
