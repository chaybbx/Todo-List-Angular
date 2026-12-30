# Lightweight TODO App

## What this file is

This is the main guide for people working on or using the project. It explains what the app does, its limits, and the planned work.

## Why a developer needs it

A README lets a new developer understand the project without reading all source files. It reduces repeated questions and gives static-hosting users a clear starting point.

## App goal

Create a fast, simple TODO app that anyone can open from a static hosting site. Each person's tasks stay only in that person's browser. The app does not have accounts, a server, a database, or tracking.

## First release

- Add a task
- Mark a task as complete or active
- Edit and delete a task
- Filter tasks by all, active, or completed
- Organize tasks into separate tabs
- Keep tasks after a browser reload with `localStorage`

## Technology choices

- Angular 22
- Standalone components and strict TypeScript
- Browser `localStorage` for task data
- Static production build for Netlify, Vercel, and GitHub Pages

## Before development starts

- Node.js `22.22.3` or newer is required for Angular 22.
- npm must be able to download the Angular 22 packages from the npm registry.
- After these checks pass, install dependencies with npm and run the app locally.

## Run locally

```powershell
npm start
```

Open the address shown in the terminal. Each browser keeps its own tasks and tabs; publishing the site does not share task data between people.

## Build for hosting

```powershell
npm run build
```

Upload the contents of `dist/todo-app/browser`. This is a static site and needs no server, database, environment variables, or secrets.

## Netlify and Vercel

Create a site or project in the provider dashboard and connect your repository manually. Use:

- Build command: `npm run build`
- Publish/output folder: `dist/todo-app/browser`

Do not add a server-side framework preset. The application is static.

## GitHub Pages

After you create and push a repository manually, build with its repository name as the base path:

```powershell
npm run build -- --base-href /YOUR-REPOSITORY-NAME/
```

Publish the contents of `dist/todo-app/browser` using your preferred manual GitHub Pages method. Replace `YOUR-REPOSITORY-NAME` with the exact repository name. For a custom domain, use `npm run build` without the extra base-href option.

## Work phases

1. Set up the Angular 22 project.
2. Build task storage, tabs, and task actions.
3. Build the accessible user interface and filters.
4. Add focused tests and confirm the production build works.
5. Document static hosting.

Each phase is checked before moving to the next one. No Git commits or GitHub changes are made unless the user later asks for them.
