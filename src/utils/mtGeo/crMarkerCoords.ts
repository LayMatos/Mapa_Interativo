import geoDataMT from '../../data/geo-MT.json';
import gruposDeMunicipios from '../../data/grupodeMunicipios';
import { getCrSedeCoords } from '../../constants/crSedes';
import { nomeMunicipiosCorreto, normalizeName } from './mtMunicipioHelpers';
import type { GeoData, GruposDeMunicipios } from '../../types/map';

const geoData = geoDataMT as GeoData;

/** Centroide dos municípios do CR (fallback se não houver sede cadastrada). */
function calcularCentroideCR(cr: string): [number, number] | null {
  const municipiosDoCR = gruposDeMunicipios[cr as keyof GruposDeMunicipios];
  if (!municipiosDoCR?.length) return null;

  const coordenadas: [number, number][] = [];

  for (const municipioNome of municipiosDoCR) {
    const normalizedMunicipioNome = normalizeName(municipioNome);
    const feature = geoData.features.find((f) => {
      const featureName = nomeMunicipiosCorreto[f.properties.name] || f.properties.name;
      return normalizeName(featureName) === normalizedMunicipioNome;
    });

    if (feature?.geometry.type === 'Polygon') {
      const coords = feature.geometry.coordinates[0];
      const center = coords
        .reduce((acc, coord) => [acc[0] + coord[0], acc[1] + coord[1]], [0, 0])
        .map((coord) => coord / coords.length);
      coordenadas.push([center[1], center[0]]);
    }
  }

  if (coordenadas.length === 0) return null;

  return coordenadas
    .reduce((acc, coord) => [acc[0] + coord[0], acc[1] + coord[1]], [0, 0])
    .map((coord) => coord / coordenadas.length) as [number, number];
}

/** Coordenadas da sede do CR para o marcador no mapa; fallback no centroide da região. */
export function calcularCoordenadasCR(cr: string): [number, number] | null {
  return getCrSedeCoords(cr) ?? calcularCentroideCR(cr);
}
