# DBP - Interogari si volum de date

## Obiectiv

Gestionarea eficienta a volumelor mari de date si optimizarea
interogarilor utilizate pentru generarea rapoartelor.

## Cerinte si verificari

| ID | Cerinta | Rezultat asteptat |
|----|---------|-------------------|
| DBP-01 | Generare date sintetice | Minimum 100.000 de vanzari |
| DBP-02 | Filtrare | Rezultate conforme cu filtrele aplicate |
| DBP-03 | Sortare | Ordine corecta si determinista |
| DBP-04 | Paginare | Fara duplicate sau omisiuni pe date stabile |
| DBP-05 | Agregare | Totaluri si statistici corecte |
| DBP-06 | Plan interogare | Analiza EXPLAIN QUERY PLAN |
| DBP-07 | Indexare | Comparatie masurata inainte si dupa indexare |
| DBP-08 | Consum de memorie | Evitarea incarcarii integrale a colectiei in RAM |

## Interogari analizate

- Vanzari filtrate dupa perioada.
- Vanzari filtrate dupa oras.
- Vanzari filtrate dupa categorie.
- Venituri totale.
- Venituri grupate pe categorii.
- Clasamentul produselor vandute.
- Evolutia vanzarilor in timp.

## Dovezi necesare

- Script de generare a datelor sintetice.
- Planurile de executie ale interogarilor.
- Timpii de executie inainte si dupa indexare.
- Compararea rezultatelor obtinute.
- Teste automate pentru filtrare, sortare si paginare.

## Decizie arhitecturala

[ADR-002](../adr/002-dbp.md)

## Status

M1 - Cerinte analizate si verificari planificate.
Implementarea si rezultatele vor fi completate in M2 si M3.