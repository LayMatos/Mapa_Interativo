import geoDataMT from '../../data/geo-MT.json';
import type { GeoData } from '../../types/map';
import { getCRByMunicipio, nomeMunicipiosCorreto, normalizeName } from './mtMunicipioHelpers';

const geoData = geoDataMT as unknown as GeoData;

export interface MunicipioSearchResult {
  name: string;
  cr: string | null;
  center: [number, number];
}

function getFeatureCenter(coordinates: number[][]): [number, number] {
  const sum = coordinates.reduce(
    (acc, [lng, lat]) => [acc[0] + lng, acc[1] + lat],
    [0, 0],
  );
  return [sum[1] / coordinates.length, sum[0] / coordinates.length];
}

export function searchMunicipios(query: string, limit = 8): MunicipioSearchResult[] {
  const q = normalizeName(query);
  if (q.length < 2) return [];

  const results: MunicipioSearchResult[] = [];

  for (const feature of geoData.features) {
    const raw = feature.properties.name;
    const name = nomeMunicipiosCorreto[raw] ?? raw;
    if (!normalizeName(name).includes(q)) continue;

    const ring = feature.geometry.coordinates[0];
    if (!ring?.length) continue;

    results.push({
      name,
      cr: getCRByMunicipio(raw),
      center: getFeatureCenter(ring),
    });

    if (results.length >= limit) break;
  }

  return results.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
}

/** Centro aproximado de um município pelo nome (corrigido ou raw). */
export function getMunicipioCenterByName(name: string): [number, number] | null {
  const q = normalizeName(name);
  if (!q) return null;

  for (const feature of geoData.features) {
    const raw = feature.properties.name;
    const corrected = nomeMunicipiosCorreto[raw] ?? raw;
    if (normalizeName(corrected) !== q && normalizeName(raw) !== q) continue;

    const ring = feature.geometry.coordinates[0];
    if (!ring?.length) return null;
    return getFeatureCenter(ring);
  }
  return null;
}

export function municipioMatchesSearch(municipioNome: string, query: string): boolean {
  if (!query.trim()) return true;
  const q = normalizeName(query);
  const corrigido = nomeMunicipiosCorreto[municipioNome] ?? municipioNome;
  return normalizeName(corrigido).includes(q);
}
