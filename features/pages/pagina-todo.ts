import { expect, type Locator, type Page } from "playwright/test";
import { configurazione } from "../support/configurazione";

export class PaginaTodo {
  private readonly campoNuovaAttivita: Locator;
  private readonly elementiAttivita: Locator;
  private readonly pulsanteEliminaCompletate: Locator;

  constructor(private readonly pagina: Page) {
    this.campoNuovaAttivita = pagina.getByPlaceholder("What needs to be done?");
    this.elementiAttivita = pagina.locator(".todo-list").getByRole("listitem");
    this.pulsanteEliminaCompletate = pagina.getByRole("button", {
      name: "Clear completed"
    });
  }

  async apri(): Promise<void> {
    await this.pagina.goto(configurazione.urlBase);
    await expect(this.campoNuovaAttivita).toBeVisible();
  }

  async aggiungiAttivita(descrizione: string): Promise<void> {
    await this.campoNuovaAttivita.fill(descrizione);
    await this.campoNuovaAttivita.press("Enter");
  }

  async completaAttivita(descrizione: string): Promise<void> {
    await this.rigaAttivita(descrizione).getByRole("checkbox").check();
  }

  async riapriAttivita(descrizione: string): Promise<void> {
    await this.rigaAttivita(descrizione).getByRole("checkbox").uncheck();
  }

  async eliminaAttivita(descrizione: string): Promise<void> {
    const riga = this.rigaAttivita(descrizione);
    await riga.hover();
    await riga.getByRole("button", { name: "Delete" }).click();
  }

  async eliminaAttivitaCompletate(): Promise<void> {
    await this.pulsanteEliminaCompletate.click();
  }

  async filtraPer(filtro: "All" | "Active" | "Completed"): Promise<void> {
    await this.pagina.getByRole("link", { name: filtro, exact: true }).click();
  }

  async verificaAttivitaVisibile(descrizione: string): Promise<void> {
    await expect(this.rigaAttivita(descrizione)).toBeVisible();
  }

  async verificaAttivitaAssente(descrizione: string): Promise<void> {
    await expect(this.rigaAttivita(descrizione)).toHaveCount(0);
  }

  async verificaNumeroAttivita(numero: number): Promise<void> {
    await expect(this.elementiAttivita).toHaveCount(numero);
  }

  async verificaAttivitaCompletata(descrizione: string): Promise<void> {
    await expect(this.rigaAttivita(descrizione).getByRole("checkbox")).toBeChecked();
  }

  async verificaAttivitaAttiva(descrizione: string): Promise<void> {
    await expect(this.rigaAttivita(descrizione).getByRole("checkbox")).not.toBeChecked();
  }

  async verificaFiltroAttivo(filtro: "All" | "Active" | "Completed"): Promise<void> {
    await expect(this.pagina.getByRole("link", { name: filtro, exact: true })).toHaveClass(
      /selected/
    );
  }

  private rigaAttivita(descrizione: string): Locator {
    return this.elementiAttivita.filter({ hasText: descrizione });
  }
}
