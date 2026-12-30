# Project instructions

This repository is a small Angular TODO application and a beginner-friendly example of Codex-assisted development.

## How to work
- Inspect the relevant source, tests, configuration, and current Git changes before editing.
- Make the smallest complete change that satisfies the request. Preserve unrelated work and existing behaviour.
- Do not repeat inspections, commands, or work already completed in the current task unless new changes make them necessary.
- Ask before making a consequential assumption, changing product scope, adding dependencies, changing Angular/TypeScript versions, changing persistence, or making destructive/irreversible changes.
- Do not commit, push, pull, or change Git branches/remotes unless explicitly requested.

## Code conventions
- Follow the official Angular Style Guide and organise code by feature.
- Use standalone Angular APIs and the existing project patterns.
- Keep TypeScript strict; avoid `any` and validate untrusted data.
- Prefer existing Angular features and dependencies over new libraries or abstractions.
- Keep UI concerns in components and domain logic/persistence in the appropriate services.
- Do not add a backend, authentication, analytics, telemetry, or external service without approval.

## Validation
- Check the installed Node.js version against the official Angular compatibility table before Angular CLI commands. `.nvmrc` records the project's preferred version.
- Run `npm run verify` after application code or configuration changes. Run narrower checks when they are sufficient; do not rerun an unchanged failing command.
- Report exactly what changed and which validation commands actually passed or failed. Never claim a check was run if it was not.

## Documentation and skill
- Read `docs/architecture.md` only when architecture, data flow, or persistence details matter.
- Use `.agents/skills/angular-project-workflow/SKILL.md` for substantial feature, bug-fix, test, or review work. Read it only when relevant.
- Update documentation only when a documented fact, behaviour, or architectural decision changes.
