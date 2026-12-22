import { World, setWorldConstructor, type IWorldOptions } from "@cucumber/cucumber";
import type { BrowserContext, Page } from "playwright";
import { PaginaTodo } from "../pages/pagina-todo";

export class MondoTest extends World {
  contesto?: BrowserContext;
  pagina?: Page;
  paginaTodo?: PaginaTodo;
  percorsoTraccia?: string;

  constructor(opzioni: IWorldOptions) {
    super(opzioni);
  }

  richiediPagina(): Page {
    if (!this.pagina) {
      throw new Error("La pagina non è stata inizializzata per questo scenario.");
    }

    return this.pagina;
  }

  richiediPaginaTodo(): PaginaTodo {
    if (!this.paginaTodo) {
      throw new Error("Il Page Object non è stato inizializzato per questo scenario.");
    }

    return this.paginaTodo;
  }
}

setWorldConstructor(MondoTest);
