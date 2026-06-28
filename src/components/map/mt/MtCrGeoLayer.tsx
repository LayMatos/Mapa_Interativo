import { useCallback, useMemo } from 'react';
import type { PathOptions } from 'leaflet';
import { GeoJsonLayer, type GeoFeature } from '../lib';
import geoDataMT from '../../../data/geo-MT.json';
import type { GeoData, GruposDeMunicipios } from '../../../types/map';
import {
  getCRByMunicipio,
  getCRKeyByMunicipio,
  getMunicipiosPorCor,
  nomeMunicipiosCorreto,
} from '../../../utils/mtGeo/mtMunicipioHelpers';

const geoData = geoDataMT as unknown as GeoData;

function resolveMunicipioName(feature: GeoFeature): string {
  const raw = feature.properties.name;
  return nomeMunicipiosCorreto[raw] ?? raw;
}

export interface MtCrGeoLayerProps {
  enabled?: boolean;
  /** Destaca um CR (ex.: `CR_3`); demais municípios ficam esmaecidos. */
  selectedCr?: keyof GruposDeMunicipios | null;
  onCrSelect?: (cr: keyof GruposDeMunicipios | null) => void;
}

/** Choropleth de MT colorido por Comando Regional (dados em `grupodeMunicipios` + `geo-MT.json`). */
export function MtCrGeoLayer({
  enabled = true,
  selectedCr = null,
  onCrSelect,
}: MtCrGeoLayerProps) {
  const style = useCallback(
    (feature: GeoFeature): PathOptions => {
      const municipioNome = feature.properties.name;
      const fillColor = getMunicipiosPorCor(municipioNome);
      const crKey = getCRKeyByMunicipio(municipioNome);
      const isHighlighted = !selectedCr || crKey === selectedCr;

      return {
        fillColor,
        weight: isHighlighted ? 0.8 : 0.5,
        opacity: isHighlighted ? 0.5 : 0.3,
        color: '#000000',
        fillOpacity: isHighlighted ? 0.7 : 0.25,
      };
    },
    [selectedCr],
  );

  const getTooltipText = useCallback((feature: GeoFeature) => {
    const municipioNome = resolveMunicipioName(feature);
    const cr = getCRByMunicipio(feature.properties.name);
    return cr ? `${municipioNome} (${cr})` : municipioNome;
  }, []);

  const onFeatureClick = useCallback(
    (feature: GeoFeature) => {
      if (!onCrSelect) return;
      const crKey = getCRKeyByMunicipio(feature.properties.name);
      if (!crKey) return;
      onCrSelect(selectedCr === crKey ? null : crKey);
    },
    [onCrSelect, selectedCr],
  );

  const layerKey = useMemo(
    () => `mt-cr-${selectedCr ?? 'all'}-${enabled}`,
    [selectedCr, enabled],
  );

  return (
    <GeoJsonLayer
      data={geoData}
      enabled={enabled}
      layerKey={layerKey}
      style={style}
      getTooltipText={getTooltipText}
      onFeatureClick={onCrSelect ? onFeatureClick : undefined}
      tooltipClassName="sms-tooltip"
    />
  );
}
