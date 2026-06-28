import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { useMap, useMapEvents } from 'react-leaflet';
import { useMapFeatures } from '../../../contexts/MapFeaturesContext';
import { formatDistance } from '../../../utils/map/measureDistance';

/** Medidor de distância por cliques no mapa (modo livre). */
export function MapMeasureTool() {
  const map = useMap();
  const {
    measureActive,
    setMeasureActive,
    setMeasureSummary,
    clearRouteMeasure,
    routeMeasureRequest,
  } = useMapFeatures();
  const polylineRef = useRef<L.Polyline | null>(null);
  const pointsRef = useRef<L.LatLng[]>([]);

  useEffect(() => {
    if (!measureActive) {
      pointsRef.current = [];
      if (!routeMeasureRequest) setMeasureSummary(null);
      if (polylineRef.current) {
        map.removeLayer(polylineRef.current);
        polylineRef.current = null;
      }
    } else {
      clearRouteMeasure();
    }
  }, [measureActive, map, setMeasureSummary, clearRouteMeasure, routeMeasureRequest]);

  useMapEvents({
    click(e) {
      if (!measureActive) return;
      pointsRef.current.push(e.latlng);

      if (polylineRef.current) {
        polylineRef.current.setLatLngs(pointsRef.current);
      } else {
        polylineRef.current = L.polyline(pointsRef.current, {
          color: '#2563eb',
          weight: 3,
          dashArray: '6 4',
        }).addTo(map);
      }

      let total = 0;
      for (let i = 1; i < pointsRef.current.length; i++) {
        total += pointsRef.current[i - 1].distanceTo(pointsRef.current[i]);
      }
      if (total > 0) setMeasureSummary(`Distância (cliques): ${formatDistance(total)}`);
    },
    dblclick() {
      if (!measureActive) return;
      setMeasureActive(false);
    },
  });

  return null;
}
