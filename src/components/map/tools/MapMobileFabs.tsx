import { useMapFeatures } from '../../../contexts/MapFeaturesContext';
import { MapGeolocationButton } from './MapGeolocationButton';
import { cn } from '../../../lib/cn';

/** FABs flutuantes no mobile (GPS + medidor). */
export function MapMobileFabs({ className }: { className?: string }) {
  const { measureActive, setMeasureActive } = useMapFeatures();

  return (
    <div className={cn('pointer-events-none absolute bottom-3 right-3 z-[600] flex flex-col gap-2', className)}>
      <MapGeolocationButton className="pointer-events-auto shadow-md" />
      <button
        type="button"
        onClick={() => setMeasureActive(!measureActive)}
        className={cn(
          'pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border shadow-md transition',
          measureActive
            ? 'border-blue-400 bg-blue-600 text-white'
            : 'border-slate-200 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200',
        )}
        aria-label="Medir distância"
        title="Medir distância"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M21.71 16.29l-2.83-2.83a1 1 0 00-1.41 0l-2.12 2.12-1.41-1.41 2.12-2.12a1 1 0 000-1.41l-2.83-2.83a1 1 0 00-1.41 0l-2.83 2.83a1 1 0 000 1.41l2.12 2.12-1.41 1.41-2.12-2.12a1 1 0 00-1.41 0l-2.83 2.83a1 1 0 001.41 1.41l2.12-2.12 1.41 1.41-2.12 2.12a1 1 0 001.41 1.41l2.83-2.83a1 1 0 000-1.41l-2.12-2.12 1.41-1.41 2.12 2.12a1 1 0 001.41 0l2.83-2.83a1 1 0 000-1.41z" />
        </svg>
      </button>
    </div>
  );
}
