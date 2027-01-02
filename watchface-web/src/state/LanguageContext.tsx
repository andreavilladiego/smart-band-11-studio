
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react';

export type Language = 'es' | 'en';

const translations = {
  es: {
    brandSub: 'Editor de esferas para Xiaomi Smart Band 11',
    navLabel: 'Cambiar espacio de trabajo',
    workshop: 'Taller creativo',
    inspector: 'Inspeccionar archivo .face',
    materials: '01 Materiales',
    crop: '02 Recorte',
    styles: '03 Estilos',
    exportStep: '04 Exportación',
    device: 'Xiaomi Band 11 · 212×520',
    local: 'Procesamiento local',
    exportFace: 'Exportar .face',
    addWallpaper: 'Primero agrega una imagen',
    frontend: 'Solo navegador',
    language: 'Idioma',
    spanish: 'Español',
    english: 'Inglés',
  },
  en: {
    brandSub: 'Watch face editor for Xiaomi Smart Band 11',
    navLabel: 'Switch workspace',
    workshop: 'Creative workshop',
    inspector: 'Inspect .face file',
    materials: '01 Materials',
    crop: '02 Crop',
    styles: '03 Styles',
    exportStep: '04 Export',
    device: 'Xiaomi Band 11 · 212×520',
    local: 'Local processing',
    exportFace: 'Export .face',
    addWallpaper: 'Add an image first',
    frontend: 'Browser only',
    language: 'Language',
    spanish: 'Spanish',
    english: 'English',
  },
};

type Translations = typeof translations.es;

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const savedLanguage = localStorage.getItem('bandcraft-language');

      return savedLanguage === 'en' ? 'en' : 'es';
    } catch {
      return 'es';
    }
  });

  const setLanguage = (newLanguage: Language) => {
    setLanguageState(newLanguage);

    try {
      localStorage.setItem('bandcraft-language', newLanguage);
    } catch {
      // El idioma seguirá funcionando aunque no se pueda guardar.
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: translations[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      'useLanguage debe utilizarse dentro de LanguageProvider',
    );
  }

  return context;
}
