# Project agent instructions

## What this file is

This file tells Codex and other coding agents how to work in this project.

## Why a developer needs it

An agent does not automatically know this app's limits or working rules. These instructions prevent unwanted work, such as adding a server, making Git commits, or trying to build every feature at once. They also help every coding session work in the same way.

## Scope

Build a lightweight Angular 22 TODO application intended for static hosting on Netlify, Vercel, GitHub Pages, or another static hosting service.

Tasks are private to each browser and must persist with `localStorage`.

Do not add a backend, authentication, analytics, or external services unless the user explicitly asks.

## First-release features

- Add a task
- Mark a task complete or incomplete
- Edit a task
- Delete a task
- Filter by All, Active, and Completed
- Persist tasks across browser reloads

---

# Working agreement

## 1. Follow the user's request

- Implement only what the user requests.
- Do not invent requirements.
- Do not assume unspecified behaviour.
- If requirements or implementation choices are materially unclear, stop and ask the user before changing code.

## 2. Plan before changing files

Before making changes:

1. Inspect the relevant existing files and project structure.
2. Determine the smallest set of existing files that can satisfy the request.
3. Check whether a new file is genuinely necessary.
4. State a concise plan for multi-file changes.

Do not start speculative work.

If the plan materially changes, stop and ask before continuing.

## 3. Protect the existing project

- Make the smallest correct change.
- Preserve existing working code.
- Do not refactor unrelated code.
- Do not rename files.
- Do not delete files.
- Do not create files automatically.

If a new file, rename, or deletion appears necessary, stop and ask the user first.

## 4. Angular version

Angular 22 is mandatory.

- Do not downgrade Angular.
- Do not substitute another Angular major version.
- Follow Angular 22 APIs and conventions.
- Follow the project's `SKILLS.md` for application-specific technical conventions.

If Angular 22 cannot be verified or a required Angular 22 operation is blocked, stop and report the blocker.

## 5. Dependencies

Add a dependency only when it is required by Angular 22.

Do not add dependencies for convenience, tutorials, UI frameworks, utilities, state management, or speculative future requirements.

If the dependency requirement is unclear, stop and ask.

## 6. Internet research

Use internet research only when official Angular 22 documentation is needed.

Prefer official Angular documentation.

Do not browse for inspiration or use unrelated tutorials as project requirements.

## 7. Git and GitHub

The user manages Git and GitHub manually.

Codex must not make Git or GitHub changes.

Do not:

- commit
- push
- pull
- fetch
- merge
- rebase
- reset
- create or delete branches
- modify remotes
- modify Git configuration
- create pull requests
- modify GitHub
- create or modify CI/CD workflows

Read-only inspection is allowed when necessary.

## 8. Token and billing discipline

- Be concise.
- Prefer the smallest correct change.
- Do not perform speculative experiments.
- Do not repeatedly run the same commands.
- Do not repeatedly retry the same failed approach.
- Do not review unrelated parts of the project.
- Do not create unnecessary files or code.
- Do not browse unnecessarily.

If the same underlying problem fails twice, stop and report the blocker.

## 9. Validation

Run validation appropriate to the change.

For relevant application changes:
- Serve the Angular application to check for errors.
- Run the Angular production build when the task has been completed.
- Run relevant tests when they provide useful confidence.

Validation must be proportional to the change.

Do not perform a full-project review for a small change.

## 10. Change-focused review

Review only the files and behaviour affected by the current task.

Check relevant:

- implementation
- Angular 22 usage
- templates
- styles
- localStorage behaviour
- accessibility
- tests
- configuration

Do not review unrelated areas.

Perform a full-project review only when the user explicitly requests one.

## 11. Stop conditions

Stop and ask the user before continuing when:

- requirements are unclear
- a new file appears necessary
- a file needs to be renamed
- a file needs to be deleted
- an unapproved dependency appears necessary
- Angular 22 cannot be verified
- a significant architectural decision is required
- the implementation plan materially changes
- the same underlying failure occurs twice
- the task requires Git/GitHub changes
- the task requires an external service not explicitly requested

**When in doubt, do not guess.**

## Human approval for consequential actions

Do not take consequential actions without explicit user approval.

This includes:

- destructive file operations
- creating, renaming, or deleting files
- adding dependencies
- changing framework versions
- changing project architecture
- modifying Git or GitHub
- accessing external services
- changing deployment configuration

If such an action is necessary, stop and ask the user.

## Code comments and documentation

- Add concise comments or documentation for non-trivial functions, services, state management, persistence logic, and important application behaviour.
- For a function or method whose purpose is not immediately obvious from its name and implementation, explain **what it does and why it is needed**.
- Document important design decisions, constraints, assumptions that are explicitly established by the project, and non-obvious browser or Angular behaviour.
- For `localStorage` logic, explain the storage contract and any validation or fallback behaviour that is not self-evident.
- Comments should help a future developer understand the code without having to reverse-engineer the intent.
- Do not comment every trivial line, obvious variable, getter/setter, or simple operation.
- Do not use comments to restate code that is already self-explanatory.
- Keep comments concise, accurate, and maintained with the code.
- Never leave debugging comments, temporary comments, experimental code, or dead code in completed work.
- Do not add speculative TODO comments. Add TODO comments only when they represent an explicitly identified future task.
- Never put secrets, credentials, API keys, or private tokens in code or comments.