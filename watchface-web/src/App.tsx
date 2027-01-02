
import { useCallback, useEffect, useRef, useState } from 'react';
import { DropOverlay } from './components/DropOverlay';
import { ExportModal } from './components/ExportModal';
import { FaceInspector, type FaceInspectInput } from './components/FaceInspector';
import { Header, type WorkspaceMode } from './components/Header';
import { PhotoEditor } from './components/PhotoEditor';
import { ProceduralWorkshop } from './components/ProceduralWorkshop';
import { Simulator } from './components/Simulator';
import { Workbench } from './components/Workbench';
import { ACCEPTED_INPUT } from './domain/constants';
import type { Wallpaper } from './domain/types';
import { detectAssetKind, importFiles } from './media/importMedia';
import { evictMedia } from './media/mediaCache';
import { useToast } from './state/ToastContext';
import { useWorkshop } from './state/WorkshopContext';
import { useLanguage } from './state/LanguageContext';

export default function App() {
  const { state, dispatch } = useWorkshop();
  const { t } = useLanguage();
  const { notify } = useToast();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [mode, setMode] = useState<WorkspaceMode>('workshop');
  const [exportOpen, setExportOpen] = useState(false);
  const [workshopOpen, setWorkshopOpen] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [importing, setImporting] = useState(false);
  const [inspectInput, setInspectInput] = useState<FaceInspectInput | null>(null);
  const [photoQueue, setPhotoQueue] = useState<Wallpaper[]>([]);

  const activePhoto = photoQueue[0] ?? null;

  const handleFiles = useCallback(
    async (incoming: File[]) => {
      if (!incoming.length || importing) return;

      const supported = incoming.filter(
        (file) => detectAssetKind(file) !== null,
      );

      const skipped = incoming.length - supported.length;

      if (!supported.length) {
        notify(t.unsupportedFiles, 'error');
        return;
      }

      setImporting(true);

      try {
        const { wallpapers, errors } = await importFiles(supported);

        const photoWallpapers = wallpapers.filter(
          (wallpaper) => wallpaper.asset.kind === 'image',
        );

        const otherWallpapers = wallpapers.filter(
          (wallpaper) => wallpaper.asset.kind !== 'image',
        );

        if (otherWallpapers.length > 0) {
          dispatch({
            type: 'addWallpapers',
            wallpapers: otherWallpapers,
          });

          notify(
            t.importedMedia.replace('{count}', String(otherWallpapers.length)),
            'success',
          );
        }

        if (photoWallpapers.length > 0) {
          setPhotoQueue((current) => [
            ...current,
            ...photoWallpapers,
          ]);
        }

        if (skipped > 0) {
          notify(
            t.skippedFiles.replace('{count}', String(skipped)),
            'info',
          );
        }

        errors.forEach((error) => notify(error, 'error'));
      } catch {
        notify(t.importError, 'error');
      } finally {
        setImporting(false);
      }
    },
    [
      dispatch,
      importing,
      notify,
      t.unsupportedFiles,
      t.importedMedia,
      t.skippedFiles,
      t.importError,
    ],
  );

  const handleConfirmPhoto = useCallback(
    (wallpaper: Wallpaper) => {
      dispatch({
        type: 'addWallpapers',
        wallpapers: [wallpaper],
      });

      setPhotoQueue((current) => current.slice(1));
      notify(t.photoAdded, 'success');
    },
    [dispatch, notify, t.photoAdded],
  );

  const handleCancelPhoto = useCallback(() => {
    if (activePhoto) {
      evictMedia(activePhoto.asset.url);
    }

    setPhotoQueue((current) => current.slice(1));
  }, [activePhoto]);

  // En el modo inspector, FaceInspector gestiona sus propios archivos .face.
  useEffect(() => {
    if (mode !== 'workshop') return;

    let depth = 0;

    const hasFiles = (event: DragEvent) =>
      Array.from(event.dataTransfer?.types ?? []).includes('Files');

    const handleEnter = (event: DragEvent) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      depth += 1;
      setDragActive(true);
    };

    const handleOver = (event: DragEvent) => {
      if (!hasFiles(event)) return;
      event.preventDefault();

      if (event.dataTransfer) {
        event.dataTransfer.dropEffect = 'copy';
      }
    };

    const handleLeave = () => {
      depth = Math.max(0, depth - 1);

      if (depth === 0) {
        setDragActive(false);
      }
    };

    const handleDrop = (event: DragEvent) => {
      if (!hasFiles(event)) return;

      event.preventDefault();
      depth = 0;
      setDragActive(false);

      const files = Array.from(event.dataTransfer?.files ?? []);

      if (files.length) {
        void handleFiles(files);
      }
    };

    window.addEventListener('dragenter', handleEnter);
    window.addEventListener('dragover', handleOver);
    window.addEventListener('dragleave', handleLeave);
    window.addEventListener('drop', handleDrop);

    return () => {
      window.removeEventListener('dragenter', handleEnter);
      window.removeEventListener('dragover', handleOver);
      window.removeEventListener('dragleave', handleLeave);
      window.removeEventListener('drop', handleDrop);
      setDragActive(false);
    };
  }, [handleFiles, mode]);

  const openPicker = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const openExport = useCallback(() => {
    if (state.wallpapers.length === 0) {
      notify(t.addWallpaperFirst, 'info');
      return;
    }

    setExportOpen(true);
  }, [notify, state.wallpapers.length, t.addWallpaperFirst]);

  const closeExport = useCallback(() => setExportOpen(false), []);
  const openWorkshop = useCallback(() => setWorkshopOpen(true), []);
  const closeWorkshop = useCallback(() => setWorkshopOpen(false), []);

  const handleInspectFromExport = useCallback(
    (bytes: Uint8Array, fileName: string) => {
      setInspectInput({
        bytes,
        fileName,
        source: 'export',
        id: Date.now(),
      });

      setExportOpen(false);
      setMode('inspector');
    },
    [],
  );

  const backToWorkshop = useCallback(() => setMode('workshop'), []);

  return (
    <div className="app">
      <Header
        mode={mode}
        onModeChange={setMode}
        onExport={openExport}
        exportDisabled={state.wallpapers.length === 0}
      />

      <main className="workspace" hidden={mode !== 'workshop'}>
        <Simulator isActive={mode === 'workshop'} />
        <Workbench
          onPick={openPicker}
          importing={importing}
          onOpenWorkshop={openWorkshop}
        />
      </main>

      <FaceInspector
        active={mode === 'inspector'}
        hidden={mode !== 'inspector'}
        input={inspectInput}
        onInputChange={setInspectInput}
        onBackToWorkshop={backToWorkshop}
      />

      <input
        ref={inputRef}
        type="file"
        className="visually-hidden"
        accept={ACCEPTED_INPUT}
        multiple
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          event.target.value = '';

          if (files.length) {
            void handleFiles(files);
          }
        }}
      />

      {dragActive && mode === 'workshop' && (
        <DropOverlay importing={importing} />
      )}

      {activePhoto && (
        <PhotoEditor
          wallpaper={activePhoto}
          onConfirm={handleConfirmPhoto}
          onCancel={handleCancelPhoto}
        />
      )}

      {exportOpen && (
        <ExportModal
          onClose={closeExport}
          onInspect={handleInspectFromExport}
        />
      )}

      {workshopOpen && (
        <ProceduralWorkshop onClose={closeWorkshop} />
      )}
    </div>
  );
}
