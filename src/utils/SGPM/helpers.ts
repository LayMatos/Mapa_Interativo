import type { DadosEfetivo } from '../../types/sgpm';

export const calcularTotaisPorCR = (dadosEfetivo: DadosEfetivo): Record<string, number> => {
  const totaisPorCR: Record<string, number> = {};
  const mapaInvertido: Record<string, string> = {
    '1º COMANDO REGIONAL': 'CR_1',
    '2º COMANDO REGIONAL': 'CR_2',
    '3º COMANDO REGIONAL': 'CR_3',
    '4º COMANDO REGIONAL': 'CR_4',
    '5º COMANDO REGIONAL': 'CR_5',
    '6º COMANDO REGIONAL': 'CR_6',
    '7º COMANDO REGIONAL': 'CR_7',
    '8º COMANDO REGIONAL': 'CR_8',
    '9º COMANDO REGIONAL': 'CR_9',
    '10º COMANDO REGIONAL': 'CR_10',
    '11º COMANDO REGIONAL': 'CR_11',
    '12º COMANDO REGIONAL': 'CR_12',
    '13º COMANDO REGIONAL': 'CR_13',
    '14º COMANDO REGIONAL': 'CR_14',
    '15º COMANDO REGIONAL': 'CR_15',
  };

  Object.entries(dadosEfetivo).forEach(([nomeCr, total]) => {
    const chaveCr = mapaInvertido[nomeCr];
    if (chaveCr) {
      totaisPorCR[chaveCr] = total;
    }
  });

  return totaisPorCR;
};
