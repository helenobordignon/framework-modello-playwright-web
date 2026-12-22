# Framework QA E2E: Playwright + Cucumber

Modello di automazione E2E in TypeScript, con scenari Gherkin in italiano, Page
Object Model, isolamento per scenario e raccolta di screenshot e trace in caso
di errore.

## Prerequisiti

- Node.js 20.19+ (consigliato Node.js 22 LTS)
- npm
- Accesso Internet al sito dimostrativo pubblico:
  <https://demo.playwright.dev/todomvc>

Docker non è necessario: ogni scenario usa un nuovo contesto browser e il sito
dimostrativo non richiede servizi locali.

## Avvio rapido

```powershell
npm install
npm run install:browsers
npm test
```

Per vedere il browser, usare `npm run test:headed`. Per eseguire soltanto gli
scenari `@smoke`, usare `npm run test:smoke`.

## Struttura

```text
features/
  attivita.feature             # Scenari Gherkin in italiano
  pages/
    pagina-todo.ts             # Page Object e locatori accessibili
  step_definitions/
    attivita.steps.ts          # Passi Cucumber riutilizzabili
  support/
    configurazione.ts          # Configurazione e validazione delle variabili
    hook.ts                    # Ciclo di vita browser, contesto e trace
    mondo.ts                   # Stato isolato per scenario
cucumber.js                    # Profili, reporter, retry e concorrenza
```

## Scenari inclusi

- Creazione di più attività tramite tastiera e verifica del contatore.
- Completamento e riapertura di un'attività.
- Filtri per attività attive e completate.
- Eliminazione singola e pulizia delle attività completate.

Le interazioni usano locator semantici (`getByRole`, `getByPlaceholder`),
assertions con attesa automatica e verifiche sullo stato visualizzato.
I contesti browser separati impediscono che i dati di uno scenario influenzino
un altro; non si dipende da dati preesistenti.

## Configurazione

Copiare `.env.example` in `.env` e personalizzare i valori necessari:

| Variabile               | Default                               | Descrizione                                      |
| ----------------------- | ------------------------------------- | ------------------------------------------------ |
| `BASE_URL`              | `https://demo.playwright.dev/todomvc` | URL dell'applicazione                            |
| `HEADLESS`              | `true`                                | Esecuzione senza interfaccia grafica             |
| `HEADED`                | —                                     | Impostare `true` per aprire il browser           |
| `SLOW_MO`               | `0`                                   | Ritardo in millisecondi tra le azioni            |
| `DEFAULT_TIMEOUT_MS`    | `10000`                               | Timeout predefinito degli step e delle assertion |
| `NAVIGATION_TIMEOUT_MS` | `30000`                               | Timeout massimo delle navigazioni                |

Le variabili numeriche e booleane non valide generano un errore esplicito
all'avvio. Il file `.env` è ignorato da Git; caricare le variabili nell'ambiente
prima di avviare Cucumber.

## Comandi di qualità

```powershell
npm test                  # Tutti gli scenari
npm run test:smoke         # Solo scenari smoke
npm run test:parallel      # Quattro worker
npm run test:headed        # Browser visibile
npm run check-types        # Verifica TypeScript
npm run lint               # Analisi statica
npm run format:check       # Verifica formattazione
```

La suite usa due worker, un retry per i fallimenti transitori e produce report
JSON e HTML in `reports/`. Quando uno scenario fallisce, il report Cucumber
include uno screenshot e viene salvata la trace Playwright in
`test-results/traces/`; aprirla con `npx playwright show-trace <file.zip>`.

## Convenzioni per estendere il framework

1. Descrivere comportamenti osservabili nel file `.feature`, non dettagli
   d'implementazione.
2. Riutilizzare step semantici oppure aggiungerne di nuovi in
   `step_definitions/`.
3. Mantenere selettori e interazioni nel Page Object; esporre azioni e verifiche
   con nomi italiani coerenti.
4. Evitare pause fisse: preferire locator e assertions con attesa automatica.
5. Creare un contesto browser indipendente per scenario; non condividere stato.
6. Usare tag Cucumber (`@smoke`, `@regression`, `@crud`) per selezionare le suite.
7. Conservare screenshot e trace soltanto per gli scenari falliti.

I metodi, le classi, gli step, gli scenari e i commenti scritti in questo
template sono in italiano; i nomi delle API Playwright e degli strumenti
restano quelli definiti dalle rispettive librerie.
