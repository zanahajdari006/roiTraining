# Session 28 · Context API and Error Boundaries

This is a standalone Vite project for today's lesson. Its folders are separate working snapshots, so students can run each example without changing the files in the other examples.

## Start the lesson

Open a terminal in this folder (`session-28-context-error-boundaries`) and install the project dependencies once:

```bash
npm install
```

Then start one folder at a time:

| Command | Folder | What opens |
| --- | --- | --- |
| `npm run start` | `start/` | Shopping List at the end of Session 27; a warm-up to spot shared state |
| `npm run context` | `context/` | Context creation, providing a value, and consuming it in components |
| `npm run errors` | `error-boundary/` | A class Error Boundary catching a child render error |
| `npm run practice` | `practice/starter/` | Movie Night exercise with TODOs |
| `npm run solution` | `practice/solution/` | Completed Movie Night exercise |

Open the address Vite prints, usually `http://localhost:5173`. Stop the running folder with **Ctrl+C** before starting another. Vite 7 requires Node 20.19+ or 22.12+ (`node -v`).

## What each folder contains

Every runnable folder has an `index.html` and a `src/` folder. `src/main.jsx` starts React, `src/App.jsx` is the top-level screen, and `src/App.css` supplies the page styles.

| Folder | Contents and purpose |
| --- | --- |
| `start/` | The previous Shopping List project. Use it to ask where list state needs to be shared. Its `public/` folder contains the JSON data used by the app. |
| `context/` | A working Shopping List example. `src/context/ShoppingContext.jsx` creates the context and provider; `src/components/` contains consumers that read the list and actions. |
| `error-boundary/` | The Context example plus `src/components/ErrorBoundary.jsx` and an error demo. Break and reset the demo panel while the Shopping List remains available. |
| `practice/starter/` | Student version of Movie Night. It begins with prop passing and has TODOs for moving state into context and implementing the boundary. |
| `practice/solution/` | Completed Movie Night exercise with multiple context consumers and a contained render-error demo. |
| `vite.config.js` | Shared Vite settings for all five runnable folders. |
| `package.json` | Dependencies and the five commands above. |
| `teaching-script.md` | A timed 60-minute teacher talk track, demo cues, practice prompts, and exit check. |

## Suggested lesson flow

1. Run `npm run start`. Ask which components need the movie or shopping list data.
2. Run `npm run context`. Trace `createContext` in `ShoppingContext.jsx`, the provider in `App.jsx`, then `useContext` in `Header`, `ItemList`, and `AddItemForm`. Notice that the filter stays in `ItemList` because no other component needs it.
3. Run `npm run errors`. Click **Break the panel**, then **Reset the demo**. The event handler changes state; the child throws during its next render, and the boundary replaces only that panel with fallback UI.
4. Assign `practice/starter/`. Students can check their work with `npm run solution`.

## Practice tasks

In `practice/starter/`:

1. Add `addMovie`, `toggleWatched`, and `removeMovie` to `MovieProvider`; provide the movie list and actions through `MovieContext`.
2. Wrap the app in `MovieProvider`. Update `MovieList`, `MovieCard`, and `AddMovieForm` to read the shared data and actions from context. Keep the filter local to `MovieList`.
3. Show the watched count in a component outside `MovieList`, using the same context.
4. Finish `ErrorBoundary` with `getDerivedStateFromError`, `componentDidCatch`, and friendly fallback UI. Wrap `Preview` so its render error doesn't remove the movie list.
5. Add a movie, mark it watched, remove it, trigger the render error, then reset the demo.

## React notes

This project uses React 19. The provider in the lesson uses the React 19 form `<ShoppingContext value={value}>`; `<ShoppingContext.Provider value={value}>` remains supported. A component calling `useContext` reads the value from the closest matching provider above it in the component tree. See the React references for [createContext](https://react.dev/reference/react/createContext) and [useContext](https://react.dev/reference/react/useContext).

An Error Boundary uses `static getDerivedStateFromError` to choose fallback UI and can use `componentDidCatch` to log details. React does not currently provide a direct function-component equivalent for these boundary methods. Boundaries catch descendant rendering errors, but not errors from event handlers, server rendering, the boundary itself, or most asynchronous callbacks. See the [React Component reference](https://react.dev/reference/react/Component).

## Troubleshooting

| You see | Do this |
| --- | --- |
| `npm error enoent Could not read package.json` | Change directory to `session-28-context-error-boundaries` before running npm commands |
| `useContext(...)` is `null` | Check that the component is below the matching context provider and imports the same context object |
| `useMovies must be used inside a MovieProvider` | Render the component inside `<MovieProvider>` |
| The demo error appears in the console | Expected: React reports the caught error in development; the boundary fallback should appear in the page |
| The page blanks after an event handler error | Error Boundaries don't catch event-handler errors. Use `try`/`catch` for errors thrown in event handlers |
| Reset doesn't clear the fallback | Change the boundary's `key` when resetting, as the demo does |
| The terminal says port 5174 | Another Vite server is using 5173. Stop it with Ctrl+C or use the address Vite printed |

Never commit `node_modules`; `npm install` recreates it from the lockfile.
