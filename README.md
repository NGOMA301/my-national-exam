# VRS (Vehicle Rental & Reservation Subsystem)

Vehicle rental and reservation management with a Node.js/Express/MongoDB backend and React/Vite frontend.

## Features

- CRUD for customers, vehicles, and reservations
- Session-based authentication
- Consolidated reservation report
- **Local storage fallback** when the backend is unavailable (configurable via env)

## Setup (development)

1. Install backend dependencies:

```bash
npm install
```

2. Install frontend dependencies:

```bash
cd client && npm install
```

3. Copy environment files:

```bash
cp .env.example .env
cp client/.env.example client/.env
```

4. Start MongoDB and seed data:

```bash
npm run seed
```

5. Start backend and frontend (separate terminals):

```bash
npm run dev
cd client && npm run dev
```

6. Open http://localhost:5173 and log in with `admin` / `admin123`.

## Environment variables

### Backend (`.env`)

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/VRS` |
| `SESSION_SECRET` | Session signing secret | — |
| `PORT` | Server port | `4000` |
| `NODE_ENV` | `production` serves built frontend | `development` |

### Frontend (`client/.env`)

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:4000/api` |
| `VITE_ENABLE_LOCAL_STORAGE` | Fall back to browser local storage when backend is down | `false` |

Set `VITE_ENABLE_LOCAL_STORAGE=true` to enable offline CRUD. When the API is unreachable, data is read/written in the browser. Login with `admin` / `admin123` works offline using cached credentials.

## Local storage fallback

When `VITE_ENABLE_LOCAL_STORAGE=true`:

1. The app tries the backend API first.
2. On network failure, CRUD uses `localStorage` keys (`vrs_customers`, `vrs_vehicles`, `vrs_reservations`).
3. An offline banner appears when operating without the backend.
4. Sample seed data is created on first offline use if storage is empty.

## Testing

Run offline/local storage unit tests:

```bash
cd client && npm test
```

Or from the project root:

```bash
npm run test:offline
```

## Production deployment

### Option 1: Docker Compose (recommended)

```bash
docker compose up --build -d
```

App: http://localhost:4000  
MongoDB: port 27017

### Option 2: Manual build

```bash
npm install
cd client && npm install && npm run build
cd ..
NODE_ENV=production npm start
```

The server serves the React build from `client/dist` and API routes under `/api`.

## API

- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET|POST /api/customers`
- `GET|PUT|DELETE /api/customers/:id`
- `GET|POST /api/vehicles`
- `GET|PUT|DELETE /api/vehicles/:id`
- `GET|POST /api/reservations`
- `GET|PUT|DELETE /api/reservations/:id`
- `GET /api/reservations/report/export`
- `GET /health`
