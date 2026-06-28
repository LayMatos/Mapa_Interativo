import { useCallback, useState } from 'react';
import html2canvas from 'html2canvas';
import { useMapFeatures } from '../../../contexts/MapFeaturesContext';
import { cn } from '../../../lib/cn';
import { IconDownload } from '../ui/MapIcons';

export interface MapExportButtonProps {
  className?: string;
}

/** Exporta o container do mapa como PNG. */
export function MapExportButton({ className }: MapExportButtonProps) {
  const { mapContainerRef } = useMapFeatures();
  const [busy, setBusy] = useState(false);

  const handleExport = useCallback(async () => {
    const el = mapContainerRef.current;
    if (!el || busy) return;
    setBusy(true);
    try {
      const canvas = await html2canvas(el, {
        useCORS: true,
        allowTaint: true,
        scale: 2,
        logging: false,
      });
      const link = document.createElement('a');
      link.download = `mapa-mt-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      setBusy(false);
    }
  }, [busy, mapContainerRef]);

  return (
    <button
      type="button"
      onClick={handleExport}
      disabled={busy}
      className={cn(
        'inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200',
        className,
      )}
    >
      {busy ? 'Exportando…' : (
        <>
          <IconDownload className="h-4 w-4" />
          Exportar PNG
        </>
      )}
    </button>
  );
}
