# Session 30 · Programmatic Navigation and Route Guards

A standalone Vite project for today's lesson. Every folder is a separate working snapshot, so you can run one example without changing the others.

## Start the lesson

Open a terminal in this folder (`session-30-route-guards`) and install once:

```bash
npm install
```

Then start one folder at a time. Stop it with **Ctrl+C** before you start the next one.

| Command | Folder | What it shows |
| --- | --- | --- |
| `npm run start` | `start/` | The Shopping List where Session 29 left it: everybody can open every page |
| `npm run step1` | `step-1-history/` | `<Navigate>`, `navigate(-1)` and `replace` |
| `npm run step2` | `step-2-login/` | `AuthContext`, a login page and a logout button |
| `npm run step3` | `step-3-guard/` | `RequireAuth` around the items routes, and back to the page you asked for |
| `npm run step4` | `step-4-roles/` | `RequireRole` around `/admin`, and a menu that depends on the role |
| `npm run practice` | `practice/starter/` | Movie Night with TODOs |
| `npm run solution` | `practice/solution/` | Movie Night, finished |

Open the address Vite prints, usually `http://localhost:5173`. React Router 8 needs Node 22.22 or newer (`node -v`).

## Demo users

| Name | Password | Role |
| --- | --- | --- |
| `anna` | `anna123` | member |
| `ben` | `ben123` | admin |

They live in `src/data/users.js`, and everybody who opens the page can read that file. That is fine for a lesson and never for a real app: there, the server keeps the users and checks the password.

## Practice tasks

In `practice/starter/`:

1. **Navigate.** In `App.jsx`, redirect `/films` to `/movies`. In `NotFoundPage.jsx`, add a "Go back" button. In `MoviePage.jsx`, use `replace` after Remove.
2. **Log in.** Finish `handleSubmit` in `LoginPage.jsx`: show an error, or go to `/movies`.
3. **Guard.** Finish `RequireAuth.jsx`, put the `/movies` route inside it, and send users back to the page they asked for.
4. **Roles.** Finish `RequireRole.jsx`, put `/admin` inside both guards, and show the Admin link only to an admin.

Bonus: a logged-in user who opens `/login` goes straight to `/movies`.

## Internship tasks

In your own React app:

1. Enhance it with multiple pages using React Router: at least four pages, one with a parameter, and a "not found" page.
2. Implement protected routes for authenticated users: a login page and a guard. After the login, users land on the page they asked for.
3. Manage navigation based on user roles: two roles, with one page and one menu link that only one of them gets.

Test it as a guest, as a member and as an admin.

## Troubleshooting

| You see | Do this |
| --- | --- |
| `Cannot destructure property 'user' of 'useAuth(...)' as it is null` | Put `AuthProvider` around the app in `App.jsx` |
| `Cannot read properties of null (reading 'role')` | `RequireRole` must be inside the `RequireAuth` route. In the menu, check `user &&` first |
| `Maximum update depth exceeded` after you open a page | `/login` is inside the guard, so the guard sends you to a page it also guards. Move it out |
| `You should call navigate() in a React.useEffect()` | You called `navigate()` while the component draws. Return `<Navigate />` instead |
| You are logged in, but the page is empty | The guard needs `return <Outlet />` |
| Back always returns to the login page | Add `replace` to `<Navigate>` in the guard |
| You are still logged in after a restart | Expected: the user is in localStorage. Press Log out |

Never commit `node_modules`; `npm install` recreates it.
