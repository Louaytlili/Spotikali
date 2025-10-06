# Frontend

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.1.1.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Project notes & troubleshooting

- This repository uses a fallback CSS theme in `src/styles.css` to avoid Tailwind/PostCSS runtime issues encountered earlier; if you want to re-enable Tailwind, install `@tailwindcss/postcss` and ensure `postcss.config.cjs` requires it rather than `tailwindcss` directly.
- If you see build-time errors referencing `tailwindcss` or `@tailwindcss/postcss`, try removing `node_modules/tailwindcss` and run `npm install` (or `npm ci`) after closing editors/terminals — Windows file locks can cause `EPERM` during package updates.
- If `ng serve` crashes with missing modules (e.g., `cli-truncate`), run `npm install` to restore dependencies.

New visual and UX scaffolds added in this branch:

- Glass/neon theme tokens and utilities in `src/styles.css`.
- Keyboard player shortcuts (space/arrow keys) in `src/app/layout/player/player.component.ts`.
- Waveform component scaffold: `src/app/components/ui/waveform.component.ts` (needs hooking to `PlayerService`).
- Lyrics panel scaffold: `src/app/components/ui/lyrics-panel.component.ts`.
- Header search removed per request; header is at `src/app/components/header/header.component.ts`.

Useful scripts added in this repo (see `package.json`):

- `npm run start` — start the dev server (default port 4300)
- `npm run start:dev` — start the dev server with the development configuration and source maps

Note: the `clean` npm script uses `rimraf` which is not currently installed. Run `npm install -D rimraf` before using `npm run clean`.
