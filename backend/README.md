# devtrack-issue-tracker

## Backend

Set `MONGO_URI` in `backend/.env` before starting the server. The backend listens
on `PORT` (default `5001`) and serves issue routes under `/api/issues`.

Run the development server from this directory with `npm run dev`. Set the
frontend's `VITE_API_URL` to the backend origin, such as `http://localhost:5001`;
the frontend service adds the `/api` route prefix.
