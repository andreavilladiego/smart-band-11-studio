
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

    unsupportedFiles:
      'Solo se admiten archivos PNG, JPG, WebP, GIF, MP4, WebM y MOV.',
    importedMedia: 'Se importaron {count} archivos GIF o de video.',
    skippedFiles: 'Se omitieron {count} archivos no compatibles.',
    importError: 'Ocurrió un error al importar los archivos. Inténtalo de nuevo.',
    photoAdded: 'Imagen agregada correctamente.',
    addWallpaperFirst: 'Primero debes agregar una imagen.',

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

    simulatorLabel: 'Simulador de Xiaomi Smart Band 11',
    devicePreview: 'Vista previa del dispositivo',
    liveLocalTime: 'Hora local en tiempo real, actualizada cada segundo',
    previewMode: 'Modo de vista previa',
    mainWatchface: 'Esfera principal',
    aodWatchface: 'Pantalla siempre activa (AOD)',
    screenAria: 'Pantalla del reloj. Fondo actual: {name}. Toca para cambiar al siguiente.',
    noWallpaper: 'Todavía no hay imágenes. Importa un archivo desde el panel derecho.',
    addAnotherWallpaper: 'Agrega otra imagen para poder cambiar la vista previa tocando la pantalla.',
    waitingForFiles: 'Esperando archivos',
    switchPreview: 'Toca la pantalla para cambiar de imagen',
    switchWallpaper: 'Cambiar imagen de vista previa',
    previewWallpaper: 'Vista previa de {name}',

    imageLoadError: 'no se pudo cargar',
    gifDecodeError: 'no se pudo procesar',

    photoEditorTitle: 'Editar fotografía',
    photoEditorDescription: 'Ajusta tu imagen para la esfera',
    cancel: 'Cancelar',
    loadingPhoto: 'Cargando fotografía...',
    photoLoadError: 'No se pudo cargar la fotografía.',
    dragPhotoHint: 'Arrastra la fotografía para cambiar el encuadre.',
    rotation: 'Rotación',
    rotateLeft: 'Girar a la izquierda',
    rotateRight: 'Girar a la derecha',
    left: 'Izquierda',
    right: 'Derecha',
    zoom: 'Zoom',
    brightness: 'Brillo',
    contrast: 'Contraste',
    saturation: 'Saturación',
    resetAdjustments: 'Restablecer ajustes',
    confirmPhoto: 'Confirmar fotografía',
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

    unsupportedFiles:
      'Only PNG, JPG, WebP, GIF, MP4, WebM and MOV files are supported.',
    importedMedia: '{count} GIF or video files imported.',
    skippedFiles: '{count} unsupported files were skipped.',
    importError: 'An error occurred while importing the files. Please try again.',
    photoAdded: 'Image added successfully.',
    addWallpaperFirst: 'You must add an image first.',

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

    simulatorLabel: 'Xiaomi Smart Band 11 simulator',
    devicePreview: 'Device preview',
    liveLocalTime: 'Live local time, updated every second',
    previewMode: 'Preview mode',
    mainWatchface: 'Main watch face',
    aodWatchface: 'Always-on display (AOD)',
    screenAria: 'Watch screen. Current background: {name}. Tap to switch to the next one.',
    noWallpaper: 'There are no images yet. Import a file from the right panel.',
    addAnotherWallpaper: 'Add another image to switch the preview by tapping the screen.',
    waitingForFiles: 'Waiting for files',
    switchPreview: 'Tap the screen to switch images',
    switchWallpaper: 'Switch preview image',
    previewWallpaper: 'Preview of {name}',

    imageLoadError: 'could not be loaded',
    gifDecodeError: 'could not be processed',

    photoEditorTitle: 'Edit photo',
    photoEditorDescription: 'Adjust your image for the watch face',
    cancel: 'Cancel',
    loadingPhoto: 'Loading photo...',
    photoLoadError: 'The photo could not be loaded.',
    dragPhotoHint: 'Drag the photo to adjust its framing.',
    rotation: 'Rotation',
    rotateLeft: 'Rotate left',
    rotateRight: 'Rotate right',
    left: 'Left',
    right: 'Right',
    zoom: 'Zoom',
    brightness: 'Brightness',
    contrast: 'Contrast',
    saturation: 'Saturation',
    resetAdjustments: 'Reset adjustments',
    confirmPhoto: 'Confirm photo',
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
