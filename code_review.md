# Code review checklist

## What this file is

This is a short checklist used before a piece of work is considered finished.

## Why a developer needs it

Small checks catch common problems early: broken TODO behaviour, lost browser data, inaccessible controls, unnecessary dependencies, and accidental Git or backend changes.

This checklist is for the **current change only**.

It is not a full-project review.

---

## Affected-code review

- [ ] The requested change works as intended.
- [ ] Only relevant files and code paths were reviewed.
- [ ] No unrelated refactoring was introduced.
- [ ] Angular 22 conventions are followed.
- [ ] The official Angular Style Guide is followed where applicable.
- [ ] No unnecessary dependency was added.
- [ ] No backend, database, authentication, analytics, or external service was introduced.
- [ ] `localStorage` behaviour remains safe when affected.
- [ ] Affected TODO behaviour remains correct.
- [ ] Affected interactive controls remain accessible.
- [ ] Static hosting compatibility is preserved.

## Validation

- [ ] Angular build passes when required for the change.
- [ ] Relevant tests pass when they provide useful confidence.
- [ ] No unnecessary files were created.
- [ ] No files were renamed or deleted.

## Git and GitHub

- [ ] No commits were created.
- [ ] No push, pull, fetch, merge, rebase, reset, branch, remote, or Git configuration changes were made.
- [ ] No GitHub changes were made.

## Completion

Do not mark the change complete if a relevant check fails.

If resolving an issue requires guessing, creating/renaming/deleting a file, adding an unapproved dependency, or changing Git/GitHub:

**STOP and ask the user.**