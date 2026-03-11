# 3 ember MVP demo

Mobil-first szavazasi mozgosito demo alkalmazas React + Vite frontenddel, FastAPI backenddel es PostgreSQL adatbazissal.

## Projekt struktura

```text
project-root/
  frontend/
  backend/
  docker-compose.yml
  README.md
```

## Fobb funkciok

- vallalas, hogy a felhasznalo elmegy szavazni
- szavazasi terv rogzitese
- 3 kapcsolat kezelese
- egyszeru uzenetsablon-generalas
- dashboard nezet a haladas kovetesere

## Technologia

Frontend:

- React
- Vite
- React Router
- sima CSS

Backend:

- FastAPI
- SQLAlchemy
- Pydantic
- PostgreSQL

Dev kornyezet:

- Docker
- Docker Compose

## Futtatas

```bash
docker compose up --build
```

Ezutan:

- Frontend: http://localhost:5173
- Backend: http://localhost:8000
- API docs: http://localhost:8000/docs

## Frontend oldalak

- LandingPage
- StartPage
- PlanPage
- ContactsPage
- MessagesPage
- ChainPage
- DashboardPage

## Komponensek

- Button
- Card
- Badge
- ProgressBar
- ContactForm
- ContactList
- MessageTemplateCard
- ChainTree
- StatsCard

## Backend endpointok

- `POST /session/guest`
- `GET /session/me`
- `POST /plans`
- `GET /plans/me`
- `POST /contacts`
- `GET /contacts`
- `PATCH /contacts/{id}`
- `POST /messages/generate`
- `GET /dashboard/me`
- `GET /health`

## Telepitett csomagok

Frontend:

- react
- react-dom
- react-router-dom
- vite
- @vitejs/plugin-react

Backend:

- fastapi
- uvicorn
- sqlalchemy
- psycopg2-binary
- pydantic
- python-dotenv

## Megjegyzes

Ez a projekt tudatosan MVP-szintu. Nincs teljes auth rendszer, nincs tulkomplikalt allapotkezeles, es az uzenetgeneralas sablon alapu.
