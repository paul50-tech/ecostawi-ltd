import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

export type ButtonVariant =
  | 'primary'
  | 'accent'
  | 'secondary'
  | 'on-dark'
  | 'on-dark-secondary';

export type ButtonSize = 'sm' | 'md' | 'lg';

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  className?: string;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-forest-900 text-canvas hover:bg-forest-800 active:bg-forest-950 border border-transparent shadow-xs',
  accent:
    'bg-terracotta-600 text-white hover:bg-terracotta-700 active:bg-terracotta-700 border border-transparent shadow-xs',
  secondary:
    'bg-transparent text-forest-900 border border-forest-900/35 hover:border-forest-900 hover:bg-forest-50 active:bg-forest-100',
  'on-dark':
    'bg-terracotta-600 text-white hover:bg-terracotta-700 active:bg-terracotta-700 border border-white/15 focus-visible:outline-amber-100',
  'on-dark-secondary':
    'bg-transparent text-canvas border border-canvas/55 hover:border-canvas hover:bg-white/10 active:bg-white/15 focus-visible:outline-amber-100',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-sm gap-2',
  md: 'min-h-[44px] px-5 py-2.5 text-sm gap-2',
  lg: 'min-h-[48px] px-7 py-3 text-base gap-2.5',
};

const baseClasses =
  'inline-flex items-center justify-center rounded-lg font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ease-out disabled:opacity-50 disabled:cursor-not-allowed';

export type ButtonProps = SharedProps & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant = 'primary',
  size = 'md',
  leadingIcon,
  trailingIcon,
  className = '',
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {leadingIcon && <span className="shrink-0" aria-hidden="true">{leadingIcon}</span>}
      <span>{children}</span>
      {trailingIcon && <span className="shrink-0" aria-hidden="true">{trailingIcon}</span>}
    </button>
  );
}

export type ButtonLinkProps = SharedProps & AnchorHTMLAttributes<HTMLAnchorElement>;

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  leadingIcon,
  trailingIcon,
  className = '',
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {leadingIcon && <span className="shrink-0" aria-hidden="true">{leadingIcon}</span>}
      <span>{children}</span>
      {trailingIcon && <span className="shrink-0" aria-hidden="true">{trailingIcon}</span>}
    </a>
  );
}

export interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  tone?: 'dark' | 'light';
  showArrow?: boolean;
  children: ReactNode;
}

export function TextLink({
  tone = 'dark',
  showArrow = true,
  className = '',
  children,
  ...props
}: TextLinkProps) {
  const toneClass =
    tone === 'light'
      ? 'text-canvas hover:text-amber-100 decoration-canvas/55 hover:decoration-amber-100 focus-visible:outline-amber-100'
      : 'text-forest-900 hover:text-terracotta-700 decoration-forest-900/35 hover:decoration-terracotta-700';

  return (
    <a
      className={`group inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${toneClass} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </a>
  );
}
