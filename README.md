# Portfolio - LD

Un portfolio bilingue dedicato allo **sviluppo frontend** e al **supporto IT**. Le schede raccontano il contesto, il mio contributo e il risultato di progetti web e mobile. Una sezione dedicata al supporto IT raccoglie esperienze di assistenza a logistica, negozi e agenti.

Puoi partire da una competenza, come Angular, Ionic o Astro, e vedere in quali progetti l’ho usata.

[Esplora il portfolio in italiano](https://myportfolio-nine-gamma-85.vercel.app/) · [Explore the portfolio in English](https://myportfolio-nine-gamma-85.vercel.app/en/)

> **English summary** — A bilingual portfolio covering frontend development and IT support, with project case studies you can browse by skill.

## Come è fatto

Il sito usa **Astro 5, TypeScript e CSS**. Astro genera pagine statiche per l’italiano (`/`) e l’inglese (`/en/`). Un piccolo script gestisce il filtro delle schede, mentre il layout si adatta a telefono, tablet e desktop.

| File | Cosa contiene |
| --- | --- |
| [src/content/portfolio.ts](src/content/portfolio.ts) | Schede dei progetti, traduzioni e competenze usate dal filtro |
| [src/components/Portfolio.astro](src/components/Portfolio.astro) | Struttura delle pagine, presentazione e testi sul supporto IT |
| [src/styles/site.css](src/styles/site.css) | Stili, layout e icone |
| [src/content/contact.ts](src/content/contact.ts) | Lettura del nome e dei contatti dalla configurazione |

## Avvio in locale

Servono **Node.js 24** e **npm**. Dopo aver scaricato il repository, apri un terminale nella sua cartella ed esegui:

```sh
npm ci
npm run dev
```

Apri [localhost:4321](http://localhost:4321). Cambia lingua dal menu e prova a filtrare le schede per **Astro** per trovare MonFarm e il portfolio stesso.

Per controllare la versione generata per la pubblicazione, esegui `npm run build` e poi `npm run preview`.

## Configurazione e deploy

Puoi avviare il sito con i dati di esempio. Per personalizzarlo, aggiungi le variabili al file locale `.env` oppure in **Settings → Environment Variables** su Vercel.

| Variabile | Valore |
| --- | --- |
| `PORTFOLIO_NAME` | Nome da mostrare |
| `PORTFOLIO_EMAIL` | Email di contatto |
| `PORTFOLIO_LINKEDIN` | URL del profilo LinkedIn |
| `PORTFOLIO_GITHUB` | URL del profilo GitHub, usato anche per il link alla repository del portfolio |
| `PORTFOLIO_MONFARM_CODE` | URL del repository di MonFarm |

I valori configurati possono apparire nelle pagine generate. Dopo averli aggiornati su Vercel, avvia un nuovo deploy per applicarli.

Il progetto è pubblicato su **Vercel** con `main` come ramo di produzione. Le pull request generano un’anteprima per rivedere le modifiche prima del merge. Web Analytics è configurato per la produzione.
