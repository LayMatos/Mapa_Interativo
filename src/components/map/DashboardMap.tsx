import type { LatLngExpression } from 'leaflet';
import { InteractiveMap, OsmTileLayer } from './lib';
import type { MapComponentProps } from '../../types/map';
import { MtGeoChoroplethLayer } from './mt/MtGeoChoroplethLayer';

const DEFAULT_CENTER: LatLngExpression = [-12.595, -55.746];

/**
 * Mapa interativo de MT para páginas de módulo (substitui `MapaReal`).
 * Choropleth por CR + clique em município/grupo.
 */
export function DashboardMap({
  center = DEFAULT_CENTER,
  zoom = 6,
  onGroupChange,
}: MapComponentProps) {
  return (
    <InteractiveMap
      center={center as [number, number]}
      zoom={zoom}
      height="100%"
      shell={false}
      className="h-full w-full rounded-xl overflow-hidden"
      scrollWheelZoom
    >
      <OsmTileLayer />
      <MtGeoChoroplethLayer onGroupChange={onGroupChange} />
    </InteractiveMap>
  );
}

export default DashboardMap;
