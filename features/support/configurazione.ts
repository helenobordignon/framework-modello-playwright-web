import "dotenv/config";

interface Configurazione {
  urlBase: string;
  modalitaHeadless: boolean;
  rallentamentoMs: number;
  timeoutPredefinitoMs: number;
  timeoutNavigazioneMs: number;
}

function leggiNumero(nome: string, valorePredefinito: number): number {
  const valore = process.env[nome];

  if (valore === undefined) {
    return valorePredefinito;
  }

  const numero = Number(valore);
  if (!Number.isFinite(numero) || numero < 0) {
    throw new Error(`La variabile ${nome} deve essere un numero non negativo.`);
  }

  return numero;
}

function leggiBooleano(nome: string, valorePredefinito: boolean): boolean {
  const valore = process.env[nome];
  if (valore === undefined) {
    return valorePredefinito;
  }

  if (["true", "1", "yes"].includes(valore.toLowerCase())) {
    return true;
  }
  if (["false", "0", "no"].includes(valore.toLowerCase())) {
    return false;
  }

  throw new Error(`La variabile ${nome} deve essere true oppure false.`);
}

function creaConfigurazione(): Configurazione {
  const urlBase = process.env.BASE_URL ?? "https://demo.playwright.dev/todomvc";

  try {
    new URL(urlBase);
  } catch {
    throw new Error(`BASE_URL non è un URL valido: ${urlBase}`);
  }

  return {
    urlBase,
    modalitaHeadless: process.env.HEADED === "true" ? false : leggiBooleano("HEADLESS", true),
    rallentamentoMs: leggiNumero("SLOW_MO", 0),
    timeoutPredefinitoMs: leggiNumero("DEFAULT_TIMEOUT_MS", 10000),
    timeoutNavigazioneMs: leggiNumero("NAVIGATION_TIMEOUT_MS", 30000)
  };
}

export const configurazione = creaConfigurazione();
