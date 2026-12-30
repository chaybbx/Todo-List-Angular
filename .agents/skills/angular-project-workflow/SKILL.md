---
name: angular-project-workflow
description: Work on a meaningful change in this Angular repository: implement a feature, fix a bug, add or troubleshoot tests, or review a change. Do not use for simple questions, explanations, or documentation-only edits.
---

# Angular project workflow

Use this workflow to complete a focused engineering task without repeating unnecessary work.

## 1. Inspect once

- Read the repository `AGENTS.md` if it is not already available in the current context.
- Inspect the relevant source files, related tests, and configuration.
- Check `git status` and the relevant diff before editing so existing user changes are preserved.
- Read `docs/architecture.md` only if the task involves application boundaries, state, or persistence.
- Reuse findings already established in this task. Do not reread unchanged files or repeat successful checks without a reason.

## 2. Define the change

- Summarise the requested outcome, affected area, and observable acceptance criteria.
- For a multi-file change, give a short plan before editing.
- Ask a focused question before proceeding if a requirement is materially ambiguous or the change would alter product scope, dependencies, framework versions, persistence, or deployment.

## 3. Implement narrowly

- Follow the existing feature-oriented structure and Angular patterns.
- Prefer the built-in Angular APIs and current dependencies.
- Keep component interaction state in the component; keep TODO behaviour and persistence in their existing services unless there is a clear reason to change the boundary.
- Avoid unrelated refactoring, speculative abstractions, duplicate helpers, and unnecessary packages.
- Preserve existing behaviour and stored-data compatibility.

## 4. Verify proportionately

- Add or update tests for changed behaviour, including relevant edge cases.
- Run the narrowest useful test first when it provides meaningful feedback.
- For application code or configuration changes, run `npm run verify` when the environment supports it. This runs the test suite and production build.
- If a command fails, inspect the failure before deciding whether a retry is useful. Do not rerun an unchanged failing command.
- Do not claim tests or builds passed unless they were actually run successfully.

## 5. Finish clearly

Report:
- What changed and why.
- The important files affected.
- Tests/build commands run and their actual results.
- Any remaining risks or work not verified.

Update `docs/architecture.md` only if the documented architecture, data flow, or persistence contract changed. Do not create new Markdown files for routine changes.

## Avoid repeated work

- Treat the current source tree and Git diff as the record of what has already changed; do not assume a previous task or session completed work unless the repository confirms it.
- Within the same task, keep a short checklist of completed inspection and validation steps and reuse it.
- Do not run full validation after a documentation-only edit unless the documentation change affects a build or test process.
- Prefer one consolidated verification pass after implementation over running the same full suite after every small edit.
