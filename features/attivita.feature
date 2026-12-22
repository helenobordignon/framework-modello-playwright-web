# language: it

Funzionalità: Gestione delle attività con TodoMVC
  Come utente dell'applicazione
  Voglio organizzare le mie attività
  Per seguire il lavoro ancora da completare

  @smoke @crud
  Scenario: Creazione di attività con il tasto Invio
    Dato che apro l'applicazione TodoMVC
    Quando aggiungo l'attività "Preparare il piano di test"
    E aggiungo l'attività "Verificare i risultati"
    Allora vedo 2 attività
    E l'attività "Preparare il piano di test" è visibile
    E il filtro "All" è selezionato

  @crud
  Scenario: Completamento e riapertura di un'attività
    Dato che apro l'applicazione TodoMVC
    Quando aggiungo l'attività "Rivedere i casi di test"
    E completo l'attività "Rivedere i casi di test"
    Allora l'attività "Rivedere i casi di test" risulta completata
    Quando riapro l'attività "Rivedere i casi di test"
    Allora l'attività "Rivedere i casi di test" risulta attiva

  @regression
  Scenario: Filtraggio delle attività attive e completate
    Dato che apro l'applicazione TodoMVC
    Quando aggiungo l'attività "Preparare i dati"
    E aggiungo l'attività "Eseguire la regressione"
    E completo l'attività "Preparare i dati"
    E seleziono il filtro "Active"
    Allora l'attività "Eseguire la regressione" è visibile
    E l'attività "Preparare i dati" non è presente
    E il filtro "Active" è selezionato
    Quando seleziono il filtro "Completed"
    Allora l'attività "Preparare i dati" è visibile
    E l'attività "Eseguire la regressione" non è presente

  @regression @crud
  Scenario: Eliminazione di un'attività e pulizia delle attività completate
    Dato che apro l'applicazione TodoMVC
    Quando aggiungo l'attività "Attività da eliminare"
    E elimino l'attività "Attività da eliminare"
    Allora vedo 0 attività
    Quando aggiungo l'attività "Attività completata"
    E completo l'attività "Attività completata"
    E elimino tutte le attività completate
    Allora l'attività "Attività completata" non è presente
    E vedo 0 attività
