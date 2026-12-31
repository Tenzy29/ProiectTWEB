# Plan de testare

## 1. Obiectiv

Verificarea functionalitatii aplicatiei, a regulilor de business,
a integritatii datelor si a comportamentului in situatii de eroare.

## 2. Instrumente propuse

| Instrument | Utilizare |
|------------|-----------|
| Vitest | Teste unitare si de integrare |
| Supertest | Testarea endpointurilor HTTP |
| Vitest Coverage V8 | Masurarea acoperirii codului |
| Playwright | Testare end-to-end |
| k6 | Testare de performanta |
| Node.js Test Runner | Test automat initial pentru scheletul M1 |

## 3. Teste unitare

| ID | Scenariu | Rezultat asteptat |
|----|----------|-------------------|
| UT-01 | Cantitate negativa | Rand respins |
| UT-02 | Pret negativ | Rand respins |
| UT-03 | Camp obligatoriu gol | Rand respins |
| UT-04 | Data calendaristica invalida | Rand respins |
| UT-05 | Rand complet si valid | Rand acceptat |
| UT-06 | Calcul venit | Cantitate inmultita cu pretul unitar |
| UT-07 | Calcul progres | Procent corect |
| UT-08 | Tranzitie invalida de stare | Operatie respinsa |
| UT-09 | Mai multe erori pe acelasi rand | Un singur rand invalid |
| UT-10 | Conversie pret in bani | Valoare intreaga corecta |
| UT-11 | Conversie RON in EUR | Rezultat corect conform cursului |

## 4. Teste de integrare

| ID | Scenariu | Rezultat asteptat |
|----|----------|-------------------|
| IT-01 | Autentificare valida | HTTP 200 |
| IT-02 | Incarcare CSV valid | HTTP 202 si job persistent |
| IT-03 | Import duplicat | HTTP 409 |
| IT-04 | Import partial invalid | Date valide salvate si erori raportate |
| IT-05 | Consultare import propriu | HTTP 200 |
| IT-06 | Filtrarea vanzarilor | Rezultate corecte |
| IT-07 | Paginarea vanzarilor | Numar corect de rezultate |
| IT-08 | Sortarea vanzarilor | Ordine determinista |
| IT-09 | Generarea raportului | Totaluri corecte |
| IT-10 | Export CSV | Continut conform filtrelor |
| IT-11 | API valutar indisponibil | Rapoarte disponibile in RON |
| IT-12 | Doua importuri identice simultane | Un singur import persistent |

## 5. Teste negative si de autorizare

| ID | Scenariu | Rezultat asteptat |
|----|----------|-------------------|
| NT-01 | Parola incorecta | HTTP 401 |
| NT-02 | Cerere neautentificata | HTTP 401 |
| NT-03 | USER acceseaza o ruta ADMIN | HTTP 403 |
| NT-04 | Acces la importul altui utilizator | HTTP 404 |
| NT-05 | Fisier cu structura invalida | HTTP 400 |
| NT-06 | Import inexistent | HTTP 404 |
| NT-07 | Cont dezactivat | Acces refuzat |
| NT-08 | Relansare job finalizat | HTTP 409 |
| NT-09 | Parametri de paginare invalizi | HTTP 400 |
| NT-10 | Exportul datelor altui utilizator | Acces refuzat |

Testele negative vor verifica atat raspunsul HTTP,
cat si absenta modificarilor neautorizate in baza de date.

## 6. Testarea invariantelor

| Invarianta | Verificare |
|------------|------------|
| BR-07 | Importurile duplicate nu genereaza vanzari duplicate |
| BR-08 | Randurile valide sunt pastrate separat de cele invalide |
| BR-10 | Reluarea procesarii nu dubleaza datele |
| BR-11 | Joburile esuate nu sunt marcate ca finalizate |

## 7. Testarea pachetelor arhitecturale

### ASY

- Procesarea concurenta a minimum 5 joburi.
- Intreruperea workerului in timpul procesarii.
- Repornirea si recuperarea joburilor.
- Simularea erorilor tehnice.
- Verificarea cererilor duplicate.

### DBP

- Generarea a minimum 100.000 de inregistrari.
- Verificarea corectitudinii interogarilor.
- Analiza planurilor de executie.
- Compararea performantelor inainte si dupa indexare.
- Verificarea paginarii.

## 8. Testare end-to-end

Scenariul principal:

1. Utilizatorul deschide aplicatia.
2. Se autentifica.
3. Incarca un fisier CSV.
4. Urmareste progresul importului.
5. Consulta rezultatele procesarii.
6. Acceseaza rapoartele.
7. Aplica filtre.
8. Exporta raportul.
9. Verifica fisierul descarcat.

Scenariul va fi automatizat utilizand Playwright.

## 9. Code coverage

Praguri propuse conform specificatiilor generale:

| Metrica | Prag |
|---------|------|
| Statement coverage | Minimum 70% |
| Branch coverage | Minimum 60% |

Acoperirea va fi calculata pentru codul backend scris
in cadrul proiectului.

Excluderi justificate:

- node_modules - dependente externe.
- Cod generat automat - nu reprezinta logica proprie.
- Migrari - modificari structurale ale bazei de date.
- Configuratii fara logica de business.

## 10. Lacune si riscuri

Dupa executarea testelor vor fi identificate functionalitatile
insuficient acoperite, scenariile netestate si riscurile asociate.

Rezultatele efective si rapoartele de coverage vor fi completate
in etapele M2 si M3.