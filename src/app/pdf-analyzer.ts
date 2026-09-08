export interface PdfAnalysisResult {
  totalPages: number;
  bwPages: number;
  colorPages: number;
  detectedFormat: 'A4' | 'A3' | 'Altro';
  thumbnailUrl?: string;
  pageBreakdown: { pageNumber: number; isColor: boolean; dimensions?: { width: number; height: number } }[];
}

/**
 * Analizzatore PDF Client-Side per Sud Sistemi di Stampa.
 * Rileva con precisione:
 * 1. Numero totale effettivo di pagine del PDF
 * 2. Pagine B/N (Monocromatiche / Scala di grigi)
 * 3. Pagine a Colori (RGB / CMYK / Immagini a colori)
 * 4. Formato carta (A4, A3 o altro formato)
 * 5. Genera miniatura reale della copertina
 */
export async function analyzePdfFile(
  file: File,
  onProgress?: (progress: number) => void
): Promise<PdfAnalysisResult> {
  const arrayBuffer = await file.arrayBuffer();

  // Tentativo prioritario con pdfjs-dist
  try {
    const result = await analyzeWithPdfJs(arrayBuffer, onProgress);
    if (result && result.totalPages > 0) {
      return result;
    }
  } catch (err) {
    console.warn('pdfjs-dist analysis fallback triggered:', err);
  }

  // Fallback nativo tramite scansione binaria della struttura PDF
  return analyzePdfBinary(arrayBuffer);
}

/**
 * Analisi accurata pagina per pagina con pdfjs-dist:
 * Renderizza ciascuna pagina a bassa risoluzione su off-screen canvas
 * e ispeziona i pixel per verificare la presenza di canali cromatici.
 */
async function analyzeWithPdfJs(
  arrayBuffer: ArrayBuffer,
  onProgress?: (progress: number) => void
): Promise<PdfAnalysisResult> {
  const pdfjsLib = await import('pdfjs-dist');

  // Configura il worker se necessario nel browser
  if (typeof window !== 'undefined' && pdfjsLib.GlobalWorkerOptions) {
    if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
      pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${pdfjsLib.version || '4.10.38'}/build/pdf.worker.min.mjs`;
    }
  }

  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(arrayBuffer),
    disableFontFace: true,
    useSystemFonts: true,
  });

  const pdfDoc = await loadingTask.promise;
  const totalPages = pdfDoc.numPages;

  let bwPages = 0;
  let colorPages = 0;
  let detectedFormat: 'A4' | 'A3' | 'Altro' = 'A4';
  let thumbnailUrl: string | undefined = undefined;
  const pageBreakdown: { pageNumber: number; isColor: boolean; dimensions?: { width: number; height: number } }[] = [];

  // Canvas off-screen per il test pixel
  const canvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
  const ctx = canvas ? canvas.getContext('2d', { willReadFrequently: true }) : null;

  for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
    const page = await pdfDoc.getPage(pageNum);
    const viewport = page.getViewport({ scale: 1.0 });

    const widthPt = viewport.width;
    const heightPt = viewport.height;
    const maxDim = Math.max(widthPt, heightPt);

    // Rilevamento formato (A4 = ~595x842 pt; A3 = ~842x1191 pt)
    if (pageNum === 1) {
      if (maxDim > 1050 || Math.min(widthPt, heightPt) > 750) {
        detectedFormat = 'A3';
      } else if (maxDim > 650) {
        detectedFormat = 'A4';
      } else {
        detectedFormat = 'Altro';
      }
    }

    let isColor = false;

    // Ispezione cromaticità con canvas a campionamento veloce
    if (canvas && ctx) {
      // Scala ridotta per velocità istantanea (~100px di larghezza)
      const testScale = Math.min(1, 120 / Math.max(widthPt, heightPt));
      const testViewport = page.getViewport({ scale: testScale });

      canvas.width = Math.max(1, Math.floor(testViewport.width));
      canvas.height = Math.max(1, Math.floor(testViewport.height));

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const renderContext = {
        canvasContext: ctx,
        viewport: testViewport,
      };

      try {
        await page.render(renderContext as unknown as Parameters<typeof page.render>[0]).promise;

        // Cattura miniatura della prima pagina
        if (pageNum === 1) {
          try {
            thumbnailUrl = canvas.toDataURL('image/jpeg', 0.85);
          } catch {
            // Ignora se security sandbox
          }
        }

        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imgData.data;

        // Ispezione pixel: contiamo pixel con deviazione cromatica
        let coloredPixels = 0;
        const tolerance = 18; // Tolleranza per sfumature di compressione/antialiasing

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];

          if (a > 20) {
            const diffRG = Math.abs(r - g);
            const diffRB = Math.abs(r - b);
            const diffGB = Math.abs(g - b);

            if (diffRG > tolerance || diffRB > tolerance || diffGB > tolerance) {
              coloredPixels++;
              // Se oltre l'1% o oltre 30 pixel significativi, è chiaramente a colori
              if (coloredPixels > 25) {
                isColor = true;
                break;
              }
            }
          }
        }
      } catch (renderErr) {
        console.warn('Page render check error on page', pageNum, renderErr);
        isColor = false;
      }
    }

    if (isColor) {
      colorPages++;
    } else {
      bwPages++;
    }

    pageBreakdown.push({
      pageNumber: pageNum,
      isColor,
      dimensions: { width: Math.round(widthPt), height: Math.round(heightPt) },
    });

    if (onProgress) {
      onProgress(Math.round((pageNum / totalPages) * 100));
    }
  }

  return {
    totalPages,
    bwPages,
    colorPages,
    detectedFormat,
    thumbnailUrl,
    pageBreakdown,
  };
}

/**
 * Analisi rapida binaria di fallback per PDF quando il rendering canvas non è disponibile
 */
function analyzePdfBinary(arrayBuffer: ArrayBuffer): PdfAnalysisResult {
  const bytes = new Uint8Array(arrayBuffer);
  // Converte primi e ultimi 500KB in stringa per estrarre il catalogo
  const decoder = new TextDecoder('latin1');
  const text = decoder.decode(bytes);

  // Ricerca conteggio pagine da /Count
  let totalPages = 0;
  const countMatches = text.match(/\/Count\s+(\d+)/g);
  if (countMatches) {
    for (const match of countMatches) {
      const num = parseInt(match.replace(/\/Count\s+/, ''), 10);
      if (num > totalPages) {
        totalPages = num;
      }
    }
  }

  // Se /Count non trovato, contiamo le occorrenze di /Type\s*\/Page\b
  if (totalPages === 0) {
    const pageMatches = text.match(/\/Type\s*\/Page\b/g);
    if (pageMatches) {
      totalPages = pageMatches.length;
    }
  }

  if (totalPages === 0) {
    totalPages = 1;
  }

  // Rilevamento presenza colori (RGB / CMYK / DeviceRGB)
  const hasColorSpace = /\/(DeviceRGB|DeviceCMYK|ICCBased|Separation)\b/.test(text);
  const hasColorOps = /\b(\d+(\.\d+)?\s+\d+(\.\d+)?\s+\d+(\.\d+)?\s+rg|\d+(\.\d+)?\s+\d+(\.\d+)?\s+\d+(\.\d+)?\s+\d+(\.\d+)?\s+k)\b/.test(text);

  const isColor = hasColorSpace || hasColorOps;
  const colorPages = isColor ? totalPages : 0;
  const bwPages = isColor ? 0 : totalPages;

  let detectedFormat: 'A4' | 'A3' | 'Altro' = 'A4';
  if (/\/MediaBox\s*\[\s*0\s+0\s+(\d+)\s+(\d+)\s*\]/.test(text)) {
    const match = text.match(/\/MediaBox\s*\[\s*0\s+0\s+(\d+)\s+(\d+)\s*\]/);
    if (match) {
      const w = parseInt(match[1], 10);
      const h = parseInt(match[2], 10);
      if (Math.max(w, h) > 1050) {
        detectedFormat = 'A3';
      }
    }
  }

  return {
    totalPages,
    bwPages,
    colorPages,
    detectedFormat,
    pageBreakdown: Array.from({ length: totalPages }, (_, i) => ({
      pageNumber: i + 1,
      isColor,
    })),
  };
}
