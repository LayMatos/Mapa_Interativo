import { useMapFeatures } from '../../../contexts/MapFeaturesContext';
import { cn } from '../../../lib/cn';

export interface MapGeolocationButtonProps {
  className?: string;
}

/** Botão "Minha localização" — dispara o controlador dentro do mapa. */
export function MapGeolocationButton({ className }: MapGeolocationButtonProps) {
  const { requestGeolocation, geolocationStatus } = useMapFeatures();
  const loading = geolocationStatus === 'loading';

  return (
    <button
      type="button"
      onClick={requestGeolocation}
      disabled={loading}
      title="Minha localização"
      className={cn(
        'inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700',
        className,
      )}
      aria-label="Ir para minha localização"
    >
      {loading ? (
        <span className="text-xs font-semibold">…</span>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path
            fillRule="evenodd"
            d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
            clipRule="evenodd"
          />
        </svg>
      )}
    </button>
  );
}
