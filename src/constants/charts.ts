/**
 * Diretrizes de cor para dados (Alberto Cairo — honestidade visual, função antes de decoração,
 * beleza como clareza, quantidades codificadas com paletas perceptivamente uniformes e testáveis
 * para daltonismo). Preferir esta paleta a cores arbitrárias ou “arco-íris” sem escala.
 *
 * Paleta de cores acessível para gráficos genéricos
 * Baseada em ColorBrewer e otimizada para daltônicos
 * Cores com boa distinção mesmo para protanopia, deuteranopia e tritanopia
 *
 * NOTA: Estas cores devem estar sincronizadas com tailwind.config.js
 * Cores definidas em: theme.extend.colors.chart
 */
export const CHART_COLORS = [
  '#1f77b4', // chart-blue - Azul forte
  '#ff7f0e', // chart-orange - Laranja vibrante
  '#2ca02c', // chart-green - Verde distinto
  '#d62728', // chart-red - Vermelho claro
  '#9467bd', // chart-purple - Roxo médio
  '#8c564b', // chart-brown - Marrom
  '#e377c2', // chart-pink - Rosa
  '#7f7f7f', // chart-gray - Cinza médio
  '#bcbd22', // chart-yellow - Amarelo esverdeado
  '#17becf'  // chart-cyan - Ciano
];

/**
 * Paleta de cores para CRs (Comandos Regionais)
 * 15 cores altamente distintas, otimizadas para daltônicos
 * Baseada em paletas científicas acessíveis (ColorBrewer, Viridis)
 * Cada cor tem diferença significativa em brilho e saturação
 * 
 * NOTA: Estas cores devem estar sincronizadas com tailwind.config.js
 * Cores definidas em: theme.extend.colors.cr
 */
export const CR_COLORS = {
  CR_1: "#1f77b4",   // cr-1 - Azul forte - alta distinção
  CR_2: "#ff7f0e",   // cr-2 - Laranja vibrante - alta distinção
  CR_3: "#2ca02c",   // cr-3 - Verde distinto - alta distinção
  CR_4: "#008B8B",   // cr-4 - Turquesa escuro - alta distinção
  CR_5: "#9467bd",   // cr-5 - Roxo médio - boa distinção
  CR_6: "#8c564b",   // cr-6 - Marrom - boa distinção
  CR_7: "#e377c2",   // cr-7 - Rosa - boa distinção
  CR_8: "#7f7f7f",   // cr-8 - Cinza médio - neutro
  CR_9: "#bcbd22",   // cr-9 - Amarelo esverdeado - boa distinção
  CR_10: "#17becf",  // cr-10 - Ciano - alta distinção
  CR_11: "#aec7e8",  // cr-11 - Azul claro - boa distinção
  CR_12: "#ffbb78",  // cr-12 - Pêssego - boa distinção
  CR_13: "#98df8a",  // cr-13 - Verde claro - boa distinção
  CR_14: "#ff9896",  // cr-14 - Salmão - boa distinção
  CR_15: "#c5b0d5"   // cr-15 - Lavanda - boa distinção
};

/**
 * Cores para gênero/sexo
 * NOTA: Estas cores devem estar sincronizadas com tailwind.config.js
 * Cores definidas em: theme.extend.colors.chart.feminine e chart.masculine
 */
/** Mesma família ColorBrewer que CHART_COLORS — contraste estável entre duas categorias */
export const GENDER_COLORS = {
  FEMININE: CHART_COLORS[6],
  MASCULINE: CHART_COLORS[0],
} as const;

/**
 * Cores para status/operações
 * NOTA: Estas cores devem estar sincronizadas com tailwind.config.js
 * Cores definidas em: theme.extend.colors.chart.delivered e chart.borrowed
 */
export const STATUS_COLORS = {
  DELIVERED: CHART_COLORS[2],
  BORROWED: CHART_COLORS[0],
} as const;

/** Cinza da paleta para eixos/grades (tinta não-dados), quando não for usar tokens Tailwind */
export const CHART_NEUTRAL_INK = CHART_COLORS[7];

/** Cor de série por índice — evita rainbow arbitrário fora da paleta */
export const chartSeriesColor = (index: number): string =>
  CHART_COLORS[Math.abs(index) % CHART_COLORS.length];

/** Ordem estável CR_1 … CR_15 para mapas e séries regionais */
export const CR_COLOR_SEQUENCE: string[] = [
  CR_COLORS.CR_1,
  CR_COLORS.CR_2,
  CR_COLORS.CR_3,
  CR_COLORS.CR_4,
  CR_COLORS.CR_5,
  CR_COLORS.CR_6,
  CR_COLORS.CR_7,
  CR_COLORS.CR_8,
  CR_COLORS.CR_9,
  CR_COLORS.CR_10,
  CR_COLORS.CR_11,
  CR_COLORS.CR_12,
  CR_COLORS.CR_13,
  CR_COLORS.CR_14,
  CR_COLORS.CR_15,
];
