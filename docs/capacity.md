# Performanta si planificarea capacitatii

## 1. Obiectiv

Evaluarea comportamentului aplicatiei in conditii de incarcare
diferita si identificarea posibilelor blocaje de performanta.

## 2. Volumul de date

| Element | Volum planificat |
|---------|------------------|
| Utilizatori sintetici | 100 |
| Vanzari principale | Minimum 100.000 |
| Fisiere CSV pentru testarea concurentei | 5 |
| Randuri per fisier | Minimum 100.000 |
| Joburi concurente | Minimum 5 |
| Dimensiune initiala batch | 1.000 de randuri |
| Dimensiune pagina implicita | 20 de rezultate |

Datele vor fi generate printr-un script reproductibil,
utilizand o valoare seed fixa.

## 3. Modelul de trafic

| Operatie | Procent |
|----------|---------|
| Consultarea vanzarilor | 35% |
| Consultarea rapoartelor | 30% |
| Verificarea progresului joburilor | 20% |
| Consultarea istoricului importurilor | 10% |
| Consultarea erorilor | 5% |

Importurile concurente vor fi lansate separat si mentinute
in timpul scenariului mixt de incarcare.

## 4. Niveluri de incarcare

Instrument propus: k6.

| Nivel | Utilizatori virtuali | Durata masurarii |
|-------|----------------------|------------------|
| Redus | 10 | 60 secunde |
| Mediu | 50 | 60 secunde |
| Ridicat | 100 | 60 secunde |

Fiecare nivel va include o perioada de incalzire separata
si va fi repetat de cel putin 3 ori in conditii comparabile.

## 5. Obiective de performanta propuse

- Latenta p95 pentru consultarile standard sub 500 ms.
- Latenta p95 pentru rapoartele agregate sub 1.500 ms.
- Rata erorilor neasteptate sub 1%.
- Minimum 5 joburi de import concurente.
- Procesarea CSV nu trebuie sa blocheze raspunsul HTTP
  pana la finalizarea intregului import.

Aceste praguri reprezinta obiective preliminare ale echipei
si vor fi evaluate experimental.

## 6. Metrici colectate

- Throughput - numarul cererilor procesate pe secunda.
- p50 - mediana timpilor de raspuns.
- p95 - percentila 95 a timpilor de raspuns.
- Rata erorilor.
- Utilizarea procesorului, daca este disponibila.
- Consumul de memorie, daca este disponibil.
- Durata procesarii importurilor.
- Numarul randurilor procesate pe secunda.

## 7. Mediul de testare

Vor fi documentate urmatoarele informatii:

- Procesor.
- Memorie RAM.
- Sistem de operare.
- Versiune Node.js.
- Versiune SQLite.
- Versiune k6.
- Configuratia workerilor.
- Volumul datelor utilizate.

## 8. Posibile blocaje

- Scrierile concurente in SQLite.
- Interogarile SQL fara indexuri adecvate.
- Procesarea fisierelor CSV de dimensiuni mari.
- Consumul excesiv de memorie.
- Blocarea event loop-ului Node.js.
- Indisponibilitatea serviciului extern.

## 9. Rezultate

| Nivel | Throughput | p50 | p95 | Erori | CPU | RAM |
|-------|------------|-----|-----|-------|-----|-----|
| Redus | - | - | - | - | - | - |
| Mediu | - | - | - | - | - | - |
| Ridicat | - | - | - | - | - | - |

Capacitatea sustinuta va fi estimata pe baza celui mai mare
nivel de incarcare testat care respecta obiectivele de performanta.

Rezultatele vor fi completate in etapa M3.