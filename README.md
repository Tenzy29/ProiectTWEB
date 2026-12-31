# DataFlow

Platforma web pentru prelucrarea fisierelor CSV si
generarea rapoartelor statistice privind vanzarile
unui magazin.

## 1. Descriere

Aplicatia va permite utilizatorilor sa importe fisiere CSV,
sa valideze datele, sa monitorizeze progresul procesarii
si sa consulte rapoarte statistice.

Pachetele arhitecturale obligatorii sunt:

- ASY - Procese asincrone.
- DBP - Interogari si volum de date.

## 2. Echipa

| Membru | Responsabilitati |
|--------|------------------|
| Ionita Alexandru | Backend, baza de date, API REST si documentatie initiala |
| Iustin Filip Alexandru | ... |
| Luca Gheorghe | ... |

## 3. Tehnologii

### Backend

- JavaScript ES Modules
- Node.js LTS
- Express
- Sequelize - planificat pentru M2
- SQLite - planificat pentru M2

### Frontend

- React
- Vite

### Testare

- Node.js Test Runner - verificare initiala M1
- Vitest - planificat
- Supertest - planificat
- Playwright - planificat
- k6 - planificat

## 4. Stadiul proiectului

Etapa curenta: M1 - Analiza si proiectare.

Functionalitati backend implementate:

- Initializarea serverului Express.
- Configurarea portului prin variabile de mediu.
- Endpoint de verificare a functionarii serverului.
- Endpoint pentru informatii despre aplicatie.
- Endpoint demonstrativ pentru parametri dinamici.
- Test automat pentru endpointul de health.

Documentatie realizata:

- Cerinte si criterii de acceptare.
- Model relational si diagrama ERD.
- Arhitectura aplicatiei.
- Proiectarea API-ului REST.
- Alternative arhitecturale ASY si DBP.
- Plan de testare.
- Profil de sarcina.
- Documentarea utilizarii AI.

## 5. Cerinte de instalare

- Node.js 24 LTS
- npm
- Git

## 6. Instalare

Clonarea repository-ului:

```bash
git clone https://github.com/Tenzy29/ProiectTWEB.git
cd ProiectTWEB
```

Instalarea dependentelor backend:

```bash
cd backend
npm ci
```

Configurarea variabilelor de mediu folosind Git Bash:

```bash
cp .env.example .env
```

Configuratia implicita:

```env
PORT=3000
```

## 7. Rulare

Pornirea serverului in modul dezvoltare:

```bash
npm run dev
```

Pornirea serverului in modul standard:

```bash
npm start
```

Serverul este disponibil implicit la:

http://localhost:3000

### Endpointuri disponibile in M1

| Metoda | Endpoint | Descriere |
|--------|----------|-----------|
| GET | /api/health | Verificarea functionarii serverului |
| GET | /api/info | Informatii despre aplicatie |
| GET | /api/imports/:id | Demonstratie parametri dinamici |

Exemple:

- http://localhost:3000/api/health
- http://localhost:3000/api/info
- http://localhost:3000/api/imports/25

Endpointul pentru importuri utilizeaza momentan date simulate.

Autentificarea, autorizarea, persistenta si procesarea
fisierelor CSV vor fi implementate in etapele urmatoare.

## 8. Testare

Din directorul backend:

```bash
npm test
```

Testul initial verifica disponibilitatea endpointului
/api/health si continutul raspunsului JSON.

Planul complet de testare este disponibil in
[docs/testing.md](docs/testing.md).

## 9. Documentatie

| Document | Continut |
|----------|----------|
| [Plan initial](specs/initial-plan.md) | Planificarea proiectului |
| [Cerinte](docs/requirements.md) | Actori, fluxuri si reguli |
| [Arhitectura](docs/architecture.md) | Model relational, API si componente |
| [Testare](docs/testing.md) | Strategia de testare |
| [Capacitate](docs/capacity.md) | Profilul de sarcina |
| [Utilizare AI](docs/ai-usage.md) | Interventiile instrumentelor AI |
| [ADR ASY](docs/adr/001-asy.md) | Decizia privind procesarea asincrona |
| [ADR DBP](docs/adr/002-dbp.md) | Decizia privind interogarile |
| [Pachet ASY](docs/packages/ASY.md) | Cerinte si verificari ASY |
| [Pachet DBP](docs/packages/DBP.md) | Cerinte si verificari DBP |

## 10. Etape urmatoare

### M2

- Implementarea bazei de date.
- Implementarea autentificarii si autorizarii.
- Implementarea endpointurilor functionale.
- Implementarea regulilor de business.
- Testarea unitara si de integrare.
- Raport initial de coverage.
- Demonstrarea primului scenariu arhitectural.

### M3

- Integrarea completa a frontendului si backendului.
- Finalizarea integrarii externe.
- Validarea ambelor pachete arhitecturale.
- Teste end-to-end.
- Teste de performanta si capacitate.
- Raport final de coverage.
- Documentarea initializarii datelor sintetice.
- Instructiuni pentru build si rulare in productie.
- Demonstratia finala.