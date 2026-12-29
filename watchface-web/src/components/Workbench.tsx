
import { useState } from 'react';
import { ImagePlus, LoaderCircle, Plus, WandSparkles } from 'lucide-react';
import { suggestLayoutForWallpaper } from '../media/layoutEngine';
import { useToast } from '../state/ToastContext';
import { useWorkshop } from '../state/WorkshopContext';
import { CropEditor } from './CropEditor';
import { StorageMeter } from './StorageMeter';
import { StylePanel } from './StylePanel';
import { WallpaperRail } from './WallpaperRail';

interface WorkbenchProps {
  onPick: () => void;
  importing: boolean;
  onOpenWorkshop: () => void;
}

export function Workbench({ onPick, importing, onOpenWorkshop }: WorkbenchProps) {
  const { active, dispatch } = useWorkshop();
  const { notify } = useToast();
  const [layoutBusy, setLayoutBusy] = useState(false);

  const handleSmartLayout = async () => {
    if (!active || layoutBusy) return;
    setLayoutBusy(true);
    try {
      const suggestion = await suggestLayoutForWallpaper(active);
      if (!suggestion) {
        notify('La imagen todavía no está lista. Inténtalo de nuevo en unos momentos.', 'error');
        return;
      }
      dispatch({ type: 'applyLayout', id: active.id, suggestion });
      notify(`Análisis de composición aplicado: ${suggestion.explanation}`, 'success');
    } catch {
      notify('No se pudo analizar la composición. Inténtalo nuevamente.', 'error');
    } finally {
      setLayoutBusy(false);
    }
  };

  return (
    <section className="workbench" aria-label="Área de diseño de esferas">
      <WallpaperRail onPick={onPick} importing={importing} onOpenWorkshop={onOpenWorkshop} />

      {active ? (
        <div className="editor-grid">
          <CropEditor />
          <StylePanel layoutBusy={layoutBusy} onSmartLayout={handleSmartLayout} />
        </div>
      ) : (
        <div className="empty-workspace">
          <span className="empty-art" aria-hidden="true">
            <ImagePlus size={28} />
          </span>
          <h2>Aún no tienes una imagen de fondo</h2>
          <p>
            Importa tus fotografías, GIF o videos, o utiliza nuestros diseños
            prediseñados. Todos los archivos se procesan localmente en tu
            navegador y no se envían a ningún servidor.
          </p>
          <div className="empty-tags">
            <span>PNG / JPG / WebP</span>
            <span>GIF animados</span>
            <span>MP4 / WebM / MOV</span>
            <span>4 plantillas dinámicas</span>
          </div>
          <div className="empty-actions">
            <button type="button" className="btn btn-primary" onClick={onPick} disabled={importing}>
              {importing ? (
                <LoaderCircle size={16} className="spin" aria-hidden="true" />
              ) : (
                <Plus size={16} aria-hidden="true" />
              )}
              {importing ? 'Procesando archivo...' : 'Seleccionar archivo'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onOpenWorkshop}>
              <WandSparkles size={16} aria-hidden="true" />
              Crear con plantillas
            </button>
          </div>
        </div>
      )}

      <StorageMeter />
    </section>
  );
}
