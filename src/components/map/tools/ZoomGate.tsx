import { type ReactNode, useEffect, useState } from 'react';
import { useMap } from 'react-leaflet';

export interface ZoomGateProps {
  minZoom: number;
  children: ReactNode;
  fallback?: ReactNode;
}

/** Renderiza filhos apenas quando zoom >= minZoom (lazy load). */
export function ZoomGate({ minZoom, children, fallback = null }: ZoomGateProps) {
  const map = useMap();
  const [visible, setVisible] = useState(map.getZoom() >= minZoom);

  useEffect(() => {
    const update = () => setVisible(map.getZoom() >= minZoom);
    map.on('zoomend', update);
    return () => {
      map.off('zoomend', update);
    };
  }, [map, minZoom]);

  return visible ? <>{children}</> : <>{fallback}</>;
}
