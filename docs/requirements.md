# Specificarea cerintelor

## 1. Scopul aplicatiei

Platforma permite importarea, validarea si prelucrarea
fisierelor CSV cu date despre vanzari, precum si generarea
rapoartelor statistice pe baza acestora.

## 2. Actori si permisiuni

| Functionalitate | USER | ADMIN |
|-----------------|------|-------|
| Autentificare | DA | DA |
| Importare CSV | DA | NU |
| Vizualizare importuri proprii | DA | NU |
| Vizualizare rapoarte proprii | DA | NU |
| Export rapoarte proprii | DA | NU |
| Gestionare utilizatori | NU | DA |
| Monitorizare globala joburi | NU | DA |
| Relansare joburi esuate | NU | DA |

## 3. Cazuri de utilizare

### UC-01 - Importarea unui fisier CSV

Actor: USER

Preconditii:
- Utilizatorul este autentificat.
- Contul utilizatorului este activ.

Flux principal:
1. Utilizatorul selecteaza un fisier CSV.
2. Utilizatorul solicita importarea fisierului.
3. Sistemul verifica formatul si unicitatea fisierului.
4. Sistemul creeaza un job de procesare.
5. Utilizatorul poate urmari progresul importului.
6. Sistemul valideaza si salveaza datele.
7. Utilizatorul vizualizeaza rezultatul importului.

Criterii de acceptare:
- CA-01: Un fisier acceptat genereaza un job si un raspuns HTTP 202.
- CA-02: Un fisier duplicat este respins cu HTTP 409.
- CA-03: Un fisier cu structura invalida este respins cu HTTP 400.
- CA-04: Randurile valide sunt salvate, iar cele invalide sunt raportate.
- CA-05: Un utilizator neautentificat primeste HTTP 401.
- CA-06: Un job esuat nu este afisat ca finalizat.

### UC-02 - Consultarea si exportarea rapoartelor

Actor: USER

Preconditii:
- Utilizatorul este autentificat.
- Contul utilizatorului este activ.
- Utilizatorul are cel putin un import finalizat cu date valide.

Flux principal:
1. Utilizatorul acceseaza sectiunea de rapoarte.
2. Utilizatorul selecteaza perioada si filtrele dorite.
3. Sistemul interogheaza baza de date.
4. Sistemul calculeaza statisticile pe baza datelor filtrate.
5. Utilizatorul vizualizeaza rezultatele si graficele.
6. Utilizatorul poate solicita conversia veniturilor in EUR.
7. Utilizatorul solicita exportarea raportului.
8. Sistemul genereaza si returneaza un fisier CSV.

Criterii de acceptare:
- CA-07: Utilizatorul poate accesa doar datele proprii.
- CA-08: Filtrarea dupa perioada, categorie si oras returneaza doar rezultatele corespunzatoare.
- CA-09: Veniturile sunt calculate corect pe baza cantitatii si pretului unitar.
- CA-10: Rezultatele pot fi sortate si paginate.
- CA-11: Conversia in EUR utilizeaza cursul valutar obtinut prin API.
- CA-12: Indisponibilitatea API-ului valutar nu impiedica afisarea rapoartelor in RON.
- CA-13: Fisierul exportat respecta filtrele selectate.
- CA-14: In lipsa rezultatelor, sistemul afiseaza un mesaj corespunzator.

### UC-03 - Relansarea unui job esuat

Actor: ADMIN

Preconditii:
- Administratorul este autentificat si are contul activ.
- Exista un job cu starea FAILED.

Flux principal:
1. Administratorul acceseaza lista joburilor.
2. Administratorul selecteaza un job esuat.
3. Administratorul consulta motivul esecului.
4. Administratorul solicita relansarea procesarii.
5. Sistemul modifica starea jobului in PENDING.
6. Workerul reia procesarea de la ultimul checkpoint salvat.
7. Administratorul monitorizeaza rezultatul procesarii.

Criterii de acceptare:
- CA-15: Doar administratorii pot relansa joburi esuate.
- CA-16: Doar joburile cu starea FAILED pot fi relansate.
- CA-17: Reluarea procesarii nu genereaza date duplicate.
- CA-18: Cererile repetate nu determina executarea simultana a aceluiasi job.
- CA-19: Un nou esec determina revenirea jobului in starea FAILED.
- CA-20: Progresul procesarii este actualizat corespunzator.

### UC-04 - Gestionarea utilizatorilor

Actor: ADMIN

Preconditii:
- Administratorul este autentificat si are contul activ.
- Contul vizat exista in sistem.

Flux principal:
1. Administratorul acceseaza lista utilizatorilor.
2. Administratorul selecteaza un utilizator.
3. Administratorul solicita activarea sau dezactivarea contului.
4. Sistemul verifica permisiunile administratorului.
5. Sistemul actualizeaza starea contului.
6. Administratorul primeste confirmarea operatiei.

Criterii de acceptare:
- CA-21: Doar administratorii pot modifica starea conturilor.
- CA-22: Un utilizator obisnuit care solicita operatia primeste HTTP 403.
- CA-23: Un cont dezactivat nu mai poate accesa functionalitatile protejate.
- CA-24: Dezactivarea unui cont nu determina stergerea datelor asociate.
- CA-25: Modificarea unui cont inexistent returneaza HTTP 404.

## 4. Reguli de business si invariante

### 4.1. Invariante critice

- BR-07: Acelasi fisier nu poate fi aplicat de doua ori pentru acelasi utilizator.
- BR-08: Randurile valide sunt salvate, iar cele invalide sunt respinse si raportate.
- BR-10: Reluarea procesarii nu trebuie sa genereze date duplicate.
- BR-11: Un job esuat nu poate fi afisat ca finalizat.

### 4.2. Politica de import partial

Aplicatia utilizeaza o politica de import partial.

Randurile valide sunt salvate in baza de date, iar randurile
invalide sunt respinse si inregistrate in tabela ImportErrors.

Un rand poate genera mai multe erori de validare, dar este
numarat o singura data in categoria randurilor invalide.

Datele unui import devin disponibile in rapoarte doar dupa
finalizarea procesarii.

### 4.3. Formatul fisierului CSV

| Coloana | Tip | Regula |
|---------|-----|--------|
| date | Data | Data calendaristica valida in format YYYY-MM-DD |
| product | Text | Camp obligatoriu |
| category | Text | Camp obligatoriu |
| quantity | Integer | Numar intreg pozitiv |
| unit_price | Decimal | Valoare pozitiva in RON, maximum doua zecimale |
| city | Text | Camp obligatoriu |

Exemplu:

```csv
date,product,category,quantity,unit_price,city
2026-01-10,Laptop,Electronics,2,3500,Bucuresti
2026-01-11,Mouse,Electronics,3,150,Bacau
```

## 5. Starile si tranzitiile joburilor

| Stare | Descriere |
|-------|-----------|
| PENDING | Jobul asteapta procesarea |
| PROCESSING | Jobul este in curs de procesare |
| COMPLETED | Procesarea s-a finalizat fara erori |
| COMPLETED_WITH_ERRORS | Procesarea s-a finalizat cu randuri invalide |
| FAILED | Procesarea a esuat din motive tehnice |

```mermaid
stateDiagram-v2
    [*] --> PENDING
    PENDING --> PROCESSING: Preluare worker
    PROCESSING --> COMPLETED: Toate randurile valide
    PROCESSING --> COMPLETED_WITH_ERRORS: Exista randuri invalide
    PROCESSING --> FAILED: Eroare tehnica
    PROCESSING --> PENDING: Recuperare job abandonat
    FAILED --> PENDING: Relansare administrator
    COMPLETED --> [*]
    COMPLETED_WITH_ERRORS --> [*]
```

Tranzitiile care nu sunt definite in diagrama sunt interzise.

Recuperarea automata este permisa doar pentru joburile
abandonate, dupa verificarea expirarii dreptului de procesare
al workerului anterior.

## 6. Cerinte nefunctionale

### 6.1. Performanta

- Procesarea fisierelor CSV cu minimum 100.000 de randuri.
- Suport pentru minimum 5 joburi concurente.
- Procesarea asincrona a importurilor.
- Paginarea rezultatelor.
- Evitarea incarcarii integrale a fisierelor mari in memorie.

### 6.2. Securitate

- Stocarea parolelor sub forma de hash.
- Autentificare si autorizare pe server.
- Verificarea proprietarului fiecarei resurse protejate.
- Validarea datelor primite.
- Protejarea secretelor prin variabile de mediu.
- Utilizarea interogarilor parametrizate.
- Evitarea expunerii informatiilor sensibile in raspunsuri si loguri.

### 6.3. Fiabilitate

- Recuperarea joburilor intrerupte.
- Prevenirea importurilor duplicate.
- Pastrarea consistentei datelor dupa erori.
- Functionarea rapoartelor in RON chiar daca API-ul valutar este indisponibil.

### 6.4. Utilizabilitate

- Interfata responsiva.
- Afisarea progresului importurilor.
- Afisarea mesajelor de eroare relevante.
- Afisarea starilor de incarcare si a rezultatelor goale.

## 7. Integrarea externa

Aplicatia va utiliza un API extern de curs valutar pentru
conversia orientativa a veniturilor din RON in EUR.

Conversia va fi efectuata utilizand ultimul curs disponibil,
iar data cursului va fi afisata utilizatorului.

Datele originale vor ramane stocate in RON.

In cazul indisponibilitatii serviciului extern, aplicatia
va permite consultarea rapoartelor in moneda originala.