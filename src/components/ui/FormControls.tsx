import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';
import { AlertCircle, CheckCircle2, ChevronDown } from 'lucide-react';

export interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  asGroup?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}

export function FormField({
  id,
  label,
  required = false,
  asGroup = false,
  hint,
  error,
  children,
}: FormFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      {asGroup ? (
        <span className="text-[0.875rem] font-semibold tracking-[-0.005em] text-ink-900">
          {label}
          {required && (
            <span className="ml-1 font-bold text-earth-700" aria-hidden="true">
              *
            </span>
          )}
        </span>
      ) : (
        <label
          htmlFor={id}
          className="w-fit text-[0.875rem] font-semibold tracking-[-0.005em] text-ink-900"
        >
          {label}
          {required && (
            <span className="ml-1 font-bold text-earth-700" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      {children}
      {hint && !error && (
        <p id={hintId} className="text-xs leading-relaxed text-ink-500">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="animate-menu-in inline-flex w-fit items-center gap-1.5 rounded-md bg-status-error-bg/85 px-2.5 py-1 text-xs font-medium text-status-error"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

const inputBase =
  'w-full rounded-xl border bg-surface px-4 text-[0.9375rem] text-ink-900 placeholder:text-ink-500/75 shadow-[0_1px_2px_rgba(6,41,18,0.03)] transition-[border-color,background-color,box-shadow] duration-180 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none focus-visible:outline-none focus-visible:border-forest-900 focus-visible:ring-4 focus-visible:ring-forest-900/15';

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function TextInput({
  hasError = false,
  className = '',
  ...props
}: TextInputProps) {
  const borderClass = hasError
    ? 'border-status-error bg-status-error-bg/35 focus-visible:border-status-error focus-visible:ring-status-error/20'
    : 'border-border-strong/90 hover:border-forest-800/70';

  return (
    <input
      className={`${inputBase} min-h-[46px] py-2.5 ${borderClass} ${className}`}
      aria-invalid={hasError || undefined}
      {...props}
    />
  );
}

export interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
  children: ReactNode;
}

export function SelectInput({
  hasError = false,
  className = '',
  children,
  ...props
}: SelectInputProps) {
  const borderClass = hasError
    ? 'border-status-error bg-status-error-bg/35 focus-visible:border-status-error focus-visible:ring-status-error/20'
    : 'border-border-strong/90 hover:border-forest-800/70';

  return (
    <div className="relative">
      <select
        className={`${inputBase} min-h-[46px] appearance-none py-2.5 pr-11 cursor-pointer ${borderClass} ${className}`}
        aria-invalid={hasError || undefined}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
        aria-hidden="true"
      />
    </div>
  );
}

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export function TextArea({
  hasError = false,
  className = '',
  rows = 4,
  ...props
}: TextAreaProps) {
  const borderClass = hasError
    ? 'border-status-error bg-status-error-bg/35 focus-visible:border-status-error focus-visible:ring-status-error/20'
    : 'border-border-strong/90 hover:border-forest-800/70';

  return (
    <textarea
      rows={rows}
      className={`${inputBase} py-3 leading-relaxed ${borderClass} ${className}`}
      aria-invalid={hasError || undefined}
      {...props}
    />
  );
}

export interface CheckboxFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: ReactNode;
  hasError?: boolean;
}

export function CheckboxField({
  id,
  label,
  hasError = false,
  className = '',
  ...props
}: CheckboxFieldProps) {
  return (
    <label
      htmlFor={id}
      className={`flex cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-3 text-sm leading-relaxed text-ink-700 transition-[background-color,border-color,box-shadow] duration-150 focus-within:ring-2 focus-within:ring-forest-900/20 ${
        hasError
          ? 'border-status-error/65 bg-status-error-bg/35'
          : 'border-border-hairline bg-canvas/55 hover:border-border-strong hover:bg-canvas'
      } ${className}`}
    >
      <input
        id={id}
        type="checkbox"
        aria-invalid={hasError || undefined}
        className="mt-0.5 h-[18px] w-[18px] shrink-0 cursor-pointer rounded border-border-strong text-forest-900 accent-forest-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900"
        {...props}
      />
      <span>{label}</span>
    </label>
  );
}

export interface FormStatusBannerProps {
  status: 'success' | 'error';
  title: string;
  message: ReactNode;
}

export function FormStatusBanner({ status, title, message }: FormStatusBannerProps) {
  const isSuccess = status === 'success';
  return (
    <div
      role={isSuccess ? 'status' : 'alert'}
      className={`animate-menu-in flex items-start gap-3.5 rounded-xl border border-l-4 p-4 sm:p-5 shadow-[0_8px_24px_-18px_rgba(6,41,18,0.22)] ${
        isSuccess
          ? 'border-status-success/25 border-l-status-success bg-status-success-bg text-status-success'
          : 'border-status-error/25 border-l-status-error bg-status-error-bg text-status-error'
      }`}
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
          isSuccess
            ? 'bg-status-success/12 text-status-success'
            : 'bg-status-error/12 text-status-error'
        }`}
        aria-hidden="true"
      >
        {isSuccess ? (
          <CheckCircle2 className="h-5 w-5" />
        ) : (
          <AlertCircle className="h-5 w-5" />
        )}
      </span>
      <div className="flex flex-col gap-1 pt-0.5">
        <p className="font-serif text-base font-medium leading-snug text-ink-900">
          {title}
        </p>
        <p className="text-sm leading-relaxed text-ink-700">{message}</p>
      </div>
    </div>
  );
}
