import { cn } from '../../../lib/cn';

export type MapControlTab = 'camadas' | 'ferramentas' | 'analise';

export interface MapTabItem {
  id: MapControlTab;
  label: string;
  shortLabel?: string;
  icon: React.ReactNode;
}

export interface MapTabBarProps {
  tabs: MapTabItem[];
  active: MapControlTab;
  onChange: (tab: MapControlTab) => void;
  className?: string;
  size?: 'sm' | 'md';
}

export function MapTabBar({ tabs, active, onChange, className, size = 'md' }: MapTabBarProps) {
  return (
    <div
      className={cn(
        'flex gap-1 rounded-xl bg-slate-100/90 p-1 dark:bg-slate-800/90',
        className,
      )}
      role="tablist"
      aria-label="Seções do mapa"
    >
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={cn(
              'flex flex-1 items-center justify-center gap-1.5 rounded-lg font-semibold transition',
              size === 'sm' ? 'px-2 py-2 text-[11px]' : 'px-2.5 py-2 text-xs',
              isActive
                ? 'bg-white text-primary-700 shadow-sm dark:bg-slate-900 dark:text-primary-300'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200',
            )}
          >
            <span className={cn('shrink-0', size === 'sm' ? 'h-4 w-4' : 'h-4 w-4')}>{tab.icon}</span>
            <span className="truncate">{tab.shortLabel ?? tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
