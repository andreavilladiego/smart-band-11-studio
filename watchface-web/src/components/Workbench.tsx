
import { useState } from 'react';
import { ImagePlus, LoaderCircle, Plus, WandSparkles } from 'lucide-react';
import { suggestLayoutForWallpaper } from '../media/layoutEngine';
import { useToast } from '../state/ToastContext';
import { useWorkshop } from '../state/WorkshopContext';
import { useLanguage } from '../state/LanguageContext';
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
  const { t } = useLanguage();
  const [layoutBusy, setLayoutBusy] = useState(false);

  const handleSmartLayout = async () => {
    if (!active || layoutBusy) return;
    setLayoutBusy(true);

    try {
      const suggestion = await suggestLayoutForWallpaper(active);

      if (!suggestion) {
        notify(t.imageNotReady, 'error');
        return;
      }

      dispatch({ type: 'applyLayout', id: active.id, suggestion });

      notify(
        t.layoutApplied.replace('{explanation}', suggestion.explanation),
        'success',
      );
    } catch {
      notify(t.layoutError, 'error');
    } finally {
      setLayoutBusy(false);
    }
  };

  return (
    <section className="workbench" aria-label={t.workbenchLabel}>
      <WallpaperRail
        onPick={onPick}
        importing={importing}
        onOpenWorkshop={onOpenWorkshop}
      />

      {active ? (
        <div className="editor-grid">
          <CropEditor />
          <StylePanel
            layoutBusy={layoutBusy}
            onSmartLayout={handleSmartLayout}
          />
        </div>
      ) : (
        <div className="empty-workspace">
          <span className="empty-art" aria-hidden="true">
            <ImagePlus size={28} />
          </span>

          <h2>{t.emptyTitle}</h2>

          <p>{t.emptyDescription}</p>

          <div className="empty-tags">
            <span>PNG / JPG / WebP</span>
            <span>{t.gifFormats}</span>
            <span>MP4 / WebM / MOV</span>
            <span>{t.dynamicTemplates}</span>
          </div>

          <div className="empty-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={onPick}
              disabled={importing}
            >
              {importing ? (
                <LoaderCircle
                  size={16}
                  className="spin"
                  aria-hidden="true"
                />
              ) : (
                <Plus size={16} aria-hidden="true" />
              )}

              {importing ? t.processingFile : t.selectFile}
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={onOpenWorkshop}
            >
              <WandSparkles size={16} aria-hidden="true" />
              {t.createWithTemplates}
            </button>
          </div>
        </div>
      )}

      <StorageMeter />
    </section>
  );
}

