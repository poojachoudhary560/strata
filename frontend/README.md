# Strata Frontend (Phase 1A — Flat Board MVP)

React (JavaScript) frontend for the Strata Jira-style Scrum & Kanban board application, styled with co-located SCSS Modules and powered by a normalized Zustand store.

## Tech Stack

- **Framework:** React 19 (JavaScript `.jsx` / `.js`)
- **Build Tool:** Vite 6
- **State Management:** Zustand 5
- **Styling:** SCSS Modules (`sass`) with shared design tokens

## Getting Started

Install dependencies and start the local development server from inside `/frontend`:

```bash
npm install
npm run dev
```

> On Windows PowerShell where `npm.ps1` execution is restricted, use `npm.cmd` (e.g., `npm.cmd install`, `npm.cmd run dev`).

### Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally

## Project Structure

```text
frontend/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── api/
    │   ├── mockBoardData.js          # Flat mock board payload (columns, users, sprints, issues)
    │   └── normalizeBoardResponse.js # Single-pass O(N) normalization into entity maps
    ├── store/
    │   ├── useBoardStore.js          # Canonical normalized Zustand store + UI state & actions
    │   └── selectors.js              # Modular pipeline: scope -> filter -> group -> sort
    ├── styles/
    │   ├── _variables.scss           # Shared color, spacing, typography, and breakpoint tokens
    │   └── global.scss               # Global resets and base styles
    ├── components/
    │   ├── atoms/                    # Avatar, Badge, Button, Input, IssueTypeIcon, PriorityIcon
    │   ├── molecules/                # IssueCard, ColumnHeader, AssigneeFilter
    │   ├── organisms/                # FilterBar, ColumnDropZone, BoardCanvas, TicketDetailModal
    │   └── templates/                # ScrumBoardTemplate, KanbanBoardTemplate
    ├── pages/
    │   └── BoardPage/                # Top navigation switcher + active board template + lazy modal
    ├── App.jsx
    └── main.jsx
```

## Architecture Highlights

- **Normalized State & O(1) Card Subscriptions:** `IssueCard` is wrapped in `React.memo`, accepts only `issueId`, and subscribes directly to `s.issues[issueId]` in Zustand.
- **Modular Selector Pipeline:** `selectBoardColumnIssues` composes pure stage functions (`filterIssuesByScope`, `filterIssuesByCriteria`, `groupIssuesIntoColumns`, `sortColumnBucketsToIds`) so swimlanes/`groupBy` can be inserted cleanly in Phase 1B.
- **Code Splitting:** `TicketDetailModal` is lazy-loaded via `React.lazy` and `Suspense`, keeping the modal chunk out of the initial bundle until an issue card is opened.
- **Responsive Layout:** On mobile (`< 768px`), columns span `85vw` with horizontal CSS scroll-snap; on tablet/desktop, columns use `min-width: 300px` with scroll-snap disabled.
