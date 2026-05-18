# Advanced Editable Data Table

A React-based data table that handles 10,000+ rows with inline editing, virtual scrolling, sorting, filtering, and CSV export.

## Setup

npm install
npm run dev

## Approach & Decisions

### State Management — Context + useReducer
Used React Context with `useReducer` instead of Redux. For a self-contained table component, Redux would be overkill. The reducer handles all row-level operations: `START_EDIT`, `UPDATE_FIELD`, `SAVE_ROW`, `CANCEL_ROW`, `UNDO_ROW`. Each row tracks its own dirty state, so only changed rows re-render.

### Performance — Virtual Scrolling
Used `react-window` (`List`) to render only the visible rows (~15 at a time) regardless of dataset size. Filtering and sorting are done with `useMemo` so they don't re-run on unrelated state changes. Data generation runs once on mount inside a `useEffect`.

### Dual View Mode
Both virtual scrolling and pagination are implemented with a toggle in the toolbar. Virtual scroll is the default; pagination is available as a fallback as specified in the requirements.

### Inline Editing
Each row has a local edit mode. When editing starts, a snapshot of the row is saved. Undo restores to that snapshot (within the session). Save commits the edit to the main rows array. Cancel discards without saving.

### Sorting
Multi-column sorting — click a column header to add it to the sort queue (asc → desc → removed). Sort priority is shown as a small numbered badge. Multiple columns can be sorted simultaneously.

### Filtering
Per-column filter inputs below the headers. Filters are applied with a debounce-free `useMemo` (fast enough given the in-memory data). A "Clear Filters" button appears when any filter is active.

### CSV Export
Pure JS blob-based export. Works on the current filtered+sorted view, not the full dataset, so what you see is what you export.

### Unsaved Changes Warning
`beforeunload` event is attached when any row has unsaved edits, prompting the user before they leave.

### Styling
Plain CSS files per component — no UI library, no Tailwind. Keeps the dependency tree clean and shows CSS fundamentals.

## Known Limitations

- Undo only supports one level (back to the state when Edit was clicked). No multi-step undo history.
- Virtual scroll row height is fixed at 40px. Rows with long content may clip.
- No server-side sorting/filtering — all 10,000 rows are loaded into memory on mount.
- `beforeunload` warning only triggers on page refresh/close, not on React Router navigation (no router is used here).
- No column reordering or resizing.
