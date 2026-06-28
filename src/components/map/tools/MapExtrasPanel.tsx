import { useMapFeatures } from '../../../contexts/MapFeaturesContext';
import { ARCGIS_FEATURE_LAYER_URLS } from '../../../config/arcgisFeatureLayers';
import { MapSearchControl } from './MapSearchControl';
import { MapGeolocationButton } from './MapGeolocationButton';
import { MapExportButton } from './MapExportButton';
import { MapComparePanel } from './MapComparePanel';
import { MapTimelineSlider } from './MapTimelineSlider';
import { cn } from '../../../lib/cn';

export interface MapExtrasPanelProps {
  className?: string;
  compact?: boolean;
}

function ToggleRow({
  label,
  checked,
  onChange,
  hint,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  hint?: string;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-2 rounded-lg px-1 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800/60">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
      />
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-semibold text-slate-800 dark:text-slate-100">{label}</span>
        {hint ? <span className="block text-[11px] text-slate-500">{hint}</span> : null}
      </span>
    </label>
  );
}

/** Painel de ferramentas avançadas (busca, timeline, toggles). */
export function MapExtrasPanel({ className, compact }: MapExtrasPanelProps) {
  const {
    measureActive,
    setMeasureActive,
    showMiniMap,
    setShowMiniMap,
    showHeatmap,
    setShowHeatmap,
    showCluster,
    setShowCluster,
    showOptionalLayers,
    setShowOptionalLayers,
    showArcGisFeatures,
    setShowArcGisFeatures,
    exploreMode,
    setExploreMode,
    measureSummary,
    cursorCoords,
  } = useMapFeatures();

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <div className="rounded-2xl border border-slate-200 bg-white/95 p-3 dark:border-slate-600 dark:bg-slate-900/95">
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">Busca e localização</p>
        <MapSearchControl compact={compact} />
        <div className="mt-2 flex flex-wrap gap-2">
          <MapGeolocationButton />
          <button
            type="button"
            onClick={() => setMeasureActive(!measureActive)}
            className={cn(
              'rounded-xl border px-3 py-2 text-xs font-semibold shadow-sm transition',
              measureActive
                ? 'border-blue-400 bg-blue-50 text-blue-800 dark:border-blue-600 dark:bg-blue-950 dark:text-blue-200'
                : 'border-slate-200 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200',
            )}
          >
            {measureActive ? 'Medindo…' : 'Medir distância'}
          </button>
          <MapExportButton />
        </div>
        {measureActive || measureSummary ? (
          <p className="mt-2 text-[11px] text-blue-700 dark:text-blue-300">
            {measureActive
              ? 'Clique no mapa para adicionar pontos. Duplo clique para finalizar.'
              : measureSummary}
          </p>
        ) : null}
      </div>

      <MapTimelineSlider />

      <div className="rounded-2xl border border-slate-200 bg-white/95 p-3 dark:border-slate-600 dark:bg-slate-900/95">
        <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-500">Camadas avançadas</p>
        <ToggleRow
          label="Modo explorar"
          hint="Desativa camadas de dados e libera zoom urbano."
          checked={exploreMode}
          onChange={setExploreMode}
        />
        <ToggleRow label="Heatmap (sedes CR)" checked={showHeatmap} onChange={setShowHeatmap} />
        <ToggleRow label="Cluster de marcadores" checked={showCluster} onChange={setShowCluster} />
        <ToggleRow label="Camadas opcionais MT" checked={showOptionalLayers} onChange={setShowOptionalLayers} />
        <ToggleRow
          label="ArcGIS FeatureServer"
          hint={
            ARCGIS_FEATURE_LAYER_URLS.length
              ? `${ARCGIS_FEATURE_LAYER_URLS.length} URL(s) no .env`
              : 'Configure VITE_ARCGIS_FEATURE_LAYER_URLS'
          }
          checked={showArcGisFeatures}
          onChange={setShowArcGisFeatures}
        />
        <ToggleRow label="Mini-mapa" checked={showMiniMap} onChange={setShowMiniMap} />
      </div>

      <MapComparePanel />

      <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-[10px] text-slate-600 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300">
        Cursor: {cursorCoords}
      </p>
    </div>
  );
}
