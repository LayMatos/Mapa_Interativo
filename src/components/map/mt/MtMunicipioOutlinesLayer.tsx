import { useCallback, useMemo } from 'react';
import type { PathOptions } from 'leaflet';
import { GeoJsonLayer, type GeoFeature } from '../lib';
import geoDataMT from '../../../data/geo-MT.json';
import type { GeoData, GruposDeMunicipios } from '../../../types/map';
import {
  getCRByMunicipio,
  getCRKeyByMunicipio,
  nomeMunicipiosCorreto,
} from '../../../utils/mtGeo/mtMunicipioHelpers';

const geoData = geoDataMT as unknown as GeoData;

function resolveMunicipioName(feature: GeoFeature): string {
  const raw = feature.properties.name;
  return nomeMunicipiosCorreto[raw] ?? raw;
}

export interface MtMunicipioOutlinesLayerProps {
  enabled?: boolean;
  selectedCr?: keyof GruposDeMunicipios | null;
  onCrSelect?: (cr: keyof GruposDeMunicipios | null) => void;
}

/** Contornos dos municípios de MT, sem preenchimento por CR. */
export function MtMunicipioOutlinesLayer({
  enabled = false,
  selectedCr = null,
  onCrSelect,
}: MtMunicipioOutlinesLayerProps) {
  const style = useCallback((): PathOptions => {
    const isDark = document.documentElement.classList.contains('dark');
    return {
      fillColor: 'transparent',
      fillOpacity: 0,
      color: isDark ? '#94a3b8' : '#334155',
      weight: 1.1,
      opacity: isDark ? 0.9 : 0.85,
    };
  }, []);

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
    () => `mt-outlines-${selectedCr ?? 'all'}-${enabled}`,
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
