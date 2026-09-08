import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { SUDPEN_INFO, BusinessInfo } from './store-info';

export interface NearbyTown {
  name: string;
  distance: string;
  note: string;
  badge?: string;
}

export interface TerritoryArea {
  id: 'all' | 'ostuni' | 'monopoli' | 'mola';
  tabLabel: string;
  badgeLabel: string;
  heading: string;
  macroArea: string;
  subtitle: string;
  description: string;
  locationName: string;
  address: string;
  hours: string;
  googleMapsUrl: string;
  rawEmbedMapUrl: string;
  phoneOrContact: string;
  towns: NearbyTown[];
  seoDirectives: string[];
  keyStrengths: string[];
}

export interface FaqItem {
  q: string;
  a: string;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [ReactiveFormsModule, MatIconModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly sanitizer = inject(DomSanitizer);
  readonly business: BusinessInfo = SUDPEN_INFO;

  // Switch delle Sedi: 'all' | 'ostuni' | 'monopoli' | 'mola'
  readonly selectedLocationTab = signal<'all' | 'ostuni' | 'monopoli' | 'mola'>('ostuni');

  // Mappa di Dettaglio Territoriale e SEO Locale per ciascuna sede
  readonly territoryMap: Record<'all' | 'ostuni' | 'monopoli' | 'mola', TerritoryArea> = {
    ostuni: {
      id: 'ostuni',
      tabLabel: 'Sede Ostuni',
      badgeLabel: 'Sede Centrale & Produzione',
      heading: 'Valle d’Itria & Alto Salento',
      macroArea: 'Bacino Valle d’Itria, Alto Salento e Costa Adriatica Brindisina',
      subtitle: 'Sede Storica, Centro Copie e Laboratorio Artigianale (dal 1983)',
      description:
        'Ostuni è il cuore produttivo di SUDPEN: in Via Cavalieri di Vittorio Veneto 56 realizziamo stampe digitali ad alta definizione, grandi formati CAD, cartoleria di marca e rilegature tesi espresse in 24/48h. Posizione baricentrica a pochi minuti dalla Superstrada SS379 Bari-Brindisi e dalle arterie provinciali.',
      locationName: 'Sede Centrale Ostuni',
      address: 'Via Cavalieri di Vittorio Veneto, 56 - 72017 Ostuni (BR)',
      hours: 'Lun - Sab: 08:30 - 13:00 / 16:30 - 20:00 (Giovedì pomeriggio chiuso)',
      googleMapsUrl: 'https://g.page/legatoriasudpen?gm',
      rawEmbedMapUrl:
        'https://maps.google.com/maps?q=Via%20Cavalieri%20di%20Vittorio%20Veneto%2C%2056%2C%2072017%20Ostuni%20BR&t=&z=16&ie=UTF8&iwloc=&output=embed',
      phoneOrContact: 'Tel. 0831 331209 • WhatsApp 391 7972545',
      towns: [
        { name: 'Carovigno', distance: '10 min', note: 'Via SS379 / SP37' },
        { name: 'Ceglie Messapica', distance: '12 min', note: 'Via SP22' },
        { name: 'Montalbano di Fasano', distance: '10 min', note: 'Lungo la SS16' },
        { name: 'Cisternino', distance: '15 min', note: 'Cuore della Valle d’Itria (SP17)' },
        { name: 'San Vito dei Normanni', distance: '15 min', note: 'Direttrice SP35' },
        { name: 'San Michele Salentino', distance: '15 min', note: 'Direttrice SP29' },
        { name: 'Villanova di Ostuni', distance: '8 min', note: 'Porto e costa adriatica' },
        { name: 'Rosa Marina & Pilone', distance: '10 min', note: 'Litorale nord' },
        { name: 'Torre Pozzelle & Costa Merlata', distance: '12 min', note: 'Litorale sud' },
        { name: 'Fasano Centro', distance: '15 min', note: 'Lungo la SS16' },
        { name: 'Francavilla Fontana', distance: '25 min', note: 'Via SP28' },
        { name: 'Latiano & Mesagne', distance: '25 min', note: 'Via SS7 Appia' },
        { name: 'Brindisi Capoluogo', distance: '25 min', note: 'Superstrada SS379' },
      ],
      seoDirectives: [
        'Provincia di Brindisi: Ostuni, Carovigno, Ceglie Messapica, San Vito dei Normanni, Fasano, Cisternino, San Michele Salentino, Francavilla Fontana, Brindisi.',
        'Valle d’Itria: Cisternino, Locorotondo, Martina Franca, colline dell’Alto Salento.',
        'Litorale Adriatico: Villanova, Rosa Marina, Pilone, Torre Santa Sabina, Torre Canne.',
        'Collegamenti viari rapidi: Superstrada SS379 Bari-Lecce (uscita Ostuni), SS16 Adriatica, SP22 Ostuni-Ceglie.',
      ],
      keyStrengths: [
        'Produzione diretta in sede con macchinari industriali',
        'Stampa e rilegatura tesi in 24/48 ore',
        'Forniture complete cartoleria Seven, Invicta, Comix, Pilot, Stabilo',
        'Parcheggio agevole e vicinanza al centro storico',
      ],
    },
    monopoli: {
      id: 'monopoli',
      tabLabel: 'Showroom Monopoli',
      badgeLabel: 'Nuovo Showroom Tesi & Ordini',
      heading: 'Costa dei Trulli & Sud Barese',
      macroArea: 'Bacino Costa dei Trulli, Sud Barese ed Entroterra delle Murge',
      subtitle: 'Nuovo Showroom Tesi, Campionari Carte/Copertine e Ritiro Ordini',
      description:
        'Lo showroom di Monopoli in Via Aurelio Sereno 1/E è il punto d’appoggio strategico per studenti universitari, professionisti e cittadini della Costa dei Trulli e dell’entroterra murgese. Permette di toccare con mano le finiture delle tesi e ritirare stampe senza dover raggiungere la sede di Ostuni.',
      locationName: 'Showroom Tesi Monopoli',
      address: 'Via Aurelio Sereno 1/E, 70043 Monopoli (BA)',
      hours: 'Lunedì - Venerdì: 17:00 - 20:00',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Via+Aurelio+Sereno+1%2FE+Monopoli',
      rawEmbedMapUrl:
        'https://maps.google.com/maps?q=Via%20Aurelio%20Sereno%201%2FE%2C%2070043%20Monopoli%20BA&t=&z=16&ie=UTF8&iwloc=&output=embed',
      phoneOrContact: 'WhatsApp 391 7972545 (Assistenza Diretta)',
      towns: [
        { name: 'Monopoli Centro & Stazione', distance: '2 min', note: 'Raggiungibile comodamente a piedi' },
        { name: 'Polignano a Mare', distance: '8 min', note: 'Lungo la Statale SS16 Nord' },
        { name: 'Fasano Centro & Pezze di Greco', distance: '10 min', note: 'Lungo la Statale SS16 Sud' },
        { name: 'Castellana Grotte', distance: '12 min', note: 'Direttrice SP237 delle Grotte' },
        { name: 'Conversano', distance: '12 min', note: 'Direttrice SP101' },
        { name: 'Putignano', distance: '18 min', note: 'Via SP237' },
        { name: 'Alberobello', distance: '20 min', note: 'Canale di Pirro / Valle d’Itria' },
        { name: 'Locorotondo', distance: '20 min', note: 'Direttrice SP134' },
        { name: 'Savelletri & Torre Canne', distance: '12 min', note: 'Litorale adriatico' },
        { name: 'Noci', distance: '22 min', note: 'Via SP161' },
        { name: 'Cisternino', distance: '22 min', note: 'Collina Valle d’Itria' },
        { name: 'Stazione Bari Centrale', distance: '25 min', note: 'Treno Regionale Diretto' },
      ],
      seoDirectives: [
        'Costa dei Trulli: Monopoli, Polignano a Mare, Capitolo, Savelletri, Torre Canne.',
        'Terra dei Trulli e delle Grotte: Castellana Grotte, Conversano, Putignano, Alberobello, Noci, Locorotondo.',
        'Asse Universitario SS16: Punto strategico per studenti pendolari tra Bari, Taranto e Brindisi.',
        'Accesso rapido: Uscite SS16 Monopoli Nord e Monopoli Centro, a pochi passi dal centro murattiano.',
      ],
      keyStrengths: [
        'Visione dal vivo di tutti i campionari carte speciali e copertine tesi',
        'Consulenza personalizzata su incisioni oro, argento e caratteri speciali',
        'Punto di ritiro ordini comodo senza spostarsi fino a Ostuni',
        'Orario serale (17:00 - 20:00) ideale per studenti e lavoratori',
      ],
    },
    mola: {
      id: 'mola',
      tabLabel: 'Showroom Mola di Bari',
      badgeLabel: 'Nuovo Showroom Tesi & Ordini',
      heading: 'Area Metropolitana di Bari & Costa Barese',
      macroArea: 'Bacino Bari Città, Campus Universitario, Politecnico e Prima Costa Barese',
      subtitle: 'Showroom Tesi per Studenti degli Atenei Baresi e della Costa',
      description:
        'Affacciato in Piazza degli Eroi del Mare 13, lo showroom di Mola di Bari è a soli 18-20 minuti dal Campus Universitario di Bari, dal Politecnico e dall’Ateneo Aldo Moro. È il punto ideale per gli studenti baresi che desiderano toccare con mano la qualità SUDPEN prima della proclamazione.',
      locationName: 'Showroom Tesi Mola di Bari',
      address: 'Piazza degli Eroi del Mare 13, 70042 Mola di Bari (BA)',
      hours: 'Lunedì - Venerdì: 17:00 - 19:30',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Piazza+degli+Eroi+del+Mare+13+Mola+di+Bari',
      rawEmbedMapUrl:
        'https://maps.google.com/maps?q=Piazza%20degli%20Eroi%20del%20Mare%2013%2C%2070042%20Mola%20di%20Bari%20BA&t=&z=16&ie=UTF8&iwloc=&output=embed',
      phoneOrContact: 'WhatsApp 391 7972545 (Assistenza Diretta)',
      towns: [
        { name: 'Mola di Bari Centro & Mare', distance: 'In sede', note: 'Piazza Eroi del Mare / Lungomare' },
        { name: 'Bari Centro & Stazione FS', distance: '18 min', note: 'Via SS16 Adriatica' },
        { name: 'Campus Universitario Bari', distance: '20 min', note: 'Via Amendola / Ateneo scientifico' },
        { name: 'Politecnico di Bari', distance: '20 min', note: 'Via Orabona / Campus' },
        { name: 'Ateneo Aldo Moro (Piazza Umberto)', distance: '20 min', note: 'Bari murattiana' },
        { name: 'Rutigliano', distance: '8 min', note: 'Direttrice SP84' },
        { name: 'Noicàttaro', distance: '10 min', note: 'Direttrice SP111' },
        { name: 'Torre a Mare', distance: '8 min', note: 'Lungo la SS16 Nord' },
        { name: 'Triggiano & Capurso', distance: '14 min', note: 'Via SP60 / SS100' },
        { name: 'Polignano a Mare', distance: '12 min', note: 'Lungo la SS16 Sud' },
        { name: 'Conversano', distance: '12 min', note: 'Direttrice SP65' },
        { name: 'Casamassima & Polo LUM', distance: '18 min', note: 'Via SP84 / SS100' },
        { name: 'Valenzano & Campus Agraria', distance: '18 min', note: 'Via SP84' },
      ],
      seoDirectives: [
        'Atenei Baresi: Università degli Studi di Bari Aldo Moro, Politecnico di Bari, Campus Universitario di Via Amendola, LUM Casamassima.',
        'Area Metropolitana di Bari: Mola di Bari, Rutigliano, Noicàttaro, Triggiano, Capurso, Valenzano, Casamassima.',
        'Costa Barese: Torre a Mare, San Giorgio, Polignano a Mare.',
        'Viabilità diretta: Tangenziale di Bari / SS16 Adriatica uscita Mola di Bari Centro/Lungomare.',
      ],
      keyStrengths: [
        'Vicinanza immediata a tutti i poli universitari baresi',
        'Campionari completi tesi: similpelle, seta, tela, velluto e carte goffrate',
        'Ritiro rapido delle tesi stampate senza dover scendere nel Brindisino',
        'Location suggestiva in Piazza degli Eroi del Mare con comodo parcheggio',
      ],
    },
    all: {
      id: 'all',
      tabLabel: 'Tutte le Sedi (3)',
      badgeLabel: 'Presidio Regionale Integrato',
      heading: 'Puglia Centrale: Bari, Costa dei Trulli & Alto Salento',
      macroArea: 'Rete Integrata SUDPEN lungo tutto l’asse adriatico Bari-Brindisi',
      subtitle: 'Sede Centrale Ostuni • Showroom Monopoli • Showroom Mola di Bari',
      description:
        'SUDPEN garantisce una presenza capillare in Puglia: la grande capacità produttiva della storica sede centrale di Ostuni è affiancata dai due showroom strategici di Monopoli e Mola di Bari, consentendo a studenti, professionisti e aziende di ordinare, visionare e ritirare su tutta la fascia costiera e nell’entroterra.',
      locationName: 'Rete Territoriale SUDPEN (3 Punti Ufficiali)',
      address: 'Ostuni (Via Cav. di Vittorio Veneto 56) • Monopoli (Via A. Sereno 1/E) • Mola di Bari (Piazza Eroi del Mare 13)',
      hours: 'Ostuni: Lun-Sab 08:30-13:00 / 16:30-20:00 • Monopoli e Mola: Lun-Ven 17:00-19:30/20:00',
      googleMapsUrl: 'https://g.page/legatoriasudpen?gm',
      rawEmbedMapUrl:
        'https://maps.google.com/maps?q=40.86,17.22&t=&z=10&ie=UTF8&iwloc=&output=embed',
      phoneOrContact: 'WhatsApp 391 7972545 • Tel. 0831 331209 • Email sudpenostuni@gmail.com',
      towns: [
        { name: 'Ostuni (Sede Centrale)', distance: 'Produzione', note: 'Via Cavalieri di Vittorio Veneto 56' },
        { name: 'Monopoli (Showroom)', distance: 'Punto Ritiro', note: 'Via Aurelio Sereno 1/E' },
        { name: 'Mola di Bari (Showroom)', distance: 'Punto Ritiro', note: 'Piazza degli Eroi del Mare 13' },
        { name: 'Bari (Ateneo & Politecnico)', distance: '18-20 min', note: 'Vicinissimo a Mola di Bari' },
        { name: 'Polignano a Mare', distance: '8-12 min', note: 'Tra Monopoli e Mola di Bari' },
        { name: 'Fasano & Pezze di Greco', distance: '10-15 min', note: 'Tra Ostuni e Monopoli' },
        { name: 'Carovigno & San Vito', distance: '10-15 min', note: 'A pochi km da Ostuni' },
        { name: 'Ceglie Messapica', distance: '12 min', note: 'Valle d’Itria / Ostuni' },
        { name: 'Cisternino & Locorotondo', distance: '15-20 min', note: 'Valle d’Itria' },
        { name: 'Rutigliano & Noicàttaro', distance: '8-10 min', note: 'Vicinissimi a Mola' },
        { name: 'Castellana & Putignano', distance: '12-18 min', note: 'Vicinissimi a Monopoli' },
        { name: 'Brindisi Capoluogo', distance: '25 min', note: 'Superstrada SS379 da Ostuni' },
      ],
      seoDirectives: [
        'Provincia di Brindisi: Ostuni, Carovigno, Ceglie Messapica, Fasano, Cisternino, San Vito dei Normanni, San Michele Salentino, Brindisi.',
        'Provincia di Bari: Monopoli, Mola di Bari, Polignano a Mare, Bari Città, Campus, Politecnico, Rutigliano, Noicàttaro, Castellana Grotte.',
        'Valle d’Itria e Alto Salento: Alberobello, Locorotondo, Martina Franca, Francavilla Fontana.',
        'Asse Viario Adriatico: Superstrada SS379 e Statale SS16 Bari-Brindisi-Lecce.',
      ],
      keyStrengths: [
        '3 sedi fisiche operative distribuite tra Bari, Monopoli e Ostuni',
        'Stampa rapida tesi di laurea in 24/48h con consegna nel punto a te più comodo',
        'Assistenza WhatsApp diretta al 391 7972545 con preventivi immediati',
        'Oltre 40 anni di esperienza artigianale nella legatoria e tipografia',
      ],
    },
  };

  // Territorio attivo calcolato reattivamente
  readonly activeTerritory = computed<TerritoryArea>(() => {
    const tab = this.selectedLocationTab();
    return this.territoryMap[tab] || this.territoryMap['ostuni'];
  });

  // URL Mappa Sanificato per l'iframe dinamico
  readonly dynamicMapUrl = computed<SafeResourceUrl>(() => {
    const url = this.activeTerritory().rawEmbedMapUrl;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  });

  // Stato toast notifica
  readonly toastMessage = signal<string | null>(null);

  // FAQ attiva (accordion)
  readonly activeFaq = signal<number | null>(0);

  // Form contatti reattivo
  readonly contactForm = new FormGroup({
    fullName: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
    }),
    contactMethod: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(5)],
    }),
    preferredLocation: new FormControl<'ostuni' | 'monopoli' | 'mola'>('ostuni', {
      nonNullable: true,
    }),
    serviceType: new FormControl<string>('tesi', {
      nonNullable: true,
    }),
    message: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(5)],
    }),
    privacy: new FormControl<boolean>(true, {
      nonNullable: true,
      validators: [Validators.requiredTrue],
    }),
  });

  readonly formSubmitted = signal<boolean>(false);

  // Domande Frequenti (FAQ)
  readonly faqs: FaqItem[] = [
    {
      q: 'Come funzionano i nuovi showroom di Monopoli e Mola di Bari?',
      a: 'Nei nostri showroom dedicati agli studenti universitari puoi toccare con mano tutti i campionari di carte pregiate e rivestimenti (similpelle incisa, seta, velluto, tela), configurare l’ordine della tua tesi e concordare il ritiro vicino alla tua città o all’università, senza recarti a Ostuni.',
    },
    {
      q: 'Posso inviare i file per la stampa direttamente via WhatsApp o Email?',
      a: 'Certamente! Puoi inviare i tuoi file PDF o le bozze su WhatsApp al numero 391 7972545 oppure via email a sudpenostuni@gmail.com. Ti confermeremo la presa in carico e ti avviseremo appena le stampe saranno pronte per il ritiro o la spedizione.',
    },
    {
      q: 'Quali sono i tempi di stampa e rilegatura per le tesi di laurea?',
      a: 'Garantiamo la stampa e rilegatura professionale completa in 24/48 ore con altissima qualità tipografica. Per consegne particolarmente urgenti concordiamo la lavorazione immediata su WhatsApp al 391 7972545.',
    },
    {
      q: 'Quali sono gli orari della sede centrale di Ostuni?',
      a: 'La sede centrale di Ostuni (Via Cavalieri di Vittorio Veneto 56) è aperta dal Lunedì al Sabato dalle 08:30 alle 13:00 e dalle 16:30 alle 20:00 (il Giovedì pomeriggio è chiusa per riposo infrasettimanale). Gli showroom di Monopoli e Mola sono attivi dal Lunedì al Venerdì dalle 17:00.',
    },
    {
      q: 'Quali servizi di copisteria e cartoleria offrite a Ostuni?',
      a: 'Presso la sede centrale trovi fotocopie e stampe digitali B/N e colore ad alta velocità, scansioni e invio mail, rilegature a spirale e brossura, plastificazioni A6-A3, timbri personalizzati, plotter grandi formati CAD e cartoleria dei migliori marchi (Seven, Invicta, Comix, Eastpak, Pilot, Stabilo).',
    },
  ];

  // Calcolo dinamico orario e stato apertura per la sede di Ostuni
  readonly ostuniStoreStatus = computed<{ isOpen: boolean; label: string; details: string }>(() => {
    const now = new Date();
    const day = now.getDay(); // 0 = dom, 1 = lun, ..., 4 = gio, 6 = sab
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const currentMin = hours * 60 + minutes;

    if (day === 0) {
      return {
        isOpen: false,
        label: 'Chiuso oggi (Domenica)',
        details: 'Riapre Lunedì alle 08:30. Il servizio WhatsApp 391 7972545 resta sempre attivo per messaggi.',
      };
    }

    if (day === 4 && currentMin >= 13 * 60) {
      return {
        isOpen: false,
        label: 'Chiuso (Giovedì pomeriggio)',
        details: 'Riapre Venerdì mattina alle 08:30.',
      };
    }

    const morningOpen = 8 * 60 + 30;
    const morningClose = 13 * 60;
    const afternoonOpen = 16 * 60 + 30;
    const afternoonClose = 20 * 60;

    if (currentMin >= morningOpen && currentMin < morningClose) {
      return {
        isOpen: true,
        label: 'Aperto adesso ad Ostuni',
        details: 'Orario mattutino fino alle 13:00 (Riapre alle 16:30).',
      };
    }

    if (currentMin >= morningClose && currentMin < afternoonOpen) {
      return {
        isOpen: false,
        label: 'Pausa pranzo',
        details: 'Riapre alle 16:30 fino alle 20:00.',
      };
    }

    if (currentMin >= afternoonOpen && currentMin < afternoonClose) {
      return {
        isOpen: true,
        label: 'Aperto adesso ad Ostuni',
        details: 'Orario pomeridiano fino alle 20:00.',
      };
    }

    return {
      isOpen: false,
      label: 'Chiuso adesso',
      details: 'Riapre domani mattina alle 08:30. WhatsApp sempre attivo al 391 7972545.',
    };
  });

  // Metodo centralizzato di selezione sede: sincronizza switch, mappa, riquadro SEO e modulo contatti
  selectLocation(loc: 'all' | 'ostuni' | 'monopoli' | 'mola'): void {
    this.selectedLocationTab.set(loc);

    // Se si seleziona una sede specifica, sincronizza anche il modulo contatti
    if (loc !== 'all') {
      this.contactForm.controls.preferredLocation.setValue(loc);
    }
  }

  // Copia indirizzo negli appunti
  async copyToClipboard(text: string, label: string): Promise<void> {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        this.triggerToast(`Indirizzo ${label} copiato! Incollalo nel navigatore`);
      } else {
        this.triggerToast(`Indirizzo: ${text}`);
      }
    } catch {
      this.triggerToast(`Indirizzo: ${text}`);
    }
  }

  // Invio diretto via WhatsApp formattato
  sendViaWhatsApp(): void {
    const val = this.contactForm.getRawValue();

    const locationLabels: Record<string, string> = {
      ostuni: 'Sede Centrale - Ostuni (Via Cavalieri di Vittorio Veneto)',
      monopoli: 'Showroom Tesi - Monopoli (Via Aurelio Sereno)',
      mola: 'Showroom Tesi - Mola di Bari (Piazza Eroi del Mare)',
    };

    const serviceLabels: Record<string, string> = {
      tesi: 'Stampa & Rilegatura Tesi di Laurea',
      stampe: 'Stampe da file e Centro Copie',
      grafica: 'Volantini, Locandine, Biglietti da Visita',
      cartoleria: 'Cartoleria, Zaini o Forniture',
      altro: 'Altra richiesta / Informazioni generali',
    };

    const locationName = locationLabels[val.preferredLocation] || 'Sede Ostuni';
    const serviceName = serviceLabels[val.serviceType] || val.serviceType;

    let text = `👋 *Richiesta Contatto SUDPEN (da sudpen.weebly.com)*\n\n`;
    text += `👤 *Nome:* ${val.fullName || 'Cliente'}\n`;
    if (val.contactMethod) {
      text += `📞 *Recapito:* ${val.contactMethod}\n`;
    }
    text += `📍 *Sede di interesse:* ${locationName}\n`;
    text += `📋 *Servizio:* ${serviceName}\n`;
    if (val.message) {
      text += `💬 *Messaggio:* ${val.message}\n`;
    }

    const encoded = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/393917972545?text=${encoded}`;
    if (typeof window !== 'undefined') {
      window.open(whatsappUrl, '_blank');
    }
    this.formSubmitted.set(true);
    this.triggerToast('Messaggio WhatsApp preparato con successo!');
  }

  // Invio richiesta form
  submitForm(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.triggerToast('Compila i campi obbligatori per procedere');
      return;
    }
    this.formSubmitted.set(true);
    this.triggerToast('Richiesta registrata! Ti ricontatteremo a breve.');
  }

  // Reset del modulo per una nuova richiesta
  resetForm(): void {
    const currentLoc = this.selectedLocationTab();
    this.contactForm.reset({
      fullName: '',
      contactMethod: '',
      preferredLocation: currentLoc === 'all' ? 'ostuni' : currentLoc,
      serviceType: 'tesi',
      message: '',
      privacy: true,
    });
    this.formSubmitted.set(false);
  }

  // Gestione Toast Notifiche
  triggerToast(msg: string): void {
    this.toastMessage.set(msg);
    setTimeout(() => {
      this.toastMessage.set(null);
    }, 4000);
  }

  dismissToast(): void {
    this.toastMessage.set(null);
  }

  // Toggle FAQ
  toggleFaq(index: number): void {
    this.activeFaq.update((curr) => (curr === index ? null : index));
  }
}
