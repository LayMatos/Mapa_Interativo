import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import type { LatLngExpression } from 'leaflet';
import { cn } from '../../../lib/cn';
import { InteractiveMapClient } from './InteractiveMapClient';

export interface InteractiveMapProps {
  center: LatLngExpression;
  zoom?: number;
  minZoom?: number;
  maxZoom?: number;
  height?: string | number;
  className?: string;
  mapClassName?: string;
  scrollWheelZoom?: boolean;
  children?: ReactNode;
  overlay?: ReactNode;
  shell?: boolean;
}

function MapPlaceholder({
  height,
  className,
  message,
}: {
  height: string | number;
  className: string;
  message: string;
}) {
  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-sm text-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-400',
        typeof height === 'string' ? height : '',
        className,
      )}
      style={typeof height === 'number' ? { height: `${height}px` } : undefined}
    >
      {message}
    </div>
  );
}

export function InteractiveMap({
  center,
  zoom = 6,
  minZoom = 4,
  maxZoom = 19,
  height = 'min-h-[440px] h-[70vh] max-h-[760px]',
  className = '',
  mapClassName = '',
  scrollWheelZoom = true,
  children,
  overlay,
  shell = true,
}: InteractiveMapProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || typeof window === 'undefined') {
    return <MapPlaceholder height={height} className={className} message="Carregando mapa…" />;
  }

  const heightStyle = typeof height === 'number' ? { height: `${height}px` } : undefined;
  const heightClass = typeof height === 'string' ? height : '';

  const mapBody = (
    <>
      <InteractiveMapClient
        center={center}
        zoom={zoom}
        minZoom={minZoom}
        maxZoom={maxZoom}
        scrollWheelZoom={scrollWheelZoom}
        mapClassName={mapClassName}
      >
        {children}
      </InteractiveMapClient>
      {overlay ? (
        <div className="pointer-events-none absolute inset-0 z-[500] flex items-start justify-end p-2 sm:p-3">
          <div className="pointer-events-auto">{overlay}</div>
        </div>
      ) : null}
    </>
  );

  if (!shell) {
    return (
      <div className={cn('relative h-full w-full', heightClass, className)} style={heightStyle}>
        {mapBody}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-2xl border border-gray-200 bg-white p-1 shadow-xl dark:border-slate-700/80 dark:bg-slate-900/40 dark:shadow-2xl sm:p-2',
        heightClass,
        className,
      )}
      style={heightStyle}
    >
      {mapBody}
    </div>
  );
}
