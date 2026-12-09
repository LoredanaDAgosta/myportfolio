# Portfolio professionale

Portfolio bilingue in Astro. Italiano su `/`, inglese su `/en/`.

## Sviluppo locale

Usa Node 24 e npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Le schede bilingui e le competenze dei progetti sono in `src/content/portfolio.ts`. Presentazione e contatti sono in `src/components/Portfolio.astro` e `src/content/contact.ts`. Mantieni generici i riferimenti alle esperienze aziendali. Verifica entrambe le lingue quando aggiorni i contenuti.

## Dati del sito

Il sito usa un nome e una mail di esempio in assenza di configurazione. Per la versione personale, imposta queste variabili in Vercel, in **Settings → Environment Variables**. Per provarle in locale, puoi usare un file `.env` nella radice, già escluso da Git.

| Variabile | Valore |
| --- | --- |
| `PORTFOLIO_NAME` | Nome e cognome da mostrare |
| `PORTFOLIO_EMAIL` | Indirizzo email da mostrare |
| `PORTFOLIO_LINKEDIN` | URL del profilo LinkedIn |
| `PORTFOLIO_GITHUB` | URL del profilo GitHub |
| `PORTFOLIO_MONFARM_CODE` | URL del repository pubblico MonFarm |

Questi valori, se impostati, sono visibili ai visitatori delle pagine generate. Le modifiche richiedono una nuova build.

## GitHub e Vercel

Crea un branch per la modifica, esegui `npm run build` e apri una pull request verso `main`. Nel progetto Vercel collega questo repository con preset Astro, Node 24 e branch di produzione `main`. Usa il link di anteprima della pull request per provare le modifiche anche da telefono. Web Analytics è configurato per la produzione e va attivato nel progetto Vercel.

Quando il dominio sarà disponibile, aggiungilo in Vercel e imposta i record DNS indicati dalla dashboard.
