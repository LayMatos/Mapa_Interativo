import { useEffect } from 'react';
import { featureLayer } from 'esri-leaflet';
import { useMap } from 'react-leaflet';
import { ARCGIS_API_KEY, ARCGIS_FEATURE_LAYER_URLS } from '../../../config/arcgisFeatureLayers';

export interface ArcGisFeatureLayersProps {
  enabled?: boolean;
}

/** Camadas dinâmicas ArcGIS FeatureServer (URLs via `.env`). */
export function ArcGisFeatureLayers({ enabled = false }: ArcGisFeatureLayersProps) {
  const map = useMap();

  useEffect(() => {
    if (!enabled || ARCGIS_FEATURE_LAYER_URLS.length === 0) return;

    const layers = ARCGIS_FEATURE_LAYER_URLS.map((url) => {
      const opts: { url: string; apikey?: string } = { url };
      if (ARCGIS_API_KEY) opts.apikey = ARCGIS_API_KEY;
      return featureLayer(opts);
    });

    layers.forEach((l) => l.addTo(map));

    return () => {
      layers.forEach((l) => map.removeLayer(l));
    };
  }, [map, enabled]);

  return null;
}
