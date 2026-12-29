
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

const POSITION_OPTIONS: Array<SegmentedOption<TextPosition>> = [
  { value: 'top', label: 'Arriba' },
  { value: 'center', label: 'Centro' },
  { value: 'bottom', label: 'Abajo' },
];

const SIZE_OPTIONS: Array<SegmentedOption<TimeSize>> = [
  { value: 'sm', label: 'Pequeño' },
  { value: 'md', label: 'Mediano' },
  { value: 'lg', label: 'Grande' },
];

const FORMAT_OPTIONS: Array<SegmentedOption<DateFormat>> = (
  Object.keys(DATE_FORMAT_LABELS) as DateFormat[]
).map((format) => ({ value: format, label: DATE_FORMAT_LABELS[format] }));

export function StylePanel({ layoutBusy, onSmartLayout }: StylePanelProps) {
  const { state, active, dispatch } = useWorkshop();
  const { notify } = useToast();
  const [tab, setTab] = useState<'text' | 'aod'>('text');

  if (!active) return null;

  const { time, date } = active.style;
  const aod = active.aod;
  const masterOn = state.aodMasterEnabled;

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
    notify('Se restablecieron los estilos de texto y AOD de este fondo.', 'info');
  };

  return (
    <section className="inspector-card" aria-label="Configuración de texto y pantalla siempre encendida">
      <div className="inspector-tabs">
        <div className="tab-group" role="tablist" aria-label="Configuración de estilos">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'text'}
            className={`tab-btn ${tab === 'text' ? 'is-active' : ''}`}
            onClick={() => setTab('text')}
          >
            <Type size={14} aria-hidden="true" />
            Pantalla principal
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === 'aod'}
            className={`tab-btn ${tab === 'aod' ? 'is-active' : ''}`}
            onClick={() => setTab('aod')}
          >
            <MoonStar size={14} aria-hidden="true" />
            Pantalla AOD
            {!masterOn && (
              <span className="tab-off-dot" title="La función AOD está desactivada" />
            )}
          </button>
        </div>

        <button
          type="button"
          className="icon-btn"
          onClick={handleResetStyle}
          title="Restablecer estilos de este fondo"
          aria-label="Restablecer estilos de este fondo"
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
                  Análisis inteligente
                </span>
                <strong>Composición inteligente</strong>
                <span>Análisis del fondo, legibilidad y contraste de colores.</span>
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
                {layoutBusy ? 'Analizando...' : 'Aplicar diseño'}
              </button>
            </div>

            {active.aiNote && (
              <div className="ai-layout-note" role="status">
                <span className="ai-layout-note-tag">Descripción del diseño</span>
                <p title={active.aiNote}>{active.aiNote}</p>
              </div>
            )}

            <div className="style-section">
              <div className="section-head">
                <div className="section-name">
                  <span className="mini-icon" aria-hidden="true">
                    <Clock3 size={14} />
                  </span>
                  <h3>Hora</h3>
                  <span className="section-preview">
                    {time.showSeconds ? 'HH:mm:ss' : 'HH:mm'}
                  </span>
                </div>

                <Toggle
                  checked={time.enabled}
                  onChange={(enabled) => updateTime({ enabled })}
                  label="Mostrar hora"
                />
              </div>

              <div className={`section-body ${time.enabled ? '' : 'is-disabled'}`}>
                <div className="field-row">
                  <span className="field-label">Posición</span>
                  <Segmented
                    size="sm"
                    ariaLabel="Posición de la hora"
                    options={POSITION_OPTIONS}
                    value={time.position}
                    onChange={(position) => updateTime({ position })}
                  />
                </div>

                <div className="field-row">
                  <span className="field-label">Tamaño</span>
                  <Segmented
                    size="sm"
                    ariaLabel="Tamaño de la hora"
                    options={SIZE_OPTIONS}
                    value={time.size}
                    onChange={(size) => updateTime({ size })}
                  />
                </div>

                <div className="field-row">
                  <span className="field-label">Color</span>
                  <ColorPicker
                    label="Color de la hora"
                    value={time.color}
                    presets={COLOR_PRESETS}
                    onChange={(color) => updateTime({ color })}
                  />
                </div>

                <div className="field-row">
                  <span className="field-label">Segundos</span>
                  <button
                    type="button"
                    className={`chip-check ${time.showSeconds ? 'is-on' : ''}`}
                    aria-pressed={time.showSeconds}
                    onClick={() => updateTime({ showSeconds: !time.showSeconds })}
                  >
                    <span className="chip-check-box">
                      {time.showSeconds && <Check size={11} aria-hidden="true" />}
                    </span>
                    Mostrar segundos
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
                  <h3>Fecha</h3>
                  <span className="section-preview">
                    {formatDateText(new Date(), date.format)}
                  </span>
                </div>

                <Toggle
                  checked={date.enabled}
                  onChange={(enabled) => updateDate({ enabled })}
                  label="Mostrar fecha"
                />
              </div>

              <div className={`section-body ${date.enabled ? '' : 'is-disabled'}`}>
                <div className="field-row">
                  <span className="field-label">Posición</span>
                  <Segmented
                    size="sm"
                    ariaLabel="Posición de la fecha"
                    options={POSITION_OPTIONS}
                    value={date.position}
                    onChange={(position) => updateDate({ position })}
                  />
                </div>

                <div className="field-row">
                  <span className="field-label">Formato</span>
                  <Segmented
                    size="sm"
                    ariaLabel="Formato de la fecha"
                    options={FORMAT_OPTIONS}
                    value={date.format}
                    onChange={(format) => updateDate({ format })}
                  />
                </div>

                <div className="field-row">
                  <span className="field-label">Color</span>
                  <ColorPicker
                    label="Color de la fecha"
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
                <strong>Pantalla siempre encendida (AOD)</strong>
                <span>Control general de la visualización con pantalla apagada.</span>
              </div>

              <Toggle
                checked={masterOn}
                onChange={(enabled) => dispatch({ type: 'setAodMaster', enabled })}
                label="Activar AOD"
              />
            </div>

            {!masterOn ? (
              <div className="aod-empty">
                <span className="aod-empty-art" aria-hidden="true">
                  <MoonStar size={22} />
                </span>
                <strong>Vista previa AOD desactivada</strong>
                <p>
                  Activa el interruptor superior para configurar una pantalla
                  minimalista con fondo negro.
                </p>
              </div>
            ) : (
              <>
                <div className="aod-wallpaper-row">
                  <div>
                    <strong>Incluir este fondo en AOD</strong>
                    <span>
                      Cada fondo puede activarse individualmente. El paquete
                      utiliza la configuración del primer fondo habilitado.
                    </span>
                  </div>

                  <Toggle
                    checked={aod.enabled}
                    onChange={(enabled) => updateAod({ enabled })}
                    label="Incluir fondo en AOD"
                  />
                </div>

                {aod.enabled ? (
                  <div className="aod-controls">
                    <div className="aod-spec-banner">
                      <span className="aod-spec-screen" aria-hidden="true">
                        <i />
                      </span>
                      <div>
                        <strong>Vista previa AOD: fondo negro</strong>
                        <span>
                          Solo muestra la hora y la fecha estáticas, sin
                          animaciones ni segundos.
                        </span>
                      </div>
                    </div>

                    <div className="field-row">
                      <span className="field-label">Contenido</span>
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
                          Hora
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
                          Fecha
                        </button>
                      </div>
                    </div>

                    <div className="field-row">
                      <span className="field-label">Color del texto</span>
                      <ColorPicker
                        label="Texto AOD"
                        value={aod.color}
                        presets={AOD_COLOR_PRESETS}
                        onChange={(color) => updateAod({ color })}
                      />
                    </div>

                    <div className="field-row field-row-range">
                      <span className="field-label">Posición hora Y</span>
                      <input
                        type="range"
                        className="range"
                        min={0}
                        max={440}
                        step={4}
                        value={aod.timeY}
                        aria-label="Posición vertical de la hora AOD"
                        onChange={(event) =>
                          updateAod({ timeY: Number(event.target.value) })
                        }
                      />
                      <span className="range-value">{aod.timeY}</span>
                    </div>

                    <div className="field-row field-row-range">
                      <span className="field-label">Posición fecha Y</span>
                      <input
                        type="range"
                        className="range"
                        min={0}
                        max={460}
                        step={4}
                        value={aod.dateY}
                        aria-label="Posición vertical de la fecha AOD"
                        onChange={(event) =>
                          updateAod({ dateY: Number(event.target.value) })
                        }
                      />
                      <span className="range-value">{aod.dateY}</span>
                    </div>

                    <div className="field-row">
                      <span className="field-label">Fondo</span>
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
                          Fondo negro (+431 KB)
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="aod-wallpaper-off">
                    <strong>Este fondo no está incluido en AOD</strong>
                    <p>
                      La pantalla permanecerá negra cuando esté apagada.
                      Puedes volver a activar esta opción cuando quieras.
                    </p>
                  </div>
                )}

                <p className="aod-note">
                  <Info size={12} aria-hidden="true" />
                  La exportación utiliza un subproyecto AOD binario. El paquete
                  comparte una pantalla AOD y utiliza los parámetros del primer
                  fondo habilitado. La pantalla AOD no ejecuta animaciones Lua.
                </p>
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}
