import { useMapFeatures } from '../../contexts/MapFeaturesContext';
import { cn } from '../../lib/cn';

export interface MapStatusStripProps {
  exploreMode: boolean;
  hasDataLayers: boolean;
  className?: string;
}

/** Faixa de status sobre o mapa (modo explorar, camadas, medidor, GPS). */
export function MapStatusStrip({ exploreMode, hasDataLayers, className }: MapStatusStripProps) {
  const { measureActive, measureSummary, geolocationStatus, geolocationError } = useMapFeatures();

  const showGeolocation =
    geolocationStatus === 'loading' || geolocationStatus === 'error' || geolocationStatus === 'success';

  if (!exploreMode && hasDataLayers && !measureActive && !measureSummary && !showGeolocation) {
    return null;
  }

  return (
    <div
      className={cn(
        'pointer-events-none absolute inset-x-2 bottom-2 z-[550] flex flex-col gap-1.5 sm:inset-x-3 sm:bottom-3',
        className,
      )}
    >
      {geolocationStatus === 'loading' ? (
        <p className="pointer-events-auto rounded-xl border border-blue-200/90 bg-blue-50/95 px-3 py-2 text-xs font-medium text-blue-900 shadow-md backdrop-blur-sm dark:border-blue-800 dark:bg-blue-950/90 dark:text-blue-100">
          Obtendo localização…
        </p>
      ) : null}

      {geolocationError ? (
        <p className="pointer-events-auto rounded-xl border border-red-200/90 bg-red-50/95 px-3 py-2 text-xs font-medium text-red-900 shadow-md backdrop-blur-sm dark:border-red-900 dark:bg-red-950/90 dark:text-red-100">
          {geolocationError}
        </p>
      ) : null}

      {geolocationStatus === 'success' && !geolocationError ? (
        <p className="pointer-events-auto rounded-xl border border-emerald-200/90 bg-emerald-50/95 px-3 py-2 text-xs font-medium text-emerald-900 shadow-md backdrop-blur-sm dark:border-emerald-800 dark:bg-emerald-950/90 dark:text-emerald-100">
          Localização encontrada — ponto azul no mapa
        </p>
      ) : null}

      {exploreMode ? (
        <p className="pointer-events-auto rounded-xl border border-sky-200/90 bg-sky-50/95 px-3 py-2 text-xs font-medium text-sky-900 shadow-md backdrop-blur-sm dark:border-sky-800 dark:bg-sky-950/90 dark:text-sky-100">
          Modo explorar — zoom urbano liberado, camadas de dados desligadas
        </p>
      ) : null}

      {!exploreMode && !hasDataLayers ? (
        <p className="pointer-events-auto rounded-xl border border-emerald-200/90 bg-emerald-50/95 px-3 py-2 text-xs font-medium text-emerald-900 shadow-md backdrop-blur-sm dark:border-emerald-800 dark:bg-emerald-950/90 dark:text-emerald-100">
          Nenhuma camada de dados — abra Controles → Camadas para ativar
        </p>
      ) : null}

      {measureActive || measureSummary ? (
        <p className="pointer-events-auto rounded-xl border border-blue-200/90 bg-blue-50/95 px-3 py-2 text-xs font-medium text-blue-900 shadow-md backdrop-blur-sm dark:border-blue-800 dark:bg-blue-950/90 dark:text-blue-100">
          {measureActive ? '📏 Medindo — clique no mapa · duplo clique para finalizar' : measureSummary}
        </p>
      ) : null}
    </div>
  );
}
