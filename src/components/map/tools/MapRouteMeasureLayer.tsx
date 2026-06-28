import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { useMap } from 'react-leaflet';
import { useMapFeatures } from '../../../contexts/MapFeaturesContext';
import { fetchRoadRoute } from '../../../utils/map/fetchRoadRoute';
import {
  formatDistance,
  formatDuration,
  haversineMeters,
  resolveMeasureEndpoint,
} from '../../../utils/map/measureDistance';

function makeLabelIcon(text: string, color: string): L.DivIcon {
  return L.divIcon({
    className: 'measure-route-marker',
    html: `<span class="measure-route-pin" style="background:${color}">${text}</span>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });
}

function buildSummary(
  originLabel: string,
  destLabel: string,
  straightMeters: number,
  road?: { distanceMeters: number; durationSeconds: number },
  roadError?: string,
): string {
  const prefix = `${originLabel} → ${destLabel}`;
  const straight = `linha reta ${formatDistance(straightMeters)}`;

  if (road) {
    const byRoad = `estradas ${formatDistance(road.distanceMeters)} (~${formatDuration(road.durationSeconds)})`;
    return `${prefix}: ${straight} · ${byRoad}`;
  }

  if (roadError) {
    return `${prefix}: ${straight} · estradas indisponível`;
  }

  return `${prefix}: ${straight}`;
}

/** Desenha linha reta + rota por estradas entre dois pontos. */
export function MapRouteMeasureLayer() {
  const map = useMap();
  const { routeMeasureRequest, userLocation, setMeasureSummary } = useMapFeatures();
  const layersRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (layersRef.current) {
      map.removeLayer(layersRef.current);
      layersRef.current = null;
    }

    if (!routeMeasureRequest) return;

    const origin = resolveMeasureEndpoint(routeMeasureRequest.origin, userLocation);
    const dest = resolveMeasureEndpoint(routeMeasureRequest.destination, userLocation);

    if ('error' in origin) {
      setMeasureSummary(`Erro (origem): ${origin.error}`);
      return;
    }
    if ('error' in dest) {
      setMeasureSummary(`Erro (destino): ${dest.error}`);
      return;
    }

    const straightMeters = haversineMeters(origin.coords, dest.coords);
    const abort = new AbortController();
    let cancelled = false;

    const group = L.layerGroup();
    const straightLine = L.polyline([origin.coords, dest.coords], {
      color: '#94a3b8',
      weight: 2,
      dashArray: '6 8',
      opacity: 0.85,
    });
    const markerA = L.marker(origin.coords, { icon: makeLabelIcon('A', '#2563eb') });
    const markerB = L.marker(dest.coords, { icon: makeLabelIcon('B', '#dc2626') });

    markerA.bindTooltip(origin.label, { direction: 'top' });
    markerB.bindTooltip(dest.label, { direction: 'top' });

    group.addLayer(straightLine);
    group.addLayer(markerA);
    group.addLayer(markerB);
    group.addTo(map);
    layersRef.current = group;

    setMeasureSummary(
      buildSummary(origin.label, dest.label, straightMeters) + ' · calculando estradas…',
    );
    map.fitBounds(L.latLngBounds([origin.coords, dest.coords]), { padding: [48, 48], maxZoom: 12 });

    fetchRoadRoute(origin.coords, dest.coords, abort.signal)
      .then((road) => {
        if (cancelled) return;

        const roadLine = L.polyline(road.path, {
          color: '#ea580c',
          weight: 4,
          opacity: 0.92,
        });
        roadLine.bindTooltip('Rota por estradas (OSRM)', { sticky: true });
        group.addLayer(roadLine);

        setMeasureSummary(buildSummary(origin.label, dest.label, straightMeters, road));
        map.fitBounds(roadLine.getBounds(), { padding: [48, 48], maxZoom: 12 });
      })
      .catch((err: unknown) => {
        if (cancelled || (err instanceof DOMException && err.name === 'AbortError')) return;
        const message = err instanceof Error ? err.message : 'Erro ao calcular rota.';
        setMeasureSummary(
          buildSummary(origin.label, dest.label, straightMeters, undefined, message),
        );
      });

    return () => {
      cancelled = true;
      abort.abort();
      if (layersRef.current) {
        map.removeLayer(layersRef.current);
        layersRef.current = null;
      }
    };
  }, [routeMeasureRequest, userLocation, map, setMeasureSummary]);

  return null;
}
