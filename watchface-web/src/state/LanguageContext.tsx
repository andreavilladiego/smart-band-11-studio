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
    workbenchLabel: 'Área de diseño de esferas',
emptyTitle: 'Aún no tienes una imagen de fondo',
emptyDescription:
  'Importa tus fotografías, GIF o videos, o utiliza nuestros diseños prediseñados. Todos los archivos se procesan localmente en tu navegador y no se envían a ningún servidor.',
gifFormats: 'GIF animados',
dynamicTemplates: '4 plantillas dinámicas',
processingFile: 'Procesando archivo...',
selectFile: 'Seleccionar archivo',
createWithTemplates: 'Crear con plantillas',
imageNotReady:
  'La imagen todavía no está lista. Inténtalo de nuevo en unos momentos.',
layoutApplied: 'Análisis de composición aplicado: {explanation}',
layoutError: 'No se pudo analizar la composición. Inténtalo nuevamente.',
    frontend: 'Solo navegador',
    language: 'Idioma',
    spanish: 'Español',
    english: 'Inglés',

    unsupportedFiles:
      'Solo se admiten archivos PNG, JPG, WebP, GIF, MP4, WebM y MOV.',
    importedMedia: 'Se importaron {count} archivos GIF o de video.',
    skippedFiles: 'Se omitieron {count} archivos no compatibles.',
    importError: 'Ocurrió un error al importar los archivos. Inténtalo de nuevo.',
    photoAdded: 'Imagen agregada correctamente.',
    addWallpaperFirst: 'Primero debes agregar una imagen.',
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
    workbenchLabel: 'Watch face design area',
emptyTitle: 'You do not have a background image yet',
emptyDescription:
  'Import your photos, GIFs or videos, or use our ready-made designs. All files are processed locally in your browser and are not sent to any server.',
gifFormats: 'Animated GIFs',
dynamicTemplates: '4 dynamic templates',
processingFile: 'Processing file...',
selectFile: 'Select file',
createWithTemplates: 'Create with templates',
imageNotReady:
  'The image is not ready yet. Please try again in a few moments.',
layoutApplied: 'Layout analysis applied: {explanation}',
layoutError: 'Could not analyze the layout. Please try again.',
    frontend: 'Browser only',
    language: 'Language',
    spanish: 'Spanish',
    english: 'English',

    unsupportedFiles:
      'Only PNG, JPG, WebP, GIF, MP4, WebM and MOV files are supported.',
    importedMedia: '{count} GIF or video files imported.',
    skippedFiles: '{count} unsupported files were skipped.',
    importError: 'An error occurred while importing the files. Please try again.',
    photoAdded: 'Image added successfully.',
    addWallpaperFirst: 'You must add an image first.',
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
