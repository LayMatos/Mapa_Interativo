import { useEffect } from 'react';
import { useMap } from 'react-leaflet';

/** Ajusta limites de zoom do mapa conforme camadas de overlay. */
export function MapZoomController({ maxZoom }: { maxZoom: number }) {
  const map = useMap();

  useEffect(() => {
    map.setMaxZoom(maxZoom);
    if (map.getZoom() > maxZoom) {
      map.setZoom(maxZoom);
    }
  }, [map, maxZoom]);

  return null;
}
