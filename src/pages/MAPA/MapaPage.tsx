import React, { useMemo, useState } from 'react';
import CrRegionalMap from '../../components/map/CrRegionalMap';
import { MapPageHero } from '../../components/layout/MapPageHero';
import gruposDeMunicipios from '../../data/grupodeMunicipios';
import type { GruposDeMunicipios } from '../../types/map';

const MapaPage: React.FC = () => {
  const [crAtivo, setCrAtivo] = useState<keyof GruposDeMunicipios | null>(null);
  const [totalMunicipios, setTotalMunicipios] = useState(0);

  const totalMunicipiosEstado = useMemo(() => {
    const unicos = new Set<string>();
    Object.values(gruposDeMunicipios).forEach((lista) => {
      lista.forEach((m) => unicos.add(m));
    });
    return unicos.size;
  }, []);

  const crLabel = crAtivo ? crAtivo.replace('CR_', 'CR ') : null;

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <MapPageHero
        crAtivo={crLabel}
        totalMunicipios={totalMunicipios}
        totalMunicipiosEstado={totalMunicipiosEstado}
        onClearFilter={() => {
          setCrAtivo(null);
          setTotalMunicipios(0);
        }}
      />

      <CrRegionalMap
        selectedCr={crAtivo}
        onCrChange={(cr, municipios) => {
          setCrAtivo(cr);
          setTotalMunicipios(municipios.length);
        }}
      />
    </div>
  );
};

export default MapaPage;
