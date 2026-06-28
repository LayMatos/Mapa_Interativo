import { CR_SEDE_KEYS, CR_SEDES } from '../../../constants/crSedes';
import { CR_COLORS } from '../../../constants/charts';
import { useMapFeatures, type CrKey } from '../../../contexts/MapFeaturesContext';
import { getMunicipiosByCr } from '../../../utils/mtGeo/mtMunicipioHelpers';
import { cn } from '../../../lib/cn';

function CrCompareCard({ cr, label }: { cr: CrKey; label: string }) {
  const municipios = getMunicipiosByCr(cr);
  const sede = CR_SEDES[cr];

  return (
    <div className="flex flex-1 flex-col rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-600 dark:bg-slate-800">
      <div className="mb-2 flex items-center gap-2">
        <span className="h-3 w-3 rounded-sm" style={{ backgroundColor: CR_COLORS[cr] }} />
        <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{label}</span>
      </div>
      <p className="text-xs text-slate-600 dark:text-slate-400">Sede: {sede.cidade}</p>
      <p className="mt-1 text-lg font-bold text-primary-700 dark:text-primary-300">{municipios.length}</p>
      <p className="text-[11px] text-slate-500">municípios</p>
    </div>
  );
}

/** Compara estatísticas de dois CRs lado a lado. */
export function MapComparePanel({ className, embedded }: { className?: string; embedded?: boolean }) {
  const { compareCrA, compareCrB, setCompareCrA, setCompareCrB } = useMapFeatures();

  return (
    <div className={cn(!embedded && 'rounded-2xl border border-slate-200 bg-white/95 p-4 dark:border-slate-600 dark:bg-slate-900/95', className)}>
      {!embedded ? (
        <p className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-100">Comparar CRs</p>
      ) : null}
      <div className="mb-3 grid grid-cols-2 gap-2">
        <label className="text-[11px] font-medium text-slate-500">
          CR A
          <select
            value={compareCrA ?? ''}
            onChange={(e) => setCompareCrA((e.target.value || null) as CrKey | null)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs dark:border-slate-600 dark:bg-slate-800"
          >
            <option value="">—</option>
            {CR_SEDE_KEYS.map((cr) => (
              <option key={cr} value={cr}>
                {cr.replace('CR_', 'CR ')}
              </option>
            ))}
          </select>
        </label>
        <label className="text-[11px] font-medium text-slate-500">
          CR B
          <select
            value={compareCrB ?? ''}
            onChange={(e) => setCompareCrB((e.target.value || null) as CrKey | null)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs dark:border-slate-600 dark:bg-slate-800"
          >
            <option value="">—</option>
            {CR_SEDE_KEYS.map((cr) => (
              <option key={cr} value={cr}>
                {cr.replace('CR_', 'CR ')}
              </option>
            ))}
          </select>
        </label>
      </div>
      {compareCrA && compareCrB ? (
        <div className="flex gap-2">
          <CrCompareCard cr={compareCrA} label={compareCrA.replace('CR_', 'CR ')} />
          <CrCompareCard cr={compareCrB} label={compareCrB.replace('CR_', 'CR ')} />
        </div>
      ) : (
        <p className="text-xs text-slate-500">Selecione dois comandos para comparar.</p>
      )}
    </div>
  );
}
