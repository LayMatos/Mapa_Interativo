import { cn } from '../../../lib/cn';
import type { BasemapId, BasemapOption } from '../../../config/arcgisBasemaps';

export interface BasemapPanelProps {
  options: readonly BasemapOption[];
  value: BasemapId;
  onChange: (id: BasemapId) => void;
  className?: string;
  variant?: 'panel' | 'compact';
  title?: string;
}

export function BasemapPanel({
  options,
  value,
  onChange,
  className = '',
  variant = 'panel',
  title = 'Mapa base',
}: BasemapPanelProps) {
  if (variant === 'compact') {
    return (
      <div
        className={cn(
          'rounded-xl border border-slate-200/90 bg-white/95 p-3 shadow-sm dark:border-slate-600/80 dark:bg-slate-900/95',
          className,
        )}
        role="region"
        aria-label="Seleção de mapa base"
      >
        {title ? (
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-primary-700 dark:text-primary-300">
            {title}
          </p>
        ) : null}
        <div className="flex gap-2 overflow-x-auto pb-0.5 flex-wrap [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {options.map((option) => {
            const isActive = value === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onChange(option.id)}
                className={cn(
                  'shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition',
                  isActive
                    ? 'border-primary-500 bg-primary-50 text-primary-800 dark:border-primary-400 dark:bg-primary-950/50 dark:text-primary-200'
                    : 'border-slate-200 bg-white text-slate-600 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300',
                )}
              >
                {option.label.replace('ArcGIS ', '')}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'pointer-events-auto w-[min(100%,280px)] rounded-xl border border-gray-200/90 bg-white/95 p-3 shadow-lg backdrop-blur-sm dark:border-slate-600 dark:bg-slate-900/95',
        className,
      )}
      role="region"
      aria-label="Seleção de mapa base"
    >
      {title ? (
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-primary-700 dark:text-primary-300">
          {title}
        </p>
      ) : null}
      <div className="space-y-1.5">
        {options.map((option) => {
          const isActive = value === option.id;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(option.id)}
              className={cn(
                'flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left transition',
                isActive
                  ? 'border-primary-400 bg-primary-50 ring-1 ring-primary-400 dark:border-primary-500 dark:bg-primary-950/40 dark:ring-primary-500'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:hover:bg-slate-700',
              )}
            >
              <span
                className={cn(
                  'mt-0.5 h-4 w-4 shrink-0 rounded-full border-2',
                  isActive
                    ? 'border-primary-500 bg-primary-500'
                    : 'border-slate-300 bg-white dark:border-slate-500 dark:bg-slate-700',
                )}
                aria-hidden
              />
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {option.label}
                </span>
                <span className="mt-0.5 block text-xs leading-snug text-slate-500 dark:text-slate-400">
                  {option.description}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
