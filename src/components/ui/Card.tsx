import type { ReactNode } from 'react';

export type CardTone = 'surface' | 'muted' | 'forest';

export interface CardProps {
  tone?: CardTone;
  interactive?: boolean;
  className?: string;
  children: ReactNode;
}

const toneClasses: Record<CardTone, string> = {
  surface: 'bg-surface border border-border-hairline text-ink-900',
  muted: 'bg-surface-muted border border-border-hairline text-ink-900',
  forest: 'bg-forest-900 border border-forest-800 text-canvas',
};

export function Card({
  tone = 'surface',
  interactive = false,
  className = '',
  children,
}: CardProps) {
  const interactiveClasses = interactive
    ? 'transition-colors duration-150 hover:border-border-strong'
    : '';

  return (
    <div
      className={`rounded-xl p-6 sm:p-8 ${toneClasses[tone]} ${interactiveClasses} ${className}`}
    >
      {children}
    </div>
  );
}

export interface StepCardProps {
  stepNumber: string;
  title: string;
  description: string;
  tone?: 'surface' | 'muted';
  className?: string;
}

export function StepCard({
  stepNumber,
  title,
  description,
  tone = 'surface',
  className = '',
}: StepCardProps) {
  return (
    <Card tone={tone} className={`flex flex-col justify-between gap-5 ${className}`}>
      <div className="flex flex-col gap-3">
        <span
          className="font-sans text-xs font-semibold tracking-[0.06em] tabular-nums text-earth-700"
          aria-hidden="true"
        >
          {stepNumber}
        </span>
        <h3 className="type-h3 text-ink-900">{title}</h3>
      </div>
      <p className="type-body text-ink-700">{description}</p>
    </Card>
  );
}
