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
        <span className="text-sm font-semibold text-ink-900">
          {label}
          {required && (
            <span className="ml-1 text-terracotta-700" aria-hidden="true">
              *
            </span>
          )}
        </span>
      ) : (
        <label htmlFor={id} className="text-sm font-semibold text-ink-900">
          {label}
          {required && (
            <span className="ml-1 text-terracotta-700" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      {children}
      {hint && !error && (
        <p id={hintId} className="text-xs text-ink-500">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-status-error"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

const inputBase =
  'w-full rounded-lg border bg-surface px-3.5 text-sm text-ink-900 placeholder:text-ink-500/75 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-900 focus-visible:border-forest-900';

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function TextInput({
  hasError = false,
  className = '',
  ...props
}: TextInputProps) {
  const borderClass = hasError
    ? 'border-status-error focus-visible:ring-status-error'
    : 'border-border-strong hover:border-forest-800';

  return (
    <input
      className={`${inputBase} min-h-[44px] py-2.5 ${borderClass} ${className}`}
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
    ? 'border-status-error focus-visible:ring-status-error'
    : 'border-border-strong hover:border-forest-800';

  return (
    <div className="relative">
      <select
        className={`${inputBase} min-h-[44px] appearance-none py-2.5 pr-10 ${borderClass} ${className}`}
        aria-invalid={hasError || undefined}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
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
    ? 'border-status-error focus-visible:ring-status-error'
    : 'border-border-strong hover:border-forest-800';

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
      className={`flex cursor-pointer items-start gap-3 text-sm text-ink-700 ${className}`}
    >
      <input
        id={id}
        type="checkbox"
        aria-invalid={hasError || undefined}
        className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-strong text-forest-900 accent-forest-900"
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
      className={`flex items-start gap-3 rounded-xl border p-4 ${
        isSuccess
          ? 'border-status-success/30 bg-status-success-bg text-status-success'
          : 'border-status-error/30 bg-status-error-bg text-status-error'
      }`}
    >
      {isSuccess ? (
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      ) : (
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      )}
      <div className="flex flex-col gap-0.5">
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-sm text-ink-900">{message}</p>
      </div>
    </div>
  );
}
