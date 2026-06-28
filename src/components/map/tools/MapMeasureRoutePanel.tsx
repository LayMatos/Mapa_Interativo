import { useCallback, useState } from 'react';
import type { GruposDeMunicipios } from '../../../types/map';
import { useMapFeatures } from '../../../contexts/MapFeaturesContext';
import { searchMunicipios } from '../../../utils/mtGeo/searchMunicipio';
import {
  CR_SEDE_KEYS,
  type MeasureEndpoint,
  type MeasureEndpointType,
} from '../../../utils/map/measureDistance';
import { cn } from '../../../lib/cn';

const ENDPOINT_TYPES: { value: MeasureEndpointType; label: string }[] = [
  { value: 'my-location', label: 'Minha localização' },
  { value: 'municipio', label: 'Município' },
  { value: 'sede', label: 'Sede de CR' },
];

function EndpointFields({
  label,
  type,
  onTypeChange,
  municipio,
  onMunicipioChange,
  crKey,
  onCrChange,
}: {
  label: string;
  type: MeasureEndpointType;
  onTypeChange: (t: MeasureEndpointType) => void;
  municipio: string;
  onMunicipioChange: (v: string) => void;
  crKey: keyof GruposDeMunicipios | '';
  onCrChange: (cr: keyof GruposDeMunicipios | '') => void;
}) {
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleMunicipioInput = useCallback(
    (value: string) => {
      onMunicipioChange(value);
      setSuggestions(searchMunicipios(value, 6).map((r) => r.name));
    },
    [onMunicipioChange],
  );

  return (
    <div className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50/80 p-2.5 dark:border-slate-600 dark:bg-slate-800/50">
      <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">{label}</p>
      <select
        value={type}
        onChange={(e) => onTypeChange(e.target.value as MeasureEndpointType)}
        className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs dark:border-slate-600 dark:bg-slate-800"
        aria-label={`Tipo ${label}`}
      >
        {ENDPOINT_TYPES.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {type === 'municipio' ? (
        <div className="relative">
          <input
            type="text"
            value={municipio}
            onChange={(e) => handleMunicipioInput(e.target.value)}
            placeholder="Ex.: Cuiabá, Sinop…"
            className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs dark:border-slate-600 dark:bg-slate-800"
            autoComplete="off"
          />
          {suggestions.length > 0 && municipio.length >= 2 ? (
            <ul className="absolute z-10 mt-0.5 max-h-32 w-full overflow-y-auto rounded-lg border border-slate-200 bg-white py-1 shadow dark:border-slate-600 dark:bg-slate-800">
              {suggestions.map((name) => (
                <li key={name}>
                  <button
                    type="button"
                    className="w-full px-2 py-1.5 text-left text-xs hover:bg-slate-100 dark:hover:bg-slate-700"
                    onClick={() => {
                      onMunicipioChange(name);
                      setSuggestions([]);
                    }}
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      {type === 'sede' ? (
        <select
          value={crKey}
          onChange={(e) => onCrChange(e.target.value as keyof GruposDeMunicipios | '')}
          className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs dark:border-slate-600 dark:bg-slate-800"
        >
          <option value="">Selecione o CR…</option>
          {CR_SEDE_KEYS.map((cr) => (
            <option key={cr} value={cr}>
              {cr.replace('CR_', 'CR ')}
            </option>
          ))}
        </select>
      ) : null}

      {type === 'my-location' ? (
        <p className="text-[10px] text-slate-500">
          Ative &quot;Minha localização&quot; antes, se ainda não tiver GPS.
        </p>
      ) : null}
    </div>
  );
}

/** UI para medir distância entre dois pontos conhecidos. */
export function MapMeasureRoutePanel({ className }: { className?: string }) {
  const {
    requestRouteMeasure,
    clearRouteMeasure,
    setMeasureActive,
    userLocation,
    requestGeolocation,
    routeMeasureRequest,
  } = useMapFeatures();

  const [originType, setOriginType] = useState<MeasureEndpointType>('my-location');
  const [originMunicipio, setOriginMunicipio] = useState('');
  const [originCr, setOriginCr] = useState<keyof GruposDeMunicipios | ''>('');

  const [destType, setDestType] = useState<MeasureEndpointType>('sede');
  const [destMunicipio, setDestMunicipio] = useState('');
  const [destCr, setDestCr] = useState<keyof GruposDeMunicipios | ''>('CR_3');

  const buildEndpoint = (
    type: MeasureEndpointType,
    municipio: string,
    cr: keyof GruposDeMunicipios | '',
  ): MeasureEndpoint => {
    if (type === 'municipio') return { type, municipio };
    if (type === 'sede') return { type, crKey: cr || undefined };
    return { type: 'my-location' };
  };

  const handleCalculate = () => {
    if (originType === 'my-location' && !userLocation) {
      requestGeolocation();
    }

    setMeasureActive(false);
    requestRouteMeasure(
      buildEndpoint(originType, originMunicipio, originCr),
      buildEndpoint(destType, destMunicipio, destCr),
    );
  };

  return (
    <div className={cn('space-y-2', className)}>
      <EndpointFields
        label="Origem (A)"
        type={originType}
        onTypeChange={setOriginType}
        municipio={originMunicipio}
        onMunicipioChange={setOriginMunicipio}
        crKey={originCr}
        onCrChange={setOriginCr}
      />
      <EndpointFields
        label="Destino (B)"
        type={destType}
        onTypeChange={setDestType}
        municipio={destMunicipio}
        onMunicipioChange={setDestMunicipio}
        crKey={destCr}
        onCrChange={setDestCr}
      />
      <div className="flex gap-2">
        <button
          type="button"
          onClick={handleCalculate}
          className="flex-1 rounded-xl bg-primary-600 px-3 py-2 text-xs font-bold text-white hover:bg-primary-700"
        >
          Calcular distância
        </button>
        {routeMeasureRequest ? (
          <button
            type="button"
            onClick={clearRouteMeasure}
            className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 dark:border-slate-600 dark:text-slate-300"
          >
            Limpar
          </button>
        ) : null}
      </div>
      <p className="text-[10px] leading-snug text-slate-500">
        Mostra distância em linha reta (tracejado cinza) e por estradas (laranja, OSRM). Tempo
        estimado é de carro. Ex.: sede ↔ sede, município ↔ município ou você ↔ cidade.
      </p>
    </div>
  );
}
