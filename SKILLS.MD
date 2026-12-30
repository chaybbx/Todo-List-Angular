# Project skills and conventions

## What this file is

This file lists the technical choices and coding conventions for this app.

## Why a developer needs it

It gives developers and coding agents the same technical direction for this application. This prevents mixing older Angular patterns with Angular 22 patterns, adding unnecessary libraries, or introducing architecture that does not fit a small static TODO application.

These conventions complement `AGENTS.md`. They do not define agent behaviour.

---

## Angular 22

- Use Angular 22 only.
- Follow the current official Angular Style Guide.
- Use standalone Angular architecture.
- Use strict TypeScript.
- Prefer Angular's `inject()` API for dependency injection.
- Use signals where they provide a clear benefit for local application state.
- Use Angular built-in control flow where appropriate.
- Keep components focused on presentation.
- Keep complex logic out of templates.
- Keep closely related files together.
- Organize code by feature rather than by generic type folders.
- Prefer one main concept per file.
- Keep naming consistent with the existing project.

## Application architecture

Keep the architecture appropriate for a small TODO application.

- Prefer simple Angular components and services.
- Keep TODO state in a small, focused application state layer.
- Keep browser persistence behind a small persistence layer.
- Avoid unnecessary state-management libraries.
- Avoid unnecessary abstractions.
- Avoid third-party UI frameworks for the first release.

## Browser persistence

TODO data is private to the browser.

- Persist TODO data using `localStorage`.
- Validate stored data when reading it.
- Handle missing or invalid stored data safely.
- Keep the storage format simple.
- Do not introduce a backend or database.

## Static hosting

The application must build as static files.

Do not require:

- a backend server
- server-side APIs
- a database
- authentication infrastructure
- runtime secrets
- cloud persistence

The intended hosting targets are Netlify, Vercel static hosting, GitHub Pages, or similar static hosting.

Do not add hosting-specific complexity unless required.

## Accessibility

Use accessible HTML and interactions.

- Prefer semantic HTML.
- Give interactive controls meaningful accessible labels.
- Ensure keyboard interaction works.
- Preserve visible focus states.
- Use appropriate button and form controls.
- Do not rely on colour alone to communicate state.

## Testing

Prioritize tests for behaviour that matters to the application, especially:

- TODO state changes
- localStorage persistence
- add, edit, delete, toggle, and filtering behaviour when affected

Keep testing proportional to the change.

Do not add tests solely to increase test count.

## Dependencies

Keep dependencies minimal.

A dependency may be added only when required by Angular 22.

Do not add third-party libraries merely for convenience or because a tutorial uses them.

## Angular / Node compatibility

When Angular 22 tooling compatibility is relevant, use the official Angular compatibility table rather than hard-coding an assumed Node.js version.

For Angular 22.0.x, the current official compatibility table lists:

- Node.js `^22.22.3`
- Node.js `^24.15.0`
- Node.js `^26.0.0`
- TypeScript `>=6.0.0 <6.1.0`
- RxJS `^6.5.3 || ^7.4.0`

Verify the current official Angular documentation when compatibility needs to be checked.