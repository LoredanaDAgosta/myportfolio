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
      work: 'Ho contribuito alla migrazione da Vue ad Angular 17. Con il team ho intervistato gli utenti, riprogettato i flussi commerciali e coordinato con il backend l’integrazione delle API. Sul frontend ho lavorato a tabelle con filtri avanzati e viste differenziate per ruolo.',
      outcome: 'Il nuovo frontend ha reso più rapida la navigazione e ridotto i passaggi in alcune operazioni quotidiane del team commerciale.',
    },
    en: {
      title: 'Sales management platform',
      intro: 'User interviews informed faster interfaces for managing customers, products and orders.',
      work: 'I contributed to the migration from Vue to Angular 17. I interviewed users with the team, redesigned sales workflows and coordinated API integration with backend developers. My frontend work included tables with advanced filtering and role-specific views.',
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
      work: 'Ho ricostruito il frontend con Angular 17, mantenendo l’interfaccia familiare. Ho valutato alternative ai plugin obsoleti e lavorato sui controlli di comunicazione tra telefono e dispositivo. Ho preparato le configurazioni per Android e iOS.',
      outcome: 'Il mio contributo si è concluso durante la fase finale dello sviluppo, dopo la preparazione delle configurazioni per la pubblicazione.',
    },
    en: {
      title: 'Bluetooth mobile app',
      intro: 'An Ionic frontend rebuilt from scratch, with a familiar interface and updated integrations.',
      work: 'I rebuilt the frontend with Angular 17 while keeping the interface familiar. I evaluated replacements for legacy plugins, worked on communication checks between the phone and the device, and prepared the Android and iOS release configurations.',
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
      work: 'Ho sviluppato il frontend del configuratore con anteprime delle opzioni e generazione delle istruzioni di stampa. Ho lavorato anche alla registrazione, con validazione dei dati e confronto con il team backend sulle API.',
      outcome: 'Le istruzioni corrispondevano alla configurazione scelta e si potevano stampare dal portale.',
    },
    en: {
      title: 'Portal with a configurator',
      intro: 'A guided flow from configuration to preview and printable instructions.',
      work: 'I built the configurator frontend with previews of the selected options and generated print instructions. I also worked on account registration, including input validation and API coordination with backend developers.',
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
      work: 'Ho riprogettato in autonomia il frontend e collaborato con il backend per integrare le API. Ho curato le viste per dipendenti e HR, con gestione delle richieste, report esportabili e notifiche via email.',
      outcome: 'Il portale ha ripreso lo stile degli altri applicativi e ha raccolto richieste e report in un solo punto.',
    },
    en: {
      title: 'HR portal',
      intro: 'One interface for leave, time off and overtime requests.',
      work: 'I redesigned the frontend independently and worked with backend developers to integrate the APIs. I built views for employees and HR, covering requests, exportable reports and email notifications.',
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
      work: 'Ho sviluppato il sito in Astro, gestito il dominio e la pubblicazione su Vercel e integrato Resend per ricevere le richieste dal modulo di contatto.',
      outcome: 'Il progetto ha un sito pubblico e un canale diretto per le richieste di informazioni.',
    },
    en: {
      title: 'MonFarm Experience',
      intro: 'A website I built to help a friend bring her project online.',
      work: 'I developed the site with Astro, managed the domain and Vercel deployment, and integrated Resend to receive enquiries from the contact form.',
      outcome: 'The project has a public website and a direct way for visitors to get in touch.',
    },
    links: [
      { label: 'monfarmexperience.it', url: 'https://monfarmexperience.it' },
      ...(identity.monfarmCode ? [{ label: 'GitHub', url: identity.monfarmCode }] : []),
    ],
  },
];
