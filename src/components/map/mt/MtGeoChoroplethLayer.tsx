import { useCallback, useMemo, useState } from 'react';
import type { Layer, PathOptions } from 'leaflet';
import { GeoJsonLayer, type GeoFeature } from '../lib';
import geoDataMT from '../../../data/geo-MT.json';
import gruposDeMunicipios from '../../../data/grupodeMunicipios';
import type { GeoData, GruposDeMunicipios } from '../../../types/map';
import {
  getCRByMunicipio,
  getMunicipiosPorCor,
  nomeMunicipiosCorreto,
  normalizeName,
} from '../../../utils/mtGeo/mtMunicipioHelpers';

const geoData = geoDataMT as unknown as GeoData;

function resolveMunicipioName(feature: GeoFeature): string {
  const raw = feature.properties.name;
  return nomeMunicipiosCorreto[raw] ?? raw;
}

export interface MtGeoChoroplethLayerProps {
  onGroupChange?: (municipios: string[]) => void;
}

/** Choropleth de MT com clique em município/grupo CR (substitui GeoJSON do MapaReal). */
export function MtGeoChoroplethLayer({ onGroupChange }: MtGeoChoroplethLayerProps) {
  const [cidadeSelecionada, setCidadeSelecionada] = useState<string | null>(null);

  const style = useCallback(
    (feature: GeoFeature): PathOptions => {
      const municipioNome = feature.properties.name;
      const corMunicipio = getMunicipiosPorCor(municipioNome);
      const normalizedNome = normalizeName(resolveMunicipioName(feature));
      const isSelected = cidadeSelecionada && normalizeName(cidadeSelecionada) === normalizedNome;

      return {
        fillColor: corMunicipio,
        weight: isSelected ? 3 : 0.8,
        opacity: isSelected ? 0.9 : 0.5,
        color: isSelected ? '#3B82F6' : '#000000',
        fillOpacity: isSelected ? 0.85 : 0.7,
      };
    },
    [cidadeSelecionada],
  );

  const onEachFeature = useCallback((feature: GeoFeature, layer: Layer) => {
    const municipioNome = resolveMunicipioName(feature);
    const cr = getCRByMunicipio(feature.properties.name);
    const tooltipText = cr ? `${municipioNome} (${cr})` : municipioNome;

    layer.bindTooltip(tooltipText, {
      permanent: false,
      direction: 'top',
      offset: [0, -10],
      opacity: 1,
      className: 'sms-tooltip',
    });

    if ('unbindPopup' in layer && typeof layer.unbindPopup === 'function') {
      layer.unbindPopup();
    }

    layer.on({
      mouseover: (e: { target: Layer & { setStyle: (s: PathOptions) => void; feature: GeoFeature } }) => {
        e.target.setStyle({ weight: 2, opacity: 0.8, fillOpacity: 0.8 });
      },
      mouseout: (e: { target: Layer & { setStyle: (s: PathOptions) => void; feature: GeoFeature } }) => {
        const normalizedNome = normalizeName(resolveMunicipioName(e.target.feature));
        const isSelected = cidadeSelecionada && normalizeName(cidadeSelecionada) === normalizedNome;
        if (!isSelected) {
          e.target.setStyle({ weight: 0.8, opacity: 0.5, fillOpacity: 0.7 });
        }
      },
    });
  }, [cidadeSelecionada]);

  const onFeatureClick = useCallback(
    (feature: GeoFeature) => {
      const municipioNome = resolveMunicipioName(feature);
      const normalizedMunicipioNome = normalizeName(municipioNome);
      setCidadeSelecionada(municipioNome);

      if (!onGroupChange) return;

      let grupoEncontrado: string | null = null;
      for (const [grupo, municipios] of Object.entries(gruposDeMunicipios)) {
        if (municipios.some((municipio) => normalizeName(municipio) === normalizedMunicipioNome)) {
          grupoEncontrado = grupo;
          break;
        }
      }

      if (grupoEncontrado) {
        const municipiosDoGrupo = gruposDeMunicipios[grupoEncontrado as keyof GruposDeMunicipios];
        if (municipiosDoGrupo) onGroupChange(municipiosDoGrupo);
      } else {
        onGroupChange([municipioNome]);
      }
    },
    [onGroupChange],
  );

  const layerKey = useMemo(() => `mt-choropleth-${cidadeSelecionada ?? 'none'}`, [cidadeSelecionada]);

  return (
    <GeoJsonLayer
      data={geoData}
      style={style}
      onEachFeature={onEachFeature}
      onFeatureClick={onFeatureClick}
      layerKey={layerKey}
      tooltipClassName="sms-tooltip"
      getTooltipText={() => ''}
    />
  );
}
