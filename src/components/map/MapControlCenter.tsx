import { useMemo, useState } from 'react';
import type { BasemapId, BasemapOption } from '../../config/arcgisBasemaps';
import { ARCGIS_FEATURE_LAYER_URLS } from '../../config/arcgisFeatureLayers';
import type { GruposDeMunicipios } from '../../types/map';
import { useMapFeatures } from '../../contexts/MapFeaturesContext';
import { CR_SEDE_KEYS } from '../../constants/crSedes';
import { BasemapPanel, MapLayerPanel, type MapLayerOption } from './lib';
import { MapComparePanel } from './tools/MapComparePanel';
import { MapExportButton } from './tools/MapExportButton';
import { MapTimelineSlider } from './tools/MapTimelineSlider';
import { MapMeasureRoutePanel } from './tools/MapMeasureRoutePanel';
import { MapTabBar, type MapControlTab } from './ui/MapTabBar';
import { MapSection, MapToggleCard, MapToolButton, MapToolGrid } from './ui/MapSection';
import {
  IconChart,
  IconExplore,
  IconLayers,
  IconLocation,
  IconRuler,
  IconTools,
} from './ui/MapIcons';
import { cn } from '../../lib/cn';

export interface MapControlCenterProps {
  basemapOptions: readonly BasemapOption[];
  basemapId: BasemapId;
  onBasemapChange: (id: BasemapId) => void;
  dataLayers: MapLayerOption[];
  spatialQueryCr: keyof GruposDeMunicipios | null;
  onSpatialQueryChange: (cr: keyof GruposDeMunicipios | null) => void;
  className?: string;
  /** Abas compactas (mobile / sidebar). */
  compact?: boolean;
  /** `sidebar` = coluna ao lado do mapa; mais denso. */
  layout?: 'default' | 'sidebar';
  defaultTab?: MapControlTab;
  showHeader?: boolean;
  onClose?: () => void;
}

const TAB_CONFIG = [
  { id: 'camadas' as const, label: 'Camadas', shortLabel: 'Camadas', icon: <IconLayers className="h-4 w-4" /> },
  { id: 'ferramentas' as const, label: 'Ferramentas', shortLabel: 'Ferram.', icon: <IconTools className="h-4 w-4" /> },
  { id: 'analise' as const, label: 'Análise', shortLabel: 'Análise', icon: <IconChart className="h-4 w-4" /> },
];

/** Painel unificado com abas: camadas, ferramentas e análise. */
export function MapControlCenter({
  basemapOptions,
  basemapId,
  onBasemapChange,
  dataLayers,
  spatialQueryCr,
  onSpatialQueryChange,
  className,
  compact,
  layout = 'default',
  defaultTab = 'camadas',
  showHeader = true,
  onClose,
}: MapControlCenterProps) {
  const [activeTab, setActiveTab] = useState<MapControlTab>(defaultTab);
  const isSidebar = layout === 'sidebar';
  const isCompact = compact || isSidebar;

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
    requestGeolocation,
    geolocationStatus,
    geolocationError,
  } = useMapFeatures();

  const activeToolsCount = useMemo(() => {
    let n = 0;
    if (measureActive) n++;
    if (showMiniMap) n++;
    if (exploreMode) n++;
    return n;
  }, [measureActive, showMiniMap, exploreMode]);

  const activeLayersCount = useMemo(() => {
    return (
      dataLayers.filter((l) => l.checked).length +
      [showHeatmap, showCluster, showOptionalLayers, showArcGisFeatures].filter(Boolean).length
    );
  }, [dataLayers, showHeatmap, showCluster, showOptionalLayers, showArcGisFeatures]);

  const handleGeolocation = () => {
    requestGeolocation();
  };

  const geolocationLoading = geolocationStatus === 'loading';

  return (
    <div
      className={cn(
        'flex flex-col gap-2.5 rounded-2xl border border-slate-200/90 bg-white/95 shadow-md dark:border-slate-600/80 dark:bg-slate-900/95',
        isSidebar ? 'h-full min-h-0 p-3' : isCompact ? 'p-3' : 'p-4 shadow-lg backdrop-blur-md',
        className,
      )}
      role="region"
      aria-label="Controles do mapa"
    >
      {showHeader ? (
        <div className="flex shrink-0 items-center justify-between gap-2">
          <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {isSidebar ? 'Controles' : 'Controles do mapa'}
          </p>
          {!isSidebar ? (
            <p className="sr-only">Camadas, ferramentas e análise</p>
          ) : null}
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Fechar painel"
            >
              ✕
            </button>
          ) : null}
        </div>
      ) : null}

      <MapTabBar
        tabs={TAB_CONFIG.map((t) => ({
          ...t,
          shortLabel: isCompact ? t.shortLabel : t.label,
        }))}
        active={activeTab}
        onChange={setActiveTab}
        size={isCompact ? 'sm' : 'md'}
        className="shrink-0"
      />

      <div
        className={cn(
          'overflow-y-auto pr-0.5',
          isSidebar ? 'min-h-0 flex-1' : 'max-h-[min(52vh,480px)]',
        )}
      >
        {activeTab === 'camadas' ? (
          <div className="space-y-4">
            <MapSection
              title="Mapa base"
              description={isSidebar ? undefined : 'Fundo cartográfico — ruas, satélite ou topográfico.'}
            >
              <BasemapPanel
                options={basemapOptions}
                value={basemapId}
                onChange={onBasemapChange}
                variant="compact"
                title=""
                className="w-full border-0 bg-transparent p-0 shadow-none"
              />
            </MapSection>

            <MapSection
              title="Dados de MT"
              description={isSidebar ? `${activeLayersCount} ativa(s)` : `${activeLayersCount} camada(s) ativa(s). Toque para ligar ou desligar.`}
            >
              <MapLayerPanel
                title=""
                layers={dataLayers}
                variant="compact"
                className="w-full border-0 bg-transparent p-0 shadow-none"
                ariaLabel="Camadas de dados"
              />
            </MapSection>

            <MapSection title="Extras" description={isSidebar ? undefined : 'Visualizações opcionais sobre o mapa.'}>
              <div className="space-y-2">
                <MapToggleCard
                  label="Modo explorar"
                  hint="Desliga dados e libera zoom até nível de rua."
                  checked={exploreMode}
                  onChange={setExploreMode}
                />
                <MapToggleCard label="Heatmap (sedes CR)" checked={showHeatmap} onChange={setShowHeatmap} />
                <MapToggleCard label="Cluster de marcadores" checked={showCluster} onChange={setShowCluster} />
                <MapToggleCard label="Camadas opcionais MT" checked={showOptionalLayers} onChange={setShowOptionalLayers} />
                <MapToggleCard
                  label="ArcGIS FeatureServer"
                  hint={
                    ARCGIS_FEATURE_LAYER_URLS.length
                      ? `${ARCGIS_FEATURE_LAYER_URLS.length} URL(s) configurada(s)`
                      : 'Configure VITE_ARCGIS_FEATURE_LAYER_URLS no .env'
                  }
                  checked={showArcGisFeatures}
                  onChange={setShowArcGisFeatures}
                />
              </div>
            </MapSection>
          </div>
        ) : null}

        {activeTab === 'ferramentas' ? (
          <div className="space-y-4">
            <MapSection
              title="Ações rápidas"
              description={activeToolsCount ? `${activeToolsCount} ferramenta(s) em uso` : 'Toque para ativar'}
            >
              <MapToolGrid>
                <MapToolButton
                  icon={<IconLocation />}
                  label={geolocationLoading ? 'Localizando…' : 'Minha localização'}
                  active={geolocationStatus === 'success'}
                  disabled={geolocationLoading}
                  onClick={handleGeolocation}
                />
                <MapToolButton
                  icon={<IconRuler />}
                  label="Cliques no mapa"
                  active={measureActive}
                  onClick={() => setMeasureActive(!measureActive)}
                />
                <MapToolButton
                  icon={<IconExplore />}
                  label="Modo explorar"
                  active={exploreMode}
                  onClick={() => setExploreMode(!exploreMode)}
                />
                <MapToolButton
                  icon={<span className="text-lg font-bold">🗺</span>}
                  label="Mini-mapa"
                  active={showMiniMap}
                  onClick={() => setShowMiniMap(!showMiniMap)}
                />
              </MapToolGrid>
            </MapSection>

            <MapSection
              title="Medir entre pontos"
              description="Linha reta + rota por estradas (OSRM/OpenStreetMap)."
            >
              <MapMeasureRoutePanel />
            </MapSection>

            <MapSection title="Exportar" description="Salve uma imagem do mapa atual.">
              <MapExportButton className="flex w-full justify-center py-2.5" />
            </MapSection>

            {geolocationError ? (
              <div className="rounded-xl border border-red-200 bg-red-50/90 px-3 py-2.5 text-xs text-red-900 dark:border-red-900 dark:bg-red-950/40 dark:text-red-100">
                {geolocationError}
              </div>
            ) : null}

            {geolocationStatus === 'loading' ? (
              <div className="rounded-xl border border-blue-200 bg-blue-50/90 px-3 py-2.5 text-xs text-blue-900 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-100">
                Obtendo sua localização… permita o acesso se o navegador solicitar.
              </div>
            ) : null}

            {measureActive || measureSummary ? (
              <div className="rounded-xl border border-blue-200 bg-blue-50/90 px-3 py-2.5 text-xs text-blue-900 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-100">
                {measureActive ? (
                  <>
                    <strong>Medindo:</strong> clique no mapa para adicionar pontos. Duplo clique para finalizar.
                  </>
                ) : (
                  measureSummary
                )}
              </div>
            ) : null}

            <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-[10px] text-slate-600 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300">
              Coordenadas: {cursorCoords}
            </p>
          </div>
        ) : null}

        {activeTab === 'analise' ? (
          <div className="space-y-4">
            <MapSection
              title="Filtrar por CR"
              description="Destaca municípios de um comando regional."
            >
              <select
                value={spatialQueryCr ?? ''}
                onChange={(e) =>
                  onSpatialQueryChange((e.target.value || null) as keyof GruposDeMunicipios | null)
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 shadow-sm outline-none focus:ring-2 focus:ring-primary-400 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                aria-label="Filtrar mapa por Comando Regional"
              >
                <option value="">Todos os 15 CRs</option>
                {CR_SEDE_KEYS.map((cr) => (
                  <option key={cr} value={cr}>
                    {cr.replace('CR_', 'Comando Regional ')}
                  </option>
                ))}
              </select>
            </MapSection>

            <MapSection title="Timeline" description="Simula evolução visual do choropleth por ano.">
              <MapTimelineSlider embedded className="p-0" />
            </MapSection>

            <MapSection title="Comparar CRs" description="Veja estatísticas de dois comandos lado a lado.">
              <MapComparePanel embedded className="p-0" />
            </MapSection>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export { type MapControlTab };
