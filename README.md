# Movie Ticket Booking

A small React and Vite frontend for selecting ticket quantities for a short list of movies. The current app is a client-side demo: each movie card keeps its own quantity in React state and calculates a displayed total from the ticket price.

## Features

- Displays three movies: *Spirited Away*, *Madagascar*, and *Demon Slayer: Mugen Train*.
- Shows a ticket price in euros for each movie.
- Lets a visitor increase or decrease the selected quantity on each movie card.
- Limits the quantity on each card to five tickets and disables the increase/decrease buttons at the corresponding limit.
- Resets a card's quantity to zero.
- Calculates and displays the per-card total as `ticket price × selected quantity`.
- Shows a status message for no tickets selected, tickets selected, or the five-ticket limit reached.
- Uses responsive wrapping for the movie cards through utility classes.

The interface does not implement checkout, payment, user accounts, movie data loading, showtimes, seat selection, or persistence. Quantities are local to each card and reset when the page is reloaded.

## Tech stack

- React 19
- React DOM 19
- Vite 8 with the React plugin
- Tailwind CSS 4 with its Vite plugin
- PropTypes for `MovieCard` prop validation
- Oxlint for linting

## Requirements

- Node.js and npm

The repository does not declare a specific Node.js version. Use a Node.js version supported by the installed Vite version.

## Getting started

From the project root, install dependencies and start the Vite development server:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite in the terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the local Vite development server. |
| `npm run build` | Creates a production build in `dist/`. |
| `npm run preview` | Serves the production build locally for preview. Run `npm run build` first. |
| `npm run lint` | Runs Oxlint. |

## Project structure

```text
movie-booking/
├── index.html                  # HTML entry point and app mount element
├── public/
│   ├── favicon.svg             # Public favicon
│   └── icons.svg               # Public SVG asset
├── src/
│   ├── App.jsx                 # Page layout and hard-coded movie list
│   ├── App.css                 # Stylesheet present in the project (not imported by the app entry)
│   ├── index.css               # Imports Tailwind CSS
│   ├── main.jsx                # React entry point
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   └── components/
│       ├── Header.jsx          # Page title and tagline
│       ├── MovieCard.jsx       # Movie price and ticket quantity controls
│       └── Footer.jsx          # Footer text
├── package.json                # Dependencies and npm scripts
├── package-lock.json           # Locked npm dependency tree
├── vite.config.js              # React and Tailwind Vite plugins
└── .gitignore                  # Ignores dependencies, build output, and local files
```

## Components

### `App`

Composes the header, the “Available Movies” section, three `MovieCard` instances with their titles and prices, and the footer.

### `Header`

Renders the “Movie Ticket Booking” heading and the prompt “Choose your favorite movie!”.

### `MovieCard`

Accepts a required string `title` and required numeric `price`. It stores a quantity from zero to five in component state and renders the quantity controls, total, and selection status.

### `Footer`

Renders the static footer text “© 2026 Movie Booking App”.

## Dependencies

Runtime dependencies declared in `package.json`:

- `react` and `react-dom` — UI rendering.
- `prop-types` — runtime prop type declarations for `MovieCard`.
- `tailwindcss` and `@tailwindcss/vite` — Tailwind CSS and its Vite integration.

Development dependencies declared in `package.json`:

- `vite` — development server and build tool.
- `@vitejs/plugin-react` — React integration for Vite.
- `@vitejs/devtools`, `@vitejs/devtools-rolldown`, and `@vitejs/devtools-vite` — Vite development tooling packages declared by the project.
- `oxlint` — lint command implementation.
- `@types/react` and `@types/react-dom` — React type declarations.

## GitHub publication notes

The existing `.gitignore` excludes `node_modules/`, `dist/`, local `*.local` files, logs, and common editor/OS files. Keep `package-lock.json` in the repository so npm installs can use the project's lockfile. No license file or repository URL is currently present; choose and add those separately if desired before publishing.
