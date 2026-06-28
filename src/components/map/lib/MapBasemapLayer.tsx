import { TileLayer } from 'react-leaflet';
import type { BasemapId } from '../../../config/arcgisBasemaps';
import { getBasemapOption } from '../../../config/arcgisBasemaps';
import { getEsriTileConfig } from '../../../config/arcgisTileBasemaps';

export interface MapBasemapLayerProps {
  basemapId: BasemapId;
}

function EsriTileLayer({ esriKey, overlayKey }: { esriKey: string; overlayKey?: string }) {
  const base = getEsriTileConfig(esriKey);
  const overlay = overlayKey ? getEsriTileConfig(overlayKey) : null;

  return (
    <>
      <TileLayer
        url={base.url}
        attribution={base.attribution}
        subdomains={base.subdomains}
        maxZoom={base.maxZoom}
      />
      {overlay ? (
        <TileLayer
          url={overlay.url}
          attribution={overlay.attribution}
          subdomains={overlay.subdomains}
          maxZoom={overlay.maxZoom}
          zIndex={overlay.zIndex}
        />
      ) : null}
    </>
  );
}

/** Camada base: tiles ArcGIS (URL direta) ou OpenStreetMap. */
export function MapBasemapLayer({ basemapId }: MapBasemapLayerProps) {
  const option = getBasemapOption(basemapId);

  if (option.esriKey) {
    return <EsriTileLayer esriKey={option.esriKey} overlayKey={option.esriOverlayKey} />;
  }

  return (
    <TileLayer
      attribution={option.attribution}
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      maxZoom={option.maxZoom}
    />
  );
}
