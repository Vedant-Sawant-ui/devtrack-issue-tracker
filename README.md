# DevTrack — MERN Issue Tracker & Release Notes Exporter

## 1. Project Name & Description
DevTrack is a MERN stack (MongoDB, Express.js, React.js, Node.js) issue tracker with filtering, status updates, and Markdown release notes export.

## 2. Features & Functionality
- Create, read, update, and delete issues (`Open`, `In Progress`, `Resolved`; `Low`, `Medium`, `High`; `Bug`, `Feature`, `Enhancement`)
- Search and filter issues via `/api/issues`
- Live summary counts and Release Notes modal (copy + `.md` download)
- Centralized error handling (`400`, `404`, `409`, `500`)

## 3. Technologies Used
- Backend: Node.js, Express, Mongoose, `cors`, `dotenv`, `nodemon`
- Frontend: React, Vite, Axios, TypeScript (`tsconfig.app.json` with JS interop)
- Database: MongoDB Atlas

## 4. Application Architecture
`React (Vite)` -> `Axios (api.js)` -> `Express (/api/issues)` -> `Mongoose (Issue.js)` -> `MongoDB Atlas`

## 5. Setup & Installation Instructions
1. Clone `https://github.com/Vedant-Sawant-ui/devtrack-issue-tracker.git`
2. Backend: `cd backend && npm install` and create `.env` from `.env.example` (`PORT=5001`, `MONGO_URI=...`)
3. Frontend: `cd frontend && npm install` and create `.env` from `.env.example` (`VITE_API_URL=http://localhost:5001/api`)

## 6. Instructions to Run the Application
- Backend: `cd backend && npm run dev`
- Frontend: `cd frontend && npm run dev`

## 7. Screenshots or Short Demonstration
- Dashboard: <img width="1440" height="900" alt="Screenshot 2026-12-20 at 8 31 05 PM" src="https://github.com/user-attachments/assets/ee7f3f7e-7257-4b6b-8f22-9ff2fda8b950" />

- Filters & Edit: <img width="1440" height="900" alt="Screenshot 2026-12-20 at 8 31 13 PM" src="https://github.com/user-attachments/assets/6291665e-98a4-4e0c-a7b4-37a6907c59d0" />

- Release Notes: <img width="651" height="157" alt="Screenshot 2026-12-20 at 8 44 26 PM" src="https://github.com/user-attachments/assets/3d03cf90-a86e-4a75-a1d2-339323f6e0ea" />

- API & Logs: <img width="1440" height="900" alt="Screenshot 2026-12-20 at 8 43 21 PM" src="https://github.com/user-attachments/assets/c13d26b9-7125-4d78-b476-634877102e27" />


- Demo Video: https://github.com/user-attachments/assets/b6bdbcf5-d4c0-4ef8-b931-1ec5c1288428



## 8. AI Development Experience (Code0)
Used Code0 VS Code extension for initial scaffolding and audits, then independently verified API contracts, port `5001` binding, `.env` exclusion, and UI flows.

## 9. Specific Tasks Where Code0 Was Used
1. Controller & error middleware structure — verified `400`/`404`/`409` responses
2. API client alignment — verified `/api/issues` route prefix and query params
3. TypeScript/JSX interop — verified `npm run build` passes
4. UI state & edit flow — verified status updates and form resets
5. Release notes formatting — verified clipboard fallback and `.md` export

## Known Limitations
- No authentication/RBAC or multi-project workspaces
- Broad CORS in local dev; tighten origin allowlist for production
- Release notes rely on issue timestamps rather than a separate `resolvedAt` field
