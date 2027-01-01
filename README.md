# Angular TODO App – Codex Reference

A small browser-based TODO application that also demonstrates a simple, reusable way to organise an Angular project for Codex.

## What the app does

- Organize tasks into named lists and preview each list from overview cards.
- Create, edit, complete, and delete tasks, with Undo for the most recent deletion in the current session.
- Set one shared priority for each list.
- Filter the open list by all, active, and completed tasks.
- Adapt the layout to the device: two-column list cards on mobile, a 2–3 column overview with a slide-over list on tablets, and a split-pane view on desktop.
- Save data in the current browser using `localStorage`.

There is no backend, account, or cloud synchronisation. Data stays in the browser profile where it was created.

## Technology

- Angular 22
- TypeScript 6
- Standalone components
- Angular signals
- RxJS
- Angular CLI unit-test builder with Vitest

Check `package.json` and `package-lock.json` for exact dependency versions.

## Run locally

Prerequisite: use a Node.js version supported by the installed Angular version. The preferred version is recorded in `.nvmrc`.

```bash
npm ci
npm start
```

## Test and build

```bash
npm test
npm run build
```

Or run both checks:

```bash
npm run verify
```

## Project structure

```text
.
├── .agents/skills/angular-project-workflow/SKILL.md
├── docs/architecture.md
├── src/app/todos/          # TODO feature, model, services, and tests
├── AGENTS.md               # Short, always-applicable project guidance
└── README.md               # Setup and project introduction
```

## Using Codex

1. Open this repository root in the Codex VS Code extension or Codex CLI.
2. Codex uses `AGENTS.md` as repository guidance.
3. For substantial implementation, bug-fixing, testing, or review work, ask Codex to use `$angular-project-workflow` or let it select the skill when the task clearly matches its description.
4. Codex should consult `docs/architecture.md` only when the task needs those details.

Example prompt:

> Use `$angular-project-workflow` to add a shared priority to each task list. First inspect the existing implementation, explain the change plan, then implement it and run the relevant checks. Do not change unrelated files.

## Why so few Markdown files?

- `AGENTS.md` contains short rules Codex should apply to repository work.
- `SKILL.md` packages a repeatable workflow and is loaded when relevant.
- `docs/architecture.md` records project-specific facts that are useful for architecture-related work.
- `README.md` helps people understand, install, and run the project.

Do not create more documentation unless it answers a real recurring question or records a decision that future contributors need. Keep instructions in one place; avoid copying the same rule into multiple files.

## Reference links

- [OpenAI Codex documentation](https://developers.openai.com/codex)
- [OpenAI Codex customization and skills](https://learn.chatgpt.com/docs/customization/overview)
- [Angular Style Guide](https://angular.dev/style-guide)
- [Angular version compatibility](https://angular.dev/reference/versions)

## 🚀 GitHub Pages Deployment

This project uses `angular-cli-ghpages` to deploy the Angular application to GitHub Pages.

**Important:** Pushing code to `main` does not automatically update the live website. Deployment must be triggered separately.

### Deployment Steps

**1. Push source code to GitHub**

```bash
git add .
git commit -m "Updated application"
git push origin main
```

**2. Publish the application**

```bash
ng deploy --base-href=/Todo-List-Angular/
```

This builds the Angular application and publishes the generated files to GitHub Pages.

### Deployment Details

- **Live URL:** [https://chaybbx.github.io/Todo-List-Angular/](https://chaybbx.github.io/Todo-List-Angular/)
- **Source branch:** `main`
- **Deployment branch:** `gh-pages`
- **Deployment folder:** `/ (root)`

### Remember

- `git push origin main` → Updates source code.
- `ng deploy` → Builds and publishes the website.

After deployment, verify the result under the repository's **Deployments** section and check the live website.

**Security:** Never commit passwords, API keys, access tokens, credentials, private configuration files or personal information. If a secret is accidentally committed, revoke or rotate it immediately.

## Release version

**Version 3.0.0**
