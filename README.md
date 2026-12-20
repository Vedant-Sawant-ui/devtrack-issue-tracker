# DevTrack Issue Tracker

## Project Overview

DevTrack is a full-stack issue tracker demonstrating MERN stack fundamentals with a modern React + TypeScript frontend, Express + Node backend, and MongoDB persistence. It supports creating, updating, deleting, and filtering issues, with aggregate statistics displayed in a compact StatsBar. The UI is designed to be readable, user-friendly, and responsive, with inline feedback, edit modes, and release-notes generation.

## Features

- **Create issues** — title, description, priority, tag
- **Edit issues** — inline pre-fill, "Update" mode, cancel support
- **Delete issues** — per-row delete button in the issue list
- **Filter issues** — All / Open / In Progress / Resolved
- **StatsBar** — total, open, in-progress, resolved counts with color-coded badges; empty state when no issues exist
- **Generate Release Notes** — formats Resolved issues into Markdown with **Copy to Clipboard** and **Download .md** actions
- **Responsive layout** — works narrow (mobile) and wide (desktop)
- **No authentication** — open for demo; RBAC not implemented (see Known Limitations)

## MERN + Tooling Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | React 19, TypeScript, Vite, Axios |
| **Styling** | Inline CSS `style` props (no external CSS-in-JS); CSS variables in `index.css` |
| **Build** | `vite` / `tsc -b` / `oxlint` |
| **Backend** | Express 5, Node.js |
| **Database** | MongoDB (Mongoose ODM) |
| **API** | REST over HTTP (`/issues` CRUD + `/issues?q=` search) |
| **Linting** | Oxlint with React and TypeScript rules |
| **Package Manager** | npm |

## Architecture Diagram (Mermaid)

```mermaid
flowchart TD
    subgraph Frontend [Browser / Vite React]
        A[App.tsx] -->|renders| B[StatsBar]
        A -->|renders| C[FilterBar]
        A -->|renders| D[IssueForm]
        A -->|renders| E[IssueList]
        A -->|renders| F[ReleaseNotesModal]
        D -->|onSubmit| A
        E -->|onStatusChange| A
        E -->|onEdit| A
        E -->|onDelete| A
        F -->|onGenerate| A
    end

    subgraph Backend [Node / Express / MongoDB]
        G[api.js] -->|fetchWrapper| H[axios instance]
        H -->|GET/POST/PUT/DELETE| I[MongoDB via Mongoose]
    end

    A -->|HTTP calls| G
    style Frontend fill:#e3f2fd,stroke:#1976d2,stroke-width:2px
    style Backend fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
```

## Setup & Environment

1. **Prerequisites**: Node.js 20+, npm 10+, MongoDB Atlas or local MongoDB instance.
2. **Clone / open** the repository in VS Code.
3. **Backend env**: Copy `backend/.env` and set `MONGO_URI` to your MongoDB connection string (the provided `.env` has a placeholder).
4. **Frontend env**: Copy `frontend/.env`; `VITE_API_URL` defaults to `http://localhost:5000`.
5. **Install dependencies**:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```
6. **Start the backend**:
   ```bash
   cd backend
   npm run dev   # runs nodemon server.js
   ```
7. **Start the frontend** (in a new terminal):
   ```bash
   cd frontend
   npm run dev   # runs vite
   ```
8. **Open** `http://localhost:5173` (Vite default) in your browser.

## Run Commands

| Goal | Command |
| --- | --- |
| Start backend dev server | `cd backend && npm run dev` |
| Start frontend dev server | `cd frontend && npm run dev` |
| Build frontend for production | `cd frontend && npm run build` |
| Type-check frontend | `cd frontend && npx tsc -b` |
| Lint frontend | `cd frontend && npm run lint` |
| Start both concurrently (optional) | Use `concurrently` or open two terminals |

## Screenshots / Demo Placeholders

| Feature | Placeholder |
| --- | --- |
| Main dashboard (StatsBar + FilterBar + IssueList) | _add screenshot here_ |
| Issue creation form with inline error banner | _add screenshot here_ |
| Edit mode pre-fill and "Update Issue" button | _add screenshot here_ |
| Release Notes modal with Generate / Copy / Download | _add screenshot here_ |

## Known Limitations

- **No auth / RBAC** — any user can create, edit, or delete any issue. Intended for demo purposes only.
- **No pagination** — all issues are fetched from the backend and rendered on one page. Large datasets will need server-side pagination.
- **In-memory only on this frontend** — the current plan wires CRUD to a placeholder backend; the backend routes (`server.js`, `routes/issueRoutes.js`) are empty and must be implemented separately for persistent storage.
- **No server-side rendering** — purely client-side Vite + React.
- **Fixed filter bar** — the filter operates on the client-side issue array; a production app would filter in the database query.

## Code0 Usage Examples

Each example below follows the same structure: the goal you wanted to achieve, the Code0 output (what the tool returned), an independent verification step, and the outcome (what was actually achieved).

### Example 1 — API CRUD helpers

**Goal**: Add typed CRUD helpers to `frontend/src/services/api.js` returning `{ success, data, error }`.

**Code0 output**: The tool returned the full file content showing the new `listIssues`, `createIssue`, `updateIssue`, `deleteIssue`, and `searchIssues` functions, each wrapping axios calls in a `fetchWrapper` that safely returns `{ success, data, error }` even on network failure.

**Independent verification**: Run `cd frontend && npx tsc -b` to type-check; no type errors should appear from the new helpers.

**Outcome**: API service now exports typed CRUD methods that the rest of the frontend consumes, with defensive error handling.

### Example 2 — IssueForm edit mode + inline banners

**Goal**: Add edit mode (`editingId` prop), pre-fill from `initialData`, show "Update Issue"/"Create Issue" label, inline red error banner and blue loading banner above the form instead of `alert()`.

**Code0 output**: The tool returned the full `IssueForm.jsx` file with the new `editingId`, `onCancel`, `loading`, and `error` state; the form renders conditional banners above the submit button and switches the submit label based on edit mode.

**Independent verification**: Run the dev server `cd frontend && npm run dev`, open the form, click "Edit" on an issue in the list, verify the form pre-fills and the label says "Update Issue", submit to see the inline banner, click "Cancel" to close without persisting.

**Outcome**: IssueForm now supports creation and editing with visual feedback banners, no alert() calls.

### Example 3 — IssueList Edit/Delete + status chips

**Goal**: Add per-row Edit and Delete buttons, status-change dropdowns, and an empty-state paragraph when no issues exist.

**Code0 output**: The tool returned `IssueList.jsx` with Edit/Delete buttons styled with subtle borders and colors, a status `<select>` per row, and a `<p>No issues yet — add one above!</p>` rendered when the issue array is empty.

**Independent verification**: Run the dev server, verify that each list row has Edit/Delete buttons, that clicking Edit sets the editing state in App, that Delete removes the row from the list and the StatsBar counts update, and that the empty state appears when all issues are deleted.

**Outcome**: IssueList is fully interactive with edit/delete/status actions, and the UI gracefully handles the empty state.

### Example 4 — Release Notes Markdown + copy/download

**Goal**: Add a "Generate Release Notes" button in the ReleaseNotesModal that formats Resolved issues into Markdown, plus Copy to Clipboard and Download .md buttons.

**Code0 output**: The tool returned `ReleaseNotesModal.jsx` with `generateMarkdown()` that builds a Markdown string from Resolved issues, `navigator.clipboard.writeText()` for copying, and a Blob + `<a download>` for downloading a `.md` file named `release-notes-YYYY-MM-DD.md`.

**Independent verification**: Run the dev server, open the Release Notes modal when there are Resolved issues, click "Generate Release Notes", then click "Copy" and verify the markdown text is in the clipboard (paste into any text editor), then click "Download" and verify a `.md` file appears in the downloads folder.

**Outcome**: ReleaseNotesModal generates Markdown, copies it to the clipboard, and saves a `.md` file on demand.

### Example 5 — App.tsx single source of truth + StatsBar sync

**Goal**: Wire App.tsx so that creating, updating, deleting, or filtering issues updates both the issue list and the StatsBar counts from one `useState` source of truth, with no stale state.

**Code0 output**: The tool returned `App.tsx` that owns `issues` state via `useState`, fetches from the backend on mount, and defines `handleCreate`, `handleUpdate`, `handleDelete`, `handleStatusChange`, and `handleFilterChange` — each mutates `issues` immutably and re-renders `StatsBar` and `IssueList` from the same array. The `filteredIssues` derived variable feeds `IssueList`, while raw counts feed `StatsBar`.

**Independent verification**: Run the dev server, create a new issue, verify the StatsBar "Total Issues" increments and the new issue appears in the list; edit an issue's status to "Resolved", verify the Resolved count increments and the issue moves out of the list (or changes visual state); delete an issue, verify the count decrements; switch the filter to "Resolved", verify only resolved issues show and the counts update accordingly.

**Outcome**: All mutations flow through a single `issues` state, StatsBar and IssueList always reflect the latest data, and there is no stale state — the user reports this works as expected.