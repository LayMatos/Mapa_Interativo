import type { LatLngTuple } from 'leaflet';

const DEFAULT_OSRM_BASE = 'https://router.project-osrm.org';

export interface RoadRouteResult {
  distanceMeters: number;
  durationSeconds: number;
  /** Coordenadas [lat, lng] ao longo das estradas. */
  path: LatLngTuple[];
}

interface OsrmRouteResponse {
  code: string;
  routes?: {
    distance: number;
    duration: number;
    geometry: {
      type: 'LineString';
      coordinates: [number, number][];
    };
  }[];
  message?: string;
}

function getOsrmBaseUrl(): string {
  const fromEnv = import.meta.env.VITE_OSRM_URL?.trim();
  return fromEnv?.replace(/\/$/, '') || DEFAULT_OSRM_BASE;
}

/** Rota rodoviária entre dois pontos via OSRM (OpenStreetMap). */
export async function fetchRoadRoute(
  from: LatLngTuple,
  to: LatLngTuple,
  signal?: AbortSignal,
): Promise<RoadRouteResult> {
  const [lat1, lng1] = from;
  const [lat2, lng2] = to;
  const url =
    `${getOsrmBaseUrl()}/route/v1/driving/${lng1},${lat1};${lng2},${lat2}` +
    '?overview=full&geometries=geojson&steps=false';

  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`Serviço de rotas indisponível (${res.status}).`);
  }

  const data = (await res.json()) as OsrmRouteResponse;
  if (data.code !== 'Ok' || !data.routes?.[0]) {
    throw new Error(data.message ?? 'Não foi possível calcular a rota por estradas.');
  }

  const route = data.routes[0];
  const path: LatLngTuple[] = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);

  return {
    distanceMeters: route.distance,
    durationSeconds: route.duration,
    path,
  };
}
