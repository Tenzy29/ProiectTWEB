# Utilizarea inteligentei artificiale

## 1. Instrumente utilizate

| Instrument | Scop |
|------------|------|
| ChatGPT | Explicarea conceptelor, analiza cerintelor si proiectarea aplicatiei |
| Codex | Inspectarea codului, verificarea implementarii si identificarea erorilor |

## 2. Modalitatea de lucru

Instrumentele AI au fost utilizate pentru:

- Analizarea specificatiilor proiectului.
- Explicarea tehnologiilor utilizate.
- Identificarea cerintelor functionale si nefunctionale.
- Proiectarea modelului relational.
- Analizarea alternativelor arhitecturale.
- Propunerea si verificarea fragmentelor de cod.
- Identificarea si explicarea erorilor.
- Sprijinirea redactarii documentatiei.
- Planificarea testelor automate.

Responsabilitatea pentru intelegerea, implementarea si
verificarea solutiei apartine membrilor echipei.

## 3. Caz tehnic - Prevenirea importurilor duplicate

Student: Ionita Alexandru

### Cerinta

Acelasi import identificat unic nu trebuie aplicat
de doua ori pentru acelasi utilizator.

### Interventia agentului AI

Agentul a propus utilizarea unei amprente SHA-256 a
continutului fisierului si a unei constrangeri de
unicitate compuse pe coloanele userId si fileHash.

### Inspectie si analiza

A fost analizata posibilitatea utilizarii unei constrangeri
UNIQUE doar pentru userId sau doar pentru fileHash.

O constrangere aplicata exclusiv pe userId ar permite
un singur import pentru fiecare utilizator.

O constrangere aplicata exclusiv pe fileHash ar impiedica
doi utilizatori diferiti sa importe acelasi continut.

### Solutia propusa

Utilizarea constrangerii UNIQUE(userId, fileHash)
pentru identificarea unica a unui import in cadrul
contului unui utilizator.

### Verificare planificata

- Incarcarea aceluiasi fisier de doua ori.
- Incarcarea unui fisier identic cu nume diferit.
- Incarcarea aceluiasi fisier de catre doi utilizatori diferiti.
- Trimiterea simultana a doua importuri identice.

### Rezultat M1

Solutia a fost analizata si inclusa in modelul relational.
Implementarea si verificarea experimentala vor fi realizate
in etapa M2.

## 4. Caz tehnic - Depanarea unui endpoint dinamic

Student: Ionita Alexandru

### Cerinta

Implementarea unui endpoint GET care returneaza
informatii despre un import identificat prin URL.

### Interventia agentului AI

Agentul a explicat utilizarea parametrilor dinamici
din Express si a propus verificarea endpointului cu
identificatori diferiti.

### Defect identificat

Implementarea initiala utiliza variabila id fara
declararea acesteia.

Serverul returna HTTP 500 si eroarea:

ReferenceError: id is not defined

### Remediere

Parametrul a fost preluat din obiectul req.params,
prin expresia req.params.id.

### Verificare

| Cerere | Rezultat |
|--------|----------|
| GET /api/imports/25 | HTTP 200, id = 25 |
| GET /api/imports/87 | HTTP 200, id = 87 |

### Rezultat

Endpointul returneaza corect identificatorul transmis
prin URL.

In etapa M1, statusul si progresul sunt valori simulate.
Integrarea cu baza de date va fi realizata in M2.

## 5. Limite si responsabilitate

Sugestiile generate de instrumentele AI necesita
verificare prin inspectarea codului, rularea aplicatiei
si executarea testelor.

Documentul va fi actualizat pe parcursul etapelor M2 si M3,
inclusiv cu rezultatele verificarilor si contributiile
individuale ale celorlalti membri ai echipei.