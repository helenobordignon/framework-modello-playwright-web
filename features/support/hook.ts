import { After, AfterAll, Before, BeforeAll, Status, setDefaultTimeout } from "@cucumber/cucumber";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium, type Browser } from "playwright";
import { configurazione } from "./configurazione";
import { MondoTest } from "./mondo";
import { PaginaTodo } from "../pages/pagina-todo";

let browser: Browser;

setDefaultTimeout(configurazione.timeoutPredefinitoMs);

BeforeAll(async function (): Promise<void> {
  browser = await chromium.launch({
    headless: configurazione.modalitaHeadless,
    slowMo: configurazione.rallentamentoMs
  });
});

Before(async function (this: MondoTest): Promise<void> {
  this.contesto = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    acceptDownloads: true
  });
  this.pagina = await this.contesto.newPage();
  this.pagina.setDefaultNavigationTimeout(configurazione.timeoutNavigazioneMs);
  this.paginaTodo = new PaginaTodo(this.richiediPagina());

  // La trace conserva snapshot e sorgenti per diagnosticare gli errori intermittenti.
  await this.contesto.tracing.start({
    screenshots: true,
    snapshots: true,
    sources: true
  });
});

After(async function (this: MondoTest, scenario): Promise<void> {
  if (!this.contesto || !this.pagina) {
    return;
  }

  const scenarioFallito = scenario.result?.status === Status.FAILED;
  if (scenarioFallito) {
    const screenshot = await this.pagina.screenshot({ fullPage: true });
    await this.attach(screenshot, "image/png");

    const cartellaTracce = path.resolve("test-results", "traces");
    await mkdir(cartellaTracce, { recursive: true });
    const identificatore = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    this.percorsoTraccia = path.join(cartellaTracce, `${identificatore}.zip`);
    await this.contesto.tracing.stop({ path: this.percorsoTraccia });
    await this.attach(`Traccia Playwright salvata in ${this.percorsoTraccia}`, "text/plain");
  } else {
    await this.contesto.tracing.stop();
  }

  await this.contesto.close();
});

AfterAll(async function (): Promise<void> {
  await browser?.close();
});
