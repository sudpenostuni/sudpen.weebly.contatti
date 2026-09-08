import { ServiceCategory } from './types';

export const INITIAL_SERVICES: ServiceCategory[] = [
  {
    id: 'stampa-documenti',
    name: 'Stampa Documenti & Dispense',
    badge: 'Più Richiesto',
    description: 'Stampa digitale da file B/N e Colori su carta 80 gr. o cartoncino, con rilegature e finiture professionali.',
    startingPrice: 'da 0,05 € / pag',
    icon: 'description',
    basePerPageBlackWhite: 0.05,
    basePerPageColor: 0.30,
    formats: [
      { id: 'a4', name: 'Formato A4', dimensions: '210 x 297 mm', priceMultiplier: 1.0 },
      { id: 'a3', name: 'Formato A3', dimensions: '297 x 420 mm', priceMultiplier: 2.0 },
      { id: 'a5', name: 'Formato A5', dimensions: '148 x 210 mm', priceMultiplier: 0.8 },
    ],
    papers: [
      { id: 'uso-mano-80', name: 'Carta 80 gr. Standard', weight: '80 gr', description: 'Ideale per dispense, manuali e testo', extraPerSheet: 0 },
      { id: 'cartoncino-a4', name: 'Cartoncino Liscio A4', weight: '160-200 gr', description: 'Maggiore spessore (B/N 0,20 € - Col. 0,50 €)', extraPerSheet: 0.15 },
      { id: 'cartoncino-a3', name: 'Cartoncino A3', weight: '200 gr', description: 'Supporto rigido grande formato (B/N 0,50 € - Col. 1,00 €)', extraPerSheet: 0.30 },
      { id: 'patinata-100', name: 'Patinata Opaca', weight: '100 gr', description: 'Ottima resa cromatica per grafiche', extraPerSheet: 0.05 },
    ],
    bindings: [
      { id: 'plastic', name: 'Spirale Plastica', description: 'Copertina trasparente + fondo rigido + cartoncino. Gratis con stampa copia ≥ 10 €', pricePerCopy: 2.50, icon: 'view_agenda' },
      { id: 'metal', name: 'Spirale Metallica', description: 'Max 150 fogli, copertina trasp. + fondo rigido. Gratis con stampa copia ≥ 15 €', pricePerCopy: 3.50, icon: 'auto_stories' },
      { id: 'staple', name: 'Spilla Metallica', description: 'Punto metallico rapido all\'angolo o sul dorso', pricePerCopy: 0, icon: 'attach_file' },
      { id: 'stitch', name: 'Opuscolo Spillato', description: 'Copertina in cartoncino (max 60 pag.). Gratis con stampa copia ≥ 10 €', pricePerCopy: 1.50, icon: 'menu_book' },
      { id: 'thermal', name: 'Brossura a Caldo Flessibile', description: 'Copertina flessibile termosaldata a partire da 5,00 €. Gratis con stampa copia ≥ 15 €', pricePerCopy: 5.00, icon: 'book' },
      { id: 'thermal_rigid', name: 'Brossura Copertina Rigida', description: 'Rilegatura fascicoli e libri con copertina rigida da 15,00 €', pricePerCopy: 15.00, icon: 'library_books' },
      { id: 'dorsatura', name: 'Dorsatura Spillata', description: 'Max 150 fogli con copertina trasparente + fondo rigido + cartoncino (2,50 €)', pricePerCopy: 2.50, icon: 'vertical_split' },
      { id: 'thesis_leather', name: 'Tesi Similpelle / Tela / Seta', description: 'Rilegatura prestigiosa tesi di laurea da 25,00 € a 45,00 € a copia', pricePerCopy: 25.00, icon: 'school' },
      { id: 'thesis_cardstock', name: 'Tesi Cartoncino', description: 'Rilegatura tesi con copertina in cartoncino a 10,00 € a copia', pricePerCopy: 10.00, icon: 'bookmark' },
      { id: 'block', name: 'Blocco Collato', description: 'Fogli a strappo gommati in testa', pricePerCopy: 1.00, icon: 'layers' },
      { id: 'scansione', name: 'Scansione Digitale', description: 'Costo fisso consegna 1,50 € + 0,05 €/pag. (A4) o 0,15 €/pag. (A3)', pricePerCopy: 1.50, icon: 'scanner' },
      { id: 'none', name: 'Nessuna', description: 'Fogli sciolti al vivo senza rilegatura', pricePerCopy: 0, icon: 'crop_portrait' },
    ]
  },
  {
    id: 'tesi-laurea',
    name: 'Tesi di Laurea',
    badge: 'Formula Rapida',
    description: 'Stampa e rilegatura professionale per tesi di laurea in similpelle, tela, seta o cartoncino.',
    startingPrice: 'da 10,00 € + stampa',
    icon: 'school',
    basePerPageBlackWhite: 0.05,
    basePerPageColor: 0.30,
    formats: [
      { id: 'a4', name: 'Formato A4 Standard', dimensions: '210 x 297 mm', priceMultiplier: 1.0 },
      { id: 'a5', name: 'Formato A5 Compatto', dimensions: '148 x 210 mm', priceMultiplier: 0.85 },
    ],
    papers: [
      { id: 'uso-mano-80', name: 'Carta Bianca 80 gr.', weight: '80 gr', description: 'Standard universitario per interni', extraPerSheet: 0 },
      { id: 'patinata-100', name: 'Patinata Pregiata 100 gr.', weight: '100 gr', description: 'Migliore resa cromatica per grafici e tesi', extraPerSheet: 0.05 },
    ],
    bindings: [
      { id: 'thesis_leather', name: 'Similpelle - Tela - Seta', description: 'Rilegatura ufficiale con incisione frontale da 25,00 € a 45,00 € a copia', pricePerCopy: 25.00, icon: 'school' },
      { id: 'thesis_cardstock', name: 'Copertina in Cartoncino', description: 'Rilegatura in cartoncino a 10,00 € a copia + costo stampa', pricePerCopy: 10.00, icon: 'bookmark' },
      { id: 'thermal', name: 'Brossura Flessibile', description: 'Brossura a caldo a partire da 5,00 €', pricePerCopy: 5.00, icon: 'book' },
      { id: 'metal', name: 'Spirale Metallica (Bozza)', description: 'Bozza economica per correzione docente da 3,50 €', pricePerCopy: 3.50, icon: 'auto_stories' },
    ]
  },
  {
    id: 'volantini-flyer',
    name: 'Volantini & Locandine',
    badge: 'Pacchetti Quantità',
    description: 'Stampa volantini A5, A4 e locandine A3 a pacchetti (100, 200, 300 pezzi). Carta 80 gr. o cartoncino.',
    startingPrice: '100 pz da € 15,00',
    icon: 'campaign',
    basePerPageBlackWhite: 0.05,
    basePerPageColor: 0.25,
    formats: [
      { id: 'a5', name: 'Volantino A5 (14,8 x 21 cm)', dimensions: '148 x 210 mm', priceMultiplier: 1.0 },
      { id: 'a4', name: 'Volantino A4 (21 x 29,7 cm)', dimensions: '210 x 297 mm', priceMultiplier: 1.6 },
      { id: 'a3', name: 'Locandina A3 (29,7 x 42 cm)', dimensions: '297 x 420 mm', priceMultiplier: 2.5 },
    ],
    papers: [
      { id: 'uso-mano-80', name: 'Carta 80 gr. Inclusa', weight: '80 gr', description: 'Tariffa standard del pacchetto', extraPerSheet: 0 },
      { id: 'cartoncino-patinata', name: 'Cartoncino o Stampa Patinata', weight: '160-200 gr', description: 'A5/A4 +0,10 €/pag, A3 +0,30 €/pag', extraPerSheet: 0.10 },
    ],
    bindings: [
      { id: 'none', name: 'Fogli Tagliati al Formato', description: 'Taglio al vivo pronto alla distribuzione', pricePerCopy: 0, icon: 'crop' },
      { id: 'grafica-base', name: 'Impostazione Grafica (+10 €)', description: 'Impostazione grafica 10,00 € + eventuale costo orario', pricePerCopy: 10.00, icon: 'brush' },
    ]
  },
  {
    id: 'biglietti-visita',
    name: 'Biglietti da Visita',
    badge: 'Confezione 200 pz',
    description: 'Business card su cartoncino 300 gr: 1 lato 20 €, 2 lati 30 €, con plastificazione protettiva 40 €.',
    startingPrice: '200 pz da 20,00 €',
    icon: 'badge',
    basePerPageBlackWhite: 0.05,
    basePerPageColor: 0.10,
    formats: [
      { id: 'standard-85x55', name: 'Standard (85 x 55 mm)', dimensions: '85 x 55 mm', priceMultiplier: 1.0 },
    ],
    papers: [
      { id: 'cartoncino-300', name: 'Cartoncino 300 gr', weight: '300 gr', description: 'Grammatura rigida professionale', extraPerSheet: 0 },
      { id: 'plastificato', name: 'Cartoncino 100/300 gr + Plastificazione', weight: '300 gr', description: 'Finitura lucida/opaca protettiva antimacchia', extraPerSheet: 0.10 },
    ],
    bindings: [
      { id: 'none', name: 'Stampa a Colori 1 Lato (20 € / 200 pz)', description: 'Fronte a colori', pricePerCopy: 20.00, icon: 'crop_square' },
      { id: 'fronte-retro', name: 'Stampa a Colori 2 Lati (30 € / 200 pz)', description: 'Fronte e retro a colori', pricePerCopy: 30.00, icon: 'flip' },
      { id: 'plastificato-pack', name: 'Stampa + Plastificazione (40 € / 200 pz)', description: '200 pezzi con plastificazione', pricePerCopy: 40.00, icon: 'verified' },
    ]
  },
  {
    id: 'plotter-grandi-formati',
    name: 'Grandi Formati Plotter',
    badge: 'Disegni & CAD',
    description: 'Stampe grande formato su plotter: 60x50 da 2,50 €, 60x1mt da 5,00 €. Pieno colore o B/N.',
    startingPrice: 'da 2,50 € / tavola',
    icon: 'aspect_ratio',
    basePerPageBlackWhite: 0.15,
    basePerPageColor: 0.25,
    formats: [
      { id: '60x50', name: 'Formato 60 x 50 cm', dimensions: '600 x 500 mm', priceMultiplier: 1.0 },
      { id: '60x100', name: 'Formato 60 x 100 cm (1 metro)', dimensions: '600 x 1000 mm', priceMultiplier: 2.0 },
    ],
    papers: [
      { id: 'carta-plotter-80', name: 'Carta Tecnica Plotter 80-90 gr', weight: '90 gr', description: 'Ideale per progetti, tavole tecniche e CAD', extraPerSheet: 0 },
    ],
    bindings: [
      { id: 'none', name: 'Solo Taglio a Misura', description: 'Tavola stesa rifilata', pricePerCopy: 0, icon: 'crop' },
      { id: 'piega-tecnica', name: 'Piegatura Tavola a Cartella A4', description: 'Piegata con bordo di foratura per faldone', pricePerCopy: 1.00, icon: 'folder' },
    ]
  },
  {
    id: 'plastificazioni-caldo',
    name: 'Plastificazioni a Caldo',
    badge: 'Protezione Totale',
    description: 'Plastificazione termica a caldo trasparente lucida: A6 € 0,80, A5 € 0,80, A4 € 1,00, A3 € 2,00.',
    startingPrice: 'da 0,80 € / foglio',
    icon: 'layers',
    basePerPageBlackWhite: 0.05,
    basePerPageColor: 0.10,
    formats: [
      { id: 'a4', name: 'Formato A4 (1,00 €)', dimensions: '210 x 297 mm', priceMultiplier: 1.0 },
      { id: 'a3', name: 'Formato A3 (2,00 €)', dimensions: '297 x 420 mm', priceMultiplier: 2.0 },
      { id: 'a5', name: 'Formato A5 (0,80 €)', dimensions: '148 x 210 mm', priceMultiplier: 0.8 },
      { id: 'a6', name: 'Formato A6 (0,80 €)', dimensions: '105 x 148 mm', priceMultiplier: 0.8 },
    ],
    papers: [
      { id: 'pouch-lucida', name: 'Pouch Lucida 80-125 micron', weight: '125 mic', description: 'Impermeabile, lavabile e antipiega', extraPerSheet: 0 },
    ],
    bindings: [
      { id: 'none', name: 'Sigillatura Termica Standard', description: 'Bordi termosaldati ermetici', pricePerCopy: 0, icon: 'check' },
    ]
  }
];
