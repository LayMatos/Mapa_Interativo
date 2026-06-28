/**
 * Degradê da área principal (header fixo + PageHero + rotas) — alinhado ao e-Cautela.
 * Aplicar no <main> para o hero não ficar em faixa branca.
 */
export const APP_MAIN_SURFACE_CLASS =
  'bg-gradient-to-br from-blue-50 via-white to-indigo-100 dark:bg-gradient-dark text-gray-800 dark:text-slate-100';

/**
 * Wrapper de cada página: só layout/padding; o fundo vem do <main>.
 */
export const PAGE_BACKGROUND_CLASS =
  'flex flex-col flex-1 w-full max-w-full min-w-0 min-h-0 p-3 sm:p-4 lg:p-6 overflow-x-hidden';
