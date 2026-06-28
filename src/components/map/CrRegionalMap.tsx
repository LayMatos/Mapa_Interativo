import { useCallback, useEffect, useMemo, useState } from 'react';

import type { LatLngExpression } from 'leaflet';

import { InteractiveMap, MapBasemapLayer, MapZoomController } from './lib';

import {
  BASEMAP_OPTIONS,
  DEFAULT_BASEMAP_ID,
  STREET_LEVEL_MAX_ZOOM,
  type BasemapId,
} from '../../config/arcgisBasemaps';
import { GEOJSON_MIN_ZOOM } from '../../config/mapFeatures';
import type { GruposDeMunicipios } from '../../types/map';
import { getMunicipiosByCr } from '../../utils/mtGeo/mtMunicipioHelpers';
import { useIsMobile } from '../../hooks/useIsMobile';
import { MapFeaturesProvider, useMapFeatures } from '../../contexts/MapFeaturesContext';
import { CrLegendPanel } from './mt/CrLegendPanel';
import { CrPolicialMarkersLayer } from './mt/CrPolicialMarkersLayer';
import { MtCrGeoLayer } from './mt/MtCrGeoLayer';
import { MtMunicipioOutlinesLayer } from './mt/MtMunicipioOutlinesLayer';
import { MtOptionalGeoLayers } from './mt/MtOptionalGeoLayers';
import {
  MapFlyToHandler,
  MapFullscreenControl,
  MapMeasureTool,
  MapMiniMap,
  MapScaleAndCoords,
  MapCoordsTracker,
  MapGeolocationController,
  MapUserLocationMarker,
  MapRouteMeasureLayer,
  ZoomGate,
} from './tools';
import { ArcGisFeatureLayers, MapClusterLayer, MapHeatmapLayer } from './layers';
import { MapControlCenter } from './MapControlCenter';
import { MapSearchOverlay } from './MapSearchOverlay';
import { MapStatusStrip } from './MapStatusStrip';
import { MapMobileDrawer } from './MapMobileDrawer';

const DEFAULT_CENTER: LatLngExpression = [-12.595, -55.746];
const DEFAULT_ZOOM = 6;
const DESKTOP_MAP_HEIGHT = 'h-full min-h-[560px]';
const MOBILE_HEIGHT = 'min-h-[300px] h-[56vh] max-h-[460px]';

export interface CrRegionalMapProps {
  center?: LatLngExpression;
  zoom?: number;
  height?: string | number;
  selectedCr?: keyof GruposDeMunicipios | null;
  onCrChange?: (cr: keyof GruposDeMunicipios | null, municipios: string[]) => void;
}

function CrRegionalMapInner({
  center = DEFAULT_CENTER,
  zoom = DEFAULT_ZOOM,
  height,
  selectedCr: selectedCrProp,
  onCrChange,
}: CrRegionalMapProps) {
  const isMobile = useIsMobile();
  const mapHeight = height ?? (isMobile ? MOBILE_HEIGHT : DESKTOP_MAP_HEIGHT);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const {
    mapContainerRef,
    searchQuery,
    exploreMode,
    showHeatmap,
    showCluster,
    showOptionalLayers,
    showArcGisFeatures,
    showMiniMap,
    timelineYear,
    spatialQueryCr,
    setSpatialQueryCr,
    legendCollapsed,
    setLegendCollapsed,
  } = useMapFeatures();

  const [selectedCrInternal, setSelectedCrInternal] = useState<keyof GruposDeMunicipios | null>(null);
  const selectedCr = selectedCrProp !== undefined ? selectedCrProp : selectedCrInternal;

  const [basemapId, setBasemapId] = useState<BasemapId>(DEFAULT_BASEMAP_ID);
  const [showCrLayer, setShowCrLayer] = useState(true);
  const [showMunicipioOutlines, setShowMunicipioOutlines] = useState(false);
  const [showMarcadores, setShowMarcadores] = useState(false);

  useEffect(() => {
    if (exploreMode) {
      setShowCrLayer(false);
      setShowMunicipioOutlines(false);
      setShowMarcadores(false);
      setBasemapId('arcgis-streets');
    }
  }, [exploreMode]);

  const effectiveShowCr = exploreMode ? false : showCrLayer;
  const effectiveOutlines = exploreMode ? false : showMunicipioOutlines;
  const effectiveMarcadores = exploreMode ? false : showMarcadores;
  const effectiveOptional = exploreMode ? false : showOptionalLayers;
  const effectiveHeatmap = exploreMode ? false : showHeatmap;
  const effectiveCluster = exploreMode ? false : showCluster;

  const hasDataLayers =
    effectiveShowCr ||
    effectiveOutlines ||
    effectiveMarcadores ||
    effectiveOptional ||
    effectiveHeatmap ||
    effectiveCluster ||
    (showArcGisFeatures && !exploreMode);

  const mapMaxZoom = hasDataLayers ? 16 : STREET_LEVEL_MAX_ZOOM;

  const handleCrSelect = useCallback(
    (cr: keyof GruposDeMunicipios | null) => {
      if (selectedCrProp === undefined) {
        setSelectedCrInternal(cr);
      }
      onCrChange?.(cr, cr ? getMunicipiosByCr(cr) : []);
    },
    [onCrChange, selectedCrProp],
  );

  const dataLayers = useMemo(
    () => [
      {
        id: 'cr-choropleth',
        label: 'Áreas CR',
        description: 'Municípios por Comando Regional.',
        checked: showCrLayer,
        onChange: setShowCrLayer,
      },
      {
        id: 'municipio-outlines',
        label: 'Contornos',
        description: 'Limites dos municípios.',
        checked: showMunicipioOutlines,
        onChange: setShowMunicipioOutlines,
      },
      {
        id: 'cr-marcadores',
        label: 'Sedes',
        description: 'Marcadores nas sedes.',
        checked: showMarcadores,
        onChange: setShowMarcadores,
      },
    ],
    [showCrLayer, showMunicipioOutlines, showMarcadores],
  );

  const controlPanelProps = {
    basemapOptions: BASEMAP_OPTIONS,
    basemapId,
    onBasemapChange: setBasemapId,
    dataLayers,
    spatialQueryCr,
    onSpatialQueryChange: setSpatialQueryCr,
  };

  const mapBlock = (
    <div ref={mapContainerRef} className="relative min-h-[300px] min-w-0 flex-1 lg:min-h-0">
      <InteractiveMap
        center={center as [number, number]}
        zoom={zoom}
        maxZoom={mapMaxZoom}
        height={isMobile ? mapHeight : DESKTOP_MAP_HEIGHT}
        scrollWheelZoom
        className={!isMobile ? 'h-full' : undefined}
      >
        <MapBasemapLayer basemapId={basemapId} />
        <MapZoomController maxZoom={mapMaxZoom} />
        <MapFlyToHandler />
        <MapGeolocationController />
        <MapUserLocationMarker />
        <MapFullscreenControl />
        <MapScaleAndCoords />
        <MapCoordsTracker />
        <MapRouteMeasureLayer />
        <MapMeasureTool />
        {showMiniMap ? <MapMiniMap /> : null}

        <ZoomGate minZoom={GEOJSON_MIN_ZOOM}>
          <MtCrGeoLayer
            enabled={effectiveShowCr}
            selectedCr={selectedCr}
            onCrSelect={handleCrSelect}
            searchQuery={searchQuery}
            timelineYear={timelineYear}
            spatialQueryCr={spatialQueryCr}
          />
          <MtMunicipioOutlinesLayer
            enabled={effectiveOutlines}
            selectedCr={selectedCr}
            onCrSelect={handleCrSelect}
          />
        </ZoomGate>

        <CrPolicialMarkersLayer enabled={effectiveMarcadores} />
        <MtOptionalGeoLayers showMunicipios={effectiveOptional} showCR={effectiveOptional} />
        <MapHeatmapLayer enabled={effectiveHeatmap} />
        <MapClusterLayer enabled={effectiveCluster} />
        <ArcGisFeatureLayers enabled={showArcGisFeatures && !exploreMode} />
      </InteractiveMap>

      <MapSearchOverlay />
      <MapStatusStrip exploreMode={exploreMode} hasDataLayers={hasDataLayers} />
    </div>
  );

  return (
    <div className="flex w-full flex-col gap-3">
      {/* Desktop: mapa grande + sidebar ao lado (sem sobreposição) */}
      <div className="flex flex-col gap-3 lg:h-[min(88vh,960px)] lg:flex-row lg:items-stretch lg:gap-4">
        {mapBlock}

        {!isMobile ? (
          <aside className="flex w-full shrink-0 flex-col gap-3 lg:w-72 lg:max-w-[18rem] xl:w-80">
            <MapControlCenter {...controlPanelProps} layout="sidebar" className="flex-1" />
            <CrLegendPanel
              selectedCr={selectedCr}
              onSelect={handleCrSelect}
              variant="list"
              className="max-h-[min(28vh,260px)] w-full max-w-none"
              collapsed={legendCollapsed}
              onToggleCollapsed={() => setLegendCollapsed(!legendCollapsed)}
            />
          </aside>
        ) : null}
      </div>

      {isMobile ? (
        <>
          <MapMobileDrawer {...controlPanelProps} open={drawerOpen} onOpenChange={setDrawerOpen} />
          <CrLegendPanel
            selectedCr={selectedCr}
            onSelect={handleCrSelect}
            variant="grid"
            className="w-full max-h-none"
            collapsed={legendCollapsed}
            onToggleCollapsed={() => setLegendCollapsed(!legendCollapsed)}
          />
        </>
      ) : null}
    </div>
  );
}

export function CrRegionalMap(props: CrRegionalMapProps) {
  return (
    <MapFeaturesProvider>
      <CrRegionalMapInner {...props} />
    </MapFeaturesProvider>
  );
}

export default CrRegionalMap;
