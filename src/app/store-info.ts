export interface ShowroomLocation {
  id: string;
  city: string;
  address: string;
  street: string;
  province: string;
  hours: string;
  purpose: string;
  badge: string;
  googleMapsUrl: string;
  landmark: string;
  mapEmbedUrl: string;
}

export interface BusinessInfo {
  name: string;
  brandShort: string;
  legalName: string;
  tagline: string;
  sinceYear: number;
  phone: string;
  phoneRaw: string;
  whatsapp: string;
  whatsappRaw: string;
  whatsappLink: string;
  email: string;
  website: string;
  headquarters: {
    address: string;
    street: string;
    city: string;
    province: string;
    zip: string;
    hours: string;
    googleMapsUrl: string;
    reviewUrl: string;
    landmark: string;
    mapEmbedUrl: string;
  };
  showrooms: ShowroomLocation[];
  cartoleriaBrands: string[];
  servicesSummary: string[];
  serviceAreas: string[];
}

export const SUDPEN_INFO: BusinessInfo = {
  name: 'SUDPEN - Tipografia Veloce',
  brandShort: 'SUDPEN',
  legalName: 'Sud Pen di Rizzo Tommaso',
  tagline: 'Tipografia Digitale • Centro Copie • Legatoria • Cartoleria',
  sinceYear: 1983,
  phone: '0831 331209',
  phoneRaw: '+390831331209',
  whatsapp: '391 7972545',
  whatsappRaw: '+393917972545',
  whatsappLink: 'https://wa.me/393917972545',
  email: 'sudpenostuni@gmail.com',
  website: 'https://sudpen.weebly.com/',
  headquarters: {
    address: 'Via Cavalieri di Vittorio Veneto, 56 - 72017 Ostuni (BR)',
    street: 'Via Cavalieri di Vittorio Veneto, 56',
    city: 'Ostuni',
    province: 'BR',
    zip: '72017',
    hours: 'Lun - Sab 08:30 - 13:00 / 16:30 - 20:00 (Giov. pom. chiuso)',
    googleMapsUrl: 'https://g.page/legatoriasudpen?gm',
    reviewUrl: 'https://g.page/sudpen/review?mt',
    landmark: 'A pochi passi dal centro storico e dalla villa comunale di Ostuni',
    mapEmbedUrl: 'https://maps.google.com/maps?q=Via%20Cavalieri%20di%20Vittorio%20Veneto%2C%2056%2C%2072017%20Ostuni%20BR&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  showrooms: [
    {
      id: 'monopoli',
      city: 'Monopoli',
      address: 'Via Aurelio Sereno 1/E, Monopoli (BA)',
      street: 'Via Aurelio Sereno 1/E',
      province: 'BA',
      hours: 'Lunedì - Venerdì: 17:00 - 20:00',
      purpose: 'Campionari materiali, scelta copertine, ordini e ritiro tesi di laurea',
      badge: 'Showroom Tesi & Ordini',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Via+Aurelio+Sereno+1%2FE+Monopoli',
      landmark: 'Comodo da raggiungere dalla stazione e dal centro di Monopoli',
      mapEmbedUrl: 'https://maps.google.com/maps?q=Via%20Aurelio%20Sereno%201%2FE%2C%2070043%20Monopoli%20BA&t=&z=16&ie=UTF8&iwloc=&output=embed',
    },
    {
      id: 'mola',
      city: 'Mola di Bari',
      address: 'Piazza degli Eroi del Mare 13, Mola di Bari (BA)',
      street: 'Piazza degli Eroi del Mare 13',
      province: 'BA',
      hours: 'Lunedì - Venerdì: 17:00 - 19:30',
      purpose: 'Campionari materiali, scelta finiture, ordini e ritiro tesi di laurea',
      badge: 'Showroom Tesi & Ordini',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Piazza+degli+Eroi+del+Mare+13+Mola+di+Bari',
      landmark: 'A due passi dal lungomare e dal centro cittadino',
      mapEmbedUrl: 'https://maps.google.com/maps?q=Piazza%20degli%20Eroi%20del%20Mare%2013%2C%2070042%20Mola%20di%20Bari%20BA&t=&z=16&ie=UTF8&iwloc=&output=embed',
    },
  ],
  cartoleriaBrands: [
    'Seven', 'Invicta', 'Comix', 'Eastpak', 'SJ Gang', 'Tinta Unita', 'Pilot', 'Stabilo'
  ],
  servicesSummary: [
    'Stampe da file B/N (da 0,05 €) e Colori alta definizione',
    'Stampa e Rilegatura Tesi di Laurea in 48h (Similpelle, Seta, Tela, Brossura)',
    'Volantini promozionali, Locandine A5/A4/A3 e Pieghevoli',
    'Biglietti da Visita professionali (200 pz da 20 €)',
    'Rilegature a Spirale metallica, Caldo, Plastica e Cartoncino',
    'Grandi Formati Plotter CAD e Tavole Tecniche per architetti e ingegneri',
    'Plastificazioni a Caldo protettive A6, A5, A4, A3',
    'Scansioni veloci, Invio Mail e Assistenza WhatsApp 24/7',
  ],
  serviceAreas: [
    'Ostuni', 'Carovigno', 'Ceglie Messapica', 'Fasano', 'Cisternino',
    'San Michele Salentino', 'San Vito dei Normanni', 'Montalbano',
    'Pezze di Greco', 'Monopoli', 'Mola di Bari', 'Polignano a Mare', 'Brindisi', 'Bari', 'Taranto'
  ],
};
