/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BACKEND_URL?: string;
  readonly VITE_URL_SERVIDOR?: string;
  readonly VITE_API_TIMEOUT_MS?: string;
  readonly VITE_ARCGIS_FEATURE_LAYER_URLS?: string;
  readonly VITE_ARCGIS_API_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
