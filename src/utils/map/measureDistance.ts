import type { LatLngTuple } from 'leaflet';
import { getCrSedeCoords, CR_SEDES, CR_SEDE_KEYS } from '../../constants/crSedes';
import type { GruposDeMunicipios } from '../../types/map';
import { getMunicipioCenterByName } from '../mtGeo/searchMunicipio';
import type { UserLocation } from './geolocation';

export type MeasureEndpointType = 'my-location' | 'municipio' | 'sede';

export interface MeasureEndpoint {
  type: MeasureEndpointType;
  municipio?: string;
  crKey?: keyof GruposDeMunicipios;
}

export interface RouteMeasureRequest {
  origin: MeasureEndpoint;
  destination: MeasureEndpoint;
  requestId: number;
}

export function formatDistance(meters: number): string {
  if (meters >= 1000) return `${(meters / 1000).toFixed(1)} km`;
  return `${Math.round(meters)} m`;
}

/** Tempo estimado de viagem (segundos → texto legível). */
export function formatDuration(seconds: number): string {
  const totalMinutes = Math.round(seconds / 60);
  if (totalMinutes < 60) return `${totalMinutes} min`;
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return mins > 0 ? `${hours} h ${mins} min` : `${hours} h`;
}

export function haversineMeters(a: LatLngTuple, b: LatLngTuple): number {
  const [lat1, lng1] = a;
  const [lat2, lng2] = b;
  const R = 6371000;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

export function getEndpointLabel(endpoint: MeasureEndpoint): string {
  switch (endpoint.type) {
    case 'my-location':
      return 'Minha localização';
    case 'municipio':
      return endpoint.municipio ?? 'Município';
    case 'sede': {
      if (!endpoint.crKey) return 'Sede CR';
      const cidade = CR_SEDES[endpoint.crKey]?.cidade;
      return cidade
        ? `Sede ${endpoint.crKey.replace('CR_', 'CR ')} (${cidade})`
        : endpoint.crKey.replace('CR_', 'CR ');
    }
    default:
      return 'Ponto';
  }
}

export function resolveMeasureEndpoint(
  endpoint: MeasureEndpoint,
  userLocation: UserLocation | null,
): { coords: LatLngTuple; label: string } | { error: string } {
  const label = getEndpointLabel(endpoint);

  if (endpoint.type === 'my-location') {
    if (!userLocation) {
      return { error: 'Obtenha sua localização primeiro (Minha localização).' };
    }
    return { coords: [userLocation.lat, userLocation.lng], label };
  }

  if (endpoint.type === 'municipio') {
    if (!endpoint.municipio?.trim()) {
      return { error: 'Informe o município.' };
    }
    const center = getMunicipioCenterByName(endpoint.municipio);
    if (!center) {
      return { error: `Município "${endpoint.municipio}" não encontrado.` };
    }
    return { coords: center, label: endpoint.municipio };
  }

  if (endpoint.type === 'sede') {
    if (!endpoint.crKey) {
      return { error: 'Selecione a sede do CR.' };
    }
    const coords = getCrSedeCoords(endpoint.crKey);
    if (!coords) {
      return { error: 'Sede do CR não encontrada.' };
    }
    return { coords, label };
  }

  return { error: 'Ponto inválido.' };
}

export { CR_SEDE_KEYS };
