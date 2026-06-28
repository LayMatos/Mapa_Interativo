/**
 * URLs de camadas ArcGIS FeatureServer (separadas por vírgula no .env).
 * Exemplo:
 * VITE_ARCGIS_FEATURE_LAYER_URLS=https://services.arcgis.com/.../FeatureServer/0
 */
function parseFeatureLayerUrls(): string[] {
  const raw = import.meta.env.VITE_ARCGIS_FEATURE_LAYER_URLS ?? '';
  return raw
    .split(',')
    .map((u) => u.trim())
    .filter(Boolean);
}

export const ARCGIS_FEATURE_LAYER_URLS: readonly string[] = parseFeatureLayerUrls();

export const ARCGIS_API_KEY = import.meta.env.VITE_ARCGIS_API_KEY ?? '';
