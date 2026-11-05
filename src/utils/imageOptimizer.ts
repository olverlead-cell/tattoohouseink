/**
 * ============================================================================
 * OPTIMIZADOR Y PROCESADOR DE IMÁGENES CLIENT-SIDE
 * ============================================================================
 * Permite importar imágenes directamente desde PC, celulares o tablets.
 * Realiza redimensionamiento y compresión en el navegador con HTML5 Canvas:
 * - Reduce fotos pesadas de celulares (5MB - 15MB) a tamaños ultra ligeros (80KB - 250KB).
 * - Mantiene máxima nitidez visual con interpolación bilineal.
 * - Compatible con documentos de Firestore (<1MB), data.json y localStorage.
 * ============================================================================
 */

export interface ProcessedImageResult {
  dataUrl: string;
  originalSize: number;
  compressedSize: number;
  width: number;
  height: number;
  format: string;
}

/**
 * Procesa un archivo de imagen proveniente de input file, drag-and-drop o cámara móvil.
 */
export async function optimizeImageFile(
  file: File,
  maxDimension: number = 1600,
  quality: number = 0.85
): Promise<ProcessedImageResult> {
  return new Promise((resolve, reject) => {
    // Validar tipo de archivo
    if (!file.type.startsWith('image/')) {
      reject(new Error('El archivo seleccionado no es una imagen válida.'));
      return;
    }

    const reader = new FileReader();

    reader.onerror = () => {
      reject(new Error('No se pudo leer el archivo de imagen de tu dispositivo.'));
    };

    reader.onload = (event) => {
      const img = new Image();
      img.onerror = () => {
        reject(new Error('El formato de la imagen no pudo ser decodificado por el navegador.'));
      };

      img.onload = () => {
        try {
          let { width, height } = img;

          // Calcular factor de escala manteniendo relación de aspecto
          if (width > maxDimension || height > maxDimension) {
            if (width > height) {
              height = Math.round((height * maxDimension) / width);
              width = maxDimension;
            } else {
              width = Math.round((width * maxDimension) / height);
              height = maxDimension;
            }
          }

          // Crear canvas para procesamiento de imagen
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('El navegador no soporta renderizado en Canvas 2D.'));
            return;
          }

          // Mejorar calidad de interpolación en redimensionamiento
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';

          // Fondo blanco para imágenes transparentes convertidas a JPEG
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, width, height);

          // Dibujar imagen escalada
          ctx.drawImage(img, 0, 0, width, height);

          // Convertir a JPEG optimizado
          const mimeType = 'image/jpeg';
          const compressedDataUrl = canvas.toDataURL(mimeType, quality);

          // Calcular tamaño aproximado en bytes a partir del dataUrl base64
          const base64Length = compressedDataUrl.length - (compressedDataUrl.indexOf(',') + 1);
          const compressedBytes = Math.round((base64Length * 3) / 4);

          resolve({
            dataUrl: compressedDataUrl,
            originalSize: file.size,
            compressedSize: compressedBytes,
            width,
            height,
            format: 'image/jpeg',
          });
        } catch (err) {
          reject(err);
        }
      };

      img.src = event.target?.result as string;
    };

    reader.readAsDataURL(file);
  });
}

/**
 * Formatea bytes en formato legible (KB, MB).
 */
export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}
