import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

export function StatChip({
  label,
  value,
  className,
}: {
  label: string;
  value: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1.5 text-sm shadow-sm dark:border-slate-600/80 dark:bg-slate-800/90',
        className,
      )}
    >
      <span className="font-semibold text-slate-900 dark:text-slate-100">{value}</span>
      <span className="text-slate-500 dark:text-slate-400">{label}</span>
    </div>
  );
}

export interface MapPageHeroProps {
  crAtivo: string | null;
  totalMunicipios: number;
  totalCrs?: number;
  totalMunicipiosEstado?: number;
  onClearFilter?: () => void;
}

export function MapPageHero({
  crAtivo,
  totalMunicipios,
  totalCrs = 15,
  totalMunicipiosEstado,
  onClearFilter,
}: MapPageHeroProps) {
  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white/70 p-4 shadow-sm backdrop-blur-sm dark:border-slate-700/80 dark:bg-slate-900/50 sm:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0 space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-700 dark:bg-primary-950/50 dark:text-primary-300">
            <span className="inline-block h-2 w-2 rounded-full bg-primary-500" aria-hidden />
            Mato Grosso
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
            Comandos Regionais
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            Use a <strong className="font-semibold text-slate-700 dark:text-slate-300">busca no mapa</strong> para
            ir a um município, abra <strong className="font-semibold text-slate-700 dark:text-slate-300">Controles</strong>{' '}
            para camadas e ferramentas, e toque na <strong className="font-semibold text-slate-700 dark:text-slate-300">legenda</strong>{' '}
            para filtrar por Comando Regional.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {crAtivo ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-3 py-1.5 text-sm shadow-sm dark:border-primary-800 dark:bg-primary-950/40">
              <span className="font-semibold text-primary-800 dark:text-primary-200">{crAtivo}</span>
              <span className="text-slate-500 dark:text-slate-400">
                {totalMunicipios} município{totalMunicipios !== 1 ? 's' : ''}
              </span>
              {onClearFilter ? (
                <button
                  type="button"
                  onClick={onClearFilter}
                  className="ml-1 rounded-full px-2 py-0.5 text-xs font-medium text-primary-700 transition hover:bg-primary-100 dark:text-primary-300 dark:hover:bg-primary-900/50"
                  aria-label="Limpar filtro de CR"
                >
                  Limpar
                </button>
              ) : null}
            </div>
          ) : (
            <>
              <StatChip value={totalCrs} label="comandos regionais" />
              {totalMunicipiosEstado != null ? (
                <StatChip value={totalMunicipiosEstado} label="municípios" />
              ) : null}
            </>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200/80 pt-4 dark:border-slate-700/80">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-[10px] font-bold text-white">1</span>
          Buscar município no mapa
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-[10px] font-bold text-white">2</span>
          Controles → camadas e ferramentas
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-[10px] font-bold text-white">3</span>
          Legenda → filtrar por CR
        </span>
      </div>
    </section>
  );
}
