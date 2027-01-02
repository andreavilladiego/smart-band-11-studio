
import { useState } from 'react';
import {
  CalendarDays,
  Check,
  Clock3,
  Info,
  LoaderCircle,
  MoonStar,
  RotateCcw,
  Sparkles,
  Type,
} from 'lucide-react';
import {
  AOD_COLOR_PRESETS,
  COLOR_PRESETS,
  DATE_FORMAT_LABELS,
} from '../domain/constants';
import type {
  AodConfig,
  DateFormat,
  DateStyle,
  TextPosition,
  TimeSize,
  TimeStyle,
} from '../domain/types';
import { formatDateText } from '../render/watchfaceRenderer';
import { useToast } from '../state/ToastContext';
import { useWorkshop } from '../state/WorkshopContext';
import { useLanguage } from '../state/LanguageContext';
import {
  ColorPicker,
  Segmented,
  Toggle,
  type SegmentedOption,
} from './Controls';

interface StylePanelProps {
  layoutBusy: boolean;
  onSmartLayout: () => void;
}

export function StylePanel({ layoutBusy, onSmartLayout }: StylePanelProps) {
  const { state, active, dispatch } = useWorkshop();
  const { notify } = useToast();
  const { language } = useLanguage();
  const [tab, setTab] = useState<'text' | 'aod'>('text');

  const isEnglish = language === 'en';

  const labels = {
    configuration: isEnglish
      ? 'Text and always-on display settings'
      : 'Configuración de texto y pantalla siempre encendida',
    styles: isEnglish ? 'Style settings' : 'Configuración de estilos',
    mainScreen: isEnglish ? 'Main screen' : 'Pantalla principal',
    aodScreen: isEnglish ? 'AOD screen' : 'Pantalla AOD',
    aodDisabled: isEnglish
      ? 'The AOD feature is disabled'
      : 'La función AOD está desactivada',
    resetTitle: isEnglish
      ? 'Reset styles for this background'
      : 'Restablecer estilos de este fondo',
    resetMessage: isEnglish
      ? 'The text and AOD styles for this background have been reset.'
      : 'Se restablecieron los estilos de texto y AOD de este fondo.',
    intelligentAnalysis: isEnglish
      ? 'Smart analysis'
      : 'Análisis inteligente',
    smartComposition: isEnglish
      ? 'Smart composition'
      : 'Composición inteligente',
    compositionDescription: isEnglish
      ? 'Background, readability and color contrast analysis.'
      : 'Análisis del fondo, legibilidad y contraste de colores.',
    analyzing: isEnglish ? 'Analyzing...' : 'Analizando...',
    applyDesign: isEnglish ? 'Apply design' : 'Aplicar diseño',
    designDescription: isEnglish
      ? 'Design description'
      : 'Descripción del diseño',
    time: isEnglish ? 'Time' : 'Hora',
    showTime: isEnglish ? 'Show time' : 'Mostrar hora',
    position: isEnglish ? 'Position' : 'Posición',
    timePosition: isEnglish ? 'Time position' : 'Posición de la hora',
    size: isEnglish ? 'Size' : 'Tamaño',
    timeSize: isEnglish ? 'Time size' : 'Tamaño de la hora',
    color: isEnglish ? 'Color' : 'Color',
    timeColor: isEnglish ? 'Time color' : 'Color de la hora',
    seconds: isEnglish ? 'Seconds' : 'Segundos',
    showSeconds: isEnglish ? 'Show seconds' : 'Mostrar segundos',
    date: isEnglish ? 'Date' : 'Fecha',
    showDate: isEnglish ? 'Show date' : 'Mostrar fecha',
    datePosition: isEnglish ? 'Date position' : 'Posición de la fecha',
    dateFormat: isEnglish ? 'Date format' : 'Formato de la fecha',
    dateColor: isEnglish ? 'Date color' : 'Color de la fecha',
    alwaysOn: isEnglish
      ? 'Always-on display (AOD)'
      : 'Pantalla siempre encendida (AOD)',
    aodDescription: isEnglish
      ? 'General control of the display when the screen is off.'
      : 'Control general de la visualización con pantalla apagada.',
    activateAod: isEnglish ? 'Enable AOD' : 'Activar AOD',
    aodDisabledPreview: isEnglish
      ? 'AOD preview disabled'
      : 'Vista previa AOD desactivada',
    activateInstruction: isEnglish
      ? 'Enable the switch above to configure a minimalist screen with a black background.'
      : 'Activa el interruptor superior para configurar una pantalla minimalista con fondo negro.',
    includeWallpaper: isEnglish
      ? 'Include this background in AOD'
      : 'Incluir este fondo en AOD',
    includeWallpaperDescription: isEnglish
      ? 'Each background can be enabled individually. The package uses the settings of the first enabled background.'
      : 'Cada fondo puede activarse individualmente. El paquete utiliza la configuración del primer fondo habilitado.',
    includeInAod: isEnglish
      ? 'Include background in AOD'
      : 'Incluir fondo en AOD',
    blackBackgroundPreview: isEnglish
      ? 'AOD preview: black background'
      : 'Vista previa AOD: fondo negro',
    staticDescription: isEnglish
      ? 'Only displays static time and date, without animations or seconds.'
      : 'Solo muestra la hora y la fecha estáticas, sin animaciones ni segundos.',
    content: isEnglish ? 'Content' : 'Contenido',
    textColor: isEnglish ? 'Text color' : 'Color del texto',
    aodText: isEnglish ? 'AOD text' : 'Texto AOD',
    timeVertical: isEnglish ? 'Time position Y' : 'Posición hora Y',
    dateVertical: isEnglish ? 'Date position Y' : 'Posición fecha Y',
    verticalTime: isEnglish
      ? 'AOD vertical time position'
      : 'Posición vertical de la hora AOD',
    verticalDate: isEnglish
      ? 'AOD vertical date position'
      : 'Posición vertical de la fecha AOD',
    background: isEnglish ? 'Background' : 'Fondo',
    blackBackground: isEnglish
      ? 'Black background (+431 KB)'
      : 'Fondo negro (+431 KB)',
    wallpaperNotIncluded: isEnglish
      ? 'This background is not included in AOD'
      : 'Este fondo no está incluido en AOD',
    wallpaperOffDescription: isEnglish
      ? 'The screen will remain black when turned off. You can enable this option again whenever you want.'
      : 'La pantalla permanecerá negra cuando esté apagada. Puedes volver a activar esta opción cuando quieras.',
    exportNote: isEnglish
      ? 'Export uses a binary AOD subproject. The package shares one AOD screen and uses the settings of the first enabled background. The AOD screen does not run Lua animations.'
      : 'La exportación utiliza un subproyecto AOD binario. El paquete comparte una pantalla AOD y utiliza los parámetros del primer fondo habilitado. La pantalla AOD no ejecuta animaciones Lua.',
    top: isEnglish ? 'Top' : 'Arriba',
    center: isEnglish ? 'Center' : 'Centro',
    bottom: isEnglish ? 'Bottom' : 'Abajo',
    small: isEnglish ? 'Small' : 'Pequeño',
    medium: isEnglish ? 'Medium' : 'Mediano',
    large: isEnglish ? 'Large' : 'Grande',
    left: isEnglish ? 'Left' : 'Izquierda',
    right: isEnglish ? 'Right' : 'Derecha',
  };

  if (!active) return null;

  const { time, date } = active.style;
  const aod = active.aod;
  const masterOn = state.aodMasterEnabled;

  const positionOptions: Array<SegmentedOption<TextPosition>> = [
    { value: 'top', label: labels.top },
    { value: 'center', label: labels.center },
    { value: 'bottom', label: labels.bottom },
  ];

  const sizeOptions: Array<SegmentedOption<TimeSize>> = [
    { value: 'sm', label: labels.small },
    { value: 'md', label: labels.medium },
    { value: 'lg', label: labels.large },
  ];

  const formatOptions: Array<SegmentedOption<DateFormat>> = (
    Object.keys(DATE_FORMAT_LABELS) as DateFormat[]
  ).map((format) => ({ value: format, label: DATE_FORMAT_LABELS[format] }));

  const updateTime = (patch: Partial<TimeStyle>) => {
    dispatch({ type: 'updateTime', id: active.id, patch });
  };

  const updateDate = (patch: Partial<DateStyle>) => {
    dispatch({ type: 'updateDate', id: active.id, patch });
  };

  const updateAod = (patch: Partial<AodConfig>) => {
    dispatch({ type: 'updateAod', id: active.id, patch });
  };

  const handleResetStyle = () => {
    dispatch({ type: 'resetStyle', id: active.id });
    notify(labels.resetMessage, 'info');
  };

  return (
    <section className="inspector-card" aria-label={labels.configuration}>
      <div className="inspector-tabs">
        <div className="tab-group" role="tablist" aria-label={labels.styles}>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'text'}
            className={`tab-btn ${tab === 'text' ? 'is-active' : ''}`}
            onClick={() => setTab('text')}
          >
            <Type size={14} aria-hidden="true" />
            {labels.mainScreen}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === 'aod'}
            className={`tab-btn ${tab === 'aod' ? 'is-active' : ''}`}
            onClick={() => setTab('aod')}
          >
            <MoonStar size={14} aria-hidden="true" />
            {labels.aodScreen}
            {!masterOn && (
              <span className="tab-off-dot" title={labels.aodDisabled} />
            )}
          </button>
        </div>

        <button
          type="button"
          className="icon-btn"
          onClick={handleResetStyle}
          title={labels.resetTitle}
          aria-label={labels.resetTitle}
        >
          <RotateCcw size={15} aria-hidden="true" />
        </button>
      </div>

      <div className="inspector-body" role="tabpanel">
        {tab === 'text' ? (
          <>
            <div className="ai-palette-card">
              <div className="ai-palette-copy">
                <span className="ai-badge">
                  <Sparkles size={12} aria-hidden="true" />
                  {labels.intelligentAnalysis}
                </span>
                <strong>{labels.smartComposition}</strong>
                <span>{labels.compositionDescription}</span>
              </div>

              <button
                type="button"
                className="btn btn-dark btn-xs"
                onClick={onSmartLayout}
                disabled={layoutBusy}
              >
                {layoutBusy ? (
                  <LoaderCircle size={13} className="spin" aria-hidden="true" />
                ) : (
                  <Sparkles size={13} aria-hidden="true" />
                )}
                {layoutBusy ? labels.analyzing : labels.applyDesign}
              </button>
            </div>

            {active.aiNote && (
              <div className="ai-layout-note" role="status">
                <span className="ai-layout-note-tag">
                  {labels.designDescription}
                </span>
                <p title={active.aiNote}>{active.aiNote}</p>
              </div>
            )}

            <div className="style-section">
              <div className="section-head">
                <div className="section-name">
                  <span className="mini-icon" aria-hidden="true">
                    <Clock3 size={14} />
                  </span>
                  <h3>{labels.time}</h3>
                  <span className="section-preview">
                    {time.showSeconds ? 'HH:mm:ss' : 'HH:mm'}
                  </span>
                </div>

                <Toggle
                  checked={time.enabled}
                  onChange={(enabled) => updateTime({ enabled })}
                  label={labels.showTime}
                />
              </div>

              <div className={`section-body ${time.enabled ? '' : 'is-disabled'}`}>
                <div className="field-row">
                  <span className="field-label">{labels.position}</span>
                  <Segmented
                    size="sm"
                    ariaLabel={labels.timePosition}
                    options={positionOptions}
                    value={time.position}
                    onChange={(position) => updateTime({ position })}
                  />
                </div>

                <div className="field-row">
                  <span className="field-label">{labels.size}</span>
                  <Segmented
                    size="sm"
                    ariaLabel={labels.timeSize}
                    options={sizeOptions}
                    value={time.size}
                    onChange={(size) => updateTime({ size })}
                  />
                </div>

                <div className="field-row">
                  <span className="field-label">{labels.color}</span>
                  <ColorPicker
                    label={labels.timeColor}
                    value={time.color}
                    presets={COLOR_PRESETS}
                    onChange={(color) => updateTime({ color })}
                  />
                </div>

                <div className="field-row">
                  <span className="field-label">{labels.seconds}</span>
                  <button
                    type="button"
                    className={`chip-check ${time.showSeconds ? 'is-on' : ''}`}
                    aria-pressed={time.showSeconds}
                    onClick={() => updateTime({ showSeconds: !time.showSeconds })}
                  >
                    <span className="chip-check-box">
                      {time.showSeconds && <Check size={11} aria-hidden="true" />}
                    </span>
                    {labels.showSeconds}
                  </button>
                </div>
              </div>
            </div>

            <div className="style-section">
              <div className="section-head">
                <div className="section-name">
                  <span className="mini-icon mini-icon-warm" aria-hidden="true">
                    <CalendarDays size={14} />
                  </span>
                  <h3>{labels.date}</h3>
                  <span className="section-preview">
                    {formatDateText(new Date(), date.format)}
                  </span>
                </div>

                <Toggle
                  checked={date.enabled}
                  onChange={(enabled) => updateDate({ enabled })}
                  label={labels.showDate}
                />
              </div>

              <div className={`section-body ${date.enabled ? '' : 'is-disabled'}`}>
                <div className="field-row">
                  <span className="field-label">{labels.position}</span>
                  <Segmented
                    size="sm"
                    ariaLabel={labels.datePosition}
                    options={positionOptions}
                    value={date.position}
                    onChange={(position) => updateDate({ position })}
                  />
                </div>

                <div className="field-row">
                  <span className="field-label">{labels.dateFormat}</span>
                  <Segmented
                    size="sm"
                    ariaLabel={labels.dateFormat}
                    options={formatOptions}
                    value={date.format}
                    onChange={(format) => updateDate({ format })}
                  />
                </div>

                <div className="field-row">
                  <span className="field-label">{labels.color}</span>
                  <ColorPicker
                    label={labels.dateColor}
                    value={date.color}
                    presets={COLOR_PRESETS}
                    onChange={(color) => updateDate({ color })}
                  />
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="aod-master-card">
              <span className="aod-master-icon" aria-hidden="true">
                <MoonStar size={17} />
              </span>

              <div className="aod-master-copy">
                <strong>{labels.alwaysOn}</strong>
                <span>{labels.aodDescription}</span>
              </div>

              <Toggle
                checked={masterOn}
                onChange={(enabled) => dispatch({ type: 'setAodMaster', enabled })}
                label={labels.activateAod}
              />
            </div>

            {!masterOn ? (
              <div className="aod-empty">
                <span className="aod-empty-art" aria-hidden="true">
                  <MoonStar size={22} />
                </span>
                <strong>{labels.aodDisabledPreview}</strong>
                <p>{labels.activateInstruction}</p>
              </div>
            ) : (
              <>
                <div className="aod-wallpaper-row">
                  <div>
                    <strong>{labels.includeWallpaper}</strong>
                    <span>{labels.includeWallpaperDescription}</span>
                  </div>

                  <Toggle
                    checked={aod.enabled}
                    onChange={(enabled) => updateAod({ enabled })}
                    label={labels.includeInAod}
                  />
                </div>

                {aod.enabled ? (
                  <div className="aod-controls">
                    <div className="aod-spec-banner">
                      <span className="aod-spec-screen" aria-hidden="true">
                        <i />
                      </span>
                      <div>
                        <strong>{labels.blackBackgroundPreview}</strong>
                        <span>{labels.staticDescription}</span>
                      </div>
                    </div>

                    <div className="field-row">
                      <span className="field-label">{labels.content}</span>
                      <div className="chip-row">
                        <button
                          type="button"
                          className={`chip-check ${aod.showTime ? 'is-on' : ''}`}
                          aria-pressed={aod.showTime}
                          onClick={() => updateAod({ showTime: !aod.showTime })}
                        >
                          <span className="chip-check-box">
                            {aod.showTime && <Check size={11} aria-hidden="true" />}
                          </span>
                          {labels.time}
                        </button>

                        <button
                          type="button"
                          className={`chip-check ${aod.showDate ? 'is-on' : ''}`}
                          aria-pressed={aod.showDate}
                          onClick={() => updateAod({ showDate: !aod.showDate })}
                        >
                          <span className="chip-check-box">
                            {aod.showDate && <Check size={11} aria-hidden="true" />}
                          </span>
                          {labels.date}
                        </button>
                      </div>
                    </div>

                    <div className="field-row">
                      <span className="field-label">{labels.textColor}</span>
                      <ColorPicker
                        label={labels.aodText}
                        value={aod.color}
                        presets={AOD_COLOR_PRESETS}
                        onChange={(color) => updateAod({ color })}
                      />
                    </div>

                    <div className="field-row field-row-range">
                      <span className="field-label">{labels.timeVertical}</span>
                      <input
                        type="range"
                        className="range"
                        min={0}
                        max={440}
                        step={4}
                        value={aod.timeY}
                        aria-label={labels.verticalTime}
                        onChange={(event) =>
                          updateAod({ timeY: Number(event.target.value) })
                        }
                      />
                      <span className="range-value">{aod.timeY}</span>
                    </div>

                    <div className="field-row field-row-range">
                      <span className="field-label">{labels.dateVertical}</span>
                      <input
                        type="range"
                        className="range"
                        min={0}
                        max={460}
                        step={4}
                        value={aod.dateY}
                        aria-label={labels.verticalDate}
                        onChange={(event) =>
                          updateAod({ dateY: Number(event.target.value) })
                        }
                      />
                      <span className="range-value">{aod.dateY}</span>
                    </div>

                    <div className="field-row">
                      <span className="field-label">{labels.background}</span>
                      <div className="chip-row">
                        <button
                          type="button"
                          className={`chip-check ${aod.bgMode === 'black' ? 'is-on' : ''}`}
                          aria-pressed={aod.bgMode === 'black'}
                          onClick={() =>
                            updateAod({
                              bgMode: aod.bgMode === 'black' ? 'none' : 'black',
                            })
                          }
                        >
                          <span className="chip-check-box">
                            {aod.bgMode === 'black' && (
                              <Check size={11} aria-hidden="true" />
                            )}
                          </span>
                          {labels.blackBackground}
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="aod-wallpaper-off">
                    <strong>{labels.wallpaperNotIncluded}</strong>
                    <p>{labels.wallpaperOffDescription}</p>
                  </div>
                )}

                <p className="aod-note">
                  <Info size={12} aria-hidden="true" />
                  {labels.exportNote}
                </p>
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}
