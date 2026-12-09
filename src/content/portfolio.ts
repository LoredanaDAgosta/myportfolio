import { identity } from './contact';

export type Language = 'it' | 'en';
type Translation = { title: string; intro: string; work: string; outcome: string };

export const projects: {
  id: string;
  tags: string[];
  color: string;
  symbol: string;
  it: Translation;
  en: Translation;
  links?: { label: string; url: string }[];
}[] = [
  {
    id: 'commercial',
    tags: ['Angular', 'TypeScript', 'PrimeNG', 'Angular Material'],
    color: 'lime',
    symbol: '▦',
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
    color: 'pink',
    symbol: '↯',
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
    color: 'blue',
    symbol: '✳',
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
    color: 'peach',
    symbol: '◫',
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
    tags: ['Astro', 'Vercel', 'Resend', 'DNS'],
    color: 'lime',
    symbol: '✿',
    it: {
      title: 'MonFarm Experience',
      intro: 'Il sito che ho realizzato per aiutare un’amica a portare online il suo progetto.',
      work: 'Ho sviluppato le pagine in Astro e seguito la pubblicazione su Vercel, dalla configurazione del dominio al controllo del sito online. Ho collegato il modulo di contatto a Resend con una funzione serverless e configurato la sitemap e Vercel Web Analytics.',
      outcome: 'Il progetto ha un sito pubblico e un canale diretto per le richieste di informazioni.',
    },
    en: {
      title: 'MonFarm Experience',
      intro: 'A website I built to help a friend bring her project online.',
      work: 'I built the pages with Astro and handled the Vercel deployment, from setting up the domain to checking the live site. I connected the contact form to Resend through a serverless function and configured the sitemap and Vercel Web Analytics.',
      outcome: 'The project has a public website and a direct way for visitors to get in touch.',
    },
    links: identity.monfarmCode ? [{ label: 'GitHub', url: identity.monfarmCode }] : undefined,
  },
  {
    id: 'portfolio',
    tags: ['Astro', 'TypeScript', 'CSS', 'GitHub', 'Vercel'],
    color: 'blue',
    symbol: '✦',
    it: {
      title: 'Portfolio professionale',
      intro: 'Un sito bilingue per esplorare i miei progetti e il mio percorso nel supporto IT.',
      work: 'Il sito è realizzato in Astro e raccoglie testi in italiano e inglese, schede di progetto e filtri per competenza. Il layout si adatta a telefono, tablet e desktop. Le modifiche passano da pull request su GitHub e si possono provare in anteprima su Vercel.',
      outcome: 'Chi visita il sito può partire da una competenza e trovare i progetti in cui l’ho usata.',
    },
    en: {
      title: 'Professional portfolio',
      intro: 'A bilingual site for exploring my projects and IT support experience.',
      work: 'The site uses Astro for English and Italian pages, project case studies and skill filters. The layout adapts to phones, tablets and desktops. Changes go through GitHub pull requests and can be tested in Vercel previews.',
      outcome: 'Visitors can choose a skill and find the projects where I used it.',
    },
    links: identity.portfolioCode ? [{ label: 'GitHub', url: identity.portfolioCode }] : undefined,
  },
];
