import { useEffect } from 'react';
import { Circle, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { useMap } from 'react-leaflet';
import { useMapFeatures } from '../../../contexts/MapFeaturesContext';
import {
  GEOLOCATION_OPTIONS,
  GEOLOCATION_ZOOM,
  geolocationErrorMessage,
} from '../../../utils/map/geolocation';

const userIcon = L.divIcon({
  className: 'user-location-marker',
  html: '<span class="user-location-dot"></span>',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

/** Marcador azul na última posição GPS obtida. */
export function MapUserLocationMarker() {
  const { userLocation } = useMapFeatures();

  if (!userLocation) return null;

  const { lat, lng, accuracy } = userLocation;

  return (
    <>
      {accuracy != null && accuracy > 0 ? (
        <Circle
          center={[lat, lng]}
          radius={Math.min(accuracy, 500)}
          pathOptions={{
            color: '#2563eb',
            fillColor: '#3b82f6',
            fillOpacity: 0.12,
            weight: 1,
          }}
        />
      ) : null}
      <Marker position={[lat, lng]} icon={userIcon}>
        <Popup>
          <div className="text-sm">
            <strong>Sua localização</strong>
            <br />
            {lat.toFixed(5)}, {lng.toFixed(5)}
          </div>
        </Popup>
      </Marker>
    </>
  );
}

/** Obtém GPS e centraliza o mapa (deve ficar dentro do MapContainer). */
export function MapGeolocationController() {
  const map = useMap();
  const { geolocationRequestId, patchGeolocation } = useMapFeatures();

  useEffect(() => {
    if (geolocationRequestId === 0) return;

    if (typeof window === 'undefined' || !navigator.geolocation) {
      patchGeolocation({
        status: 'error',
        error: 'Geolocalização não suportada neste navegador.',
      });
      return;
    }

    if (!window.isSecureContext) {
      patchGeolocation({
        status: 'error',
        error: 'Localização só funciona em HTTPS ou localhost.',
      });
      return;
    }

    patchGeolocation({ status: 'loading', error: null });

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: lat, longitude: lng, accuracy } = pos.coords;
        patchGeolocation({
          status: 'success',
          error: null,
          userLocation: { lat, lng, accuracy },
        });

        const targetZoom = Math.min(Math.max(map.getZoom(), GEOLOCATION_ZOOM), 16);
        map.flyTo([lat, lng], targetZoom, { duration: 1.2 });
      },
      (err) => {
        patchGeolocation({
          status: 'error',
          error: geolocationErrorMessage(err.code),
        });
      },
      GEOLOCATION_OPTIONS,
    );
  }, [geolocationRequestId, map, patchGeolocation]);

  return null;
}
