import { useEffect } from 'react';
import L from 'leaflet';
import { useMap } from 'react-leaflet';

/** Controle de escala métrica (Leaflet). */
export function MapScaleAndCoords() {
  const map = useMap();

  useEffect(() => {
    const scaleControl = L.control.scale({ metric: true, imperial: false, position: 'bottomleft' });
    scaleControl.addTo(map);
    return () => {
      scaleControl.remove();
    };
  }, [map]);

  return null;
}
