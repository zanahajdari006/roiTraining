# Session 27 · React Hooks

Lesson code for Session 27. Like Sessions 23 to 26, these files don't open with Live Server: they run with Vite. Each folder is a snapshot of `src/` (and `public/`) at the end of one code slide.

## Run it

Run these from **this** `react-hooks` folder. In the `training` folder itself there is no `package.json`, so `npm run dev` fails there with `ENOENT`.

```bash
cd react-hooks
npm install       # once: downloads React and Vite into node_modules
npm run step1     # then open http://localhost:5173
```

Stop the server with **Ctrl+C** before starting another one.

| Command | Runs |
| --- | --- |
| `npm run start` | `start/` |
| `npm run step1` | `step-1-usestate/` |
| `npm run step2` | `step-2-useeffect/` |
| `npm run step3` | `step-3-custom-hook/` |
| `npm run practice` | `practice/starter/` |
| `npm run solution` | `practice/solution/` |

There is no `npm run dev` here: each folder has its own command. Vite needs Node 20.19+ or 22.12+ (`node -v`).

## Folders

| Folder | Slide | What it shows |
| --- | --- | --- |
| `start/` | 2 | Exactly where Session 26 ended. Copy this if your project isn't working. |
| `step-1-usestate/` | 9 | `Header.jsx` and `AddItemForm.jsx` as function components. The form uses three `useState` calls; no `this` left in either file |
| `step-2-useeffect/` | 10 | `ItemList.jsx` as a function component: `useState` for items, loading and filter; `useEffect` with `[]` to load `items.json`; `useEffect` with `[items]` to put "4 to buy" on the browser tab |
| `step-3-custom-hook/` | 11 | `hooks/useFetch.js` (new): the loading logic as a custom hook. `ItemList.jsx` and `Suggestions.jsx` (new) both use it. `public/ideas.json` (new) holds the suggestions |
| `practice/starter/` | 12 | Movie Night as Session 26 ended (class components) |
| `practice/solution/` | 12 | Practice solution with hooks, including both bonuses: `hooks/useLocalStorage.js` and `hooks/useDocumentTitle.js` |

`AddItemForm.jsx` (step 1) and `ItemList.jsx` (steps 2 and 3) end with **Try it** comments: a change to make on purpose, and what you should see.

## Copying a step into your project

For students working in their own Shopping List project (`hello-react`): copy the folder's `src` and `public` folders into it, replacing the files with the same names. Files that aren't in the step folder stay as they are, like `index.css`. The step's `index.html` isn't needed there.

Step 3 adds a new folder, `src/hooks`, and a new file, `public/ideas.json`. Copy both.

The practice folders hold only `src/`. Copy it into the project where your movie app lives.

Start the project as usual:

```bash
cd hello-react
npm run dev
```

## Troubleshooting

| You see | Do this |
| --- | --- |
| A blank page, and `Rendered more hooks than during the previous render` in the console | A hook is below an early `return` (or inside an `if`). Move every `useState`, `useEffect` and `use...` call to the top of the component, above the first `return` |
| `npm run lint` says `React Hook "useEffect" is called conditionally` | The same mistake, found before the browser runs it. Same fix |
| `Invalid hook call. Hooks can only be called inside of the body of a function component` | A hook is inside a class, inside an event handler or another function, or outside any component. Hooks go only at the top of a function component or a custom hook |
| `setName is not a function` (or `setFilter`, `setItems`...) | The brackets are wrong: `const [name, setName] = useState('')`, square brackets, value first |
| The page keeps loading, and the Network tab fills with `items.json` | The `useEffect` that fetches has no `[]` at the end. Add it |
| `items.json` appears twice in the Network tab, or a `console.log` prints twice | Normal in development: StrictMode runs components and effects twice to catch mistakes. It doesn't happen after `npm run build` |
| `useEffect must not return anything besides a function`, then a blank page and `destroy is not a function` | The effect itself is `async`. Make an `async function` inside the effect and call it |
| `Unexpected token '<', "<!doctype "... is not valid JSON` | The URL in `useFetch('...')` is wrong, or the `.json` file isn't in `public/`. Vite answers a file it doesn't have with its `index.html` |
| A form field's error clears the other field's error too | The setter replaces the whole object: copy the rest with the spread, `setErrors({ ...errors, title: '' })` |
| Movie Night starts with old movies after a reload | That's `useLocalStorage` working. To start again: F12 → Application → Local storage → delete `movies`, then reload |
| `npm error enoent Could not read package.json` | You're in the wrong folder. `cd react-hooks` (or `cd hello-react`) first |
| `Missing script: "dev"` in `react-hooks` | Use `npm run step1` and the others in the table above |
| The terminal says 5174, not 5173 | Another step is still running. Press Ctrl+C in its terminal, or open the address this terminal shows |

## Git

Never commit `node_modules`. If you see it in your list of changes, stop and ask.
