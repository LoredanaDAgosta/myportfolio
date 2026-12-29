import { identity } from './contact';

export type Language = 'it' | 'en';
type Translation = { title: string; intro: string; work: string; outcome: string };

export const projects: {
  id: string;
  tags: string[];
  it: Translation;
  en: Translation;
  links?: { label: string; url: string }[];
}[] = [
  {
    id: 'commercial',
    tags: ['Angular', 'TypeScript', 'PrimeNG', 'Angular Material'],
    it: {
      title: 'Gestionale commerciale',
      intro: 'Dal confronto con gli utenti a interfacce più veloci per gestire clienti, articoli e ordini.',
      work: 'Con il team ho intervistato gli utenti e riprogettato il frontend del gestionale, passando da Vue e Vuetify ad Angular 17, PrimeNG e Angular Material. Ho lavorato con il backend per integrare le API dei flussi commerciali. Sul frontend ho contribuito alle tabelle con filtri avanzati, alle viste per ruolo, al cambio di contesto tra sedi e alla revisione della messaggistica interna.',
      outcome: 'Il nuovo frontend ha reso più rapida la navigazione e ridotto i passaggi in alcune operazioni quotidiane del team commerciale.',
    },
    en: {
      title: 'Sales management platform',
      intro: 'User interviews informed faster interfaces for managing customers, products and orders.',
      work: 'I interviewed users with the team and helped redesign the platform frontend, moving from Vue and Vuetify to Angular 17, PrimeNG and Angular Material. I worked with backend developers to integrate APIs for sales workflows. My frontend work included tables with advanced filters, role-specific views, switching between business units and updating internal messaging.',
      outcome: 'The new frontend improved navigation speed and reduced the number of steps in some everyday sales tasks.',
    },
  },
  {
    id: 'mobile',
    tags: ['Ionic', 'Angular', 'Bluetooth', 'Android Studio', 'Xcode'],
    it: {
      title: 'App mobile con Bluetooth',
      intro: 'Un frontend Ionic riscritto da zero, con un’interfaccia familiare e integrazioni aggiornate.',
      work: 'Ho riscritto da zero il frontend Ionic, passando da Angular 8 ad Angular 17 e mantenendo familiare l’interfaccia. Ho cercato alternative ai plugin Cordova e Capacitor obsoleti e aggiornato i controlli sulla comunicazione Bluetooth tra telefono e dispositivo. Ho preparato in Android Studio e Xcode le configurazioni per la pubblicazione su Google Play e App Store.',
      outcome: 'Il mio contributo si è concluso durante la fase finale dello sviluppo, dopo la preparazione delle configurazioni per la pubblicazione.',
    },
    en: {
      title: 'Bluetooth mobile app',
      intro: 'An Ionic frontend rebuilt from scratch, with a familiar interface and updated integrations.',
      work: 'I rebuilt the Ionic frontend from scratch, moving from Angular 8 to Angular 17 while keeping the interface familiar. I researched replacements for outdated Cordova and Capacitor plugins and updated the Bluetooth communication checks between phone and device. I prepared the Google Play and App Store release configurations in Android Studio and Xcode.',
      outcome: 'My contribution ended in the final development phase, after I prepared the release configurations.',
    },
  },
  {
    id: 'configurator',
    tags: ['Angular', 'Nebular', 'Bootstrap', 'TypeScript'],
    it: {
      title: 'Portale con configuratore',
      intro: 'Un percorso guidato dalla configurazione all’anteprima e alle istruzioni da stampare.',
      work: 'Ho lavorato al frontend di un portale Angular 12 con Nebular e Bootstrap. Per il configuratore ho sviluppato le anteprime delle opzioni e la generazione delle istruzioni da stampare. Per la registrazione ho implementato i controlli dei moduli e integrato le API per verificare se i dati erano già presenti, confrontandomi con il backend sugli endpoint documentati in Swagger.',
      outcome: 'Le istruzioni corrispondevano alla configurazione scelta e si potevano stampare dal portale.',
    },
    en: {
      title: 'Portal with a configurator',
      intro: 'A guided flow from configuration to preview and printable instructions.',
      work: 'I worked on the frontend of an Angular 12 portal using Nebular and Bootstrap. For the configurator, I built previews of the selected options and generated printable instructions. For registration, I implemented form validation and integrated APIs to check for existing records, working with backend developers on the endpoints documented in Swagger.',
      outcome: 'Users could print instructions matching their selected configuration directly from the portal.',
    },
  },
  {
    id: 'hr',
    tags: ['Angular', 'PrimeNG', 'TypeScript'],
    it: {
      title: 'Portale HR',
      intro: 'Richieste di ferie, permessi e straordinari in un’unica interfaccia.',
      work: 'Ho riprogettato in autonomia il frontend in Angular 17 e PrimeNG, mantenendo la coerenza visiva con il gestionale aziendale. Ho integrato le API con il team backend e organizzato le viste per ruolo: richieste e notifiche automatiche per i dipendenti, gestione di utenti e reparti e report esportabili in Excel e PDF per HR.',
      outcome: 'Il portale ha ripreso lo stile degli altri applicativi e ha raccolto richieste e report in un solo punto.',
    },
    en: {
      title: 'HR portal',
      intro: 'One interface for leave, time off and overtime requests.',
      work: 'I independently redesigned the frontend with Angular 17 and PrimeNG, keeping it visually consistent with the company’s management platform. I integrated APIs with backend developers and built role-specific views: requests and automatic notifications for employees, plus user and department management and Excel and PDF reports for HR.',
      outcome: 'The portal followed the same visual conventions as the other applications and brought requests and reports together in one place.',
    },
  },
  {
    id: 'monfarm',
    tags: ['Astro', 'TypeScript', 'CSS', 'GitHub', 'Vercel', 'AI', 'Resend'],
    it: {
      title: 'MonFarm Experience',
      intro: 'Un sito per presentare i ritiri di MonFarm Experience nella natura del Monferrato e raccogliere richieste di informazioni.',
      work: 'Ho sviluppato il sito con Astro e CSS e l’ho pubblicato su Vercel. Ho curato la SEO tecnica e, con il supporto di Codex, adattato il layout a tablet e desktop verificando che la versione mobile restasse invariata. Per il modulo di contatto ho creato una funzione serverless che verifica i dati e invia le richieste via email con Resend.',
      outcome: 'Chi visita il sito può esplorare le esperienze e contattare direttamente chi organizza i ritiri.',
    },
    en: {
      title: 'MonFarm Experience',
      intro: 'A website for MonFarm Experience to showcase nature retreats in the Monferrato hills and collect enquiries.',
      work: 'I built the site with Astro and CSS and deployed it on Vercel. I handled technical SEO and used Codex to adapt the layout for tablets and desktops, checking that the mobile layout stayed intact. I built a serverless function to validate contact form submissions and send enquiries by email through Resend.',
      outcome: 'Visitors can explore the retreats and contact the organisers directly.',
    },
    links: [
      { label: 'monfarmexperience.it', url: 'https://monfarmexperience.it/' },
      ...(identity.monfarmCode ? [{ label: 'GitHub', url: identity.monfarmCode }] : []),
    ],
  },
  {
    id: 'portfolio',
    tags: ['Astro', 'TypeScript', 'CSS', 'GitHub', 'Vercel', 'AI'],
    it: {
      title: 'Portfolio professionale',
      intro: 'Ho progettato questo portfolio per raccontare il mio lavoro nello sviluppo frontend e nel supporto IT.',
      work: 'Con Astro e TypeScript ho separato i contenuti delle schede dai componenti dell’interfaccia. I filtri si aggiornano automaticamente in base alle competenze che associo a ogni progetto. Con Codex ho affinato il layout mobile e la resa delle icone su smartphone e tablet.',
      outcome: 'Chi cerca una competenza può vedere subito dove l’ho applicata. Quando aggiungo un progetto, aggiorno solo i contenuti della scheda.',
    },
    en: {
      title: 'Professional portfolio',
      intro: 'I designed this portfolio to showcase my work in frontend development and IT support.',
      work: 'I used Astro and TypeScript to separate project content from interface components. The filters update automatically based on the skills I assign to each project. I used Codex to refine the mobile layout and how icons appear on phones and tablets.',
      outcome: 'Visitors can select a skill and see where I applied it. To add a project, I only need to write its case study.',
    },
    links: [
      { label: 'loredanadagosta.dev', url: 'https://www.loredanadagosta.dev/' },
      ...(identity.portfolioCode ? [{ label: 'GitHub', url: identity.portfolioCode }] : []),
    ],
  },
];
