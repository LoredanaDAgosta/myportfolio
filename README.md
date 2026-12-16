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

Il progetto è pubblicato su **Vercel** con `main` come ramo di produzione. Le pull request generano un’anteprima per rivedere le modifiche prima del merge. Web Analytics è configurato per la produzione.
