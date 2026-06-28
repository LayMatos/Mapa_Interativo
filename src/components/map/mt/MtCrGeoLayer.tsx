import { useCallback, useMemo } from 'react';
import type { PathOptions } from 'leaflet';
import { GeoJsonLayer, type GeoFeature } from '../lib';
import geoDataMT from '../../../data/geo-MT.json';
import { CR_SEDES } from '../../../constants/crSedes';
import type { GeoData, GruposDeMunicipios } from '../../../types/map';
import {
  getCRByMunicipio,
  getCRKeyByMunicipio,
  getMunicipiosByCr,
  getMunicipiosPorCor,
  nomeMunicipiosCorreto,
} from '../../../utils/mtGeo/mtMunicipioHelpers';
import { municipioMatchesSearch } from '../../../utils/mtGeo/searchMunicipio';
import { getTimelineOpacity, type TimelineYear } from '../../../config/mapFeatures';

const geoData = geoDataMT as unknown as GeoData;

function resolveMunicipioName(feature: GeoFeature): string {
  const raw = feature.properties.name;
  return nomeMunicipiosCorreto[raw] ?? raw;
}

function buildPopupHtml(feature: GeoFeature): string {
  const raw = feature.properties.name;
  const nome = resolveMunicipioName(feature);
  const cr = getCRByMunicipio(raw);
  const crKey = getCRKeyByMunicipio(raw);
  const sede = crKey ? CR_SEDES[crKey]?.cidade : '—';
  const totalCr = crKey ? getMunicipiosByCr(crKey).length : 0;

  return `
    <div class="municipio-popup-content" style="padding: 14px 16px; min-width: 180px;">
      <p style="margin:0 0 6px;font-size:15px;font-weight:700;color:#0f172a;">${nome}</p>
      ${cr ? `<p style="margin:0 0 4px;font-size:12px;color:#475569;"><strong>${cr}</strong></p>` : ''}
      <p style="margin:0 0 4px;font-size:11px;color:#64748b;">Sede regional: ${sede}</p>
      ${crKey ? `<p style="margin:0;font-size:11px;color:#64748b;">${totalCr} municípios neste CR</p>` : ''}
    </div>
  `;
}

export interface MtCrGeoLayerProps {
  enabled?: boolean;
  selectedCr?: keyof GruposDeMunicipios | null;
  onCrSelect?: (cr: keyof GruposDeMunicipios | null) => void;
  searchQuery?: string;
  timelineYear?: TimelineYear;
  spatialQueryCr?: keyof GruposDeMunicipios | null;
}

/** Choropleth de MT colorido por Comando Regional (dados em `grupodeMunicipios` + `geo-MT.json`). */
export function MtCrGeoLayer({
  enabled = true,
  selectedCr = null,
  onCrSelect,
  searchQuery = '',
  timelineYear,
  spatialQueryCr = null,
}: MtCrGeoLayerProps) {
  const timelineOpacity = timelineYear ? getTimelineOpacity(timelineYear) : 0.7;

  const style = useCallback(
    (feature: GeoFeature): PathOptions => {
      const municipioNome = feature.properties.name;
      const fillColor = getMunicipiosPorCor(municipioNome);
      const crKey = getCRKeyByMunicipio(municipioNome);
      const isHighlighted = !selectedCr || crKey === selectedCr;
      const matchesSearch = municipioMatchesSearch(municipioNome, searchQuery);
      const inSpatialQuery = !spatialQueryCr || crKey === spatialQueryCr;

      return {
        fillColor: matchesSearch ? fillColor : '#cbd5e1',
        weight: matchesSearch && inSpatialQuery ? (isHighlighted ? 0.9 : 0.5) : 0.35,
        opacity: matchesSearch ? (isHighlighted ? 0.55 : 0.3) : 0.2,
        color: matchesSearch ? '#000000' : '#94a3b8',
        fillOpacity: matchesSearch
          ? (isHighlighted ? timelineOpacity : timelineOpacity * 0.35)
          : 0.12,
      };
    },
    [selectedCr, searchQuery, spatialQueryCr, timelineOpacity],
  );

  const getTooltipText = useCallback((feature: GeoFeature) => {
    const municipioNome = resolveMunicipioName(feature);
    const cr = getCRByMunicipio(feature.properties.name);
    return cr ? `${municipioNome} (${cr})` : municipioNome;
  }, []);

  const getPopupContent = useCallback((feature: GeoFeature) => buildPopupHtml(feature), []);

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
    () => `mt-cr-${selectedCr ?? 'all'}-${searchQuery}-${timelineYear ?? 'x'}-${spatialQueryCr ?? 'all'}-${enabled}`,
    [selectedCr, searchQuery, timelineYear, spatialQueryCr, enabled],
  );

  return (
    <GeoJsonLayer
      data={geoData}
      enabled={enabled}
      layerKey={layerKey}
      style={style}
      getTooltipText={getTooltipText}
      getPopupContent={getPopupContent}
      onFeatureClick={onCrSelect ? onFeatureClick : undefined}
      tooltipClassName="sms-tooltip"
    />
  );
}
