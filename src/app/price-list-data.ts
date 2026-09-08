export interface PriceListItem {
  name: string;
  price: string;
  notes?: string;
  badge?: string;
}

export interface PriceListSection {
  id: string;
  title: string;
  icon: string;
  subtitle?: string;
  badge?: string;
  description?: string;
  items: PriceListItem[];
}

export const OFFICIAL_PRICE_LIST_2026: PriceListSection[] = [
  {
    id: 'stampe-file',
    title: 'Stampe da File',
    icon: 'print',
    description: 'Tariffe a pagina per stampe digitali da file (PDF, Office, immagini).',
    items: [
      { name: 'Carta 80 gr. A4 - Bianco e Nero', price: '€ 0,05', notes: 'Prezzo base per facciata' },
      { name: 'Cartoncino A4 - Bianco e Nero', price: '€ 0,20', notes: 'Maggiore spessore e rigidità' },
      { name: 'Carta 80 gr. A3 - Bianco e Nero', price: '€ 0,20', notes: 'Doppio formato A4' },
      { name: 'Cartoncino A3 - Bianco e Nero', price: '€ 0,50', notes: 'Cartoncino formato grande' },
      { name: 'Carta 80 gr. A4 - Colori', price: '€ 0,30', notes: 'Tariffa standard (sconto bulk >50 pag. a € 0,25)', badge: 'Sconto >50 pag.' },
      { name: 'Cartoncino A4 - Colori', price: '€ 0,50', notes: 'Colore su supporto pesante' },
      { name: 'Carta 80 gr. A3 - Colori', price: '€ 0,70', notes: 'Grande formato a colori' },
      { name: 'Cartoncino A3 - Colori', price: '€ 1,00', notes: 'Massima resa grafica su A3' },
      { name: 'Servizio WhatsApp, Mail, Chiavetta USB', price: '€ 0,30', notes: 'Costo fisso gestione e download file', badge: 'Fisso' },
    ]
  },
  {
    id: 'stampe-taglio',
    title: 'Stampe a Colori con Taglio',
    icon: 'content_cut',
    description: 'Taglio al formato rifilato pronto all\'uso. Fronte/retro x2.',
    items: [
      { name: 'Formato A7 (carta 80 gr.)', price: '€ 0,15', notes: 'Fronte/retro x 2' },
      { name: 'Formato A6 (carta 80 gr.)', price: '€ 0,20', notes: 'Fronte/retro x 2' },
      { name: 'Formato A5 (carta 80 gr.)', price: '€ 0,25', notes: 'Fronte/retro x 2' },
      { name: 'Formato 18 x 24 cm (carta 80 gr.)', price: '€ 0,50', notes: 'Fronte/retro x 2' },
      { name: 'Formato A7 (su cartoncino)', price: '€ 0,20', notes: 'Fronte/retro x 2' },
      { name: 'Formato A6 (su cartoncino)', price: '€ 0,25', notes: 'Fronte/retro x 2' },
      { name: 'Formato A5 (su cartoncino)', price: '€ 0,30', notes: 'Fronte/retro x 2' },
      { name: 'Formato 18 x 24 cm (su cartoncino)', price: '€ 0,60', notes: 'Fronte/retro x 2' },
      { name: 'Eventuale Impostazione Grafica', price: '€ 10,00', notes: 'Più eventuale costo orario dedicato' },
    ]
  },
  {
    id: 'volantini-locandine',
    title: 'Volantini & Locandine',
    icon: 'campaign',
    description: 'Pacchetti promozionali per tirature quantità 100, 200, 300 pezzi. Fronte/retro x2.',
    items: [
      { name: 'Volantino A5 - 100 pezzi', price: '€ 15,00', notes: 'Fronte/retro x 2' },
      { name: 'Volantino A5 - 200 pezzi', price: '€ 25,00', notes: 'Fronte/retro x 2' },
      { name: 'Volantino A5 - 300 pezzi', price: '€ 30,00', notes: 'Fronte/retro x 2', badge: 'Best Seller' },
      { name: 'Volantino A4 - 100 pezzi', price: '€ 25,00', notes: 'Fronte/retro x 2' },
      { name: 'Volantino A4 - 200 pezzi', price: '€ 50,00', notes: 'Fronte/retro x 2' },
      { name: 'Volantino A4 - 300 pezzi', price: '€ 60,00', notes: 'Fronte/retro x 2' },
      { name: 'Locandina A3 - 100 pezzi', price: '€ 60,00', notes: 'Fronte/retro x 2' },
      { name: 'Locandina A3 - 200 pezzi', price: '€ 100,00', notes: 'Fronte/retro x 2' },
      { name: 'Locandina A3 - 300 pezzi', price: '€ 120,00', notes: 'Fronte/retro x 2' },
      { name: 'Supplemento Cartoncino / Patinata A5', price: '+ € 0,10', notes: 'Per pagina' },
      { name: 'Supplemento Cartoncino / Patinata A4', price: '+ € 0,10', notes: 'Per pagina' },
      { name: 'Supplemento Cartoncino / Patinata A3', price: '+ € 0,30', notes: 'Per pagina' },
      { name: 'Stampa su Carte Speciali', price: 'A richiesta', notes: 'Campionario disponibile in sede' },
      { name: 'Eventuale Impostazione Grafica', price: '€ 10,00', notes: 'Più eventuale costo orario dedicato' },
    ]
  },
  {
    id: 'fotocopie-ciclostile',
    title: 'Fotocopie & Ciclostile',
    icon: 'file_copy',
    description: 'Copie al banco rapide da originale cartaceo e grandi volumi ciclostile.',
    items: [
      { name: 'Fotocopia A4 Bianco e Nero', price: '€ 0,10', notes: 'Copia diretta da piano o alimentatore' },
      { name: 'Fotocopia A3 Bianco e Nero', price: '€ 0,20', notes: 'Formato doppio' },
      { name: 'Fotocopia A4 Colori', price: '€ 0,30', notes: 'Alta fedeltà cromatica' },
      { name: 'Fotocopia A3 Colori', price: '€ 0,70', notes: 'Formato posteriore A3' },
      { name: 'Ciclostile A4 (min. 10 per originale)', price: '€ 0,05', notes: 'Per pagina per grandi tirature ripetute', badge: 'Min. 10 pz' },
      { name: 'Ciclostile A3 (min. 10 per originale)', price: '€ 0,15', notes: 'Per pagina per grandi tirature ripetute', badge: 'Min. 10 pz' },
    ]
  },
  {
    id: 'plotter-grandi-formati',
    title: 'Stampa Grandi Formati Plotter',
    icon: 'aspect_ratio',
    description: 'Tavole tecniche, disegni CAD, grafiche e render su plotter professionale.',
    items: [
      { name: 'Formato 60 x 50 cm - Bianco e Nero', price: '€ 2,50', notes: 'Carta da plotter' },
      { name: 'Formato 60 x 100 cm (1 mt) - Bianco e Nero', price: '€ 5,00', notes: 'Carta da plotter' },
      { name: 'Formato 60 x 50 cm - Colori', price: '€ 5,00', notes: 'Pieno colore o tavola tecnica a colori' },
      { name: 'Formato 60 x 100 cm (1 mt) - Colori', price: '€ 10,00', notes: 'Pieno colore 1 metro lineare' },
      { name: 'Eventuale Impostazione Grafica Plotter', price: '€ 10,00', notes: 'Più eventuale costo orario dedicato' },
    ]
  },
  {
    id: 'biglietti-visita-inviti',
    title: 'Biglietti da Visita, Inviti & Eventi',
    icon: 'badge',
    description: 'Finiture commerciali ed eventi speciali su cartoncini da 300 gr.',
    items: [
      { name: '200 pz Biglietti da Visita (1 lato colori)', price: '€ 20,00', notes: 'Cartoncino 300 gr', badge: '200 pezzi' },
      { name: '200 pz Biglietti da Visita (2 lati colori)', price: '€ 30,00', notes: 'Fronte e retro - Cartoncino 300 gr', badge: '200 pezzi' },
      { name: '200 pz Biglietti da Visita Plastificati', price: '€ 40,00', notes: 'Cartoncino 100/300 gr + plastificazione protettiva', badge: 'Top Quality' },
      { name: 'Bigliettini Bomboniere (min. 44 pz)', price: '€ 10,00', notes: 'Per i primi 44 pezzi' },
      { name: 'Bigliettini Bomboniere - Pezzi successivi', price: '€ 0,25 cad.', notes: 'Oltre i primi 44 pezzi' },
      { name: 'Inviti 10 x 15 cm (min. 10 pezzi)', price: '€ 10,00', notes: 'Incluso file finale in formato JPG' },
      { name: 'Inviti 10 x 15 cm - Pezzi successivi', price: '€ 0,35 cad.', notes: 'Oltre i primi 10 pezzi' },
      { name: 'Etichette Adesive C 500 (24 pz su foglio)', price: '€ 0,10 al pz.', notes: 'Adesivo prefustellato su carta' },
      { name: 'Etichette Adesive C 501 (16 pz su foglio)', price: '€ 0,20 al pz.', notes: 'Adesivo prefustellato su carta' },
      { name: 'Etichette Adesive C 509 (2 pz su foglio)', price: '€ 0,30 al pz.', notes: 'Adesivo prefustellato su carta' },
      { name: 'Etichetta Adesiva A4 (foglio intero 1 pz)', price: '€ 0,50 al pz.', notes: 'A4 adesivo intero da ritagliare' },
      { name: 'Impostazione Grafica Etichette', price: '€ 5,00', notes: 'Più eventuale costo orario' },
    ]
  },
  {
    id: 'menu-nozze',
    title: 'Menù Ristorazione & Libretti Nozze',
    icon: 'restaurant_menu',
    description: 'Soluzioni per ristorazione, cerimonie, matrimoni e ricevimenti.',
    items: [
      { name: 'Menù Opuscolo A4/A5 plastificato - 4 facciate', price: '€ 2,50', notes: 'Impermeabile e lavabile' },
      { name: 'Menù Opuscolo A4/A5 plastificato - 8 facciate', price: '€ 5,00', notes: 'Piegato a libretto' },
      { name: 'Menù Opuscolo A4/A5 plastificato - 12 facciate', price: '€ 7,50', notes: 'Massima capienza piatti e vini' },
      { name: 'Menù con Spirale in metallo A4/A5', price: '€ 3,00 + € 1,00/pag.', notes: 'Pagine plastificate singole ad anelli' },
      { name: 'Libretto Nozze formato opuscolo A5', price: '€ 1,50 + costo stampa', notes: 'Copertina cartoncino, interno 80 gr.', badge: 'Nozze' },
      { name: 'Eventuale Impostazione Grafica Menù/Nozze', price: '€ 10,00', notes: 'Più eventuale costo orario' },
    ]
  },
  {
    id: 'rilegature-finiture',
    title: 'Rilegature & Finiture Documenti',
    icon: 'auto_stories',
    description: 'Tipi di rilegatura e confezionamento per dispense, atti e relazioni.',
    items: [
      { name: 'Rilegatura Anelli in Plastica', price: 'da € 2,50 a € 4,00', notes: 'Copertina trasparente + fondo rigido + cartoncino. Gratis con spesa stampa copia ≥ € 10' },
      { name: 'Rilegatura Spirale Metallica', price: 'da € 3,50 a € 7,50', notes: 'Max 150 fogli, copertina trasp. + fondo rigido + cartoncino. Gratis con spesa stampa copia ≥ € 15' },
      { name: 'Rilegatura Opuscolo Spillato', price: '€ 1,50', notes: 'Copertina in cartoncino max 60 pag. Gratis con spesa stampa copia ≥ € 10' },
      { name: 'Rilegatura a Caldo (Brossura Flessibile)', price: 'da € 5,00', notes: 'Copertina flessibile termosaldata' },
      { name: 'Rilegatura a Caldo (Copertina Rigida)', price: 'da € 15,00', notes: 'Libro rilegato a caldo rigido' },
      { name: 'Dorsatura Spillata', price: '€ 2,50', notes: 'Max 150 fogli con copertina trasparente + fondo rigido + cartoncino' },
      { name: 'Rilegatura Fascicoli con Copertina Rigida', price: 'da € 15,00', notes: 'Archivio o presentazione ufficiale' },
    ]
  },
  {
    id: 'tesi-laurea-listino',
    title: 'Tesi di Laurea (Stampa & Rilegatura)',
    icon: 'school',
    description: 'Rilegatura di pregio per tesi universitarie con incisione a caldo.',
    items: [
      { name: 'Rilegatura in Similpelle - Tela - Seta', price: 'da € 25,00 a € 45,00', notes: 'A copia, più costo stampa fogli interni', badge: 'Tradizione' },
      { name: 'Rilegatura in Cartoncino', price: '€ 10,00 a copia', notes: 'Più costo stampa fogli interni' },
      { name: 'Formati Speciali', price: 'Su richiesta', notes: 'Misure quadrate o formati personalizzati' },
    ]
  },
  {
    id: 'plastificazioni-scansioni-servizi',
    title: 'Plastificazioni, Scansioni & Servizi Ufficio',
    icon: 'scanner',
    description: 'Servizi di segreteria, archiviazione digitale e plastificazione a caldo.',
    items: [
      { name: 'Plastificazione a Caldo Formato A6', price: '€ 0,80', notes: 'Finitura lucida protettiva' },
      { name: 'Plastificazione a Caldo Formato A5', price: '€ 0,80', notes: 'Finitura lucida protettiva' },
      { name: 'Plastificazione a Caldo Formato A4', price: '€ 1,00', notes: 'Protezione idrorepellente spessa' },
      { name: 'Plastificazione a Caldo Formato A3', price: '€ 2,00', notes: 'Grande formato protetto' },
      { name: 'Scansioni (Pen drive / Mail / WhatsApp)', price: '€ 1,50 fisso + pag.', notes: 'Fisso consegna € 1,50; A4 € 0,05/pag; A3 € 0,15/pag' },
      { name: 'Invio Mail da Cellulare Cliente', price: '€ 3,00', notes: 'Costo fisso per destinatario (in aggiunta a scansione)' },
      { name: 'Invio FAX (Italia) - Prima pagina', price: '€ 1,00', notes: 'Ricevuta di trasmissione inclusa' },
      { name: 'Invio FAX (Italia) - Pagine successive', price: '€ 0,50 cad.', notes: 'Dalla seconda pagina in poi' },
      { name: 'Correzione Bozze', price: '€ 10,00', notes: 'Più costo orario' },
      { name: 'Editing Grafico', price: '€ 10,00', notes: 'Più costo orario' },
      { name: 'Battitura Testi', price: '€ 10,00 per pagina', notes: 'Ridigitazione e formattazione documento' },
      { name: 'Battitura Curriculum Vitae', price: '€ 10,00 per pagina', notes: 'Layout professionale CV Europass o moderno' },
      { name: 'Grafica Pergamene / Attestati', price: '€ 10,00 per pagina', notes: 'Certificati, diplomi e ringraziamenti' },
    ]
  }
];
