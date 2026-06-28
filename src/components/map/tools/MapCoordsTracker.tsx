import { useMapEvents } from 'react-leaflet';
import { useMapFeatures } from '../../../contexts/MapFeaturesContext';

function formatCoord(n: number, isLat: boolean): string {
  const abs = Math.abs(n);
  const dir = isLat ? (n >= 0 ? 'N' : 'S') : n >= 0 ? 'E' : 'W';
  return `${abs.toFixed(5)}° ${dir}`;
}

/** Atualiza coordenadas do cursor no contexto global. */
export function MapCoordsTracker() {
  const { setCursorCoords } = useMapFeatures();

  useMapEvents({
    mousemove(e) {
      const { lat, lng } = e.latlng;
      setCursorCoords(`${formatCoord(lat, true)} · ${formatCoord(lng, false)}`);
    },
    mouseout() {
      setCursorCoords('—');
    },
  });

  return null;
}
