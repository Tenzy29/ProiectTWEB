# ASY - Procese asincrone

## Obiectiv

Procesarea fisierelor CSV in fundal, cu monitorizarea
progresului si recuperarea dupa intreruperi.

## Cerinte si verificari

| ID | Cerinta | Rezultat asteptat |
|----|---------|-------------------|
| ASY-01 | Trimiterea unui fisier CSV | Raspuns HTTP 202 si identificator job |
| ASY-02 | Minimum 5 joburi concurente | Joburile sunt procesate corect, cu progres suprapus |
| ASY-03 | Monitorizarea progresului | Progresul reflecta numarul randurilor procesate |
| ASY-04 | Intreruperea workerului | Datele deja confirmate sunt pastrate |
| ASY-05 | Repornirea workerului | Procesarea este reluata fara duplicate |
| ASY-06 | Eroare tehnica | Jobul primeste starea FAILED |
| ASY-07 | Cerere duplicata | Nu se creeaza un al doilea import |
| ASY-08 | Relansare job esuat | Procesarea este reluata in siguranta |
| ASY-09 | Relansari simultane | Un singur worker detine dreptul valid de procesare |

## Dovezi necesare

- Scripturi de testare automata.
- Istoricul tranzitiilor joburilor din timpul experimentului.
- Numarul de inregistrari inainte si dupa restart.
- Verificarea duplicatelor in baza de date.
- Rezultatele testelor de eroare si recuperare.

## Decizie arhitecturala

[ADR-001](../adr/001-asy.md)

## Status

M1 - Cerinte analizate si verificari planificate.
Implementarea si rezultatele vor fi completate in M2 si M3.