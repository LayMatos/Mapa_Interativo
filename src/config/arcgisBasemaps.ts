export type BasemapId = 'arcgis-streets' | 'arcgis-imagery' | 'arcgis-imagery-labels' | 'arcgis-topo' | 'osm';

export interface BasemapOption {
  id: BasemapId;
  label: string;
  description: string;
  /** Chave do esri-leaflet basemapLayer; null = OpenStreetMap */
  esriKey: string | null;
  /** Camada extra sobre imagem (ex.: rótulos) */
  esriOverlayKey?: string;
  maxZoom: number;
  attribution: string;
}

export const BASEMAP_OPTIONS: readonly BasemapOption[] = [
  {
    id: 'arcgis-streets',
    label: 'ArcGIS Ruas',
    description: 'Ruas e endereços — zoom até nível de quadra.',
    esriKey: 'Streets',
    maxZoom: 19,
    attribution:
      'Tiles &copy; Esri &mdash; Source: Esri, TomTom, Garmin, FAO, NOAA, USGS, &copy; OpenStreetMap',
  },
  {
    id: 'arcgis-imagery',
    label: 'ArcGIS Satélite',
    description: 'Imagens de satélite de alta resolução.',
    esriKey: 'Imagery',
    maxZoom: 19,
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics',
  },
  {
    id: 'arcgis-imagery-labels',
    label: 'Satélite + rótulos',
    description: 'Imagery com nomes de ruas e cidades.',
    esriKey: 'Imagery',
    esriOverlayKey: 'ImageryLabels',
    maxZoom: 19,
    attribution: 'Tiles &copy; Esri &mdash; Imagery + Labels',
  },
  {
    id: 'arcgis-topo',
    label: 'ArcGIS Topográfico',
    description: 'Relevo, estradas e referências geográficas.',
    esriKey: 'Topographic',
    maxZoom: 19,
    attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
  },
  {
    id: 'osm',
    label: 'OpenStreetMap',
    description: 'Mapa colaborativo de referência.',
    esriKey: null,
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  },
] as const;

export const DEFAULT_BASEMAP_ID: BasemapId = 'arcgis-streets';

export function getBasemapOption(id: BasemapId): BasemapOption {
  return BASEMAP_OPTIONS.find((b) => b.id === id) ?? BASEMAP_OPTIONS[0];
}

/** Zoom máximo quando nenhuma camada de dados está ativa (exploração urbana). */
export const STREET_LEVEL_MAX_ZOOM = 19;

/** Zoom máximo com camadas de município/CR ativas. */
export const OVERLAY_MAX_ZOOM = 12;
