import { useEffect } from 'react';
import L from 'leaflet';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import 'leaflet.markercluster';
import { useMap } from 'react-leaflet';
import { getClusterDemoPoints } from '../../../utils/map/heatmapPoints';

export interface MapClusterLayerProps {
  enabled?: boolean;
}

/** Marcadores agrupados (demonstração). */
export function MapClusterLayer({ enabled = false }: MapClusterLayerProps) {
  const map = useMap();

  useEffect(() => {
    if (!enabled) return;

    const group = L.markerClusterGroup();

    getClusterDemoPoints().forEach(({ id, position }) => {
      const marker = L.marker(position);
      marker.bindTooltip(id, { permanent: false, direction: 'top' });
      group.addLayer(marker);
    });

    map.addLayer(group);

    return () => {
      map.removeLayer(group);
    };
  }, [map, enabled]);

  return null;
}
