import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import { useMapFeatures } from '../../../contexts/MapFeaturesContext';

/** Centraliza o mapa quando `flyTo` é acionado pelo contexto. */
export function MapFlyToHandler() {
  const map = useMap();
  const { flyToRequest, clearFlyTo } = useMapFeatures();

  useEffect(() => {
    if (!flyToRequest) return;

    const { coords, zoom } = flyToRequest;
    const targetZoom = zoom ?? (map.getZoom() < 10 ? 10 : map.getZoom());

    map.flyTo(coords, targetZoom, { duration: 1.2 });

    const timer = window.setTimeout(() => clearFlyTo(), 0);
    return () => window.clearTimeout(timer);
  }, [flyToRequest, map, clearFlyTo]);

  return null;
}
