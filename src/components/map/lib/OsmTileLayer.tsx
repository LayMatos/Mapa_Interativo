import { TileLayer } from 'react-leaflet';

export interface OsmTileLayerProps {
  attribution?: string;
  url?: string;
}

export function OsmTileLayer({
  attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  url = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
}: OsmTileLayerProps) {
  return <TileLayer attribution={attribution} url={url} />;
}
