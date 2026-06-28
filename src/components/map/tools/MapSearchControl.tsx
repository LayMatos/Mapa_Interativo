import { useCallback, useState } from 'react';
import { useMapFeatures } from '../../../contexts/MapFeaturesContext';
import { searchMunicipios, type MunicipioSearchResult } from '../../../utils/mtGeo/searchMunicipio';
import { cn } from '../../../lib/cn';

export interface MapSearchControlProps {
  className?: string;
  compact?: boolean;
  /** Sem borda — uso dentro da barra flutuante. */
  embedded?: boolean;
}

/** Busca de municípios MT com fly-to no mapa. */
export function MapSearchControl({ className, compact, embedded }: MapSearchControlProps) {
  const { searchQuery, setSearchQuery, flyTo } = useMapFeatures();
  const [results, setResults] = useState<MunicipioSearchResult[]>([]);
  const [open, setOpen] = useState(false);

  const handleChange = useCallback(
    (value: string) => {
      setSearchQuery(value);
      const found = searchMunicipios(value);
      setResults(found);
      setOpen(found.length > 0 && value.trim().length >= 2);
    },
    [setSearchQuery],
  );

  const selectResult = useCallback(
    (r: MunicipioSearchResult) => {
      setSearchQuery(r.name);
      flyTo(r.center);
      setOpen(false);
    },
    [flyTo, setSearchQuery],
  );

  return (
    <div className={cn('relative', className)}>
      <label className="sr-only" htmlFor="map-search">
        Buscar município
      </label>
      <input
        id="map-search"
        type="search"
        value={searchQuery}
        onChange={(e) => handleChange(e.target.value)}
        onFocus={() => results.length > 0 && setOpen(true)}
        placeholder={compact ? 'Buscar município…' : 'Buscar município em Mato Grosso…'}
        className={cn(
          'w-full text-sm text-slate-800 outline-none dark:text-slate-100',
          embedded
            ? 'border-0 bg-transparent py-1.5 shadow-none focus:ring-0'
            : 'rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm ring-primary-400 focus:ring-2 dark:border-slate-600 dark:bg-slate-800',
          !embedded && compact ? 'py-1.5 text-xs' : '',
        )}
        autoComplete="off"
      />
      {open ? (
        <ul className="absolute z-[700] mt-1 max-h-48 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white py-1 shadow-lg dark:border-slate-600 dark:bg-slate-800">
          {results.map((r) => (
            <li key={r.name}>
              <button
                type="button"
                className="flex w-full flex-col px-3 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-700"
                onClick={() => selectResult(r)}
              >
                <span className="font-medium text-slate-900 dark:text-slate-100">{r.name}</span>
                {r.cr ? (
                  <span className="text-xs text-slate-500 dark:text-slate-400">{r.cr}</span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
