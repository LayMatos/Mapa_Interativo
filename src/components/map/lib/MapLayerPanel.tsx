import { cn } from '../../../lib/cn';

export type MapLayerOption = {
  id: string;
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export interface MapLayerPanelProps {
  title?: string;
  layers: MapLayerOption[];
  className?: string;
  ariaLabel?: string;
  /** `compact` = chips horizontais (mobile); `panel` = painel completo (desktop). */
  variant?: 'panel' | 'compact';
}

function LayerChip({ id, label, checked, onChange }: MapLayerOption) {
  return (
    <button
      type="button"
      id={id}
      aria-pressed={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        'shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition',
        checked
          ? 'border-primary-500 bg-primary-50 text-primary-800 dark:border-primary-400 dark:bg-primary-950/50 dark:text-primary-200'
          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300',
      )}
    >
      {label}
    </button>
  );
}

function LayerToggleRow({ id, label, description, checked, onChange }: MapLayerOption) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-start gap-3 rounded-lg border border-gray-200/90 bg-white/95 px-3 py-2.5 shadow-sm transition hover:border-primary-300 dark:border-slate-600 dark:bg-slate-900/95 dark:hover:border-primary-600"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 shrink-0 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-slate-500 dark:bg-slate-800"
      />
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-gray-800 dark:text-slate-100">{label}</span>
        {description ? (
          <span className="mt-0.5 block text-xs leading-snug text-gray-500 dark:text-slate-400">
            {description}
          </span>
        ) : null}
      </span>
    </label>
  );
}

export function MapLayerPanel({
  title = 'Camadas',
  layers,
  className = '',
  ariaLabel = 'Painel de camadas do mapa',
  variant = 'panel',
}: MapLayerPanelProps) {
  if (variant === 'compact') {
    return (
      <div
        className={cn(
          'rounded-xl border border-slate-200/90 bg-white/95 p-3 shadow-sm dark:border-slate-600/80 dark:bg-slate-900/95',
          className,
        )}
        role="region"
        aria-label={ariaLabel}
      >
        {title ? (
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-primary-700 dark:text-primary-300">
            {title}
          </p>
        ) : null}
        <div className="flex gap-2 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {layers.map((layer) => (
            <LayerChip key={layer.id} {...layer} />
          ))}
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
      aria-label={ariaLabel}
    >
      {title ? (
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-primary-700 dark:text-primary-300">
          {title}
        </p>
      ) : null}
      <div className="space-y-2">
        {layers.map((layer) => (
          <LayerToggleRow key={layer.id} {...layer} />
        ))}
      </div>
    </div>
  );
}
