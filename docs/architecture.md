# Architecture

This document records the current design of the TODO application. Keep it short and update it only when the design or behaviour changes.

## High-level design

The app is a client-side Angular application. It has one TODO feature and stores its data in the browser's `localStorage`. There is no API, backend, authentication, or cross-device synchronisation.

## Source layout

```text
src/
├── main.ts
├── styles.scss
└── app/
    ├── app.config.ts
    ├── app.ts
    └── todos/
        ├── todos-page.ts / .html / .scss
        ├── todo.model.ts
        ├── todo.service.ts
        ├── todo-storage.service.ts
        └── *.spec.ts
```

Keep related feature code together. Do not create generic `components`, `services`, or `models` directories unless the application grows enough to justify a clear boundary.

## Responsibilities and data flow

- `TodosPage` owns page-only interaction state, such as the text currently being edited.
- `TodoService` owns TODO and tab behaviour, application state, and derived values. Angular signals and `computed` values expose state to the page.
- `TodoStorageService` reads and writes the persisted data. It validates parsed browser data before using it and falls back to default data if the stored value is missing or invalid.
- `todo.model.ts` defines the shared TODO data types.
- Tasks have low, medium, or high priority. Older saved tasks without a priority are loaded as medium.

Typical update flow:

1. The user interacts with `TodosPage`.
2. The page calls a method on `TodoService`.
3. `TodoService` updates its signal state and asks `TodoStorageService` to persist the new data.
4. Computed signal values update the UI.

## Important boundaries

- Persistence is browser-local and uses the key `todo-app.tasks`.
- Keep the existing storage format compatible unless an explicit migration is designed and approved.
- Do not introduce a server, remote storage, user accounts, or third-party services without an explicit product decision.
- Avoid adding state-management libraries when Angular signals and the existing services are sufficient.

## Architectural changes

Before changing a boundary, inspect the affected implementation and tests, explain the trade-offs, and ask for approval when the change affects product scope or stored data. Update this document when the resulting architecture changes.
