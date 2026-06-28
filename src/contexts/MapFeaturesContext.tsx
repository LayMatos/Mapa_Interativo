import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type MutableRefObject,
} from 'react';
import { TIMELINE_YEARS, type TimelineYear } from '../config/mapFeatures';
import type { GruposDeMunicipios } from '../types/map';
import type { FlyToRequest, UserLocation } from '../utils/map/geolocation';
import type { MeasureEndpoint, RouteMeasureRequest } from '../utils/map/measureDistance';
import type { LatLngExpression } from 'leaflet';

export type CrKey = keyof GruposDeMunicipios;

export type GeolocationStatus = 'idle' | 'loading' | 'success' | 'error';

export interface MapFeaturesContextValue {
  mapContainerRef: MutableRefObject<HTMLDivElement | null>;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  flyToRequest: FlyToRequest | null;
  flyTo: (target: LatLngExpression, zoom?: number) => void;
  clearFlyTo: () => void;
  measureActive: boolean;
  setMeasureActive: (v: boolean) => void;
  showMiniMap: boolean;
  setShowMiniMap: (v: boolean) => void;
  showHeatmap: boolean;
  setShowHeatmap: (v: boolean) => void;
  showCluster: boolean;
  setShowCluster: (v: boolean) => void;
  showOptionalLayers: boolean;
  setShowOptionalLayers: (v: boolean) => void;
  showArcGisFeatures: boolean;
  setShowArcGisFeatures: (v: boolean) => void;
  timelineYear: TimelineYear;
  setTimelineYear: (y: TimelineYear) => void;
  compareCrA: CrKey | null;
  compareCrB: CrKey | null;
  setCompareCrA: (cr: CrKey | null) => void;
  setCompareCrB: (cr: CrKey | null) => void;
  exploreMode: boolean;
  setExploreMode: (v: boolean) => void;
  legendCollapsed: boolean;
  setLegendCollapsed: (v: boolean) => void;
  spatialQueryCr: CrKey | null;
  setSpatialQueryCr: (cr: CrKey | null) => void;
  measureSummary: string | null;
  setMeasureSummary: (s: string | null) => void;
  routeMeasureRequest: RouteMeasureRequest | null;
  requestRouteMeasure: (origin: MeasureEndpoint, destination: MeasureEndpoint) => void;
  clearRouteMeasure: () => void;
  cursorCoords: string;
  setCursorCoords: (s: string) => void;
  geolocationRequestId: number;
  requestGeolocation: () => void;
  geolocationStatus: GeolocationStatus;
  geolocationError: string | null;
  userLocation: UserLocation | null;
  patchGeolocation: (patch: {
    status?: GeolocationStatus;
    error?: string | null;
    userLocation?: UserLocation | null;
  }) => void;
}

const MapFeaturesContext = createContext<MapFeaturesContextValue | null>(null);

export function MapFeaturesProvider({ children }: { children: ReactNode }) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [flyToRequest, setFlyToRequest] = useState<FlyToRequest | null>(null);
  const [measureActive, setMeasureActive] = useState(false);
  const [showMiniMap, setShowMiniMap] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [showCluster, setShowCluster] = useState(false);
  const [showOptionalLayers, setShowOptionalLayers] = useState(false);
  const [showArcGisFeatures, setShowArcGisFeatures] = useState(false);
  const [timelineYear, setTimelineYear] = useState<TimelineYear>(TIMELINE_YEARS[TIMELINE_YEARS.length - 1]);
  const [compareCrA, setCompareCrA] = useState<CrKey | null>(null);
  const [compareCrB, setCompareCrB] = useState<CrKey | null>(null);
  const [exploreMode, setExploreMode] = useState(false);
  const [legendCollapsed, setLegendCollapsed] = useState(false);
  const [spatialQueryCr, setSpatialQueryCr] = useState<CrKey | null>(null);
  const [measureSummary, setMeasureSummary] = useState<string | null>(null);
  const [routeMeasureRequest, setRouteMeasureRequest] = useState<RouteMeasureRequest | null>(null);
  const [cursorCoords, setCursorCoords] = useState('—');
  const [geolocationRequestId, setGeolocationRequestId] = useState(0);
  const [geolocationStatus, setGeolocationStatus] = useState<GeolocationStatus>('idle');
  const [geolocationError, setGeolocationError] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);

  const requestGeolocation = useCallback(() => {
    setGeolocationRequestId((n) => n + 1);
  }, []);

  const patchGeolocation = useCallback(
    (patch: {
      status?: GeolocationStatus;
      error?: string | null;
      userLocation?: UserLocation | null;
    }) => {
      if (patch.status !== undefined) setGeolocationStatus(patch.status);
      if (patch.error !== undefined) setGeolocationError(patch.error);
      if (patch.userLocation !== undefined) setUserLocation(patch.userLocation);
    },
    [],
  );

  const requestRouteMeasure = useCallback((origin: MeasureEndpoint, destination: MeasureEndpoint) => {
    setRouteMeasureRequest({ origin, destination, requestId: Date.now() });
  }, []);

  const clearRouteMeasure = useCallback(() => {
    setRouteMeasureRequest(null);
    setMeasureSummary(null);
  }, []);

  const flyTo = useCallback((target: LatLngExpression, zoom?: number) => {
    setFlyToRequest({ coords: target, zoom, id: Date.now() });
  }, []);

  const clearFlyTo = useCallback(() => {
    setFlyToRequest(null);
  }, []);

  const value = useMemo<MapFeaturesContextValue>(
    () => ({
      mapContainerRef,
      searchQuery,
      setSearchQuery,
      flyToRequest,
      flyTo,
      clearFlyTo,
      measureActive,
      setMeasureActive,
      showMiniMap,
      setShowMiniMap,
      showHeatmap,
      setShowHeatmap,
      showCluster,
      setShowCluster,
      showOptionalLayers,
      setShowOptionalLayers,
      showArcGisFeatures,
      setShowArcGisFeatures,
      timelineYear,
      setTimelineYear,
      compareCrA,
      compareCrB,
      setCompareCrA,
      setCompareCrB,
      exploreMode,
      setExploreMode,
      legendCollapsed,
      setLegendCollapsed,
      spatialQueryCr,
      setSpatialQueryCr,
      measureSummary,
      setMeasureSummary,
      routeMeasureRequest,
      requestRouteMeasure,
      clearRouteMeasure,
      cursorCoords,
      setCursorCoords,
      geolocationRequestId,
      requestGeolocation,
      geolocationStatus,
      geolocationError,
      userLocation,
      patchGeolocation,
    }),
    [
      searchQuery,
      flyToRequest,
      flyTo,
      clearFlyTo,
      measureActive,
      showMiniMap,
      showHeatmap,
      showCluster,
      showOptionalLayers,
      showArcGisFeatures,
      timelineYear,
      compareCrA,
      compareCrB,
      exploreMode,
      legendCollapsed,
      spatialQueryCr,
      measureSummary,
      routeMeasureRequest,
      requestRouteMeasure,
      clearRouteMeasure,
      cursorCoords,
      geolocationRequestId,
      requestGeolocation,
      geolocationStatus,
      geolocationError,
      userLocation,
      patchGeolocation,
    ],
  );

  return <MapFeaturesContext.Provider value={value}>{children}</MapFeaturesContext.Provider>;
}

export function useMapFeatures(): MapFeaturesContextValue {
  const ctx = useContext(MapFeaturesContext);
  if (!ctx) throw new Error('useMapFeatures must be used within MapFeaturesProvider');
  return ctx;
}
