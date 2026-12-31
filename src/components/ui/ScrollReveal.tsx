import { useEffect, useRef, useState, type ReactNode } from 'react';

export interface ScrollRevealProps {
  children: ReactNode;
  /** Delay in seconds (kept subtle and capped to keep sequences crisp). */
  delay?: number;
  className?: string;
}

function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function ScrollReveal({
  children,
  delay = 0,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState<boolean>(() => {
    if (getPrefersReducedMotion()) return true;
    return typeof IntersectionObserver === 'undefined';
  });

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;

    const clampedDelayMs = Math.min(Math.max(Math.round(delay * 1000), 0), 280);
    let timeoutId: number | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !entry.isIntersecting) return;

        observer.disconnect();
        if (clampedDelayMs > 0) {
          timeoutId = window.setTimeout(() => setVisible(true), clampedDelayMs);
        } else {
          setVisible(true);
        }
      },
      {
        rootMargin: '0px 0px -36px 0px',
        threshold: 0.06,
      },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [delay, visible]);

  return (
    <div
      ref={ref}
      data-visible={visible ? 'true' : 'false'}
      className={`eco-reveal ${className}`}
    >
      {children}
    </div>
  );
}
