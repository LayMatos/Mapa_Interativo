import { useCallback, useMemo, useState } from 'react';
import type { LatLngExpression } from 'leaflet';
import { InteractiveMap, MapLayerPanel, OsmTileLayer } from './lib';
import type { GruposDeMunicipios } from '../../types/map';
import { getMunicipiosByCr } from '../../utils/mtGeo/mtMunicipioHelpers';
import { useIsMobile } from '../../hooks/useIsMobile';
import { CrLegendPanel } from './mt/CrLegendPanel';
import { CrPolicialMarkersLayer } from './mt/CrPolicialMarkersLayer';
import { MtCrGeoLayer } from './mt/MtCrGeoLayer';
import { MtMunicipioOutlinesLayer } from './mt/MtMunicipioOutlinesLayer';

const DEFAULT_CENTER: LatLngExpression = [-12.595, -55.746];
const DEFAULT_ZOOM = 6;

const DESKTOP_HEIGHT = 'min-h-[480px] h-[75vh] max-h-[820px]';
const MOBILE_HEIGHT = 'min-h-[280px] h-[52vh] max-h-[420px]';

export interface CrRegionalMapProps {
  center?: LatLngExpression;
  zoom?: number;
  height?: string | number;
  /** CR selecionado (modo controlado). */
  selectedCr?: keyof GruposDeMunicipios | null;
  /** Chamado ao clicar em município ou item da legenda (CR ou null para limpar). */
  onCrChange?: (cr: keyof GruposDeMunicipios | null, municipios: string[]) => void;
}

/**
 * Mapa de Mato Grosso com municípios coloridos por CR (`grupodeMunicipios` + `geo-MT.json`),
 * sedes dos comandos e legenda interativa.
 */
export function CrRegionalMap({
  center = DEFAULT_CENTER,
  zoom = DEFAULT_ZOOM,
  height,
  selectedCr: selectedCrProp,
  onCrChange,
}: CrRegionalMapProps) {
  const isMobile = useIsMobile();
  const mapHeight = height ?? (isMobile ? MOBILE_HEIGHT : DESKTOP_HEIGHT);

  const [selectedCrInternal, setSelectedCrInternal] = useState<keyof GruposDeMunicipios | null>(null);
  const selectedCr = selectedCrProp !== undefined ? selectedCrProp : selectedCrInternal;

  const [showCrLayer, setShowCrLayer] = useState(true);
  const [showMunicipioOutlines, setShowMunicipioOutlines] = useState(false);
  const [showMarcadores, setShowMarcadores] = useState(false);

  const handleCrSelect = useCallback(
    (cr: keyof GruposDeMunicipios | null) => {
      if (selectedCrProp === undefined) {
        setSelectedCrInternal(cr);
      }
      onCrChange?.(cr, cr ? getMunicipiosByCr(cr) : []);
    },
    [onCrChange, selectedCrProp],
  );

  const layerOptions = useMemo(
    () => [
      {
        id: 'cr-choropleth',
        label: isMobile ? 'Áreas CR' : 'Áreas por CR',
        description: 'Colorir municípios conforme o Comando Regional.',
        checked: showCrLayer,
        onChange: setShowCrLayer,
      },
      {
        id: 'municipio-outlines',
        label: isMobile ? 'Contornos' : 'Contornos dos municípios',
        description: 'Limites administrativos sem preenchimento.',
        checked: showMunicipioOutlines,
        onChange: setShowMunicipioOutlines,
      },
      {
        id: 'cr-marcadores',
        label: isMobile ? 'Sedes' : 'Sedes dos CRs',
        description: 'Marcadores na cidade-sede de cada comando.',
        checked: showMarcadores,
        onChange: setShowMarcadores,
      },
    ],
    [isMobile, showCrLayer, showMunicipioOutlines, showMarcadores],
  );

  const layerPanel = (
    <MapLayerPanel
      title="Camadas"
      layers={layerOptions}
      variant={isMobile ? 'compact' : 'panel'}
      className={isMobile ? 'w-full' : undefined}
    />
  );

  const legendPanel = (
    <CrLegendPanel
      selectedCr={selectedCr}
      onSelect={handleCrSelect}
      variant={isMobile ? 'grid' : 'list'}
      className={isMobile ? 'w-full max-h-none' : undefined}
    />
  );

  return (
    <div className="flex w-full flex-col gap-3 md:relative md:gap-0">
      {isMobile ? layerPanel : null}

      <InteractiveMap
        center={center as [number, number]}
        zoom={zoom}
        height={mapHeight}
        scrollWheelZoom
        overlay={isMobile ? undefined : layerPanel}
      >
        <OsmTileLayer />
        <MtCrGeoLayer
          enabled={showCrLayer}
          selectedCr={selectedCr}
          onCrSelect={handleCrSelect}
        />
        <MtMunicipioOutlinesLayer
          enabled={showMunicipioOutlines}
          selectedCr={selectedCr}
          onCrSelect={handleCrSelect}
        />
        <CrPolicialMarkersLayer enabled={showMarcadores} />
      </InteractiveMap>

      {isMobile ? (
        legendPanel
      ) : (
        <div className="pointer-events-none absolute bottom-3 left-3 z-[600] sm:bottom-4 sm:left-4">
          <div className="pointer-events-auto">{legendPanel}</div>
        </div>
      )}
    </div>
  );
}

export default CrRegionalMap;
