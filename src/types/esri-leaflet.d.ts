declare module 'esri-leaflet' {
  import type { Layer } from 'leaflet';

  export interface TiledMapLayerOptions {
    url: string;
    opacity?: number;
    zIndex?: number;
    minZoom?: number;
    maxZoom?: number;
    token?: string;
    apikey?: string;
    proxy?: string;
  }

  export function tiledMapLayer(options: TiledMapLayerOptions): Layer;

  export function basemapLayer(key: string, options?: Record<string, unknown>): Layer;

  export interface FeatureLayerOptions {
    url: string;
    opacity?: number;
    minZoom?: number;
    maxZoom?: number;
    token?: string;
    apikey?: string;
    where?: string;
    style?: (feature: unknown) => Record<string, unknown>;
  }

  export function featureLayer(options: FeatureLayerOptions): Layer;
}
