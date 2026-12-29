
export type AssetKind = 'image' | 'gif' | 'video' | 'procedural';

export type PreviewMode = 'main' | 'aod';

export type TextPosition = 'top' | 'center' | 'bottom';

export type TimeSize = 'sm' | 'md' | 'lg';

export type DateFormat = 'dot' | 'dot-week' | 'slash';

/** Ajustes no destructivos aplicados a fotografías. */
export interface ImageAdjustments {
  rotation: 0 | 90 | 180 | 270;
  brightness: number;
  contrast: number;
  saturation: number;
}

export interface MediaAsset {
  id: string;
  name: string;
  kind: AssetKind;
  mime: string;
  size: number;
  url: string;
  width: number;
  height: number;
  duration: number | null;
  builtin?: boolean;
}

/** Recorte normalizado respecto a las dimensiones originales. */
export interface CropRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface TimeStyle {
  enabled: boolean;
  position: TextPosition;
  color: string;
  size: TimeSize;
  showSeconds: boolean;
  stroke?: boolean;
}

export interface DateStyle {
  enabled: boolean;
  position: TextPosition;
  color: string;
  format: DateFormat;
  stroke?: boolean;
}

export interface AodConfig {
  enabled: boolean;
  showTime: boolean;
  showDate: boolean;
  color: string;
  timeY: number;
  dateY: number;
  bgMode: 'none' | 'black';
}

export interface CountdownParams {
  eventName: string;
  targetDate: string;
  startDate: string;
  accent: string;
}

export interface PomodoroParams {
  focusMinutes: number;
  breakMinutes: number;
  accent: string;
}

export type AuroraPalette = 'aurora' | 'violet' | 'ember' | 'ice';

export interface AuroraParams {
  palette: AuroraPalette;
  speed: number;
}

export type PixelPalette = 'midnight' | 'dusk' | 'teal';

export interface PixelSkyParams {
  density: number;
  speed: number;
  palette: PixelPalette;
}

export interface ProceduralParamsMap {
  countdown: CountdownParams;
  pomodoro: PomodoroParams;
  aurora: AuroraParams;
  'pixel-sky': PixelSkyParams;
}

export type ProceduralTemplateId = keyof ProceduralParamsMap;

export type ProceduralParams = ProceduralParamsMap[ProceduralTemplateId];

export interface ProceduralConfig {
  templateId: ProceduralTemplateId;
  params: ProceduralParams;
  duration?: number;
}

export interface Wallpaper {
  id: string;
  asset: MediaAsset;
  crop: CropRect;
  trimStart: number;
  trimDuration: number;
  style: {
    time: TimeStyle;
    date: DateStyle;
  };
  aod: AodConfig;
  thumbnail: string;
  procedural?: ProceduralConfig;
  aiNote?: string;

  /** Solo se utiliza en fotografías estáticas. */
  imageAdjustments?: ImageAdjustments;
}
