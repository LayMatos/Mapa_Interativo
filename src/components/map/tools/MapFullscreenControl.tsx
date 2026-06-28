import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import { FullScreen } from 'leaflet.fullscreen';
import 'leaflet.fullscreen/dist/Control.FullScreen.css';

/** Botão de tela cheia (API ES module do leaflet.fullscreen v5). */
export function MapFullscreenControl() {
  const map = useMap();

  useEffect(() => {
    const control = new FullScreen({
      position: 'topright',
      title: 'Tela cheia',
      titleCancel: 'Sair da tela cheia',
      forceSeparateButton: true,
    });

    map.addControl(control);

    return () => {
      map.removeControl(control);
    };
  }, [map]);

  return null;
}
