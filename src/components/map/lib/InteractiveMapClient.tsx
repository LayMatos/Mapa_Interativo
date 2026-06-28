import type { ReactNode } from 'react';
import { MapContainer } from 'react-leaflet';
import type { LatLngExpression } from 'leaflet';
import { cn } from '../../../lib/cn';

export interface InteractiveMapClientProps {
  center: LatLngExpression;
  zoom?: number;
  scrollWheelZoom?: boolean;
  mapClassName?: string;
  children?: ReactNode;
}

export function InteractiveMapClient({
  center,
  zoom = 6,
  scrollWheelZoom = true,
  mapClassName = '',
  children,
}: InteractiveMapClientProps) {
  return (
    <MapContainer
      key="interactive-map"
      center={center}
      zoom={zoom}
      className={cn('z-0 h-full w-full rounded-lg', mapClassName)}
      style={{ height: '100%', width: '100%' }}
      scrollWheelZoom={scrollWheelZoom}
      preferCanvas
    >
      {children}
    </MapContainer>
  );
}
