import { useMemo } from 'react';
import { CrLegendPanelCore } from '../lib';
import { CR_COLORS } from '../../../constants/charts';
import { CR_SEDE_KEYS, CR_SEDES } from '../../../constants/crSedes';
import type { GruposDeMunicipios } from '../../../types/map';

export interface CrLegendPanelProps {
  selectedCr?: keyof GruposDeMunicipios | null;
  onSelect?: (cr: keyof GruposDeMunicipios | null) => void;
  className?: string;
  variant?: 'list' | 'grid';
  collapsed?: boolean;
  onToggleCollapsed?: () => void;
}

/** Legenda dos 15 Comandos Regionais. */
export function CrLegendPanel({
  selectedCr = null,
  onSelect,
  className = '',
  variant = 'list',
  collapsed,
  onToggleCollapsed,
}: CrLegendPanelProps) {
  const items = useMemo(
    () =>
      CR_SEDE_KEYS.map((cr) => ({
        id: cr,
        label: cr.replace('CR_', 'CR '),
        color: CR_COLORS[cr],
        description: `Sede: ${CR_SEDES[cr].cidade}`,
      })),
    [],
  );

  return (
    <CrLegendPanelCore
      items={items}
      selectedId={selectedCr}
      onSelect={(id) => onSelect?.(id as keyof GruposDeMunicipios | null)}
      className={className}
      variant={variant}
      collapsed={collapsed}
      onToggleCollapsed={onToggleCollapsed}
    />
  );
}
