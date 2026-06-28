import { getCrSedeCidade } from '../../../constants/crSedes';
import { useIsDark } from '../../../hooks/useIsDark';

export function CrPolicialMarkerPopup({ cr, total }: { cr: string; total: number }) {
  const isDark = useIsDark();
  const crLabel = cr.replace('_', ' ');
  const sede = getCrSedeCidade(cr);

  return (
    <div
      className={`policial-popup-content rounded-xl shadow-lg border-2 text-center min-w-[200px] p-4 ${
        isDark
          ? 'bg-gradient-to-br from-slate-800 to-slate-900 border-primary-600/50'
          : 'bg-gradient-to-br from-white to-blue-50 border-primary-500/50'
      }`}
    >
      <p
        className={`text-sm font-bold uppercase tracking-wide mb-1 ${
          isDark ? 'text-slate-200' : 'text-gray-700'
        }`}
      >
        {crLabel}
      </p>
      {sede ? (
        <p className={`text-xs mb-2 ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>Sede: {sede}</p>
      ) : null}
      <p className={`text-3xl font-extrabold mb-1 ${isDark ? 'text-blue-300' : 'text-blue-600'}`}>
        {total.toLocaleString('pt-BR')}
      </p>
      <p className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-gray-600'}`}>
        Policiais no total
      </p>
    </div>
  );
}
