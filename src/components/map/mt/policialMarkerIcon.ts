import { DivIcon } from 'leaflet';
import { CR_COLORS } from '../../../constants/charts';
import type { CrKey } from '../../../types/map';

export function createPolicialMarkerIcon(cr: string): DivIcon {
  const num = cr.replace('CR_', '');
  const color = CR_COLORS[cr as CrKey] ?? '#2563eb';

  return new DivIcon({
    className: `cr-marker-icon cr-marker-${cr}`,
    html: `<div class="cr-marker-pin" style="--cr-color:${color}"><span>${num}</span></div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    popupAnchor: [0, -18],
  });
}
