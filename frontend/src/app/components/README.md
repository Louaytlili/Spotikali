Components

This directory contains standalone, presentational components used across the app.

Conventions
- Keep components small and focused (Player, Sidebar, PlaylistGrid, Suggestions, SearchBar, Profile, Queue, etc.).
- Use the `src/app/components/index.ts` barrel when importing multiple components to keep imports concise.
- Prefer `CommonModule` imports for structural directives inside standalone components.

Adding a component
1. Create a folder under `components/` with the component file (standalone: true).
2. Export the component from `components/index.ts`.
3. Add the component to `src/app/app.ts` imports if used at the root.
