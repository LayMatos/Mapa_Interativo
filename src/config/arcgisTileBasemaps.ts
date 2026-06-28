/** Configuração de tiles ArcGIS Online (sem basemapLayer depreciado). */
export interface EsriTileConfig {
  url: string;
  attribution: string;
  subdomains: string[];
  maxZoom: number;
  /** zIndex maior para camadas de rótulo sobre imagem. */
  zIndex?: number;
}

const protocol = typeof window !== 'undefined' && window.location.protocol !== 'https:' ? 'http:' : 'https:';

function tileUrl(path: string): string {
  return `${protocol}//{s}.arcgisonline.com/ArcGIS/rest/services/${path}/MapServer/tile/{z}/{y}/{x}`;
}

/** Mapeamento equivalente às chaves do esri-leaflet BasemapLayer. */
export const ESRI_TILE_BASEMAPS: Record<string, EsriTileConfig> = {
  Streets: {
    url: tileUrl('World_Street_Map'),
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, TomTom, Garmin, FAO, NOAA, USGS, &copy; OpenStreetMap',
    subdomains: ['server', 'services'],
    maxZoom: 19,
  },
  Topographic: {
    url: tileUrl('World_Topo_Map'),
    attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
    subdomains: ['server', 'services'],
    maxZoom: 19,
  },
  Imagery: {
    url: tileUrl('World_Imagery'),
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics',
    subdomains: ['server', 'services'],
    maxZoom: 19,
  },
  ImageryLabels: {
    url: `${protocol}//{s}.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}`,
    attribution: '',
    subdomains: ['server', 'services'],
    maxZoom: 19,
    zIndex: 450,
  },
};

export function getEsriTileConfig(key: string): EsriTileConfig {
  return ESRI_TILE_BASEMAPS[key] ?? ESRI_TILE_BASEMAPS.Streets;
}
