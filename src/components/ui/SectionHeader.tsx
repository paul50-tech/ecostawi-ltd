import type { ReactNode } from 'react';

export interface SectionHeaderProps {
  kicker?: string;
  title: string;
  lead?: string;
  as?: 'h1' | 'h2' | 'h3';
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  divider?: boolean;
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  kicker,
  title,
  lead,
  as = 'h2',
  align = 'left',
  tone = 'light',
  divider = false,
  action,
  className = '',
}: SectionHeaderProps) {
  const HeadingTag = as;
  const headingScale =
    as === 'h1' ? 'type-h1' : as === 'h2' ? 'type-h2' : 'type-h3';

  const isCenter = align === 'center';
  const kickerColor = tone === 'dark' ? 'text-amber-100' : 'text-terracotta-700';
  const titleColor = tone === 'dark' ? 'text-canvas' : 'text-ink-900';
  const leadColor = tone === 'dark' ? 'text-canvas/85' : 'text-ink-700';
  const dividerColor =
    tone === 'dark' ? 'border-white/15' : 'border-border-hairline';

  return (
    <div
      className={`${
        divider ? `border-b pb-6 ${dividerColor}` : ''
      } ${
        isCenter ? 'mx-auto max-w-2xl text-center' : 'flex flex-col gap-4 md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={`flex flex-col gap-3 ${isCenter ? 'items-center' : 'max-w-2xl'}`}>
        {kicker && <p className={`type-kicker ${kickerColor}`}>{kicker}</p>}
        <HeadingTag className={`${headingScale} ${titleColor}`}>{title}</HeadingTag>
        {lead && <p className={`type-lead ${leadColor}`}>{lead}</p>}
      </div>
      {action && !isCenter && <div className="shrink-0 pt-2 md:pt-0">{action}</div>}
    </div>
  );
}
