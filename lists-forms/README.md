# Session 26 · Lists, Keys & Forms

Lesson code for Session 26. Like Sessions 23 to 25, these files don't open with Live Server: they run with Vite. Each folder is a snapshot of `src/` (and `public/`) at the end of one code slide.

## Run it

Run these from **this** `lists-forms` folder. In the `training` folder itself there is no `package.json`, so `npm run dev` fails there with `ENOENT`.

```bash
cd lists-forms
npm install       # once: downloads React and Vite into node_modules
npm run step1     # then open http://localhost:5173
```

Stop the server with **Ctrl+C** before starting another one.

| Command | Runs |
| --- | --- |
| `npm run start` | `start/` |
| `npm run step1` | `step-1-keys/` |
| `npm run step2` | `step-2-controlled-form/` |
| `npm run step3` | `step-3-validation/` |
| `npm run practice` | `practice/starter/` |
| `npm run solution` | `practice/solution/` |

There is no `npm run dev` here: each folder has its own command. Vite needs Node 20.19+ or 22.12+ (`node -v`).

## Folders

| Folder | Slide | What it shows |
| --- | --- | --- |
| `start/` | 2 | Exactly where Session 25 ended. Copy this if your project isn't working. |
| `step-1-keys/` | 9 | `KeyDemo.jsx`: the index-key bug and the fix. `ItemList.jsx`: filter first, then map, with filter buttons |
| `step-2-controlled-form/` | 10 | `AddItemForm.jsx`: controlled inputs, one `handleChange`, a live preview. It replaces the quick-add buttons |
| `step-3-validation/` | 11 | `AddItemForm.jsx`: `onSubmit`, `preventDefault`, `validate()`, error messages, reset. `ItemList.jsx` passes `items` and `onAdd` down |
| `practice/starter/` | 12 | Movie Night as Session 25 ended |
| `practice/solution/` | 12 | Practice solution, including the bonus |

`KeyDemo.jsx`, `ItemList.jsx` (step 1) and both versions of `AddItemForm.jsx` end with a **Try it** comment: a change to make on purpose, and what you should see.

## Copying a step into your project

For students working in their own Shopping List project (`hello-react`): copy the folder's `src` and `public` folders into it, replacing the files with the same names. Files that aren't in the step folder stay as they are: `index.css`, and `LikeButton.jsx`, which `App.jsx` stops using in step 1. The step's `index.html` isn't needed there.

The practice folders hold only `src/`. Copy it into the project where your movie app lives.

Start the project as usual:

```bash
cd hello-react
npm run dev
```

## Troubleshooting

| You see | Do this |
| --- | --- |
| The page flashes and the list resets when you click Add | Put `onSubmit={this.handleSubmit}` on the `<form>` and call `event.preventDefault()` first in `handleSubmit` |
| You can't type in a box | It has `value` but no `onChange` |
| Typing in one box changes another | The input's `name` doesn't match its key in state, or the handler sets a fixed key instead of `[event.target.name]` |
| `Each child in a list should have a unique "key" prop` | Put `key={item.id}` on the element `map` gives back (`<Item>`), not on the `<li>` inside it |
| A note or typed text jumps to the wrong row | You're using the index as the key. Use the item's `id` |
| `2 + 1` gives `21` | `event.target.value` is always text. Wrap it in `Number()` |
| A red error box in the browser | Read it: it names the file and the line |
| `npm error enoent Could not read package.json` | You're in the wrong folder. `cd lists-forms` (or `cd hello-react`) first |
| `Missing script: "dev"` in `lists-forms` | Use `npm run step1` and the others in the table above |
| The terminal says 5174, not 5173 | Another step is still running. Press Ctrl+C in its terminal, or open the address this terminal shows |

## Git

Never commit `node_modules`. If you see it in your list of changes, stop and ask.
