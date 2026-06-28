import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { useMap } from 'react-leaflet';
import { useMapFeatures } from '../../../contexts/MapFeaturesContext';

/** Mini-mapa de visão geral (canto inferior esquerdo). */
export function MapMiniMap() {
  const map = useMap();
  const { showMiniMap } = useMapFeatures();
  const miniRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!showMiniMap) {
      if (miniRef.current) {
        miniRef.current.remove();
        miniRef.current = null;
      }
      return;
    }

    const container = L.DomUtil.create('div', 'map-minimap-container');
    containerRef.current = container as HTMLDivElement;

    const MiniMapControl = L.Control.extend({
      onAdd: () => container,
    });

    const control = new MiniMapControl({ position: 'bottomleft' });
    control.addTo(map);

    const center = map.getCenter();
    const mini = L.map(container, {
      attributionControl: false,
      zoomControl: false,
      dragging: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      boxZoom: false,
      keyboard: false,
    }).setView(center, Math.max(map.getZoom() - 4, 4));

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18 }).addTo(mini);

    const rect = L.rectangle(map.getBounds(), {
      color: '#2563eb',
      weight: 2,
      fillOpacity: 0.08,
    }).addTo(mini);

    const sync = () => {
      rect.setBounds(map.getBounds());
    };

    map.on('moveend', sync);
    map.on('zoomend', sync);

    miniRef.current = mini;

    return () => {
      map.off('moveend', sync);
      map.off('zoomend', sync);
      mini.remove();
      control.remove();
      miniRef.current = null;
    };
  }, [map, showMiniMap]);

  return null;
}
