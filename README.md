# Field Notes Studio

Field Notes Studio is a full-stack personal capture workspace. It combines a responsive browser UI with a Node.js HTTP backend and persistent JSON storage, so the project runs locally without third-party services.

## Features

- Create, edit and archive notes.
- Classify notes as `found` or `thought` and assign a color, place and tags.
- Search across note content, places and tags.
- Filter by type and sort by newest, oldest or title.
- Dashboard metrics for total notes, recent activity and streak.
- Insights page with active day, place ranking, tag cloud and seven-day activity chart.
- Export notes, archive and activity history to a JSON download.
- Light/dark theme switch, responsive layout and keyboard shortcuts: `N` opens the note form and `Cmd/Ctrl + K` focuses search.
- Backend health status in the UI and an append-only activity event log.

## API

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Health check and server version |
| GET | `/api/bootstrap` | Initial application payload |
| GET | `/api/notes?q=&type=` | Search and filter active notes |
| POST | `/api/notes` | Create a validated note |
| PATCH | `/api/notes/:id` | Update a note |
| POST | `/api/notes/:id/archive` | Archive a note |
| DELETE | `/api/notes/:id` | Delete a note |
| GET | `/api/insights` | Compute workspace analytics |
| GET | `/api/export` | Return portable workspace JSON |

Create/update payloads accept `text`, `type`, `color`, `place` and `tags`. The server validates text length, whitelists types and colors, normalizes tags and rejects malformed JSON.

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm start
```

Then open `http://localhost:4173`. Data is stored in `data.json`, which is updated by the server. No database or build step is required.

## Project map

- `server.js` — static file server, REST API, validation, persistence and insight calculations.
- `index.html` — application shell and dialogs.
- `app.js` — API client, rendering, navigation and interactions.
- `styles.css` — responsive visual system.
- `data.json` — local persistent workspace data.
- `manifest.json` — machine-readable feature and endpoint manifest.
