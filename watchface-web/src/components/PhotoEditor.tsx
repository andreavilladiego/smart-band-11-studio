
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  RotateCcw,
  RotateCw,
  X,
  Check,
  ZoomIn,
  Sun,
  Contrast,
  Palette,
} from 'lucide-react';

import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../domain/constants';
import type { Wallpaper, CropRect, ImageAdjustments } from '../domain/types';
import {
  defaultCrop,
  cropForZoom,
  cropZoom,
  dragCrop,
} from '../domain/crop';
import { useLanguage } from '../state/LanguageContext';

interface PhotoEditorProps {
  wallpaper: Wallpaper;
  onConfirm: (wallpaper: Wallpaper) => void;
  onCancel: () => void;
}

type Rotation = 0 | 90 | 180 | 270;

interface DragState {
  pointerId: number;
  x: number;
  y: number;
  crop: CropRect;
}

const DEFAULT_ADJUSTMENTS: ImageAdjustments = {
  rotation: 0,
  brightness: 100,
  contrast: 100,
  saturation: 100,
};

function rotatedDimensions(
  width: number,
  height: number,
  rotation: Rotation,
) {
  return rotation === 90 || rotation === 270
    ? { width: height, height: width }
    : { width, height };
}

export function PhotoEditor({
  wallpaper,
  onConfirm,
  onCancel,
}: PhotoEditorProps) {
  const { t } = useLanguage();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  const initialAdjustments = wallpaper.imageAdjustments ?? DEFAULT_ADJUSTMENTS;

  const [rotation, setRotation] = useState<Rotation>(
    initialAdjustments.rotation,
  );
  const [brightness, setBrightness] = useState(initialAdjustments.brightness);
  const [contrast, setContrast] = useState(initialAdjustments.contrast);
  const [saturation, setSaturation] = useState(initialAdjustments.saturation);
  const [crop, setCrop] = useState<CropRect>(wallpaper.crop);
  const [imageReady, setImageReady] = useState(false);
  const [error, setError] = useState('');

  const dimensions = rotatedDimensions(
    wallpaper.asset.width,
    wallpaper.asset.height,
    rotation,
  );

  const zoom = cropZoom(crop, dimensions.width, dimensions.height);

  const drawPreview = useCallback(() => {
    const canvas = canvasRef.current;
    const image = imageRef.current;

    if (!canvas || !image || !imageReady) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rotated = document.createElement('canvas');
    rotated.width = dimensions.width;
    rotated.height = dimensions.height;

    const rotatedCtx = rotated.getContext('2d');
    if (!rotatedCtx) return;

    rotatedCtx.translate(rotated.width / 2, rotated.height / 2);
    rotatedCtx.rotate((rotation * Math.PI) / 180);
    rotatedCtx.drawImage(
      image,
      -wallpaper.asset.width / 2,
      -wallpaper.asset.height / 2,
      wallpaper.asset.width,
      wallpaper.asset.height,
    );

    const sx = crop.x * rotated.width;
    const sy = crop.y * rotated.height;
    const sw = Math.max(1, crop.w * rotated.width);
    const sh = Math.max(1, crop.h * rotated.height);

    canvas.width = SCREEN_WIDTH;
    canvas.height = SCREEN_HEIGHT;

    ctx.clearRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

    ctx.save();
    ctx.filter = [
      `brightness(${brightness}%)`,
      `contrast(${contrast}%)`,
      `saturate(${saturation}%)`,
    ].join(' ');

    ctx.drawImage(
      rotated,
      sx,
      sy,
      sw,
      sh,
      0,
      0,
      SCREEN_WIDTH,
      SCREEN_HEIGHT,
    );
    ctx.restore();
  }, [
    imageReady,
    dimensions.width,
    dimensions.height,
    rotation,
    wallpaper.asset.width,
    wallpaper.asset.height,
    crop,
    brightness,
    contrast,
    saturation,
  ]);

  useEffect(() => {
    const image = new Image();
    image.decoding = 'async';

    image.onload = () => {
      imageRef.current = image;
      setImageReady(true);
      setError('');
    };

    image.onerror = () => {
      setError(t.photoLoadError);
    };

    image.src = wallpaper.asset.url;

    return () => {
      image.onload = null;
      image.onerror = null;
      imageRef.current = null;
    };
  }, [wallpaper.asset.url, t.photoLoadError]);

  useEffect(() => {
    drawPreview();
  }, [drawPreview]);

  const changeRotation = (direction: -1 | 1) => {
    const next = ((rotation + direction * 90 + 360) % 360) as Rotation;

    setRotation(next);

    const nextDimensions = rotatedDimensions(
      wallpaper.asset.width,
      wallpaper.asset.height,
      next,
    );

    setCrop(
      defaultCrop(nextDimensions.width, nextDimensions.height),
    );
  };

  const changeZoom = (value: number) => {
    setCrop(
      cropForZoom(
        crop,
        value,
        dimensions.width,
        dimensions.height,
      ),
    );
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;

    event.currentTarget.setPointerCapture(event.pointerId);

    dragRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      crop: { ...crop },
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const stage = stageRef.current;

    if (!drag || !stage || drag.pointerId !== event.pointerId) return;

    const bounds = stage.getBoundingClientRect();

    const dx =
      -(event.clientX - drag.x) / Math.max(1, bounds.width) * drag.crop.w;

    const dy =
      -(event.clientY - drag.y) / Math.max(1, bounds.height) * drag.crop.h;

    setCrop(
      dragCrop(
        drag.crop,
        'move',
        dx,
        dy,
        dimensions.width,
        dimensions.height,
      ),
    );
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId === event.pointerId) {
      dragRef.current = null;
    }
  };

  const resetAdjustments = () => {
    setRotation(0);
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
    setCrop(
      defaultCrop(
        wallpaper.asset.width,
        wallpaper.asset.height,
      ),
    );
  };

  const handleConfirm = () => {
    const adjustments: ImageAdjustments = {
      rotation,
      brightness,
      contrast,
      saturation,
    };

    onConfirm({
      ...wallpaper,
      crop,
      imageAdjustments: adjustments,
    });
  };

  return (
    <div className="photo-editor-overlay">
      <div className="photo-editor">
        <header className="photo-editor-header">
          <div>
            <h2>{t.photoEditorTitle}</h2>
            <p>{t.photoEditorDescription}</p>
          </div>

          <button
            type="button"
            className="photo-editor-icon-button"
            onClick={onCancel}
            aria-label={t.cancel}
          >
            <X size={20} />
          </button>
        </header>

        <div className="photo-editor-content">
          <div className="photo-editor-preview-column">
            <div
              ref={stageRef}
              className="photo-editor-stage"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={{ touchAction: 'none' }}
            >
              {imageReady ? (
                <canvas
                  ref={canvasRef}
                  className="photo-editor-canvas"
                />
              ) : (
                <div className="photo-editor-loading">
                  {error || t.loadingPhoto}
                </div>
              )}

              <span className="photo-editor-stage-label">
                {SCREEN_WIDTH} × {SCREEN_HEIGHT}
              </span>
            </div>

            <p className="photo-editor-hint">
              {t.dragPhotoHint}
            </p>
          </div>

          <div className="photo-editor-controls">
            <section className="photo-editor-section">
              <h3>{t.rotation}</h3>

              <div className="photo-editor-rotation">
                <button
                  type="button"
                  onClick={() => changeRotation(-1)}
                  aria-label={t.rotateLeft}
                >
                  <RotateCcw size={19} />
                  {t.left}
                </button>

                <span>{rotation}°</span>

                <button
                  type="button"
                  onClick={() => changeRotation(1)}
                  aria-label={t.rotateRight}
                >
                  <RotateCw size={19} />
                  {t.right}
                </button>
              </div>
            </section>

            <section className="photo-editor-section">
              <div className="photo-editor-control-heading">
                <h3>{t.zoom}</h3>
                <span>{zoom.toFixed(1)}×</span>
              </div>

              <div className="photo-editor-slider">
                <ZoomIn size={17} />
                <input
                  type="range"
                  min="1"
                  max="4"
                  step="0.1"
                  value={zoom}
                  onChange={(event) =>
                    changeZoom(Number(event.target.value))
                  }
                />
              </div>
            </section>

            <section className="photo-editor-section">
              <div className="photo-editor-control-heading">
                <h3><Sun size={16} /> {t.brightness}</h3>
                <span>{brightness}%</span>
              </div>

              <input
                type="range"
                min="50"
                max="150"
                value={brightness}
                onChange={(event) =>
                  setBrightness(Number(event.target.value))
                }
              />
            </section>

            <section className="photo-editor-section">
              <div className="photo-editor-control-heading">
                <h3><Contrast size={16} /> {t.contrast}</h3>
                <span>{contrast}%</span>
              </div>

              <input
                type="range"
                min="50"
                max="150"
                value={contrast}
                onChange={(event) =>
                  setContrast(Number(event.target.value))
                }
              />
            </section>

            <section className="photo-editor-section">
              <div className="photo-editor-control-heading">
                <h3><Palette size={16} /> {t.saturation}</h3>
                <span>{saturation}%</span>
              </div>

              <input
                type="range"
                min="0"
                max="200"
                value={saturation}
                onChange={(event) =>
                  setSaturation(Number(event.target.value))
                }
              />
            </section>

            <button
              type="button"
              className="photo-editor-reset"
              onClick={resetAdjustments}
            >
              <RotateCcw size={16} />
              {t.resetAdjustments}
            </button>
          </div>
        </div>

        <footer className="photo-editor-footer">
          <button
            type="button"
            className="photo-editor-cancel"
            onClick={onCancel}
          >
            {t.cancel}
          </button>

          <button
            type="button"
            className="photo-editor-confirm"
            onClick={handleConfirm}
            disabled={!imageReady}
          >
            <Check size={17} />
            {t.confirmPhoto}
          </button>
        </footer>
      </div>
    </div>
  );
}

export default PhotoEditor;

