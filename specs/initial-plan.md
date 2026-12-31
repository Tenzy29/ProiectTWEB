# Plan initial - Platforma de prelucrare si rapoarte

## 1. Descrierea proiectului

Proiectul consta in dezvoltarea unei aplicatii web care permite
magazinelor sa importe fisiere CSV ce contin date despre vanzari,
sa valideze si sa prelucreze aceste date si sa genereze rapoarte
statistice.

Aplicatia va oferi posibilitatea filtrarii datelor si vizualizarii
rezultatelor prin intermediul graficelor, oferind utilizatorilor
o imagine de ansamblu asupra vanzarilor si veniturilor pentru
a facilita luarea deciziilor comerciale.

## 2. Obiectivele aplicatiei

- Importarea datelor despre vanzari din fisiere CSV.
- Validarea datelor si identificarea randurilor invalide.
- Procesarea unui volum mare de date in fundal.
- Monitorizarea progresului si vizualizarea istoricului importurilor.
- Generarea rapoartelor statistice si vizualizarea graficelor.
- Filtrarea, sortarea si paginarea rezultatelor.
- Exportarea rapoartelor generate.

## 3. Tehnologii utilizate

| Tehnologie | Rol |
|------------|-----|
| JavaScript | Limbaj de programare utilizat pentru frontend si backend |
| Node.js | Mediu de executie JavaScript pe server |
| Express | Framework pentru dezvoltarea API-ului REST |
| React | Biblioteca pentru construirea interfetei prin componente reutilizabile |
| Vite | Instrument pentru dezvoltarea si construirea frontendului |
| Sequelize | ORM pentru interactiunea cu baza de date prin JavaScript |
| SQLite | Sistem de gestiune a bazelor de date relationale |
| Git | Sistem de control al versiunilor si colaborare |
| API curs valutar | Obtinerea cursului de schimb pentru conversia veniturilor din RON in EUR |

## 4. Actorii aplicatiei

### Utilizator (USER)

- Autentificarea in aplicatie.
- Incarcarea fisierelor CSV.
- Monitorizarea progresului propriilor importuri.
- Vizualizarea istoricului propriilor importuri.
- Vizualizarea erorilor de validare.
- Filtrarea si sortarea datelor proprii.
- Vizualizarea rapoartelor si graficelor proprii.
- Exportarea rapoartelor proprii.

### Administrator (ADMIN)

- Autentificarea in aplicatie.
- Vizualizarea listei utilizatorilor.
- Activarea si dezactivarea conturilor.
- Monitorizarea starii tuturor joburilor de import.
- Relansarea controlata a joburilor esuate.
- Vizualizarea statisticilor generale de procesare.

## 5. Functionalitati principale

### 5.1. Autentificare si autorizare

- Autentificarea utilizatorilor.
- Gestionarea accesului in functie de rol.
- Protejarea datelor fiecarui utilizator.

### 5.2. Importarea fisierelor CSV

- Incarcarea fisierelor CSV cu date despre vanzari.
- Verificarea structurii fisierului.
- Detectarea importurilor duplicate.
- Validarea individuala a randurilor.
- Salvarea randurilor valide si raportarea celor invalide.

### 5.3. Procesarea asincrona

- Crearea unui job pentru fiecare import nou.
- Procesarea fisierelor in fundal.
- Monitorizarea progresului.
- Reluarea procesarii in cazul unei intreruperi.
- Vizualizarea istoricului importurilor.

### 5.4. Rapoarte si statistici

- Calcularea veniturilor totale.
- Calcularea vanzarilor pe categorii de produse.
- Identificarea celor mai vandute produse.
- Analiza vanzarilor in functie de perioada si oras.
- Filtrarea, sortarea si paginarea rezultatelor.
- Vizualizarea datelor prin grafice.
- Exportarea rapoartelor in format CSV.
- Conversia veniturilor din RON in EUR utilizand un API extern de curs valutar.

### 5.5. Administrarea platformei

- Vizualizarea utilizatorilor.
- Activarea si dezactivarea conturilor.
- Monitorizarea joburilor de import.
- Relansarea controlata a joburilor esuate.
- Vizualizarea statisticilor generale de procesare.

## 6. Reguli de business

### 6.1. Validarea datelor

- BR-01: Fisierul incarcat trebuie sa fie in format CSV si sa respecte structura definita.
- BR-02: Campurile obligatorii nu pot fi goale.
- BR-03: Cantitatea trebuie sa fie un numar intreg pozitiv.
- BR-04: Pretul unitar trebuie sa fie un numar pozitiv.
- BR-05: Data vanzarii trebuie sa fie o data calendaristica valida.
- BR-06: Venitul unei vanzari se calculeaza prin inmultirea cantitatii cu pretul unitar.

### 6.2. Procesarea importurilor

- BR-07: Acelasi fisier nu poate fi aplicat de doua ori pentru acelasi utilizator.
- BR-08: Randurile valide sunt salvate, iar cele invalide sunt respinse si raportate.
- BR-09: Fiecare eroare de validare trebuie sa contina numarul randului si motivul respingerii.
- BR-10: Procesarea unui import trebuie sa poata fi reluata dupa o intrerupere fara duplicarea datelor.
- BR-11: Un job esuat nu poate fi afisat ca finalizat.
- BR-12: Rapoartele includ doar datele valide din importurile finalizate.

### 6.3. Accesul la date

- BR-13: Utilizatorii pot accesa doar propriile importuri si rapoarte comerciale.
- BR-14: Doar administratorii pot activa sau dezactiva conturi.
- BR-15: Administratorii pot monitoriza toate joburile de import.
- BR-16: Conturile dezactivate nu pot accesa functionalitatile protejate.

### 6.4. Conversia valutara

- BR-17: Valorile monetare sunt stocate in RON.
- BR-18: Conversia in EUR se realizeaza utilizand ultimul curs disponibil obtinut prin API, afisand data acestuia.
- BR-19: In cazul indisponibilitatii serviciului extern, rapoartele raman disponibile in RON, iar utilizatorul este informat.

## 7. Pachete arhitecturale

### 7.1. ASY - Procese asincrone

Scopul acestui pachet este procesarea fisierelor CSV de dimensiuni
mari in fundal, fara blocarea cererilor HTTP pana la finalizarea
importului.

Alternative analizate:

- Procesarea in cadrul serverului si pastrarea joburilor in memorie.
- Utilizarea unui worker separat si a unei cozi persistente in baza de date.

Solutia propusa:

Utilizarea unui worker separat care preia joburile din baza de date
si proceseaza fisierele CSV in loturi de randuri (batch-uri).

Progresul va fi salvat periodic, impreuna cu datele procesate,
pentru a permite reluarea importurilor dupa o intrerupere,
fara duplicarea datelor.

Verificari planificate:

- Procesarea a minimum 5 joburi concurente.
- Intreruperea si repornirea workerului.
- Reluarea procesarii fara duplicarea datelor.
- Tratarea joburilor esuate.
- Tratarea cererilor duplicate.

### 7.2. DBP - Interogari si volum de date

Scopul acestui pachet este gestionarea eficienta a unui volum
mare de date si optimizarea interogarilor utilizate pentru rapoarte.

Alternative analizate:

- Incarcarea datelor in memorie si prelucrarea acestora in JavaScript.
- Filtrarea, agregarea si paginarea direct in baza de date.

Solutia propusa:

Utilizarea interogarilor SQL prin Sequelize, impreuna cu indexuri
pentru coloanele utilizate frecvent in cautari, filtrari si sortari.

Verificari planificate:

- Generarea unui set reproductibil de minimum 100.000 de inregistrari.
- Analiza planurilor de interogare.
- Compararea timpilor de executie inainte si dupa indexare.
- Verificarea corectitudinii paginarii.
- Verificarea rezultatelor agregarilor.

## 8. Planificarea etapelor

### M1 - Analiza si proiectare

- [x] Initializarea repository-ului Git.
- [x] Stabilirea domeniului aplicatiei.
- [x] Identificarea tehnologiilor utilizate.
- [x] Identificarea actorilor si responsabilitatilor acestora.
- [x] Stabilirea functionalitatilor principale.
- [x] Identificarea regulilor de business.
- [x] Definirea cazurilor de utilizare si criteriilor de acceptare.
- [x] Proiectarea bazei de date.
- [x] Proiectarea API-ului REST.
- [x] Definirea arhitecturii aplicatiei.
- [x] Documentarea alternativelor ASY si DBP.
- [x] Definirea profilului de sarcina.
- [x] Elaborarea planului de testare.
- [x] Realizarea scheletului executabil.
- [x] Finalizarea documentatiei M1.

### M2 - Backend si testare

- [ ] Implementarea bazei de date.
- [ ] Implementarea autentificarii si autorizarii.
- [ ] Implementarea API-ului REST.
- [ ] Implementarea importului si validarii CSV.
- [ ] Implementarea regulilor de business.
- [ ] Implementarea testelor unitare si de integrare.
- [ ] Generarea raportului initial de coverage.
- [ ] Demonstrarea primului scenariu arhitectural.

### M3 - Livrare finala

- [ ] Finalizarea si integrarea frontendului.
- [ ] Finalizarea integrarii API-ului extern.
- [ ] Validarea pachetelor ASY si DBP.
- [ ] Implementarea testelor E2E.
- [ ] Finalizarea testelor si raportului de coverage.
- [ ] Testarea performantei si estimarea capacitatii.
- [ ] Finalizarea documentelor ADR.
- [ ] Finalizarea documentatiei.
- [ ] Pregatirea demonstratiei finale.

## 9. Responsabilitatile echipei

| Membru | Responsabilitati |
|--------|------------------|
| Ionita Alexandru | Backend, baza de date, API REST, documentatie initiala |
| Iustin Filip Alexandru | De stabilit |
| Luca Gheorghe | De stabilit |