import { useEffect } from 'react';
import { MapControlCenter, type MapControlTab } from './MapControlCenter';
import type { MapControlCenterProps } from './MapControlCenter';
import { IconChevronUp, IconMenu } from './ui/MapIcons';
import { cn } from '../../lib/cn';

export interface MapMobileDrawerProps extends Omit<MapControlCenterProps, 'showHeader' | 'onClose'> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultTab?: MapControlTab;
}

/** Drawer inferior no mobile — concentra todos os controles. */
export function MapMobileDrawer({
  open,
  onOpenChange,
  defaultTab = 'camadas',
  ...panelProps
}: MapMobileDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => onOpenChange(true)}
        className={cn(
          'pointer-events-auto fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-[650] inline-flex items-center gap-2 rounded-full border border-primary-500 bg-primary-600 px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-primary-700 active:scale-[0.98] md:hidden',
          open && 'pointer-events-none opacity-0',
        )}
        aria-label="Abrir controles do mapa"
        aria-expanded={open}
      >
        <IconMenu className="h-5 w-5" />
        Controles
      </button>

      {open ? (
        <div className="fixed inset-0 z-[700] md:hidden" role="presentation">
          <button
            type="button"
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-[2px]"
            aria-label="Fechar controles"
            onClick={() => onOpenChange(false)}
          />
          <div
            className="map-drawer-panel absolute inset-x-0 bottom-0 max-h-[88vh] rounded-t-3xl border-t border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
            role="dialog"
            aria-modal="true"
            aria-label="Controles do mapa"
          >
            <div className="flex justify-center py-2">
              <span className="h-1 w-10 rounded-full bg-slate-300 dark:bg-slate-600" aria-hidden />
            </div>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="absolute right-3 top-3 rounded-full p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Fechar"
            >
              <IconChevronUp className="h-5 w-5" />
            </button>
            <div className="overflow-y-auto px-3 pb-[max(1rem,env(safe-area-inset-bottom))] pt-1">
              <MapControlCenter
                {...panelProps}
                compact
                defaultTab={defaultTab}
                showHeader
                onClose={() => onOpenChange(false)}
                className="border-0 shadow-none"
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
