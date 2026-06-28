import geoDataMT from '../../data/geo-MT.json';
import { CR_SEDES } from '../../constants/crSedes';
import type { CrKey, GeoData } from '../../types/map';
import { getMunicipiosByCr } from '../mtGeo/mtMunicipioHelpers';

const geoData = geoDataMT as unknown as GeoData;

export type HeatPoint = [number, number, number];

/** Pontos de calor nas sedes dos CRs (intensidade = qtd. municípios). */
export function getCrHeatmapPoints(): HeatPoint[] {
  return (Object.keys(CR_SEDES) as CrKey[]).map((cr) => {
    const { coords } = CR_SEDES[cr];
    const weight = Math.max(0.3, getMunicipiosByCr(cr).length / 20);
    return [coords[0], coords[1], weight] as HeatPoint;
  });
}

/** Pontos demo para cluster (sedes + centroides aproximados). */
export function getClusterDemoPoints(): Array<{ id: string; position: [number, number] }> {
  const points: Array<{ id: string; position: [number, number] }> = [];

  (Object.keys(CR_SEDES) as CrKey[]).forEach((cr) => {
    const { coords } = CR_SEDES[cr];
    points.push({ id: `${cr}-sede`, position: coords });
    for (let i = 0; i < 3; i++) {
      points.push({
        id: `${cr}-pt-${i}`,
        position: [coords[0] + (Math.random() - 0.5) * 0.8, coords[1] + (Math.random() - 0.5) * 0.8],
      });
    }
  });

  geoData.features.slice(0, 40).forEach((f, i) => {
    const ring = f.geometry.coordinates[0];
    if (!ring?.length) return;
    const lat = ring.reduce((s, c) => s + c[1], 0) / ring.length;
    const lng = ring.reduce((s, c) => s + c[0], 0) / ring.length;
    points.push({ id: `mun-${i}`, position: [lat, lng] });
  });

  return points;
}
