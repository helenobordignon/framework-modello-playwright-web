import { Given, When, Then } from "@cucumber/cucumber";
import { MondoTest } from "../support/mondo";

Given("che apro l'applicazione TodoMVC", async function (this: MondoTest): Promise<void> {
  await this.richiediPaginaTodo().apri();
});

When(
  "aggiungo l'attività {string}",
  async function (this: MondoTest, descrizione: string): Promise<void> {
    await this.richiediPaginaTodo().aggiungiAttivita(descrizione);
  }
);

When(
  "completo l'attività {string}",
  async function (this: MondoTest, descrizione: string): Promise<void> {
    await this.richiediPaginaTodo().completaAttivita(descrizione);
  }
);

When(
  "riapro l'attività {string}",
  async function (this: MondoTest, descrizione: string): Promise<void> {
    await this.richiediPaginaTodo().riapriAttivita(descrizione);
  }
);

When(
  "seleziono il filtro {string}",
  async function (this: MondoTest, filtro: "All" | "Active" | "Completed"): Promise<void> {
    await this.richiediPaginaTodo().filtraPer(filtro);
  }
);

When(
  "elimino l'attività {string}",
  async function (this: MondoTest, descrizione: string): Promise<void> {
    await this.richiediPaginaTodo().eliminaAttivita(descrizione);
  }
);

When("elimino tutte le attività completate", async function (this: MondoTest): Promise<void> {
  await this.richiediPaginaTodo().eliminaAttivitaCompletate();
});

Then(
  "l'attività {string} è visibile",
  async function (this: MondoTest, descrizione: string): Promise<void> {
    await this.richiediPaginaTodo().verificaAttivitaVisibile(descrizione);
  }
);

Then(
  "l'attività {string} non è presente",
  async function (this: MondoTest, descrizione: string): Promise<void> {
    await this.richiediPaginaTodo().verificaAttivitaAssente(descrizione);
  }
);

Then(
  "l'attività {string} risulta completata",
  async function (this: MondoTest, descrizione: string): Promise<void> {
    await this.richiediPaginaTodo().verificaAttivitaCompletata(descrizione);
  }
);

Then(
  "l'attività {string} risulta attiva",
  async function (this: MondoTest, descrizione: string): Promise<void> {
    await this.richiediPaginaTodo().verificaAttivitaAttiva(descrizione);
  }
);

Then("vedo {int} attività", async function (this: MondoTest, numero: number): Promise<void> {
  await this.richiediPaginaTodo().verificaNumeroAttivita(numero);
});

Then(
  "il filtro {string} è selezionato",
  async function (this: MondoTest, filtro: "All" | "Active" | "Completed"): Promise<void> {
    await this.richiediPaginaTodo().verificaFiltroAttivo(filtro);
  }
);
