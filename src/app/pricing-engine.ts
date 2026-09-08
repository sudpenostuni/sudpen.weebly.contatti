/**
 * MOTORE DI CALCOLO PREVENTIVI STAMPE
 * Pronto per l'integrazione in qualsiasi app Google AI Studio
 */

// ==========================================
// 1. CHIAVI E COSTANTI
// ==========================================

export const Binds = {
  STAPLE: 'staple',               // Spilla Metallica
  NONE: 'none',                   // Nessuna
  PLASTIC: 'plastic',             // Spirale Plastica (da 2,50 € a 4,00 €)
  METAL: 'metal',                 // Spirale Metallica (da 3,50 € a 7,50 €)
  STITCH: 'stitch',               // Opuscolo Spillato (1,50 €)
  THERMAL: 'thermal',             // Brossura a Caldo Flessibile (da 5,00 €)
  THERMAL_RIGID: 'thermal_rigid', // Brossura a Caldo Rigida (da 15,00 €)
  DORSATURA: 'dorsatura',         // Dorsatura Spillata (2,50 €)
  THESIS_LEATHER: 'thesis_leather', // Tesi Similpelle - Tela - Seta (da 25,00 € a 45,00 €)
  THESIS_CARDSTOCK: 'thesis_cardstock', // Tesi Cartoncino (10,00 €)
  SCANSIONE: 'scansione',         // Scansione (1,50 € fisso + pag.)
  BLOCK: 'block'                  // Blocco Collato
} as const;

export type BindingKey = typeof Binds[keyof typeof Binds];

export const BindLabels: Record<string, string> = {
  [Binds.STAPLE]: 'Spilla Metallica',
  [Binds.NONE]: 'Nessuna',
  [Binds.PLASTIC]: 'Spirale Plastica',
  [Binds.METAL]: 'Spirale Metallica',
  [Binds.STITCH]: 'Opuscolo Spillato',
  [Binds.THERMAL]: 'Brossura a Caldo Flessibile',
  [Binds.THERMAL_RIGID]: 'Brossura a Caldo Copertina Rigida',
  [Binds.DORSATURA]: 'Dorsatura Spillata',
  [Binds.THESIS_LEATHER]: 'Tesi Similpelle / Tela / Seta',
  [Binds.THESIS_CARDSTOCK]: 'Tesi Cartoncino',
  [Binds.SCANSIONE]: 'Scansione Digitale',
  [Binds.BLOCK]: 'Blocco Collato'
};

export const BindIcons: Record<string, string> = {
  [Binds.STAPLE]: 'attach_file',
  [Binds.NONE]: 'crop_portrait',
  [Binds.PLASTIC]: 'view_agenda',
  [Binds.METAL]: 'auto_stories',
  [Binds.STITCH]: 'menu_book',
  [Binds.THERMAL]: 'book',
  [Binds.THERMAL_RIGID]: 'library_books',
  [Binds.DORSATURA]: 'vertical_split',
  [Binds.THESIS_LEATHER]: 'school',
  [Binds.THESIS_CARDSTOCK]: 'bookmark',
  [Binds.SCANSIONE]: 'scanner',
  [Binds.BLOCK]: 'layers'
};

// ==========================================
// 2. CONFIGURAZIONE PREZZI (EDITABILE) - AGGIORNATO AGOSTO 2026
// ==========================================

export interface BindingConfig {
  b: number; // Costo base fisso rilegatura (€)
  p: number; // Costo per pagina della rilegatura (€)
  t: number; // Soglia minima spesa stampa copia per avere la rilegatura IN OMAGGIO (€) (9999 = mai omaggio)
}

export interface PricingConfig {
  printBwStandard: number;      // B/N A4 standard (0,05 €)
  printBwA3: number;            // B/N A3 (0,20 € da listino 2026)
  printColorBase: number;       // Colore A4 base (0,30 €)
  printColorBulk: number;       // Colore A4 oltre soglia (0,25 €)
  printColorThreshold: number;  // Soglia pagine colore totali per prezzo bulk (50 pag)
  printColorA3: number;         // Colore A3 (0,70 €)
  printCartoncinoA4BwExtra: number; // Extra cartoncino A4 B/N: 0,15 € (totale 0,20 €)
  printCartoncinoA4ColExtra: number; // Extra cartoncino A4 Colore: 0,20 € (totale 0,50 €)
  printCartoncinoA3Extra: number; // Extra cartoncino A3: 0,30 € (totale B/N 0,50 €, Colore 1,00 €)
  printCartoncinoExtra: number; // Extra base cartoncino A4 B/N per template
  fileHandlingFee: number;      // Costo fisso gestione file (WhatsApp, Mail, Chiavetta): 0,30 €
  bindings: Record<string, BindingConfig>;
}

export const DEFAULT_PRICING: PricingConfig = {
  printBwStandard: 0.05,
  printBwA3: 0.20,              // Allineato al Listino 2026 (era 0.15)
  printColorBase: 0.30,
  printColorBulk: 0.25,
  printColorThreshold: 50,
  printColorA3: 0.70,
  printCartoncinoA4BwExtra: 0.15,
  printCartoncinoA4ColExtra: 0.20,
  printCartoncinoA3Extra: 0.30,
  printCartoncinoExtra: 0.15,
  fileHandlingFee: 0.30,
  bindings: {
    [Binds.STAPLE]: { b: 0, p: 0, t: 0 },
    [Binds.NONE]: { b: 0, p: 0, t: 0 },
    [Binds.PLASTIC]: { b: 2.5, p: 0.01, t: 10 },
    [Binds.METAL]: { b: 3.5, p: 0.01, t: 15 },
    [Binds.STITCH]: { b: 1.5, p: 0, t: 10 },
    [Binds.THERMAL]: { b: 5, p: 0.01, t: 15 },
    [Binds.THERMAL_RIGID]: { b: 15, p: 0.01, t: 9999 },
    [Binds.DORSATURA]: { b: 2.5, p: 0, t: 15 },
    [Binds.THESIS_LEATHER]: { b: 25, p: 0, t: 9999 },
    [Binds.THESIS_CARDSTOCK]: { b: 10, p: 0, t: 9999 },
    [Binds.SCANSIONE]: { b: 1.5, p: 0.05, t: 9999 }, // Fisso consegna 1,50 € + 0,05 €/pag
    [Binds.BLOCK]: { b: 1, p: 0, t: 0 }
  }
};

// ==========================================
// 3. UTILITY
// ==========================================

export const safeNum = (v: unknown): number => Number(v) || 0;

/**
 * Arrotondamento commerciale a step di 5 centesimi (es. 12.02 -> 12.00, 12.03 -> 12.05)
 */
export const round5 = (v: number): number => Math.round(v * 20) / 20;

/**
 * Formattazione valuta euro italiana (es. € 12,05)
 */
export const formatEuro = (amount: number): string => {
  return `€ ${amount.toFixed(2).replace('.', ',')}`;
};

// ==========================================
// 4. INTERFACCE DATI (INPUT / OUTPUT)
// ==========================================

export interface PrintJobInput {
  name: string;             // Nome file o descrizione
  bwPages: number;          // Pagine Bianco e Nero
  colorPages: number;       // Pagine Colore
  copies: number;           // Numero di copie
  binding: string;          // Chiave rilegatura (es. 'plastic', 'none', ecc.)
  forceBw?: boolean;        // Se true, trasforma tutte le pagine colore in B/N
  twoPerPage?: boolean;     // Se true, 2 pagine per facciata (dimezza i fogli con Math.ceil)
  isA3?: boolean;           // Se true, formato A3
  isCartoncino?: boolean;   // Se true, applica sovrapprezzo cartoncino
}

export interface QuoteExtraInput {
  extra?: number | string;   // Costi extra manuali (€)
  grafica?: number | string; // Costi impaginazione / grafica (€)
  acconto?: number | string; // Acconto già versato (€)
  servizioFile?: boolean;    // Se true, applica € 0,30 fisso (servizio WhatsApp, Mail, Chiavetta)
}

export interface ItemCalculationResult {
  name: string;
  cost: number;             // Totale riga (stampa + rilegatura - sconto)
  printCost: number;        // Costo di stampa puro
  totBw: number;            // Quota B/N
  totCol: number;           // Quota Colore
  cartoncinoCost: number;   // Quota Cartoncino
  bindCost: number;         // Costo lordo rilegatura
  discount: number;         // Sconto rilegatura omaggio
  binding: string;          // Nome leggibile rilegatura
  bindingKey: string;       // Chiave rilegatura
  bw: number;               // Pagine B/N effettive calcolate
  col: number;              // Pagine Colore effettive calcolate
  totalPages: number;       // Pagine totali effettive
  copies: number;           // Copie
  isA3: boolean;
}

export interface PrintQuoteResult {
  summaryDetails: ItemCalculationResult[];
  totals: {
    net: number;            // Totale complessivo da pagare
    balance: number;        // Saldo dovuto (net - acconto)
    totalJobsCost: number;  // Somma dei soli lavori di stampa
    totalDiscount: number;  // Totale omaggi/sconti applicati
    servizioFileCost: number; // Costo gestione file
  };
}

// ==========================================
// 5. FUNZIONE DI CALCOLO
// ==========================================

export function calculatePrintQuote(
  jobs: PrintJobInput[],
  extras: QuoteExtraInput = {},
  pricing: PricingConfig = DEFAULT_PRICING
): PrintQuoteResult {

  // 1. Normalizzazione pagine in base a 'forceBw' e 'twoPerPage'
  const processed = jobs.map(j => {
    let b = safeNum(j.bwPages);
    let c = safeNum(j.colorPages);
    const copies = Math.max(1, safeNum(j.copies) || 1);

    if (j.forceBw) {
      b += c;
      c = 0;
    }

    if (j.twoPerPage) {
      b = Math.ceil(b / 2);
      c = Math.ceil(c / 2);
    }

    return {
      ...j,
      copies,
      b,
      c,
      t: b + c
    };
  });

  // 2. Controllo scaglione bulk Colore su tutto l'ordine
  const totalColPages = processed.reduce((acc, j) => acc + (j.c * j.copies), 0);
  const colPrice = totalColPages > pricing.printColorThreshold 
    ? pricing.printColorBulk 
    : pricing.printColorBase;

  // 3. Verifica requisiti OMAGGIO rilegatura per ciascun file
  const discounts: number[] = processed.map(() => 0);

  processed.forEach((j, i) => {
    if (j.binding !== Binds.NONE && j.binding !== Binds.STAPLE) {
      const bindConfig = pricing.bindings[j.binding];
      if (!bindConfig) return;

      const unitBindPrice = round5(bindConfig.b + (j.t * bindConfig.p));
      const threshold = bindConfig.t !== undefined ? bindConfig.t : 9999;

      const bwUnit = j.isA3 ? pricing.printBwA3 : pricing.printBwStandard;
      const colUnit = j.isA3 ? pricing.printColorA3 : colPrice;

      // Spesa di stampa della singola copia
      const singleCopyPrintCost = (j.b * bwUnit) + (j.c * colUnit);

      // Se raggiunge la soglia, la rilegatura è in omaggio su tutte le copie di quel file
      if (singleCopyPrintCost >= threshold) {
        discounts[i] = unitBindPrice * j.copies;
      }
    }
  });

  // 4. Calcolo quote per singolo file
  let totalJobsSum = 0;
  let totalDiscountSum = 0;
  const summaryDetails: ItemCalculationResult[] = [];

  processed.forEach((j, i) => {
    const isA3Factor = j.isA3 ? 2 : 1; // Rilegatura raddoppiata su formato A3
    const bindConfig = pricing.bindings[j.binding] || { b: 0, p: 0, t: 0 };
    const baseBind = round5(bindConfig.b + (j.t * bindConfig.p));

    const bwUnit = j.isA3 ? pricing.printBwA3 : pricing.printBwStandard;
    const colUnit = j.isA3 ? pricing.printColorA3 : colPrice;

    // Se il lavoro è una scansione, non viene addebitata la carta
    const totBw = j.binding === Binds.SCANSIONE ? 0 : round5(j.b * bwUnit * j.copies);
    const totCol = j.binding === Binds.SCANSIONE ? 0 : round5(j.c * colUnit * j.copies);
    let totPrint = totBw + totCol;

    // Sovrapprezzo cartoncino (Listino 2026: A3 = +0,30 €/facciata; A4 B/N = +0,15 € per arrivare a 0,20 €; A4 Col = +0,20 € per arrivare a 0,50 €)
    let cartoncinoCost = 0;
    if (j.isCartoncino) {
      if (j.isA3) {
        cartoncinoCost = round5(j.t * pricing.printCartoncinoA3Extra * j.copies);
      } else {
        const bwCardExtra = j.b * pricing.printCartoncinoA4BwExtra;
        const colCardExtra = j.c * pricing.printCartoncinoA4ColExtra;
        cartoncinoCost = round5((bwCardExtra + colCardExtra) * j.copies);
      }
    }
    totPrint += cartoncinoCost;

    // Rilegatura lorda e sconto (con eventuale fattore A3)
    const totBind = round5(baseBind * j.copies * isA3Factor);
    const discount = round5(discounts[i] * isA3Factor);

    // Totale riga
    const itemCost = round5(totPrint + totBind - discount);
    totalJobsSum += itemCost;
    totalDiscountSum += discount;

    summaryDetails.push({
      name: j.name,
      cost: itemCost,
      printCost: totPrint,
      totBw,
      totCol,
      cartoncinoCost,
      bindCost: totBind,
      discount,
      binding: BindLabels[j.binding] || 'Nessuna',
      bindingKey: j.binding,
      bw: j.b,
      col: j.c,
      totalPages: j.t,
      copies: j.copies,
      isA3: !!j.isA3
    });
  });

  // 5. Spese accessorie e saldo finale
  const extraCost = safeNum(extras.extra);
  const graficaCost = safeNum(extras.grafica);
  const acconto = safeNum(extras.acconto);
  const servizioFileCost = extras.servizioFile ? pricing.fileHandlingFee : 0;

  const finalNet = round5(totalJobsSum + extraCost + graficaCost + servizioFileCost);
  const balance = round5(finalNet - acconto);

  return {
    summaryDetails,
    totals: {
      net: finalNet,
      balance,
      totalJobsCost: round5(totalJobsSum),
      totalDiscount: round5(totalDiscountSum),
      servizioFileCost
    }
  };
}

// ==========================================
// 6. GENERATORE TESTO WHATSAPP / APPUNTI
// ==========================================

export interface ShareOptions {
  customerName?: string;
  trackingCode?: string;
  trackingBaseUrl?: string; // default: https://pianificazione-five.vercel.app?tracking=
}

export function generateShareableQuoteText(
  result: PrintQuoteResult,
  options: ShareOptions = {}
): string {
  const nome = options.customerName?.trim();
  let text = nome ? `Preventivo stampe per ${nome}\n` : `Preventivo stampe\n`;
  text += `__\n`;

  result.summaryDetails.forEach((d) => {
    const copieStr = d.copies === 1 ? '1 copia' : `${d.copies} copie`;
    const omaggioStr = (d.discount > 0 && d.bindingKey !== Binds.NONE) ? ' (in omaggio)' : '';
    text += `${copieStr} di ${d.name} con rilegatura ${d.binding}${omaggioStr}\n`;
  });

  text += `__\n`;
  text += `Totale da pagare ${formatEuro(result.totals.net)}\n\n`;

  if (options.trackingCode) {
    const baseUrl = options.trackingBaseUrl || 'https://pianificazione-five.vercel.app?tracking=';
    text += `PER CONFERMARE CLICCA QUI 👇\n`;
    text += `🔗 ${baseUrl}${options.trackingCode}`;
  }

  return text;
}
