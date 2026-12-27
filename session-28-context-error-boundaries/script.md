# Session 28 · Teaching Script

A 60-minute talk track for Context API and Error Boundaries. Use the quoted lines as written or adapt them to your class.

## Before class

Open a terminal in `session-28-context-error-boundaries`. Make sure dependencies are installed with `npm install`, then stop the server with **Ctrl+C** after each demo before starting the next one.

You will use these commands:

```powershell
npm run start
npm run context
npm run errors
npm run practice
npm run solution
```

Have the practice folder ready for students to edit: `practice/starter/`.

## 0–5 min · Welcome and goal

**Say:** “Today we’ll solve two different problems. First, how can several components share the same state without passing it through every component? Then, what can we do when one component crashes while React is drawing the page?”

**Say:** “By the end, you’ll be able to create and provide context, read it from components, and put fallback UI around a component that throws during rendering.”

**Do:** Start `npm run start`. Show the Shopping List and point out the component tree in `start/src/App.jsx` and `start/src/components/ItemList.jsx`.

**Ask:** “If the header also needed to show how many things are still to buy, where could it get that number?”

Take a few answers. Lead into the lesson: state currently lives in the list, while other components may need it too.

## 5–10 min · The problem Context solves

**Say:** “Props work well when a parent gives data to a child. But if a distant component needs the same data, we may end up passing it through components that don’t use it. Context gives a part of the component tree a shared value.”

Draw this small tree on the board:

```text
App (provider)
├── Header (reads list)
└── ItemList (reads list)
    └── AddItemForm (reads list and add action)
```

**Ask:** “Does context make data available to every component in the whole application?”

**Expected answer:** “No. It is available to consumers below its provider.”

## 10–25 min · Create, provide, consume

**Do:** Stop the start server and run `npm run context`.

### 10–14 min · Create the context

Open `context/src/context/ShoppingContext.jsx`.

**Say:** “`createContext` creates the shared channel. The context object is not the list itself. We put changing data into the provider value.”

Point to `createContext(null)` and the `ShoppingProvider` function.

**Ask:** “Where does the actual list state live?”

**Expected answer:** “In `ShoppingProvider`, in its `useState` call.”

### 14–18 min · Provide the value

Open `context/src/App.jsx`, then return to `ShoppingContext.jsx`.

**Say:** “`App` wraps the components that need access. The provider passes an object with `items` and the functions that change them. Any descendant can read that same value.”

Point to the value object and `<ShoppingContext value={value}>`.

**Say:** “This project uses React 19, where the context object itself is the provider. You may also see the older `<ShoppingContext.Provider>` form in tutorials.”

### 18–25 min · Consume the value

Open `Header.jsx`, `ItemList.jsx`, and `AddItemForm.jsx` one at a time. Point to each `useContext(ShoppingContext)` call.

**Say:** “Each component asks for only the pieces it needs. The header reads the items to count what is left. The list reads the items and actions. The form reads items for duplicate checking and `addItem` to submit.”

**Do:** In the browser, mark an item bought and add a new item. Point out that the header count changes with the same list data.

**Ask:** “Why is the filter still in `ItemList` instead of the context?”

**Expected answer:** “Only `ItemList` uses it, so local state is enough.”

**Transition:** “Context is useful when several components need shared data. It doesn’t mean every piece of state should move into context.”

## 25–38 min · Error Boundaries

**Do:** Stop the Context server and run `npm run errors`.

Open `error-boundary/src/components/ErrorBoundary.jsx` and `ErrorDemo.jsx`.

**Say:** “An Error Boundary is a component that catches certain errors from its descendants and shows fallback UI. In React’s built-in API, the boundary is a class component.”

Point out:

- `getDerivedStateFromError` changes boundary state so it can display the fallback.
- `componentDidCatch` receives details that can be logged for developers.
- `ErrorDemo` puts the boundary around `DemoPanel`, so the rest of the app is outside that failure area.

**Do:** Click **Break the panel**. Show the fallback, then click **Reset the demo**.

**Say:** “The button handler did not throw. It changed state. On the next render, `DemoPanel` threw, and the boundary caught that render error.”

**Ask:** “Would this boundary catch an error thrown directly inside a button’s click handler?”

**Expected answer:** “No. Event handler errors need their own handling, such as `try`/`catch`.”

**Say:** “Boundaries also don’t catch most asynchronous callback errors, server-rendering errors, or errors thrown by the boundary itself. Their job is to protect part of the rendered component tree.”

**Transition:** “Now you’ll move shared Movie Night state into context and protect a risky preview with a boundary.”

## 38–53 min · Student exercise

**Do:** Stop the error demo server and run `npm run practice`. Students edit `practice/starter/` in their editor.

**Say:** “Work in this order. First move movie state and its update functions into `MovieProvider`. Then convert the components to context consumers. Finish the Error Boundary last.”

Put the tasks on the board:

1. Add `addMovie`, `toggleWatched`, and `removeMovie` to `MovieProvider`; provide them with `movies`.
2. Wrap the app in `MovieProvider`. Update `MovieList`, `MovieCard`, and `AddMovieForm` to consume context. Keep the filter local to `MovieList`.
3. Add a watched count outside `MovieList` that reads the same context.
4. Finish `ErrorBoundary` with fallback UI and `componentDidCatch`; wrap `Preview`.
5. Try adding, watching, and removing a movie. Only trigger the error after `Preview` is inside the boundary.

**Circulate and ask:**

- “Is this state used by more than one component? If so, which provider should own it?”
- “Is this component below the provider in the tree?”
- “What code actually throws: the event handler or the child render?”

If students get stuck, suggest they complete one method at a time and first check the context value shape. Do not trigger the starter’s error demo before the boundary is in place; without the boundary, the deliberate render error can blank the page. Reload the page if that happens.

## 53–58 min · Review

If students need to compare, stop the practice server and run `npm run solution`.

**Say:** “Notice that `MovieStats`, `MovieList`, `MovieCard`, and `AddMovieForm` can read the shared value without receiving it through a chain of props. The filter stays local. The Error Boundary wraps only the preview demo.”

**Ask:** “What is one reason not to put every state variable into context?”

Accept answers such as: only one component needs it, it makes ownership less clear, or context consumers re-render when the provided value changes.

## 58–60 min · Exit check

Ask students to answer in one sentence each:

1. What does `createContext` create, and where does the changing data live?
2. How does a component read a context value?
3. Name one error an Error Boundary does not catch.

**Close with:** “Context shares values down a subtree. Error Boundaries contain render failures in a subtree. Use each where it solves a real problem.”

## If the npm install warning comes up

The warning about `esbuild` is npm reporting that its install script has not been approved. The lesson scripts may still work because esbuild installs a platform binary through an optional dependency; its install script checks and optimizes that setup. If Vite starts, continue with the lesson. The approval-list command only lists pending scripts; explicitly approving `esbuild` changes the project’s `allowScripts` policy. See [npm's install-script approval docs](https://docs.npmjs.com/cli/commands/npm-install-scripts/) and [esbuild's install notes](https://esbuild.github.io/getting-started/).
