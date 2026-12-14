# Project Guidelines

## Oxygen UI

For Oxygen UI component guidelines and patterns, see [.claude/oxygen-ui/CLAUDE.md](.claude/oxygen-ui/CLAUDE.md).

## This project

A starter for apps built with Oxygen UI. New pages follow the example in `src/features/projects/`.

### Fixed setup (don't change without asking)

- `@wso2/oxygen-ui@1.0.0`, `@wso2/oxygen-ui-icons-react@1.0.0`, and `react` and `react-dom` at exactly `19.2.3`. Install new packages with `--save-exact`, and check their React peer range first: react-router 8 needs React 19.2.7 or later, so this project uses react-router 7.
- Node.js 22 or later.

### Rules

- Import components from `@wso2/oxygen-ui` and icons from `@wso2/oxygen-ui-icons-react`; never from `@mui/*` or `lucide-react` directly.
- Use theme tokens through `sx` (`text.secondary`, `background.paper`, spacing numbers). No hex, rgb or pixel colour values.
- Every labelled `TextField` and `Select` gets `labelPlacement="top"`; `ComplexSelect` keeps its default label. Mark required fields with `required`.
- Ask for select placeholder text instead of inventing it.
- Sentence case for all UI text, written that way in the source. Never `textTransform`.
- Every page renders `<title>{tabTitle('Page')}</title>` (from `src/config.ts`); the home page uses the product name only.
- When the Oxygen docs and the shipped types disagree, follow the types in `node_modules/@wso2/oxygen-ui/dist`.

### Patterns to reuse

- New sidebar page: add it to `NAV_ITEMS` in `src/config.ts` and a route in `src/App.tsx`.
- List and edit pages: copy `src/features/projects/`. Use `useCollection` with a `CollectionStore` (`createLocalStore` for now) for data, and `useListing` for search, sorting and paging.
- Main page action ("Add project") goes in `PageTitle.Actions`. The `SearchBar` (`width="standard"`, placeholder naming what is searched) goes in `ListingTable.Toolbar`'s `searchSlot`, on the left.
- Edit in a right-side `DrawerPanel`; confirm deletes with `src/components/ConfirmDeleteDialog.tsx`.
- Keep a drawer's or dialog's open flag separate from its record, so the text doesn't change while it animates closed.

### Known differences from the docs (Oxygen UI 1.0.0)

- `SearchBar`'s `onChange` receives an input event (`event.target.value`), not a string.
- `ListingTable.EmptyState` takes `title`, `description`, `illustration` and `action`; there is no `message` prop.
- `ListingTable.RowActions` takes children (buttons), not an `actions` array.
- `AppShell` manages the sidebar's collapsed state; `Header.Toggle` needs no props.
- Inside a `Stack` with `spacing`, pushing a child with `ml: 'auto'` needs `useFlexGap`, because the default spacing sets child margins.
- `npx @wso2/oxygen-ui init --claude` links to `.claude/oxygen-ui/CLAUDE.md` but doesn't create it. `npm run ai:update` refreshes the docs and copies that file from the package's `.ai/AGENTS.md`.

### Accessibility

- Some default theme colours fail WCAG AA text contrast (oxygen-ui issue #558). In light mode, `Dialog`'s translucent paper over the backdrop drops orange button text to 4.24:1. `ConfirmDeleteDialog` fixes this with the light-mode `background.acrylic` token; do the same for any new dialog.
- In development, the browser console reports axe-core violations after each page load. Run `checkA11y()` in the console after opening a drawer or dialog, or after switching light/dark mode. Fix anything it reports before finishing a page.
