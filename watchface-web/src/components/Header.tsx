
import {
  Download,
  ShieldCheck,
  Stethoscope,
  WandSparkles,
  Watch,
  Languages,
} from 'lucide-react';
import { useLanguage } from '../state/LanguageContext';

export type WorkspaceMode = 'workshop' | 'inspector';

interface HeaderProps {
  mode: WorkspaceMode;
  onModeChange: (mode: WorkspaceMode) => void;
  onExport: () => void;
  exportDisabled?: boolean;
}

export function Header({
  mode,
  onModeChange,
  onExport,
  exportDisabled = false,
}: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">
          <span className="brand-pill">
            <i />
          </span>
        </span>

        <div className="brand-copy">
          <span className="brand-name">BandCraft</span>
          <span className="brand-sub">{t.brandSub}</span>
        </div>
      </div>

      <nav
        className="mode-switch"
        role="tablist"
        aria-label={t.navLabel}
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'workshop'}
          className={`mode-tab ${mode === 'workshop' ? 'is-active' : ''}`}
          onClick={() => onModeChange('workshop')}
          data-testid="mode-workshop"
        >
          <WandSparkles size={15} aria-hidden="true" />
          {t.workshop}
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === 'inspector'}
          className={`mode-tab ${mode === 'inspector' ? 'is-active' : ''}`}
          onClick={() => onModeChange('inspector')}
          data-testid="mode-inspector"
        >
          <Stethoscope size={15} aria-hidden="true" />
          {t.inspector}
        </button>
      </nav>

      {mode === 'workshop' && (
        <div className="header-flow" aria-hidden="true">
          <span className="flow-step is-done">{t.materials}</span>
          <i />
          <span className="flow-step is-done">{t.crop}</span>
          <i />
          <span className="flow-step is-done">{t.styles}</span>
          <i />
          <span className="flow-step is-active">{t.exportStep}</span>
        </div>
      )}

      <div className="header-right">
        <span className="header-chip header-chip-device">
          <Watch size={14} aria-hidden="true" />
          {t.device}
        </span>

        <span className="header-chip header-chip-local">
          <ShieldCheck size={14} aria-hidden="true" />
          {t.local}
        </span>

        <label className="language-selector">
          <Languages size={16} aria-hidden="true" />
          <span className="visually-hidden">{t.language}</span>
          <select
            value={language}
            onChange={(event) =>
              setLanguage(event.target.value as 'es' | 'en')
            }
            aria-label={t.language}
          >
            <option value="es">{t.spanish}</option>
            <option value="en">{t.english}</option>
          </select>
        </label>

        {mode === 'workshop' && (
          <button
            type="button"
            className="btn btn-primary export-btn"
            onClick={onExport}
            disabled={exportDisabled}
            title={exportDisabled ? t.addWallpaper : undefined}
          >
            <Download size={16} aria-hidden="true" />
            {t.exportFace}
            <span className="export-soon">
              {exportDisabled ? t.addWallpaper : t.frontend}
            </span>
          </button>
        )}
      </div>
    </header>
  );
}

