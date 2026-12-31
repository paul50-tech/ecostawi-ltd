import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

export type ButtonVariant =
  | 'primary'
  | 'accent'
  | 'secondary'
  | 'on-dark'
  | 'on-dark-secondary'
  | 'hero-primary'
  | 'hero-secondary';

export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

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
    'bg-earth-600 text-white hover:bg-earth-700 active:bg-earth-700 border border-transparent shadow-xs',
  secondary:
    'bg-transparent text-forest-900 border border-forest-900/35 hover:border-forest-900 hover:bg-forest-50 active:bg-forest-100',
  'on-dark':
    'bg-earth-600 text-white hover:bg-earth-700 active:bg-earth-700 border border-white/15 focus-visible:outline-earth-100',
  'on-dark-secondary':
    'bg-transparent text-canvas border border-canvas/55 hover:border-canvas hover:bg-white/10 active:bg-white/15 focus-visible:outline-earth-100',
  'hero-primary':
    'bg-canvas text-forest-950 border border-canvas/85 shadow-[0_14px_34px_-10px_rgba(6,41,18,0.58)] hover:bg-white hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-10px_rgba(6,41,18,0.68)] active:translate-y-0 active:bg-forest-50 focus-visible:outline-canvas',
  'hero-secondary':
    'bg-forest-950/38 text-canvas border border-canvas/55 backdrop-blur-sm hover:bg-forest-950/60 hover:border-canvas hover:-translate-y-0.5 active:translate-y-0 active:bg-forest-950/75 focus-visible:outline-canvas',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] px-4 py-2 text-sm gap-2',
  md: 'min-h-[44px] px-5 py-2.5 text-sm gap-2',
  lg: 'min-h-[48px] px-6 sm:px-7 py-3 text-base gap-2.5',
  xl: 'min-h-[54px] px-6 sm:px-8 py-3.5 text-[0.975rem] sm:text-base font-semibold tracking-[-0.005em] gap-2.5',
};

const baseClasses =
  'group inline-flex items-center justify-center rounded-lg font-medium text-center leading-snug whitespace-normal sm:whitespace-nowrap shrink-0 cursor-pointer transition-[color,background-color,border-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.985] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100';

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
      ? 'text-canvas hover:text-earth-100 decoration-canvas/55 hover:decoration-earth-100 focus-visible:outline-earth-100'
      : 'text-forest-900 hover:text-earth-700 decoration-forest-900/35 hover:decoration-earth-700';

  return (
    <a
      className={`group inline-flex min-h-[44px] items-center gap-1.5 py-1.5 text-sm font-semibold underline underline-offset-4 transition-colors duration-150 whitespace-normal sm:whitespace-nowrap shrink-0 cursor-pointer ${toneClass} ${className}`}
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
