# Oxygen starter

A starting point for React apps built with WSO2's Oxygen UI design system. It has the app shell, routing, an example list and edit page, browser storage you can swap for an API, and the Oxygen rules and skills for Claude Code.

## What's inside

- `@wso2/oxygen-ui@1.0.0`, `@wso2/oxygen-ui-icons-react@1.0.0`, React and react-dom `19.2.3`, and react-router `7.18.7`, all pinned exactly
- `AppShell`, `Header` and `Sidebar`, with sidebar items generated from `src/config.ts`
- A Home page, a Page not found page, and an example **Projects** page:
  - main action in `PageTitle`
  - `SearchBar` in the table toolbar
  - sortable, paged `ListingTable` with empty states
  - add and edit in a right-side `DrawerPanel`
  - delete confirmation dialog
- Reusable pieces in `src/lib` and `src/components`:
  - `useCollection`: add, update and remove records through a `CollectionStore`
  - `createLocalStore`: a `CollectionStore` that saves to the browser
  - `useListing`: search, sorting and paging state for a table
  - `ConfirmDeleteDialog`: includes the light-mode contrast fix for oxygen-ui issue #558
- A development-only accessibility check that logs WCAG problems to the browser console
- Claude Code setup:
  - `CLAUDE.md`: project rules and known differences from the docs
  - `.claude/oxygen-ui/`: Oxygen component docs
  - `.claude/skills/`: Oxygen skills

## Start a new app from this template

1. Copy the folder without `node_modules` and `dist`:

   ```bash
   rsync -a --exclude node_modules --exclude dist oxygen-starter/ my-app/
   ```

2. In `my-app`:
   - set `name` in `package.json`
   - set `PRODUCT_NAME` in `src/config.ts`
   - set the `<title>` in `index.html`
   - put your logo in `src/layout/AppLayout.tsx`
3. Install and run:

   ```bash
   npm install
   npm run dev
   ```

4. Build your pages:
   - Copy `src/features/projects/` for each new list page.
   - Add each page to `NAV_ITEMS` in `src/config.ts` and to the routes in `src/App.tsx`.
   - Delete the projects example once you no longer need it.
   - Change the storage key prefix (`oxygen-starter:`) in each `store.ts` to your app's name.

With Claude Code, open the new folder and describe the app you want. `CLAUDE.md` and the Oxygen skills make it follow these patterns.

Once the template is in a git repository, you can mark it as a template repository on GitHub, or start apps with `npx degit <org>/<repo> my-app`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server at http://localhost:5173 |
| `npm run build` | Type-checks and builds to `dist/` |
| `npm run preview` | Serves the production build |
| `npm run lint` | Lints with oxlint |
| `npm run ai:update` | Refreshes the Oxygen docs and skills in `.claude/` from the installed package |

Node.js 22 or later is required.

## Connecting a backend

Pages only talk to the `CollectionStore` interface in `src/lib/storage.ts`. To use an API, write a store that loads and saves through it, and pass that store to `useCollection`. For an asynchronous API you'll also want loading and error states in `useCollection`; `ListingTable.Provider` accepts a `loading` prop.

## Accessibility

Some default Oxygen theme colours fail WCAG AA text contrast (oxygen-ui issue #558). In development, the console reports axe-core violations after each page load. After you open a drawer or dialog, or switch light/dark mode, run `checkA11y()` in the browser console to check that state too.

## Upgrading Oxygen UI

1. Bump `@wso2/oxygen-ui` and `@wso2/oxygen-ui-icons-react` together, with `--save-exact`.
2. Keep `react` and `react-dom` at the version Oxygen UI's peer dependencies require.
3. Run `npm run ai:update`.
4. Recheck the "Known differences" list in `CLAUDE.md`.
