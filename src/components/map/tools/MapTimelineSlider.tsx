import { TIMELINE_YEARS } from '../../../config/mapFeatures';
import { useMapFeatures } from '../../../contexts/MapFeaturesContext';
import { cn } from '../../../lib/cn';

/** Slider de timeline para animação visual do choropleth. */
export function MapTimelineSlider({ className, embedded }: { className?: string; embedded?: boolean }) {
  const { timelineYear, setTimelineYear } = useMapFeatures();

  return (
    <div className={cn(!embedded && 'rounded-2xl border border-slate-200 bg-white/95 p-4 dark:border-slate-600 dark:bg-slate-900/95', className)}>
      {!embedded ? (
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Timeline</p>
          <span className="rounded-lg bg-primary-100 px-2 py-0.5 text-xs font-bold text-primary-800 dark:bg-primary-950 dark:text-primary-200">
            {timelineYear}
          </span>
        </div>
      ) : (
        <div className="mb-2 flex justify-end">
          <span className="rounded-lg bg-primary-100 px-2 py-0.5 text-xs font-bold text-primary-800 dark:bg-primary-950 dark:text-primary-200">
            {timelineYear}
          </span>
        </div>
      )}
      <input
        type="range"
        min={0}
        max={TIMELINE_YEARS.length - 1}
        value={TIMELINE_YEARS.indexOf(timelineYear)}
        onChange={(e) => setTimelineYear(TIMELINE_YEARS[Number(e.target.value)])}
        className="w-full accent-primary-600"
        aria-label="Ano da timeline"
      />
      <div className="mt-1 flex justify-between text-[10px] text-slate-500">
        <span>{TIMELINE_YEARS[0]}</span>
        <span>{TIMELINE_YEARS[TIMELINE_YEARS.length - 1]}</span>
      </div>
    </div>
  );
}
