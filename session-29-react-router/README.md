# Session 29 · React Router

A standalone Vite project for today's lesson. Every folder is a separate working snapshot, so you can run one example without changing the others.

## Start the lesson

Open a terminal in this folder (`session-29-react-router`) and install once:

```bash
npm install
```

Then start one folder at a time. Stop it with **Ctrl+C** before you start the next one.

| Command | Folder | What it shows |
| --- | --- | --- |
| `npm run start` | `start/` | The Shopping List where Session 28 left it: one screen, one URL |
| `npm run step1` | `step-1-routes/` | `BrowserRouter`, `Routes`, `Route`, and a page for unknown addresses |
| `npm run step2` | `step-2-navigation/` | `Link` and `NavLink` |
| `npm run step3` | `step-3-parameters/` | `/items/:itemId`, `useParams` and `useNavigate` |
| `npm run step4` | `step-4-nested/` | The item route inside the items route, with `Outlet` and an index route |
| `npm run practice` | `practice/starter/` | Movie Night with TODOs |
| `npm run solution` | `practice/solution/` | Movie Night, finished |

Open the address Vite prints, usually `http://localhost:5173`.

## Add React Router to your own project

```bash
npm install react-router
```

Version 8 needs Node 22.22 or newer (`node -v`) and React 19.2.7 or newer. Import everything from `react-router`. Older tutorials use `react-router-dom`: that package ended with version 7.

If your Node is older and you can't update it, `npm install react-router@7` works with the same code.

## Practice tasks

In `practice/starter/`:

1. **Routes.** Put `BrowserRouter` around `App` in `main.jsx`. In `App.jsx`, add routes for `/`, `/movies` and `*`.
2. **Navigation.** In `Header.jsx`, add a `nav` with a `NavLink` to Home and one to Movies.
3. **Parameter.** Add the route `/movies/:movieId`, finish `MoviePage.jsx`, and make each title in `MovieCard.jsx` a `Link`.
4. **Nested.** Move the movie route inside the movies route, add an index route, and put an `Outlet` in `MoviesPage.jsx`.

Bonus: a Remove button on the movie page that removes the movie, then goes to `/movies` with `useNavigate`.

## Troubleshooting

| You see | Do this |
| --- | --- |
| `useRoutes() may be used only in the context of a <Router> component` | Put `BrowserRouter` around `App` in `main.jsx` |
| Every item says "No such item" | The id from the URL is text. Compare with `Number(itemId)` |
| The URL changes but the details don't appear | The parent page needs an `<Outlet />` |
| `Absolute route path "/:itemId" nested under path "/items" is not valid` | A child path has no slash at the start: `path=":itemId"` |
| Items you added are gone after a reload | Expected: the list lives in memory. Use `Link`, not `<a href>`, so the page doesn't reload |
| `Unsupported engine` during `npm install` | Your Node is older than 22.22. Update Node, or use `react-router@7` |

Never commit `node_modules`; `npm install` recreates it.
