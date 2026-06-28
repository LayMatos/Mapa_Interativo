import { cn } from '../../../lib/cn';

export type CrLegendItem = {
  id: string;
  label: string;
  color: string;
  description?: string;
};

export interface CrLegendPanelCoreProps {
  items: CrLegendItem[];
  selectedId?: string | null;
  onSelect?: (id: string | null) => void;
  title?: string;
  className?: string;
  /** `grid` = grade compacta (mobile); `list` = lista completa (desktop). */
  variant?: 'list' | 'grid';
  collapsed?: boolean;
  onToggleCollapsed?: () => void;
}

export function CrLegendPanelCore({
  items,
  selectedId = null,
  onSelect,
  title = 'Comandos Regionais',
  className = '',
  variant = 'list',
  collapsed = false,
  onToggleCollapsed,
}: CrLegendPanelCoreProps) {
  if (variant === 'grid') {
    const selectedItem = items.find((item) => item.id === selectedId);

    if (collapsed && onToggleCollapsed) {
      return (
        <button
          type="button"
          onClick={onToggleCollapsed}
          className={cn(
            'w-full rounded-2xl border border-slate-200/90 bg-white/95 px-4 py-3 text-left text-sm font-semibold text-slate-800 shadow-sm dark:border-slate-600/80 dark:bg-slate-900/95 dark:text-slate-100',
            className,
          )}
        >
          Legenda CR {selectedItem ? `· ${selectedItem.label}` : ''} ▼
        </button>
      );
    }

    return (
      <div
        className={cn(
          'w-full rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-sm dark:border-slate-600/80 dark:bg-slate-900/95',
          className,
        )}
        role="region"
        aria-label="Legenda dos Comandos Regionais"
      >
        <div className="mb-4 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{title}</p>
            {onToggleCollapsed ? (
              <button
                type="button"
                onClick={onToggleCollapsed}
                className="text-xs font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              >
                Recolher
              </button>
            ) : null}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Toque em um comando para filtrar o mapa
          </p>
        </div>

        {selectedItem ? (
          <div className="mb-4 flex items-center gap-3 rounded-xl border border-primary-200 bg-primary-50/90 px-3 py-2.5 dark:border-primary-800 dark:bg-primary-950/40">
            <span
              className="h-10 w-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: selectedItem.color }}
              aria-hidden
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-primary-900 dark:text-primary-100">{selectedItem.label}</p>
              {selectedItem.description ? (
                <p className="truncate text-xs text-slate-600 dark:text-slate-400">{selectedItem.description}</p>
              ) : null}
            </div>
            {onSelect ? (
              <button
                type="button"
                onClick={() => onSelect(null)}
                className="inline-flex h-9 shrink-0 items-center justify-center rounded-lg border border-primary-200 bg-white px-3 text-xs font-semibold text-primary-700 transition hover:bg-primary-100 dark:border-primary-700 dark:bg-slate-800 dark:text-primary-300 dark:hover:bg-slate-700"
                aria-label="Limpar filtro de CR"
              >
                Limpar
              </button>
            ) : null}
          </div>
        ) : null}

        <ul className="grid grid-cols-2 gap-2.5">
          {items.map((item) => {
            const isSelected = selectedId === item.id;
            const isDimmed = selectedId != null && !isSelected;

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onSelect?.(isSelected ? null : item.id)}
                  className={cn(
                    'flex min-h-[3.25rem] w-full items-center gap-2.5 rounded-xl border px-2.5 py-2 text-left transition active:scale-[0.98]',
                    isSelected
                      ? 'border-primary-400 bg-primary-50 shadow-sm ring-2 ring-primary-400/60 dark:border-primary-500 dark:bg-primary-950/50 dark:ring-primary-500/50'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:hover:border-slate-500 dark:hover:bg-slate-750',
                    isDimmed && 'opacity-55',
                  )}
                  aria-pressed={isSelected}
                >
                  <span
                    className="h-8 w-8 shrink-0 rounded-lg border border-slate-200/80 shadow-inner dark:border-slate-500/50"
                    style={{ backgroundColor: item.color }}
                    aria-hidden
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold leading-tight text-slate-900 dark:text-slate-100">
                      {item.label}
                    </span>
                    {item.description ? (
                      <span className="block truncate text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                        {item.description.replace('Sede: ', '')}
                      </span>
                    ) : null}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {selectedId && onSelect ? (
          <button
            type="button"
            onClick={() => onSelect(null)}
            className="mt-4 w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Limpar filtro
          </button>
        ) : null}
      </div>
    );
  }

  if (variant === 'list') {
    if (collapsed && onToggleCollapsed) {
      const selectedItem = items.find((item) => item.id === selectedId);
      return (
        <button
          type="button"
          onClick={onToggleCollapsed}
          className={cn(
            'w-full rounded-xl border border-slate-200/90 bg-white/95 px-3 py-2.5 text-left text-sm font-semibold text-slate-800 shadow-sm dark:border-slate-600/80 dark:bg-slate-900/95',
            className,
          )}
        >
          Legenda CR {selectedItem ? `· ${selectedItem.label}` : ''} ▼
        </button>
      );
    }

    return (
      <div
        className={cn(
          'overflow-y-auto rounded-xl border border-gray-200/90 bg-white/95 p-3 shadow-md dark:border-slate-600 dark:bg-slate-900/95',
          className,
        )}
        role="region"
        aria-label="Legenda dos Comandos Regionais"
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary-700 dark:text-primary-300">
            {title}
          </p>
          {onToggleCollapsed ? (
            <button
              type="button"
              onClick={onToggleCollapsed}
              className="text-[11px] font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
            >
              Recolher
            </button>
          ) : null}
        </div>
        <ul className="space-y-0.5">
        {items.map((item) => {
          const isSelected = selectedId === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelect?.(isSelected ? null : item.id)}
                className={cn(
                  'flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition',
                  isSelected
                    ? 'bg-primary-50 ring-1 ring-primary-400 dark:bg-primary-950/40 dark:ring-primary-500'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/80',
                )}
                aria-pressed={isSelected}
              >
                <span
                  className="h-3.5 w-3.5 shrink-0 rounded-sm border border-slate-300 dark:border-slate-500"
                  style={{ backgroundColor: item.color }}
                  aria-hidden
                />
                <span className="min-w-0 flex-1">
                  <span className="font-semibold text-slate-800 dark:text-slate-100">{item.label}</span>
                  {item.description ? (
                    <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                      {item.description}
                    </span>
                  ) : null}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {selectedId && onSelect ? (
        <button
          type="button"
          onClick={() => onSelect(null)}
          className="mt-2 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Limpar seleção
        </button>
      ) : null}
      </div>
    );
  }

  return null;
}
