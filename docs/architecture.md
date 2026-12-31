# Arhitectura aplicatiei

## 1. Modelul relational

Baza de date utilizata este SQLite, iar interactiunea
cu aceasta se realizeaza prin intermediul Sequelize ORM.

Aplicatia utilizeaza patru tabele principale:

- Users
- Imports
- Sales
- ImportErrors

### 1.1. Users

Tabela stocheaza informatiile utilizatorilor platformei.

| Camp         | Tip     | Constrangeri                               | Descriere             |
| ------------ | ------- | ------------------------------------------ | --------------------- |
| id           | INTEGER | PK, AUTO INCREMENT                         | Identificator unic    |
| name         | STRING  | NOT NULL                                   | Numele utilizatorului |
| email        | STRING  | NOT NULL, UNIQUE                           | Adresa de email       |
| passwordHash | STRING  | NOT NULL                                   | Hash-ul parolei       |
| role         | STRING  | NOT NULL, CHECK (role IN ('USER','ADMIN')) | Rolul utilizatorului  |
| isActive     | BOOLEAN | NOT NULL, DEFAULT TRUE                     | Starea contului       |

### 1.2. Imports

Tabela stocheaza informatiile despre fisierele CSV incarcate
si progresul procesarii acestora.

| Camp | Tip | Constrangeri | Descriere |
|------|-----|--------------|-----------|
| id | INTEGER | PK, AUTO INCREMENT | Identificator unic |
| userId | INTEGER | FK, NOT NULL | Referinta catre Users.id |
| fileName | STRING | NOT NULL | Numele original al fisierului |
| filePath | STRING | NOT NULL | Locatia fisierului pe server |
| fileHash | STRING | NOT NULL | Amprenta SHA-256 a fisierului |
| status | STRING | NOT NULL, DEFAULT PENDING | Starea procesarii |
| totalRows | INTEGER | NULL permis | Numarul total de randuri |
| processedRows | INTEGER | NOT NULL, DEFAULT 0 | Randuri procesate |
| validRows | INTEGER | NOT NULL, DEFAULT 0 | Randuri valide |
| invalidRows | INTEGER | NOT NULL, DEFAULT 0 | Randuri invalide |
| errorMessage | TEXT | NULL permis | Mesaj de eroare tehnica |
| createdAt | DATETIME | NOT NULL | Data crearii importului |
| updatedAt | DATETIME | NOT NULL | Data ultimei modificari |

Constrangeri suplimentare:

- UNIQUE(userId, fileHash)
- processedRows = validRows + invalidRows
- Numarul randurilor nu poate fi negativ.
- Starile permise sunt PENDING, PROCESSING, COMPLETED,
  COMPLETED_WITH_ERRORS si FAILED.

### 1.3. Sales

Tabela stocheaza vanzarile valide extrase din fisierele CSV.

| Camp | Tip | Constrangeri | Descriere |
|------|-----|--------------|-----------|
| id | INTEGER | PK, AUTO INCREMENT | Identificator unic |
| importId | INTEGER | FK, NOT NULL | Referinta catre Imports.id |
| rowNumber | INTEGER | NOT NULL | Numarul randului din CSV |
| date | DATEONLY | NOT NULL | Data vanzarii |
| product | STRING | NOT NULL | Denumirea produsului |
| category | STRING | NOT NULL | Categoria produsului |
| quantity | INTEGER | NOT NULL, CHECK > 0 | Cantitatea vanduta |
| unitPriceBani | INTEGER | NOT NULL, CHECK > 0 | Pretul unitar in bani |
| city | STRING | NOT NULL | Orasul vanzarii |

Constrangeri suplimentare:

- UNIQUE(importId, rowNumber)

### 1.4. ImportErrors

Tabela stocheaza erorile de validare identificate
in timpul procesarii fisierelor CSV.

| Camp | Tip | Constrangeri | Descriere |
|------|-----|--------------|-----------|
| id | INTEGER | PK, AUTO INCREMENT | Identificator unic |
| importId | INTEGER | FK, NOT NULL | Referinta catre Imports.id |
| rowNumber | INTEGER | NOT NULL | Numarul randului invalid |
| columnName | STRING | NOT NULL | Coloana care contine eroarea |
| invalidValue | TEXT | NULL permis | Valoarea introdusa gresit |
| errorMessage | TEXT | NOT NULL | Motivul respingerii |

## 2. Diagrama entitate-relatie (ERD)

```mermaid
erDiagram
    Users ||--o{ Imports : incarca
    Imports ||--o{ Sales : contine
    Imports ||--o{ ImportErrors : genereaza
```

### Relatiile dintre tabele

- Users - Imports (1:N): Un utilizator poate realiza mai multe importuri.
- Imports - Sales (1:N): Un import poate contine mai multe vanzari valide.
- Imports - ImportErrors (1:N): Un import poate genera mai multe erori de validare.

## 3. Proiectarea API-ului REST

Comunicarea dintre frontend si backend se realizeaza prin
intermediul unui API REST, utilizand protocolul HTTP si formatul
JSON pentru transmiterea datelor.

Fisierele CSV sunt incarcate utilizand multipart/form-data.

### 3.1. Autentificare

| Metoda | Endpoint | Acces | Descriere |
|--------|----------|-------|-----------|
| POST | /api/auth/login | Public | Autentificare |
| POST | /api/auth/logout | Autentificat | Deconectare |
| GET | /api/auth/me | Autentificat | Datele utilizatorului curent |

### 3.2. Importuri

| Metoda | Endpoint | Acces | Descriere |
|--------|----------|-------|-----------|
| POST | /api/imports | USER | Incarcare CSV |
| GET | /api/imports | USER | Istoricul importurilor proprii |
| GET | /api/imports/:id | USER | Detalii si progres import propriu |
| GET | /api/imports/:id/errors | USER | Erorile importului propriu |

### 3.3. Vanzari si rapoarte

| Metoda | Endpoint | Acces | Descriere |
|--------|----------|-------|-----------|
| GET | /api/sales | USER | Vanzari filtrate si paginate |
| GET | /api/reports/summary | USER | Statistici generale |
| GET | /api/reports/products | USER | Vanzari pe produse |
| GET | /api/reports/categories | USER | Vanzari pe categorii |
| GET | /api/reports/trends | USER | Evolutia vanzarilor |
| GET | /api/reports/export | USER | Export CSV |
| GET | /api/exchange-rate | USER | Curs valutar RON-EUR |

### 3.4. Administrare

| Metoda | Endpoint | Acces | Descriere |
|--------|----------|-------|-----------|
| GET | /api/admin/users | ADMIN | Lista utilizatorilor |
| PATCH | /api/admin/users/:id | ADMIN | Activare sau dezactivare cont |
| GET | /api/admin/imports | ADMIN | Monitorizarea joburilor |
| POST | /api/admin/imports/:id/retry | ADMIN | Relansare job esuat |
| GET | /api/admin/stats | ADMIN | Statistici de procesare |

### 3.5. Exemple de cereri si raspunsuri

#### Incarcarea unui fisier CSV

POST /api/imports

Content-Type: multipart/form-data

Camp obligatoriu: file (fisier CSV)

Raspuns: 202 Accepted

```json
{
    "id": 15,
    "status": "PENDING",
    "message": "Importul a fost programat pentru procesare."
}
```

#### Verificarea progresului unui import

GET /api/imports/15

Raspuns: 200 OK

```json
{
    "id": 15,
    "fileName": "vanzari.csv",
    "status": "PROCESSING",
    "totalRows": 100000,
    "processedRows": 45000,
    "validRows": 44990,
    "invalidRows": 10,
    "progress": 45
}
```

#### Filtrarea si paginarea vanzarilor

GET /api/sales?city=Bacau&page=1&limit=1&sort=date&order=desc

Raspuns: 200 OK

```json
{
    "data": [
        {
            "id": 1,
            "product": "Laptop",
            "quantity": 2,
            "unitPriceBani": 350000,
            "city": "Bacau",
            "date": "2026-01-10"
        }
    ],
    "page": 1,
    "limit": 1,
    "totalItems": 125,
    "totalPages": 125
}
```

### 3.6. Coduri HTTP si tratarea erorilor

| Cod | Semnificatie |
|-----|---------------|
| 200 | Operatie realizata cu succes |
| 201 | Resursa creata |
| 202 | Cerere acceptata pentru procesare asincrona |
| 400 | Date sau parametri invalizi |
| 401 | Utilizator neautentificat |
| 403 | Permisiuni insuficiente |
| 404 | Resursa inexistenta |
| 409 | Conflict sau import duplicat |
| 413 | Fisier prea mare |
| 500 | Eroare interna a serverului |
| 503 | Serviciu temporar indisponibil |

Erorile API-ului respecta o structura JSON comuna.

Exemplu de raspuns pentru un import duplicat (409 Conflict):

```json
{
    "error": {
        "code": "DUPLICATE_IMPORT",
        "message": "Acest fisier a fost deja importat."
    }
}
```

## 4. Arhitectura backendului

Aplicatia va utiliza o arhitectura pe straturi, cu separarea
responsabilitatilor intre componente.

### 4.1. Componente principale

| Componenta | Responsabilitate |
|------------|------------------|
| Routes | Definirea rutelor API |
| Middleware | Autentificare, autorizare si validare |
| Controllers | Gestionarea cererilor si raspunsurilor HTTP |
| Services | Implementarea regulilor de business |
| Models | Definirea entitatilor si accesul la baza de date |
| Workers | Procesarea asincrona a fisierelor CSV |
| Config | Configurarea aplicatiei si a bazei de date |

### 4.2. Diagrama arhitecturala

```mermaid
flowchart TD
    A[Frontend React] --> B[Express Routes]
    B --> C[Middleware]
    C --> D[Controllers]
    D --> E[Services]
    E --> F[Sequelize Models]
    F --> G[(SQLite)]
    E --> H[API curs valutar]
    I[CSV Worker] --> F
```

### 4.3. Procesarea unui import

1. Utilizatorul incarca un fisier CSV.
2. Backendul verifica autentificarea si formatul fisierului.
3. Se calculeaza amprenta SHA-256 a fisierului.
4. Se verifica unicitatea importului pentru utilizatorul curent.
5. Se salveaza fisierul si se creeaza un job PENDING.
6. Serverul returneaza un raspuns HTTP 202.
7. Workerul preia jobul si proceseaza fisierul in loturi.
8. Datele valide, erorile si progresul sunt salvate tranzactional.
9. Workerul actualizeaza starea finala a importului.
10. Utilizatorul poate consulta rezultatele procesarii.

## 5. Securitate si configurare

### 5.1. Autentificare

Se propune utilizarea sesiunilor administrate pe server,
cu un identificator de sesiune transmis prin cookie.

Cookie-ul va utiliza optiunile HttpOnly si SameSite,
iar in productie va utiliza Secure impreuna cu HTTPS.

Operatiile care modifica date vor beneficia de protectie CSRF.

Parolele vor fi stocate exclusiv sub forma de hash,
utilizand o biblioteca dedicata.

### 5.2. Autorizare

Permisiunile vor fi verificate pe server pentru fiecare
operatie protejata.

Accesul la datele comerciale va fi limitat la
proprietarul acestora.

Incercarea de accesare a unei resurse private apartinand
altui utilizator va returna HTTP 404.

Accesarea unei functionalitati administrative de catre
un utilizator obisnuit va returna HTTP 403.

### 5.3. CORS

In mediul de dezvoltare, accesul frontendului va fi permis
doar pentru originile configurate explicit.

Originea propusa pentru dezvoltare este:

http://localhost:5173

CORS nu va inlocui verificarile de autentificare si autorizare.

### 5.4. Variabile de mediu

Configuratia aplicatiei va fi gestionata prin variabile
de mediu.

Fisierul .env nu va fi inclus in repository.
Fisierul .env.example va contine doar valori demonstrative.

### 5.5. Tratarea erorilor

Aplicatia va utiliza raspunsuri de eroare JSON standardizate.

Raspunsurile si jurnalele nu vor contine parole, secrete,
identificatori de sesiune sau alte informatii sensibile.

### 5.6. Securitatea importurilor

- Verificarea structurii fisierelor CSV.
- Limitarea dimensiunii fisierelor incarcate.
- Generarea unor nume interne unice pentru fisiere.
- Stocarea fisierelor in afara directoarelor publice.
- Verificarea proprietarului importului.
- Tratarea valorilor periculoase la exportul CSV.