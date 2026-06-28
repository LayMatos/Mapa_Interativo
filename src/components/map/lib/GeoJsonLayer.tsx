import { useMemo, type ComponentProps } from 'react';
import { GeoJSON } from 'react-leaflet';
import type { GeoJsonObject } from 'geojson';
import type { Layer, PathOptions } from 'leaflet';
import type { GeoData, GeoFeature } from '../../../types/map';

type LeafletGeoJsonProps = ComponentProps<typeof GeoJSON>;

export interface GeoJsonLayerProps {
  data: GeoData;
  enabled?: boolean;
  layerKey?: string;
  style?: PathOptions | ((feature: GeoFeature) => PathOptions);
  onEachFeature?: (feature: GeoFeature, layer: Layer) => void;
  onFeatureClick?: (feature: GeoFeature) => void;
  tooltipClassName?: string;
  getTooltipText?: (feature: GeoFeature) => string;
  getPopupContent?: (feature: GeoFeature) => string | null;
}

export function GeoJsonLayer({
  data,
  enabled = true,
  layerKey,
  style,
  onEachFeature,
  onFeatureClick,
  tooltipClassName = 'sms-tooltip',
  getTooltipText,
  getPopupContent,
}: GeoJsonLayerProps) {
  const mergedOnEachFeature = useMemo(() => {
    return (feature: GeoFeature, layer: Layer) => {
      onEachFeature?.(feature, layer);

      const tooltipText = getTooltipText?.(feature) ?? feature.properties.name;
      if (tooltipText) {
        layer.bindTooltip(tooltipText, {
          permanent: false,
          direction: 'top',
          offset: [0, -8],
          opacity: 1,
          className: tooltipClassName,
        });
      }

      const popupHtml = getPopupContent?.(feature);
      if (popupHtml) {
        layer.bindPopup(popupHtml, { className: 'municipio-popup', maxWidth: 280 });
      }

      if (onFeatureClick) {
        layer.on('click', () => onFeatureClick(feature));
      }
    };
  }, [getTooltipText, getPopupContent, onEachFeature, onFeatureClick, tooltipClassName]);

  if (!enabled) return null;

  const key = layerKey ?? `geo-json-${enabled}`;

  return (
    <GeoJSON
      key={key}
      data={data as unknown as GeoJsonObject}
      style={style as LeafletGeoJsonProps['style']}
      onEachFeature={mergedOnEachFeature as LeafletGeoJsonProps['onEachFeature']}
    />
  );
}

export type { GeoFeature };
