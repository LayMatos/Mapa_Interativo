import { useEffect, useMemo, useState } from 'react';
import { MapMarkersLayer, type MapMarkerConfig } from '../lib';
import { CR_SEDE_KEYS, CR_SEDES, getCrMarkerCoords } from '../../../constants/crSedes';
import { fetchTotaisPorCR } from '../../../services/api';
import { calcularTotaisPorCR } from '../../../utils/SGPM/helpers';
import { createPolicialMarkerIcon } from './policialMarkerIcon';
import { CrPolicialMarkerPopup } from './CrPolicialMarkerPopup';

export interface CrPolicialMarkersLayerProps {
  enabled: boolean;
}

/** Marcadores de sede de CR com totais SGPM. */
export function CrPolicialMarkersLayer({ enabled }: CrPolicialMarkersLayerProps) {
  const [totaisPorCR, setTotaisPorCR] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    void (async () => {
      try {
        const dados = await fetchTotaisPorCR();
        if (!cancelled) setTotaisPorCR(calcularTotaisPorCR(dados));
      } catch {
        if (!cancelled) setTotaisPorCR({});
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [enabled]);

  const markers = useMemo((): MapMarkerConfig[] => {
    if (!enabled) return [];

    return CR_SEDE_KEYS.map((cr) => {
      const { cidade } = CR_SEDES[cr];
      const total = totaisPorCR[cr] ?? 0;
      const crLabel = cr.replace('_', ' ');

      return {
        id: `cr-policial-${cr}`,
        position: getCrMarkerCoords(cr),
        icon: createPolicialMarkerIcon(cr),
        zIndexOffset: 1000,
        tooltip: (
          <span className="text-xs font-semibold">
            {crLabel}
            {cidade ? ` · Sede: ${cidade}` : ''}
          </span>
        ),
        popup: <CrPolicialMarkerPopup cr={cr} total={total} />,
      };
    });
  }, [enabled, totaisPorCR]);

  return <MapMarkersLayer enabled={enabled} markers={markers} popupClassName="policial-popup" />;
}
