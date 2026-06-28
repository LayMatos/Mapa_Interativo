import gruposDeMunicipios from '../../data/grupodeMunicipios';
import { CR_COLORS } from '../../constants/charts';
import type { GruposDeMunicipios } from '../../types/map';

export const nomeMunicipiosCorreto: Record<string, string> = {
  "Mirassol d'Oeste": 'Mirassol do Oeste',
  "Lambari D'Oeste": 'Lambari do Oeste',
  "Glória D'Oeste": 'Glória Do Oeste',
  "Figueirópolis D'Oeste": 'Figueirópolis Do Oeste',
  "Conquista D'Oeste": 'Conquista Do Oeste',
};

export function normalizeName(name: string): string {
  return name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

export function getMunicipiosPorCor(municipioNome: string): string {
  const corrigido = nomeMunicipiosCorreto[municipioNome] || municipioNome;
  const normalizedMunicipioNome = normalizeName(corrigido);

  const grupos = CR_COLORS as Record<keyof GruposDeMunicipios, string>;

  for (const [grupo, cor] of Object.entries(grupos)) {
    if (
      gruposDeMunicipios[grupo as keyof GruposDeMunicipios]?.some(
        (municipio: string) => normalizeName(municipio) === normalizedMunicipioNome,
      )
    ) {
      return cor;
    }
  }

  return '#D0D0D0';
}

/** Converte nome do GeoJSON para o CR exibível (ex.: "CR 3") ou null. */
export function getCRByMunicipio(municipioNome: string): string | null {
  const crKey = getCRKeyByMunicipio(municipioNome);
  if (!crKey) return null;
  return `CR ${crKey.replace('CR_', '')}`;
}

/** Chave do CR (ex.: `CR_3`) a partir do nome no GeoJSON, ou null. */
export function getCRKeyByMunicipio(municipioNome: string): keyof GruposDeMunicipios | null {
  const corrigido = nomeMunicipiosCorreto[municipioNome] || municipioNome;
  const normalizedMunicipioNome = normalizeName(corrigido);

  for (const [grupo, municipios] of Object.entries(gruposDeMunicipios)) {
    if (municipios.some((municipio: string) => normalizeName(municipio) === normalizedMunicipioNome)) {
      return grupo as keyof GruposDeMunicipios;
    }
  }

  return null;
}

export function getMunicipiosByCr(cr: keyof GruposDeMunicipios): string[] {
  return gruposDeMunicipios[cr] ?? [];
}
