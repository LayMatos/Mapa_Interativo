import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';

export function MapSection({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn('space-y-2', className)}>
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">{title}</h3>
        {description ? (
          <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

export function MapToolGrid({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('grid grid-cols-2 gap-2 sm:grid-cols-2', className)}>{children}</div>
  );
}

export function MapToolButton({
  icon,
  label,
  active,
  disabled,
  onClick,
  className,
}: {
  icon: ReactNode;
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      className={cn(
        'flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-center transition active:scale-[0.98]',
        active
          ? 'border-primary-400 bg-primary-50 text-primary-800 dark:border-primary-600 dark:bg-primary-950/50 dark:text-primary-200'
          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-750',
        disabled && 'cursor-not-allowed opacity-50',
        className,
      )}
    >
      <span className="flex h-8 w-8 items-center justify-center [&>svg]:h-5 [&>svg]:w-5">{icon}</span>
      <span className="text-[11px] font-semibold leading-tight">{label}</span>
    </button>
  );
}

export function MapToggleCard({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5 transition hover:border-primary-300 dark:border-slate-600 dark:bg-slate-800 dark:hover:border-primary-700">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
      />
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-slate-800 dark:text-slate-100">{label}</span>
        {hint ? <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">{hint}</span> : null}
      </span>
    </label>
  );
}
