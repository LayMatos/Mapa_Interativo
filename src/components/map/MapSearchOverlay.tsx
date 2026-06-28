import { MapSearchControl } from './tools/MapSearchControl';
import { IconSearch } from './ui/MapIcons';
import { cn } from '../../lib/cn';

/** Barra de busca compacta — canto superior esquerdo do mapa (não cobre o centro). */
export function MapSearchOverlay({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'pointer-events-none absolute left-12 top-2 z-[550] sm:left-14 sm:top-3',
        'max-[1023px]:inset-x-2 max-[1023px]:left-2 max-[1023px]:right-2',
        className,
      )}
    >
      <div
        className={cn(
          'pointer-events-auto flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/95 py-1 pl-2.5 pr-1 shadow-md backdrop-blur-md dark:border-slate-600/80 dark:bg-slate-900/95',
          'w-[min(100%,240px)] max-[1023px]:mx-auto max-[1023px]:w-full max-[1023px]:max-w-md',
        )}
      >
        <IconSearch className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden />
        <MapSearchControl className="min-w-0 flex-1" compact embedded />
      </div>
    </div>
  );
}
