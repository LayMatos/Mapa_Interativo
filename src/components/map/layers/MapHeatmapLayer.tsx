import { useEffect } from 'react';
import L from 'leaflet';
import 'leaflet.heat';
import { useMap } from 'react-leaflet';
import { getCrHeatmapPoints } from '../../../utils/map/heatmapPoints';

export interface MapHeatmapLayerProps {
  enabled?: boolean;
}

/** Camada de calor nas sedes dos CRs. */
export function MapHeatmapLayer({ enabled = false }: MapHeatmapLayerProps) {
  const map = useMap();

  useEffect(() => {
    if (!enabled) return;

    const points = getCrHeatmapPoints();
    const layer = L.heatLayer(points, {
      radius: 35,
      blur: 22,
      maxZoom: 12,
      minOpacity: 0.35,
    });
    layer.addTo(map);

    return () => {
      map.removeLayer(layer);
    };
  }, [map, enabled]);

  return null;
}
