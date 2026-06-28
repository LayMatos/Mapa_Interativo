import { useMemo } from 'react';
import type { PathOptions } from 'leaflet';
import { GeoJsonLayer, type GeoFeature } from '../lib';
import geoDataMT from '../../../data/geo-MT.json';
import type { GeoData } from '../../../types/map';
import {
  getCRByMunicipio,
  getMunicipiosPorCor,
  nomeMunicipiosCorreto,
} from '../../../utils/mtGeo/mtMunicipioHelpers';

export interface MtOptionalGeoLayersProps {
  showMunicipios: boolean;
  showCR: boolean;
}

const geoData = geoDataMT as unknown as GeoData;

/** Camadas opcionais de MT sobre o mapa ArcGIS (usa `GeoJsonLayer` da lib). */
export function MtOptionalGeoLayers({ showMunicipios, showCR }: MtOptionalGeoLayersProps) {
  const style = useMemo(
    (): ((feature: GeoFeature) => PathOptions) =>
      (feature) => {
        const municipioNome = feature.properties.name;

        if (showCR) {
          return {
            fillColor: getMunicipiosPorCor(municipioNome),
            weight: 0.85,
            opacity: 0.55,
            color: '#1e293b',
            fillOpacity: 0.72,
          };
        }

        if (showMunicipios) {
          return {
            fillColor: '#94a3b8',
            fillOpacity: 0.22,
            color: '#334155',
            weight: 1,
            opacity: 0.9,
          };
        }

        return { fillOpacity: 0, opacity: 0, weight: 0 };
      },
    [showMunicipios, showCR],
  );

  const getTooltipText = useMemo(
    () => (feature: GeoFeature) => {
      let municipioNome = feature.properties.name;
      if (nomeMunicipiosCorreto[municipioNome]) {
        municipioNome = nomeMunicipiosCorreto[municipioNome];
      }
      const cr = getCRByMunicipio(feature.properties.name);
      if (showCR && cr) return `${municipioNome} (${cr})`;
      return municipioNome;
    },
    [showCR],
  );

  return (
    <GeoJsonLayer
      data={geoData}
      enabled={showMunicipios || showCR}
      layerKey={`mt-opt-${showMunicipios}-${showCR}`}
      style={style}
      getTooltipText={getTooltipText}
      tooltipClassName="sms-tooltip"
    />
  );
}
