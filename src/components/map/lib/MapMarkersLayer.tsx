import type { ReactNode } from 'react';
import type { DivIcon, Icon } from 'leaflet';
import { Marker, Popup, Tooltip } from 'react-leaflet';

export interface MapMarkerConfig {
  id: string;
  position: [number, number];
  tooltip?: ReactNode;
  popup?: ReactNode;
  icon?: Icon | DivIcon;
  zIndexOffset?: number;
}

export interface MapMarkersLayerProps {
  markers: MapMarkerConfig[];
  enabled?: boolean;
  popupClassName?: string;
}

export function MapMarkersLayer({
  markers,
  enabled = true,
  popupClassName,
}: MapMarkersLayerProps) {
  if (!enabled || markers.length === 0) return null;

  return (
    <>
      {markers.map((marker) => (
        <Marker
          key={marker.id}
          position={marker.position}
          icon={marker.icon}
          zIndexOffset={marker.zIndexOffset}
        >
          {marker.tooltip ? (
            <Tooltip direction="top" offset={[0, -40]} opacity={0.95}>
              {marker.tooltip}
            </Tooltip>
          ) : null}
          {marker.popup ? <Popup className={popupClassName}>{marker.popup}</Popup> : null}
        </Marker>
      ))}
    </>
  );
}
