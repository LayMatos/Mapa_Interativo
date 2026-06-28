import 'leaflet';

declare module 'leaflet' {
  function heatLayer(
    latlngs: Array<[number, number, number?]>,
    options?: { radius?: number; blur?: number; maxZoom?: number; minOpacity?: number },
  ): Layer;

  function markerClusterGroup(options?: object): LayerGroup;
}

declare module 'leaflet.fullscreen' {
  import type { Control, ControlOptions, ControlPosition } from 'leaflet';

  export interface FullScreenOptions extends ControlOptions {
    position?: ControlPosition;
    title?: string;
    titleCancel?: string;
    forceSeparateButton?: boolean;
    forcePseudoFullscreen?: boolean;
  }

  export class FullScreen extends Control {
    constructor(options?: FullScreenOptions);
    toggleFullScreen(): Promise<void>;
  }
}
