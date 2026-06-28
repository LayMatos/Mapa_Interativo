/** Anos disponíveis no slider de timeline (demonstração visual). */
export const TIMELINE_YEARS = [2010, 2012, 2014, 2016, 2018, 2020, 2022, 2024] as const;

export type TimelineYear = (typeof TIMELINE_YEARS)[number];

/** Zoom mínimo para exibir camadas GeoJSON (performance). */
export const GEOJSON_MIN_ZOOM = 5;

/** Opacidade base do choropleth por ano (simula evolução). */
export function getTimelineOpacity(year: TimelineYear): number {
  const idx = TIMELINE_YEARS.indexOf(year);
  return 0.45 + (idx / (TIMELINE_YEARS.length - 1)) * 0.4;
}
