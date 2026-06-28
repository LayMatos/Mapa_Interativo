import type { LatLngExpression } from 'leaflet';
import { DEFAULT_BASEMAP_ID, STREET_LEVEL_MAX_ZOOM } from '../../config/arcgisBasemaps';
import { InteractiveMap, MapBasemapLayer, MapZoomController } from './lib';
import type { MapComponentProps } from '../../types/map';
import { MtGeoChoroplethLayer } from './mt/MtGeoChoroplethLayer';

const DEFAULT_CENTER: LatLngExpression = [-12.595, -55.746];

export function DashboardMap({
  center = DEFAULT_CENTER,
  zoom = 6,
  onGroupChange,
}: MapComponentProps) {
  return (
    <InteractiveMap
      center={center as [number, number]}
      zoom={zoom}
      maxZoom={STREET_LEVEL_MAX_ZOOM}
      height="100%"
      shell={false}
      className="h-full w-full rounded-xl overflow-hidden"
      scrollWheelZoom
    >
      <MapBasemapLayer basemapId={DEFAULT_BASEMAP_ID} />
      <MapZoomController maxZoom={STREET_LEVEL_MAX_ZOOM} />
      <MtGeoChoroplethLayer onGroupChange={onGroupChange} />
    </InteractiveMap>
  );
}

export default DashboardMap;
