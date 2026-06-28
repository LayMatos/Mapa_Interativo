import type { GruposDeMunicipios } from '../types/map';

/** Cidade-sede e coordenadas [latitude, longitude] de cada Comando Regional (PMMT). */
export const CR_SEDES: Record<
  keyof GruposDeMunicipios,
  { cidade: string; coords: [number, number] }
> = {
  CR_1: { cidade: 'Cuiabá', coords: [-15.58032761, -56.10002738] },
  CR_2: { cidade: 'Várzea Grande', coords: [-15.64960094, -56.1270202] },
  CR_3: { cidade: 'Sinop', coords: [-11.83064411, -55.48828082] },
  CR_4: { cidade: 'Rondonópolis', coords: [-16.4523128, -54.66520901] },
  CR_5: { cidade: 'Barra do Garças', coords: [-15.8949207, -52.27421683] },
  CR_6: { cidade: 'Cáceres', coords: [-16.06936305, -57.68005274] },
  CR_7: { cidade: 'Tangará da Serra', coords: [-14.6151244, -57.49472739] },
  CR_8: { cidade: 'Juína', coords: [-11.42067803, -58.75919459] },
  CR_9: { cidade: 'Alta Floresta', coords: [-9.901346752, -56.08694114] },
  CR_10: { cidade: 'Vila Rica', coords: [-10.01320481, -51.11707668] },
  CR_11: { cidade: 'Primavera do Leste', coords: [-15.55333273, -54.29778236] },
  CR_12: { cidade: 'Pontes e Lacerda', coords: [-15.23517592, -59.32436331] },
  CR_13: { cidade: 'Água Boa', coords: [-14.05281745, -52.15451657] },
  CR_14: { cidade: 'Nova Mutum', coords: [-13.81868891, -56.09842267] },
  CR_15: { cidade: 'Guarantã do Norte', coords: [-9.9473333, -54.9100833] },
};

/** Deslocamento visual [lat, lng] para separar marcadores que ficam sobrepostos no zoom padrão. */
export const CR_MARKER_OFFSETS: Partial<Record<keyof GruposDeMunicipios, [number, number]>> = {
  CR_1: [0.07, -0.1],
  CR_2: [-0.07, 0.1],
  CR_11: [0.05, 0.08],
  CR_4: [-0.05, -0.08],
  CR_14: [0.06, 0.1],
  CR_3: [-0.06, -0.1],
};

export function getCrMarkerCoords(cr: keyof GruposDeMunicipios): [number, number] {
  const { coords } = CR_SEDES[cr];
  const offset = CR_MARKER_OFFSETS[cr];
  if (!offset) return coords;
  return [coords[0] + offset[0], coords[1] + offset[1]];
}

export function getCrSedeCoords(cr: string): [number, number] | null {
  const entry = CR_SEDES[cr as keyof GruposDeMunicipios];
  return entry?.coords ?? null;
}

export function getCrSedeCidade(cr: string): string | null {
  const entry = CR_SEDES[cr as keyof GruposDeMunicipios];
  return entry?.cidade ?? null;
}

/** Chaves CR_1 … CR_15 na ordem dos comandos regionais. */
export const CR_SEDE_KEYS: Array<keyof GruposDeMunicipios> = [
  'CR_1', 'CR_2', 'CR_3', 'CR_4', 'CR_5', 'CR_6', 'CR_7', 'CR_8', 'CR_9',
  'CR_10', 'CR_11', 'CR_12', 'CR_13', 'CR_14', 'CR_15',
];
