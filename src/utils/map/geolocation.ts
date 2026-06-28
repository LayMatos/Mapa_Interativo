import type { LatLngExpression } from 'leaflet';

export interface FlyToRequest {
  coords: LatLngExpression;
  zoom?: number;
  id: number;
}

export interface UserLocation {
  lat: number;
  lng: number;
  accuracy?: number;
}

/** Mensagens amigáveis para erros da Geolocation API. */
export function geolocationErrorMessage(code: number): string {
  switch (code) {
    case 1:
      return 'Permissão negada. Clique no cadeado da barra de endereço e permita localização.';
    case 2:
      return 'Localização indisponível. Verifique se o GPS/localização do Windows está ativo.';
    case 3:
      return 'Tempo esgotado. Tente novamente em ambiente aberto ou com Wi‑Fi ativo.';
    default:
      return 'Não foi possível obter sua localização.';
  }
}

export const GEOLOCATION_ZOOM = 14;

export const GEOLOCATION_OPTIONS: PositionOptions = {
  enableHighAccuracy: true,
  timeout: 20000,
  maximumAge: 0,
};
