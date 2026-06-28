import { LatLngExpression } from 'leaflet';

export interface Cidade {
  nome: string;
  coords: LatLngExpression;
  info?: string;
}

export interface GeoProperties {
  name: string;
  [key: string]: any;
}

export interface GeoFeature {
  type: string;
  properties: GeoProperties;
  geometry: {
    type: string;
    coordinates: number[][][];
  };
}

export interface GeoData {
  type: string;
  features: GeoFeature[];
}

export interface MapComponentProps {
  center?: LatLngExpression;
  zoom?: number;
  onGroupChange?: (municipios: string[]) => void;
  cidades?: (Cidade | string)[];
  totaisPorCR?: Record<string, number>;
  onCRMarkerClick?: (cr: string) => void;
}

export interface MapDesenhoProps {
  onHover?: (municipio: string | null) => void;
  onClick?: (municipio: string) => void;
}

export type CrKey =
  | 'CR_1'
  | 'CR_2'
  | 'CR_3'
  | 'CR_4'
  | 'CR_5'
  | 'CR_6'
  | 'CR_7'
  | 'CR_8'
  | 'CR_9'
  | 'CR_10'
  | 'CR_11'
  | 'CR_12'
  | 'CR_13'
  | 'CR_14'
  | 'CR_15';

export type GruposDeMunicipios = Record<CrKey, string[]>; 